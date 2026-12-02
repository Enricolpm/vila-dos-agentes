"""Respostas na hora e dados dos painéis da Vila dos Agentes.

Quando o Prefeito escreve no chat ou lança uma tarefa pela página, o servidor
chama o Claude Code deste PC (o comando `claude`) para o agente responder na
hora, em vez de esperar a rodada de hora em hora da nuvem.

Também monta os dados dos painéis da página (bandeja, varal, escaninhos,
briefing, quadro) a partir dos arquivos em agentes/.
"""
import json
import os
import re
import shutil
import subprocess
import threading
import time
from datetime import datetime, timedelta, timezone

RAIZ = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(RAIZ)
AGENTES = os.path.join(RAIZ, "agentes")
BR = timezone(timedelta(hours=-3))
TEMPO_MAXIMO = 600  # segundos por agente

_fila = []                 # o que falta rodar: "lia" ou "otavio"
_cond = threading.Condition()
trabalhando = {}           # agente -> ISO de quando começou
ultimo_erro = {"texto": "", "em": ""}
_aviso_suporte_agent = {"ok": None}   # o `claude` aceita --agent? (descobre na primeira vez)


def agora_br():
    return datetime.now(BR).isoformat(timespec="seconds")


def achar_claude():
    for nome in ("claude", "claude.exe", "claude.cmd"):
        c = shutil.which(nome)
        if c:
            return c
    for c in (os.path.expanduser(r"~\.local\bin\claude.exe"),
              os.path.expanduser("~/.local/bin/claude"),
              os.path.join(os.environ.get("APPDATA", ""), "npm", "claude.cmd")):
        if c and os.path.isfile(c):
            return c
    return None


def disponivel():
    return achar_claude() is not None


def ler_json(*partes, padrao=None):
    try:
        with open(os.path.join(AGENTES, *partes), encoding="utf-8") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError, OSError):
        return padrao


def gravar_json(caminho, dados):
    tmp = caminho + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(dados, f, ensure_ascii=False, indent=2)
        f.write("\n")
    os.replace(tmp, caminho)


# ---------------------------------------------------------------- estado.json

def marcar_estado(quem, fazendo, humor="neutro", historico=None):
    caminho = os.path.join(AGENTES, "estado.json")
    e = ler_json("estado.json", padrao={}) or {}
    if not isinstance(e, dict):
        e = {}
    e.setdefault("agentes", {})
    e["agentes"][quem] = {"fazendo": fazendo, "humor": humor, "em": agora_br()}
    if historico:
        h = e.get("historico") if isinstance(e.get("historico"), list) else []
        e["historico"] = ([{"em": agora_br(), "quem": quem, "texto": historico}] + h)[:40]
    try:
        gravar_json(caminho, e)
    except OSError:
        pass


# ---------------------------------------------------------------- rodar um agente

def _rodar(agente, pedido):
    """Roda um agente (otavio ou lia) com o Claude Code deste PC. Devolve (ok, saída)."""
    claude = achar_claude()
    if not claude:
        return False, "Claude Code não instalado"
    base = [claude, "-p", "--permission-mode", "acceptEdits",
            "--allowedTools", "Read,Write,Edit,Glob,Grep", "--output-format", "text"]
    env = dict(os.environ, CLAUDE_CODE_ENTRYPOINT="vila")
    tentativas = []
    if _aviso_suporte_agent["ok"] is not False:
        tentativas.append(("agent", base + ["--agent", agente, pedido]))
    instrucoes = (f"Você é o agente {agente} da Vila dos Agentes. Leia o arquivo `.claude/agents/{agente}.md` "
                  f"inteiro e siga o corpo dele como suas instruções, usando só Read, Write, Edit, Glob e Grep. "
                  f"Pedido: {pedido}")
    tentativas.append(("instrucoes", base + ["--model", "opus", instrucoes]))
    saida = ""
    for tipo, cmd in tentativas:
        try:
            r = subprocess.run(cmd, cwd=REPO, capture_output=True, text=True, encoding="utf-8",
                               errors="replace", timeout=TEMPO_MAXIMO, env=env)
        except subprocess.TimeoutExpired:
            return False, "o agente passou de 10 minutos"
        except OSError as e:
            return False, str(e)
        saida = (r.stdout or "") + (r.stderr or "")
        if tipo == "agent":
            if r.returncode != 0 and re.search(r"unknown option|unknown argument|--agent", r.stderr or "", re.I):
                _aviso_suporte_agent["ok"] = False
                continue
            _aviso_suporte_agent["ok"] = True
        return r.returncode == 0, saida.strip()
    return False, saida.strip()


def _pendencias():
    try:
        r = subprocess.run(["python", os.path.join(AGENTES, "pendencias.py")], capture_output=True,
                           text=True, encoding="utf-8", errors="replace", timeout=30)
        return json.loads(r.stdout)
    except (OSError, subprocess.TimeoutExpired, json.JSONDecodeError):
        return {}


def _vez_do(agente, motivo, ao_terminar):
    trabalhando[agente] = agora_br()
    marcar_estado(agente, motivo, "pensativo")
    ok, saida = _rodar(agente, _pedido(agente))
    trabalhando.pop(agente, None)
    if ok:
        marcar_estado(agente, "Esperando novos pedidos", "feliz", historico=ao_terminar)
    else:
        ultimo_erro.update(texto=f"{agente}: {saida[-300:]}", em=agora_br())
        marcar_estado(agente, "Travou ao responder; tento de novo no próximo pedido", "preocupado",
                      historico=f"Não consegui responder agora ({saida[-120:]})")
        print(f"[ao vivo] {agente} falhou: {saida[-500:]}")
    return ok


def _pedido(agente):
    p = _pendencias()
    hora = p.get("agora") or agora_br()
    if agente == "lia":
        pedidos = ", ".join(p.get("pedidos_lia_novos") or []) or "nenhum"
        return (f"Rodada rápida da vila, chamada pela página: o Prefeito está online. Agora é {hora}. "
                f"Responda primeiro o chat pendente (lia/conversa.json), de forma curta e direta. "
                f"Pedidos: {pedidos}. Sem verificação da caixa e sem revisão do dia.")
    sug = ", ".join(p.get("sugestoes_lia_novas") or [])
    extra = f" Há sugestões novas da Lia: {sug}." if sug else ""
    return (f"Rodada rápida da vila, chamada pela página: o Prefeito está online. Agora é {hora}. Sem briefing. "
            f"Responda primeiro o chat pendente (otavio/conversa.json), de forma curta e direta, e faça a triagem "
            f"das tarefas novas.{extra}")


def _trabalhar(agente, depois_de_sync):
    if agente == "lia":
        _vez_do("lia", "Respondendo o Prefeito no chat", "Respondeu no chat")
    else:
        if not _vez_do("otavio", "Lendo seu pedido agora", "Respondeu e distribuiu os pedidos"):
            return
        p = _pendencias()
        if p.get("pedidos_lia_novos") or (p.get("chat_pendente") or {}).get("lia"):
            if _vez_do("lia", "Escrevendo o rascunho pedido pelo Otávio", "Escreveu os rascunhos pedidos"):
                p = _pendencias()
                if p.get("pedidos_lia_para_conferir"):
                    _vez_do("otavio", "Conferindo o rascunho da Lia", "Conferiu o rascunho da Lia")
    depois_de_sync()


def _laco(depois_de_sync):
    while True:
        with _cond:
            while not _fila:
                _cond.wait()
            agente = _fila.pop(0)
        try:
            _trabalhar(agente, depois_de_sync)
        except Exception as e:  # o servidor nunca cai por causa de um agente
            ultimo_erro.update(texto=str(e), em=agora_br())
            print("[ao vivo] erro:", e)


def iniciar(depois_de_sync):
    threading.Thread(target=_laco, args=(depois_de_sync,), daemon=True).start()


def pedir(agente):
    """Coloca o agente na fila (sem repetir quem já está esperando)."""
    if not disponivel():
        return False
    with _cond:
        if agente not in _fila:
            _fila.append(agente)
        _cond.notify()
    return True


def ocupado():
    return bool(trabalhando) or bool(_fila)


def status():
    return {"imediato": disponivel(), "trabalhando": dict(trabalhando), "fila": list(_fila),
            "erro": ultimo_erro if ultimo_erro["texto"] else None}


# ---------------------------------------------------------------- dados dos painéis

def _cabecalho(texto):
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n?(.*)$", texto, re.S)
    if not m:
        return {}, texto
    cab = {}
    for linha in m.group(1).splitlines():
        if ":" in linha:
            k, v = linha.split(":", 1)
            cab[k.strip()] = v.strip()
    return cab, m.group(2)


def _rascunhos():
    pasta = os.path.join(AGENTES, "lia", "rascunhos")
    itens = []
    if not os.path.isdir(pasta):
        return itens
    for nome in os.listdir(pasta):
        if not nome.endswith(".md"):
            continue
        try:
            with open(os.path.join(pasta, nome), encoding="utf-8") as f:
                texto = f.read()
        except OSError:
            continue
        cab, corpo = _cabecalho(texto)
        titulo = next((l[2:].strip() for l in corpo.splitlines() if l.startswith("# ")), nome[:-3])
        itens.append({"caminho": f"agentes/lia/rascunhos/{nome}", "tarefa": cab.get("tarefa", nome[:-3]),
                      "para": cab.get("para", ""), "canal": cab.get("canal", ""), "em": cab.get("em", ""),
                      "titulo": titulo})
    itens.sort(key=lambda x: x["em"], reverse=True)
    return itens[:20]


def _pendentes():
    try:
        with open(os.path.join(AGENTES, "lia", "respostas-pendentes.md"), encoding="utf-8") as f:
            linhas = f.read().splitlines()
    except OSError:
        return []
    itens = []
    for l in linhas:
        m = re.match(r"^\s*-\s*\*\*(.+?)\*\*\s*(?:\((.*?)\))?\s*:\s*(.*?)\s*(?:\(desde\s+([\d-]+)\))?\s*$", l)
        if m:
            itens.append({"nome": m.group(1), "canal": m.group(2) or "", "assunto": m.group(3), "desde": m.group(4) or ""})
    return itens


def _briefing():
    pasta = os.path.join(AGENTES, "otavio", "briefing")
    if not os.path.isdir(pasta):
        return None
    nomes = sorted(n for n in os.listdir(pasta) if re.match(r"\d{4}-\d{2}-\d{2}\.md$", n))
    if not nomes:
        return None
    n = nomes[-1]
    try:
        with open(os.path.join(pasta, n), encoding="utf-8") as f:
            texto = f.read()
    except OSError:
        return None
    return {"data": n[:-3], "caminho": f"agentes/otavio/briefing/{n}", "texto": texto[:3000]}


def painel():
    return {
        "tarefas": ler_json("otavio", "tarefas.json", padrao=[]) or [],
        "rascunhos": _rascunhos(),
        "pendentes": _pendentes(),
        "caixa": ler_json("lia", "caixa-resumo.json", padrao=None),
        "briefing": _briefing(),
        "estado": ler_json("estado.json", padrao={}) or {},
        "status": status(),
    }
