"""Diz se a vila tem trabalho para os agentes, sem gastar uma rodada à toa.

Uso: python pendencias.py
Imprime um JSON com o que está pendente e "trabalho": true/false.
Também diz se falta o briefing de hoje (dias úteis, a partir das 7h)
e a revisão do dia (a partir das 20h). O briefing só sai de manhã (7h às 12h).
"""
import json
import os
import re
from datetime import datetime, timedelta, timezone

RAIZ = os.path.dirname(os.path.abspath(__file__))
BR = timezone(timedelta(hours=-3))


def ler_json(*partes):
    try:
        with open(os.path.join(RAIZ, *partes), encoding="utf-8") as f:
            d = json.load(f)
        return d if isinstance(d, list) else []
    except (FileNotFoundError, json.JSONDecodeError):
        return []


def situacao_pedido(caminho):
    try:
        with open(caminho, encoding="utf-8") as f:
            m = re.search(r"^situacao:\s*(\S+)", f.read(), re.M)
        return m.group(1) if m else "nova"
    except OSError:
        return None


agora = datetime.now(BR)
hoje = agora.strftime("%Y-%m-%d")
tarefas = ler_json("otavio", "tarefas.json")
abertas = [t for t in tarefas if t.get("status") != "feita"]

novas = [t["id"] for t in abertas if (t.get("situacao") or "nova") == "nova"]
chat = {q: sum(1 for m in ler_json(q, "conversa.json") if m.get("de") == "prefeito" and m.get("respondida") is False)
        for q in ("otavio", "lia")}

pasta = os.path.join(RAIZ, "lia", "pedidos")
pedidos_novos, pedidos_feitos = [], []
if os.path.isdir(pasta):
    for nome in os.listdir(pasta):
        if not nome.endswith(".md"):
            continue
        s = situacao_pedido(os.path.join(pasta, nome))
        tid = nome[:-3]
        if s == "nova":
            pedidos_novos.append(tid)
        elif s == "feita":
            t = next((x for x in tarefas if x.get("id") == tid), None)
            if t and t.get("situacao") == "encaminhada":
                pedidos_feitos.append(tid)   # a Lia terminou e o Otávio ainda não conferiu

sugestoes = [s.get("id") for s in ler_json("lia", "sugestoes-para-otavio.json") if s.get("situacao") == "nova"]

caixa = {}
try:
    with open(os.path.join(RAIZ, "lia", "caixa-estado.json"), encoding="utf-8") as f:
        caixa = json.load(f)
except (FileNotFoundError, json.JSONDecodeError):
    pass
caixa = caixa if isinstance(caixa, dict) else {}

util = agora.weekday() < 5
briefing = util and 7 <= agora.hour < 12 and not os.path.exists(os.path.join(RAIZ, "otavio", "briefing", f"{hoje}.md"))
revisao = agora.hour >= 20 and not os.path.exists(os.path.join(RAIZ, "revisoes", f"{hoje}.md"))

res = {
    "agora": agora.isoformat(timespec="seconds"),
    "tarefas_novas": novas,
    "chat_pendente": chat,
    "pedidos_lia_novos": sorted(pedidos_novos),
    "pedidos_lia_para_conferir": sorted(pedidos_feitos),
    "briefing_de_hoje": briefing,
    "revisao_do_dia": revisao,
    "sugestoes_lia_novas": sugestoes,
    "caixa_ultima_verificacao": {"gmail": caixa.get("gmail"), "slack": caixa.get("slack")},
}
res["trabalho"] = bool(novas or any(chat.values()) or pedidos_novos or pedidos_feitos or briefing or revisao or sugestoes)
print(json.dumps(res, ensure_ascii=False, indent=2))
