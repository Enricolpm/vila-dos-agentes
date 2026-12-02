/* Salas por dentro dos prédios. Coordenadas em pixels da imagem de cada sala.
   chao: onde os pés podem pisar; bloqueio: móveis no chão; frente: partes da imagem que passam
   na frente do personagem quando os pés dele estão acima da linha "base" (mais ao fundo). */
window.VILA_SALAS = {
  prefeitura: {
    nome: 'Prefeitura',
    // fundo: o desenho da sala sem as sobras dos móveis que viraram imagem própria (original: salas/prefeitura.webp)
    imagem: 'salas/prefeitura/fundo.png?v=4',
    base: { w: 1376, h: 768 },
    cor: '#c98b72',
    // altura do quadro do Prefeito (em px da imagem) na frente da sala; ao fundo ele fica menor
    altura: 270,
    profundidade: { fundo: 422, frente: 768, escalaFundo: 0.68 },
    velocidade: 185,
    entrada: [688, 715],

    chao: [
      [[478, 424], [1100, 424], [1175, 500], [1205, 545], [1210, 705], [1330, 708], [1376, 768],
       [0, 768], [0, 645], [100, 562], [190, 492], [320, 465], [326, 440], [478, 440]]
    ],
    bloqueio: [
      // mesa de reuniões e cadeiras
      [[505, 612], [510, 470], [540, 425], [560, 405], [820, 405], [845, 425], [878, 470], [884, 615], [760, 642], [640, 642]],
      // sua escrivaninha e poltrona (só o pedaço de chão embaixo delas; atrás da mesa dá para passar)
      [[150, 680], [170, 640], [510, 640], [512, 735], [315, 735], [305, 750], [150, 750]],
      // escrivaninha, cadeira e arquivo do Otávio
      [[935, 640], [1205, 630], [1320, 640], [1320, 708], [1165, 708], [1165, 752], [1025, 752], [1025, 708], [935, 708]],
      // vaso da planta
      [[1012, 426], [1092, 426], [1092, 460], [1012, 460]]
    ],
    frente: [
      // arquivo de gavetas ao lado da mesa do Otávio (a mesa virou imagem própria)
      { base: 712, poli: [[1205, 530], [1214, 498], [1306, 494], [1326, 520], [1326, 708], [1205, 708]] },
      { base: 458, poli: [[992, 272], [1112, 272], [1096, 462], [1008, 462]] }
    ],

    // móveis desenhados à parte (fundo removido), colocados por cima do desenho da sala:
    // x, y = canto de cima à esquerda; largura em px da sala; base = linha dos pés do móvel
    moveis: [
      { id: 'mesa-prefeito', imagem: 'salas/prefeitura/mesa-prefeito.png', x: 132, y: 458, largura: 392, base: 736 },
      { id: 'mesa-reunioes', imagem: 'salas/prefeitura/mesa-reunioes.png', x: 497, y: 336, largura: 388, base: 610 },
      { id: 'mesa-otavio', imagem: 'salas/prefeitura/mesa-otavio.png', x: 930, y: 522, largura: 300, base: 720 }
    ],

    // quem fica na sala
    moradores: [
      // o Otávio não fica parado aqui: ele acompanha o Prefeito por toda a vila
    ],

    // pontos onde o Enter faz algo (o mais perto, até 70 px)
    pontos: [
      { id: 'saida', pos: [688, 730], dica: 'sair: Praça', acao: 'sair' },
      { id: 'todo', pos: [330, 612], dica: 'abrir o To Do', acao: 'todo', info: 'todo' },
      { id: 'bandeja', pos: [545, 650], dica: 'ver a bandeja', acao: 'info', info: 'bandeja' },
      { id: 'porta-maquinas', pos: [1160, 515], dica: 'Sala de máquinas', acao: 'info', info: 'maquinas' }
    ],

    // áreas que acendem ao passar o mouse e abrem o detalhe ao clicar
    objetos: [
      { info: 'mapa', poli: [[325, 167], [498, 167], [498, 290], [325, 290]] },
      { info: 'quadro', poli: [[878, 167], [1060, 167], [1060, 290], [878, 290]] },
      { info: 'sino', poli: [[1118, 185], [1190, 185], [1190, 332], [1118, 332]] },
      { info: 'reuniao', poli: [[500, 470], [540, 340], [845, 340], [885, 470], [885, 615], [760, 640], [640, 640], [500, 615]] },
      { info: 'bandeja', poli: [[405, 526], [502, 526], [502, 592], [405, 592]] },
      { info: 'todo', acao: 'todo', poli: [[250, 488], [395, 488], [395, 580], [250, 580]] },
      { info: 'otavio-mesa', poli: [[940, 534], [1135, 534], [1135, 600], [940, 600]] },
      { info: 'maquinas', poli: [[1185, 272], [1280, 300], [1274, 522], [1185, 550]] },
      { info: 'saida', poli: [[585, 690], [794, 690], [794, 764], [585, 764]] }
    ],

    infos: {
      otavio: { nome: 'Otávio', papel: 'Sub-prefeito', icone: 'prefeitura', estado: 'Trabalhando: roda quando você pede "rode a vila"',
        resumo: 'Recebe tudo o que você pede e distribui para o diretor certo. Calmo, organizado e discreto.',
        faz: ['Prepara o briefing da manhã', 'Distribui seus pedidos para as casas', 'Cobra o andamento de cada pedido', 'Convoca reuniões quando o assunto envolve várias casas'] },
      todo: { nome: 'To Do', papel: 'Suas tarefas para o Otávio', icone: 'tarefas' },
      bandeja: { nome: 'Para o Prefeito', papel: 'Bandeja de aprovações', icone: 'prefeitura', estado: 'Vazia',
        resumo: 'Tudo o que espera o seu sim fica aqui: rascunhos para enviar, publicações, agendamentos com outras pessoas e mudanças nas regras da vila.' },
      mapa: { nome: 'Mapa da vila', papel: 'Quem está trabalhando', icone: 'prefeitura', estado: 'Em breve',
        resumo: 'Vai mostrar quais casas estão trabalhando agora e quais esperam por você.' },
      quadro: { nome: 'Quadro de tarefas', papel: 'Pedidos da vila', icone: 'prefeitura', estado: 'Em breve',
        resumo: 'Cada pedido vira um cartão com a cor da casa, nas colunas pedido, em andamento e pronto.' },
      sino: { nome: 'Sino da praça', papel: 'Reunião geral', icone: 'prefeitura', estado: 'Em breve',
        resumo: 'Tocar o sino chama os diretores para a mesa de reuniões quando o assunto envolve várias casas.' },
      reuniao: { nome: 'Mesa de reuniões', papel: '12 lugares', icone: 'prefeitura', estado: 'Em breve',
        resumo: 'Onde você e os diretores se encontram. A cadeira de almofada terracota, na cabeceira, é a sua.' },
      'otavio-mesa': { nome: 'Mesa do Otávio', papel: 'Gabinete', icone: 'prefeitura', estado: 'Em breve',
        resumo: 'O briefing da manhã fica na pasta em cima da mesa. Quando o Otávio está no telefone, ele está distribuindo um pedido.' },
      maquinas: { nome: 'Sala de máquinas', papel: 'Ada, gestora de recursos', icone: 'tempo', estado: 'Em construção',
        resumo: 'Por esta porta fica a sala da Ada: uso de tokens de cada agente, fichas dos agentes e o balcão de contratação.' },
      saida: { nome: 'Saída', papel: 'Voltar para a praça', icone: 'prefeitura', estado: '',
        resumo: 'Pise no tapete e aperte Enter para voltar para a vila.' }
    }
  },

  comunicacao: {
    nome: 'Comunicação',
    imagem: 'salas/comunicacao.webp',
    base: { w: 1376, h: 768 },
    cor: '#8a9db0',
    altura: 300,
    profundidade: { fundo: 445, frente: 768, escalaFundo: 0.82 },
    velocidade: 185,
    // você entra pela porta do fundo (a da rua) e o Otávio vem logo atrás
    entrada: [705, 492],
    entradaOtavio: [705, 452],
    dirEntrada: 'baixo',

    chao: [
      [[300, 445], [610, 445], [625, 440], [800, 440], [815, 445], [1060, 445], [1100, 480], [1140, 470],
       [1376, 700], [1376, 768], [0, 768], [0, 700], [50, 690]]
    ],
    bloqueio: [
      // mesa da Lia e cadeira
      [[300, 630], [290, 560], [350, 540], [420, 500], [570, 500], [575, 690], [355, 690]],
      // balcão de atendimento
      [[898, 505], [1060, 505], [1120, 560], [1120, 690], [962, 690]],
      // estante de pacotes
      [[0, 700], [0, 560], [300, 440], [310, 600], [180, 700]],
      // vaso da planta
      [[1060, 445], [1140, 445], [1140, 485], [1060, 485]]
    ],
    frente: [],
    moveis: [
      { id: 'estante', imagem: 'salas/comunicacao/estante.png', x: 48, y: 338, largura: 259, base: 640 },
      { id: 'mesa-lia', imagem: 'salas/comunicacao/mesa-lia.png', x: 263, y: 359, largura: 310, base: 688 },
      { id: 'balcao', imagem: 'salas/comunicacao/balcao.png', x: 894, y: 371, largura: 229, base: 690 }
    ],
    moradores: [
      // a Lia fica atrás do balcão; de vez em quando lê uma carta
      { id: 'lia', pos: [985, 488], raio: 30, info: 'mesa-lia' }
    ],

    pontos: [
      { id: 'saida', pos: [705, 470], dica: 'sair: Praça', acao: 'sair' },
      { id: 'escaninhos', pos: [440, 472], dica: 'ver os escaninhos', acao: 'info', info: 'gmail' },
      { id: 'varal', pos: [860, 470], dica: 'quem espera resposta', acao: 'info', info: 'varal' },
      { id: 'bandeja', pos: [1010, 712], dica: 'ver os rascunhos', acao: 'info', info: 'bandeja' },
      { id: 'mesa-lia', pos: [470, 715], dica: 'mesa da Lia', acao: 'info', info: 'mesa-lia' }
    ],

    objetos: [
      { info: 'gmail', poli: [[298, 170], [397, 170], [397, 298], [298, 298]] },
      { info: 'slack', poli: [[400, 170], [495, 170], [495, 298], [400, 298]] },
      { info: 'whatsapp', poli: [[500, 170], [592, 170], [592, 298], [500, 298]] },
      { info: 'varal', poli: [[800, 145], [940, 145], [940, 300], [800, 300]] },
      { info: 'bandeja', poli: [[978, 465], [1100, 465], [1100, 525], [978, 525]] },
      { info: 'mesa-lia', poli: [[350, 410], [575, 410], [575, 690], [350, 690]] },
      { info: 'mesa-lia', poli: [[935, 250], [1040, 250], [1040, 380], [935, 380]] },
      { info: 'mapa', poli: [[1172, 140], [1356, 150], [1340, 412], [1172, 385]] },
      { info: 'saida', poli: [[612, 142], [792, 142], [792, 490], [612, 490]] }
    ],

    infos: {
      gmail: { nome: 'E-mail', papel: 'Escaninho creme', icone: 'comunicacao', estado: 'Gmail ainda não conectado',
        resumo: 'Os envelopes creme são os e-mails não lidos. A Lia separa o que é urgente do que pode esperar e deixa os rascunhos de resposta na bandeja.' },
      slack: { nome: 'Slack da empresa', papel: 'Escaninho lavanda', icone: 'comunicacao', estado: 'Esperando o ok da TI e do compliance',
        resumo: 'Menções, mensagens diretas e conversas em que você foi citado. Só leitura: a Lia nunca responde nem reage no Slack.' },
      whatsapp: { nome: 'WhatsApp', papel: 'Escaninho verde-sálvia', icone: 'comunicacao', estado: 'Pela rotina do WhatsApp Web',
        resumo: 'O relatório do WhatsApp: clientes da Invés, BNI e indicações, e pessoal. Só leitura: nada é enviado, respondido ou apagado.' },
      varal: { nome: 'Esperando resposta', papel: 'Varal de cartões', icone: 'comunicacao', estado: 'Em breve',
        resumo: 'Cada cartão é alguém esperando uma resposta sua. A ampulheta mostra há quanto tempo.' },
      bandeja: { nome: 'Para o Prefeito', papel: 'Rascunhos para aprovar', icone: 'comunicacao', estado: 'Vazia',
        resumo: 'Os rascunhos de e-mail, Slack e WhatsApp esperam aqui. Nada sai do correio sem o seu sim, e o lacre só é quebrado por você.' },
      'mesa-lia': { nome: 'Lia', papel: 'Diretora de comunicação', icone: 'comunicacao', conversar: 'lia', estado: 'Trabalhando: escreve rascunhos a pedido do Otávio',
        resumo: 'Diplomática, atenta ao tom e rápida. Sabe escrever do jeito certo para cada pessoa.',
        faz: ['Resumo diário do que chegou nos três canais', 'Rascunhos de e-mail, Slack e WhatsApp', 'Respostas difíceis: cobrança, recusa, pedido de desculpas', 'Lista de quem espera resposta'] },
      mapa: { nome: 'Mapa da vila', papel: 'Quem está trabalhando', icone: 'comunicacao', estado: 'Em breve',
        resumo: 'Vai mostrar quais casas estão trabalhando agora e quais esperam por você.' },
      saida: { nome: 'Saída', papel: 'Voltar para a praça', icone: 'comunicacao', estado: '',
        resumo: 'Pare no tapete da porta e aperte Enter para voltar para a vila.' }
    }
  }
};
