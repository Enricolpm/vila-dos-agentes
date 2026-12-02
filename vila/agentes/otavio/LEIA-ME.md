# Otávio, chefe de gabinete

O Otávio mora na Prefeitura. Ele recebe tudo o que o senhor pede e decide quem faz.

## O que ele faz

- Lê o To Do e o chat da Prefeitura.
- Encaminha para a Lia o que é texto: e-mail, WhatsApp, LinkedIn de texto, respostas difíceis.
- Faz ele mesmo o que é de casa sem diretor e é seguro: organizar, resumir, planejar, listar, lembrar.
- Confere os rascunhos da Lia e avisa quando estão prontos.
- Prepara o briefing da manhã quando o senhor pede.
- Quando tem dúvida, pergunta (no chat ou na tarefa, como "esperando o Prefeito").

Ele nunca envia, publica, paga, compra, reserva, agenda com outras pessoas nem recomenda investimento.
Tudo que sai da vila espera o seu sim.

## Onde ficam os arquivos

Pasta: `vila\agentes\otavio\`

- `tarefas.json`: o To Do (a página escreve; o Otávio só preenche situação, responsável e andamento).
- `conversa.json`: o chat com o Otávio.
- `entregas\`: o que o Otávio fez para casas que ainda não têm diretor.
- `briefing\`: um briefing por dia (`AAAA-MM-DD.md`).
- `anotacoes.md`: o que o Otávio lembra das suas decisões e preferências.

Pedidos para a Lia: `vila\agentes\lia\pedidos\`. Rascunhos dela: `vila\agentes\lia\rascunhos\`.

A definição do agente fica em `.claude\agents\otavio.md`.

## Como rodar

Peça na conversa: **"rode a vila"**.
Para ter o briefing junto: **"rode a vila com o briefing"**.

A rodada vai assim: Otávio, depois Lia (se houver pedido para ela), depois Otávio de novo para conferir.
