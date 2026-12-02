"""Servidor local da Vila dos Agentes.

Serve a página (como o http.server) e uma pequena API para o To Do e o chat
gravarem em arquivos dentro de agentes/, onde o Otávio e a Lia leem e respondem.

Só escuta em 127.0.0.1. Os pedidos que gravam precisam do cabeçalho X-Vila e,
se vierem de uma página, da origem da própria vila (para outro site aberto no
navegador não conseguir mexer nas suas tarefas).

Sincronização com o GitHub: se a pasta acima de vila/ for um repositório git,
a cada 60 s (e logo depois de cada gravação) o servidor grava o que a página
mudou (commit), puxa o que os agentes fizeram na nuvem (pull) e envia (push).
Sem internet, a página continua funcionando e envia depois.

Uso: python servidor.py [porta]   (padrão 8765)
"""
import json
import os
import secrets
import subprocess
import sys
import tempfile
import threading
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ao_vivo  # noqa: E402  respostas na hora e dados dos painéis

RAIZ = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(RAIZ)
AGENTES = os.path.join(RAIZ, "agentes")
TAREFAS = os.path.join(AGENTES, "otavio", "tarefas.json")
CHATS = {"otavio": os.path.join(AGENTES, "otavio", "conversa.json"),
         "lia": os.path.join(AGENTES, "lia", "conversa.json")}
TRAVA = threading.Lock()
LIMITE = 64 * 1024
SYNC_INTERVALO = 60
SYNC_AGORA = threading.Event()


def agora():
    return datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")


def ler(caminho):
    try:
        with open(caminho, encoding="utf-8") as f:
            dados = json.load(f)
        return dados if isinstance(dados, list) else []
    except (FileNotFoundError, json.JSONDecodeError):
        return []


def gravar(caminho, dados):
    os.makedirs(os.path.dirname(caminho), exist_ok=True)
    fd, tmp = tempfile.mkstemp(dir=os.path.dirname(caminho), suffix=".tmp")
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        json.dump(dados, f, ensure_ascii=False, indent=2)
        f.write("\n")
    os.replace(tmp, caminho)


def git(*args, timeout=60):
    try:
        r = subprocess.run(["git", "-C", REPO, *args], capture_output=True, text=True,
                           encoding="utf-8", errors="replace", timeout=timeout)
        return r.returncode, (r.stdout + r.stderr).strip()
    except (OSError, subprocess.TimeoutExpired) as e:
        return 1, str(e)


def juntar_listas(remoto, local):
    """Mantém a versão da nuvem e acrescenta o que só existe no PC (pelo id)."""
    ids = {x.get("id") for x in remoto if isinstance(x, dict)}
    return remoto + [x for x in local if isinstance(x, dict) and x.get("id") not in ids]


def resolver_conflito():
    """O pull deu conflito: fica com a versão da nuvem e reaplica o que a página
    acrescentou (tarefas e mensagens novas). Mudança de status no meio do conflito
    pode se perder; o terminal avisa."""
    git("rebase", "--abort")
    da_pagina = [TAREFAS, *CHATS.values()]   # só esses arquivos a página grava
    locais = {c: ler(c) for c in da_pagina}
    codigo, saida = git("reset", "--hard", "origin/main")
    if codigo != 0:
        print("[sync] não consegui resolver o conflito:", saida)
        return False
    for caminho, local in locais.items():
        gravar(caminho, juntar_listas(ler(caminho), local))
    git("add", "vila/agentes")
    git("commit", "-m", f"Página: junta mudanças após conflito {agora()}")
    print("[sync] conflito com a nuvem resolvido; confira se alguma tarefa marcada como feita voltou a aberta.")
    return True


def sincronizar():
    if ao_vivo.ocupado():   # não mexe no git enquanto um agente está escrevendo nos arquivos
        return
    with TRAVA:
        git("add", "vila/agentes")
        if git("diff", "--cached", "--quiet")[0] != 0:
            git("commit", "-m", f"Página: {agora()}")
        codigo, saida = git("pull", "--rebase", "--autostash")
        if codigo != 0:
            if "CONFLICT" in saida or "conflict" in saida:
                if not resolver_conflito():
                    return
            else:
                git("rebase", "--abort")
                print("[sync] sem conexão com o GitHub agora; tento de novo depois.")
                return
        _, estado = git("status", "-sb")
        primeira_linha = estado.splitlines()[0] if estado else ""
        if "ahead" in primeira_linha:
            codigo, saida = git("push")
            if codigo != 0:
                print("[sync] push recusado; tento de novo na próxima volta.")


def laco_de_sync():
    while True:
        try:
            sincronizar()
        except Exception as e:  # o servidor nunca cai por causa do git
            print("[sync] erro:", e)
        SYNC_AGORA.wait(SYNC_INTERVALO)
        SYNC_AGORA.clear()


def novo_id():
    return datetime.now().strftime("%y%m%d") + "-" + secrets.token_hex(2)


def texto_limpo(v, maximo):
    return v.strip()[:maximo] if isinstance(v, str) else ""


class Vila(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=RAIZ, **k)

    # sem cache: a página e os arquivos dos agentes mudam o tempo todo
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    # rascunhos e entregas (.md) abrem como texto legível, com acentos
    def guess_type(self, path):
        if str(path).lower().endswith((".md", ".txt")):
            return "text/plain; charset=utf-8"
        if str(path).lower().endswith(".json"):
            return "application/json; charset=utf-8"
        return super().guess_type(path)

    def log_message(self, fmt, *args):
        if self.path.startswith("/api/"):
            super().log_message(fmt, *args)

    def responder(self, codigo, dados):
        corpo = json.dumps(dados, ensure_ascii=False).encode("utf-8")
        self.send_response(codigo)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)

    def permitido(self):
        if self.headers.get("X-Vila") != "1":
            return False
        origem = self.headers.get("Origin")
        if origem is None:
            return True
        porta = self.server.server_address[1]
        return origem in (f"http://localhost:{porta}", f"http://127.0.0.1:{porta}")

    def corpo(self):
        n = int(self.headers.get("Content-Length") or 0)
        if n <= 0 or n > LIMITE:
            return None
        try:
            return json.loads(self.rfile.read(n).decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            return None

    def do_GET(self):
        caminho = self.path.split("?")[0]
        if caminho == "/api/tarefas":
            return self.responder(200, ler(TAREFAS))
        if caminho == "/api/status":
            return self.responder(200, ao_vivo.status())
        if caminho == "/api/painel":
            return self.responder(200, ao_vivo.painel())
        if caminho.startswith("/api/chat/"):
            quem = caminho.rsplit("/", 1)[-1]
            if quem not in CHATS:
                return self.responder(404, {"erro": "agente desconhecido"})
            return self.responder(200, ler(CHATS[quem]))
        return super().do_GET()

    def do_POST(self):
        caminho = self.path.split("?")[0]
        if not caminho.startswith("/api/"):
            return self.responder(404, {"erro": "não encontrado"})
        if not self.permitido():
            return self.responder(403, {"erro": "origem não permitida"})
        dados = self.corpo()
        if not isinstance(dados, dict):
            return self.responder(400, {"erro": "pedido inválido"})

        if caminho == "/api/tarefas":
            with TRAVA:
                lista = ler(TAREFAS)
                acao = dados.get("acao")
                if acao in ("nova", "importar"):
                    texto = texto_limpo(dados.get("texto"), 500)
                    if not texto:
                        return self.responder(400, {"erro": "tarefa vazia"})
                    prazo = dados.get("prazo") if isinstance(dados.get("prazo"), str) else None
                    t = {"id": novo_id(), "texto": texto, "prazo": (prazo or None) and prazo[:10],
                         "status": "aberta", "criadaEm": agora(), "feitaEm": None, "para": "otavio",
                         "situacao": "nova", "responsavel": None, "andamento": []}
                    if acao == "importar":   # tarefa que estava só no navegador
                        for campo in ("id", "criadaEm"):
                            if isinstance(dados.get(campo), str):
                                t[campo] = dados[campo][:40]
                        if any(o.get("id") == t["id"] for o in lista):
                            return self.responder(200, lista)
                        if dados.get("status") == "feita":
                            t["status"], t["feitaEm"] = "feita", dados.get("feitaEm") or agora()
                    lista.append(t)
                elif acao == "status":
                    for t in lista:
                        if t.get("id") == dados.get("id"):
                            feita = dados.get("status") == "feita"
                            t["status"] = "feita" if feita else "aberta"
                            t["feitaEm"] = agora() if feita else None
                elif acao == "apagar":
                    lista = [t for t in lista if t.get("id") != dados.get("id")]
                else:
                    return self.responder(400, {"erro": "ação desconhecida"})
                gravar(TAREFAS, lista)
                SYNC_AGORA.set()
                if acao == "nova":
                    ao_vivo.pedir("otavio")   # o Otávio já faz a triagem
                return self.responder(200, lista)

        if caminho.startswith("/api/chat/"):
            quem = caminho.rsplit("/", 1)[-1]
            if quem not in CHATS:
                return self.responder(404, {"erro": "agente desconhecido"})
            texto = texto_limpo(dados.get("texto"), 2000)
            if not texto:
                return self.responder(400, {"erro": "mensagem vazia"})
            with TRAVA:
                lista = ler(CHATS[quem])
                lista.append({"id": novo_id(), "de": "prefeito", "texto": texto, "em": agora(), "respondida": False})
                gravar(CHATS[quem], lista)
                SYNC_AGORA.set()
                ao_vivo.pedir(quem)   # o agente responde na hora
                return self.responder(200, lista)

        return self.responder(404, {"erro": "não encontrado"})


if __name__ == "__main__":
    porta = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    print(f"Vila em http://localhost:{porta}  (Ctrl+C para parar)")
    if os.path.isdir(os.path.join(REPO, ".git")):
        threading.Thread(target=laco_de_sync, daemon=True).start()
        print("Sincronizando com o GitHub a cada minuto.")
    else:
        print("Sem repositório git: rodando só no PC, sem sincronizar.")
    ao_vivo.iniciar(SYNC_AGORA.set)
    if ao_vivo.disponivel():
        print("Respostas na hora: ligadas (Claude Code encontrado).")
        # responde o que ficou pendente enquanto a página estava fechada
        for quem in ("otavio", "lia"):
            if any(m.get("de") == "prefeito" and m.get("respondida") is False for m in ler(CHATS[quem])):
                ao_vivo.pedir(quem)
    else:
        print("Respostas na hora: desligadas. Instale o Claude Code (comando `claude`) e reinicie o servidor.")
    ThreadingHTTPServer(("127.0.0.1", porta), Vila).serve_forever()
