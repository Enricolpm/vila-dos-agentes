/*
  Mapa da Vila dos Agentes
  Coordenadas em pixels da imagem cenario/vila.jpg (2000 x 1116).
  A página converte tudo para porcentagem, então a vila escala em qualquer tela.
  Se a imagem for trocada por outra do MESMO enquadramento, nada aqui muda.
  Para conferir: abra index.html e aperte a tecla D (mostra áreas, portas e caminhos).
  As áreas dos edifícios são polígonos que seguem o contorno de cada construção.
*/
window.VILA_MAPA = {
  base: { w: 2000, h: 1116 },
  imagem: 'cenario/vila.jpg',

  areas: [
    {
      id: 'prefeitura', nome: 'Prefeitura', papel: 'Chefe de gabinete',
      icone: 'prefeitura', cor: '#c98b72',
      rotulo: [985, 50],
      area: [[997, 15], [1040, 82], [1045, 100], [1120, 138], [1128, 240], [1115, 252], [1112, 305], [1040, 318], [1040, 378], [948, 378], [948, 318], [840, 300], [836, 250], [840, 195], [865, 140], [955, 100], [953, 82]],
      porta: [993, 330], saida: [1000, 400],
      resumo: 'Centraliza tudo. Recebe o que você pede e chama o diretor certo.',
      faz: ['Recebe seus pedidos e distribui para os diretores', 'Monta a agenda e as prioridades do dia', 'Conduz as reuniões na praça', 'Acompanha metas e cobra o andamento']
    },
    {
      id: 'financeiro', nome: 'Financeiro', papel: 'Diretor financeiro',
      icone: 'financeiro', cor: '#8fae98',
      rotulo: [680, 95],
      area: [[681, 98], [712, 112], [745, 165], [770, 140], [794, 230], [786, 318], [722, 362], [640, 362], [574, 318], [562, 228], [596, 140], [617, 165], [650, 112]],
      porta: [675, 330], saida: [690, 400],
      resumo: 'Cuida das suas finanças pessoais e do orçamento.',
      faz: ['Organiza orçamento e contas do mês', 'Acompanha gastos por categoria', 'Lembra vencimentos', 'Prepara resumos para você decidir']
    },
    {
      id: 'comunicacao', nome: 'Comunicação', papel: 'Diretora de comunicação',
      icone: 'comunicacao', cor: '#8a9db0',
      rotulo: [1315, 138],
      area: [[1235, 140], [1377, 130], [1402, 130], [1426, 142], [1430, 258], [1412, 280], [1410, 330], [1345, 338], [1300, 338], [1250, 330], [1246, 358], [1208, 358], [1203, 290], [1205, 262], [1198, 212], [1235, 190]],
      porta: [1325, 325], saida: [1300, 398],
      resumo: 'Mensagens, e-mails e WhatsApp. Tudo sai como rascunho.',
      faz: ['Escreve rascunhos de e-mail e WhatsApp', 'Resume a caixa de entrada', 'Lembra respostas pendentes', 'Nunca envia nada sem o seu sim']
    },
    {
      id: 'mercado', nome: 'Mercado', papel: 'Diretor de compras',
      icone: 'mercado', cor: '#a7ae7d',
      rotulo: [450, 410],
      area: [[335, 413], [562, 413], [565, 458], [625, 545], [618, 625], [545, 648], [400, 648], [330, 625], [280, 612], [272, 565], [328, 462]],
      porta: [445, 640], saida: [430, 700],
      resumo: 'Listas de compras, comparação de preços e pedidos.',
      faz: ['Monta e mantém listas de compras', 'Compara preços e opções', 'Sugere o que repor', 'Nada é comprado sem o seu sim']
    },
    {
      id: 'viagens', nome: 'Viagens', papel: 'Diretora de viagens',
      icone: 'viagens', cor: '#d2b066',
      rotulo: [1480, 418],
      area: [[1462, 423], [1520, 470], [1555, 470], [1570, 440], [1600, 428], [1632, 438], [1652, 470], [1640, 520], [1612, 555], [1625, 600], [1620, 638], [1580, 640], [1560, 650], [1530, 645], [1495, 632], [1440, 632], [1385, 625], [1380, 575], [1362, 500]],
      porta: [1478, 640], saida: [1460, 700],
      extra: [[1750, 590], [1995, 590], [1995, 715], [1750, 715]],
      resumo: 'Roteiros, pesquisas de passagem e hospedagem.',
      faz: ['Monta roteiros dia a dia', 'Pesquisa passagens e hospedagem', 'Cria checklists de viagem', 'Lembra documentos e prazos']
    },
    {
      id: 'tempo', nome: 'Tempo e produtividade', papel: 'Diretor de produtividade',
      icone: 'tempo', cor: '#c59aa6',
      rotulo: [760, 668],
      area: [[668, 688], [692, 662], [735, 672], [765, 705], [800, 665], [852, 650], [864, 678], [800, 752], [860, 810], [840, 845], [800, 850], [802, 932], [778, 950], [700, 948], [672, 930], [675, 862], [688, 870], [708, 790], [670, 740]],
      porta: [765, 945], saida: [790, 1000],
      resumo: 'Agenda, blocos de foco, rotina e revisão da semana.',
      faz: ['Organiza a agenda e os blocos de foco', 'Faz a revisão semanal', 'Acompanha hábitos e rotina', 'Avisa quando o dia está cheio demais']
    },
    {
      id: 'redes', nome: 'Redes sociais', papel: 'Diretora de conteúdo',
      icone: 'redes', cor: '#a99bc0',
      rotulo: [1190, 680],
      area: [[1155, 700], [1200, 770], [1262, 768], [1265, 725], [1290, 662], [1322, 725], [1312, 770], [1308, 950], [1320, 1000], [1240, 1000], [1185, 1008], [1118, 1008], [1100, 1000], [1060, 998], [1060, 940], [1072, 920], [1063, 878], [1068, 785]],
      porta: [1140, 995], saida: [1180, 1060],
      resumo: 'Posts de LinkedIn e Instagram no Padrão Invés.',
      faz: ['Transforma pautas em posts e carrosséis', 'Mantém o calendário editorial', 'Revisa no tom da Invés', 'Nada é publicado sem o seu sim']
    },
    {
      id: 'pd', nome: 'Pesquisa e desenvolvimento', papel: 'Diretor de P&D',
      icone: 'pd', cor: '#7fa6a3',
      rotulo: [430, 728],
      area: [[335, 760], [432, 752], [445, 730], [505, 712], [540, 722], [530, 775], [565, 835], [562, 940], [480, 975], [425, 972], [350, 990], [305, 985], [288, 930], [285, 830]],
      porta: [375, 975], saida: [560, 1010],
      resumo: 'Pesquisa assuntos a fundo e desenvolve novas ferramentas.',
      faz: ['Pesquisas aprofundadas com fontes', 'Compara opções e resume', 'Cria novas ferramentas e automações', 'Testa antes de entregar']
    },
    {
      id: 'livre1', nome: 'Lote livre', livre: true, icone: 'livre', cor: '#b9b29a',
      rotulo: [385, 225],
      area: [[255, 230], [520, 230], [520, 395], [255, 395]],
      porta: [390, 320], saida: [395, 400],
      resumo: 'Espaço reservado para um novo diretor.'
    },
    {
      id: 'livre2', nome: 'Lote livre', livre: true, icone: 'livre', cor: '#b9b29a',
      rotulo: [1650, 88],
      area: [[1685, 80], [1712, 108], [1700, 160], [1712, 150], [1766, 222], [1756, 258], [1744, 322], [1658, 330], [1656, 342], [1620, 342], [1618, 330], [1560, 318], [1560, 262], [1538, 240], [1600, 140], [1648, 140], [1660, 112]],
      porta: [1640, 325], saida: [1700, 380],
      resumo: 'Casa pronta, esperando um novo diretor.'
    },
    {
      id: 'livre3', nome: 'Lote livre', livre: true, icone: 'livre', cor: '#b9b29a',
      rotulo: [1555, 815],
      area: [[1380, 820], [1730, 820], [1730, 1080], [1380, 1080]],
      porta: [1550, 940], saida: [1560, 1040],
      resumo: 'Espaço reservado para um novo diretor.'
    }
  ],

  // Pontos onde os personagens podem andar (para a próxima etapa).
  caminhos: {
    nos: {
      p_n: [1000, 435], p_ne: [1190, 475], p_l: [1250, 565], p_se: [1190, 690],
      p_s: [990, 720], p_so: [790, 690], p_o: [735, 565], p_no: [800, 470]
    },
    // Cada saída de casa se liga a um ponto da praça.
    ligacoes: {
      prefeitura: 'p_n', financeiro: 'p_no', comunicacao: 'p_ne', mercado: 'p_o',
      viagens: 'p_l', tempo: 'p_so', redes: 'p_se', pd: 'p_so',
      livre1: 'p_no', livre2: 'p_ne', livre3: 'p_se'
    },
    anel: ['p_n', 'p_ne', 'p_l', 'p_se', 'p_s', 'p_so', 'p_o', 'p_no']
  },

  // Chão que a máscara não mostra porque está escondido atrás de algo (dá para andar, mas fica oculto).
  chaoExtra: [
    [[693, 655], [670, 690], [767, 758], [776, 746]],     // trilha atrás da pá de cima, esquerda
    [[836, 645], [864, 662], [781, 756], [767, 750]],     // trilha atrás da pá de cima, direita
    [[776, 752], [840, 795], [783, 795], [770, 782]],     // gramado atrás da pá de baixo, direita (até o muro)
    [[778, 690], [840, 660], [852, 700], [838, 752], [800, 790], [794, 756]], // trilha entre as pás, à direita do capuz
    [[1255, 690], [1330, 690], [1330, 752], [1255, 752]], // trilha atrás da torre do ateliê
    [[1618, 416], [1660, 416], [1660, 452], [1618, 452]], // passagem junto ao poste, rumo ao lago (era um gargalo de 8 px)
    [[990, 446], [1010, 446], [1010, 486], [990, 486]],   // chão sob o poste das luzinhas, ao norte do chafariz
    [[940, 478], [1050, 478], [1100, 520], [1102, 600], [1070, 634], [920, 634], [892, 600], [893, 520]] // gramado e praça em volta do chafariz
  ],

  // Onde NUNCA se anda, mesmo que outra regra libere (vale antes de tudo).
  chaoBloqueio: [
    [[1061,568], [1059,578], [1052,588], [1041,596], [1026,603], [1010,607], [992,608], [974,607], [958,603], [943,596], [932,588], [925,578], [923,568], [925,558], [932,548], [943,540], [958,533], [974,529], [992,528], [1010,529], [1026,533], [1041,540], [1052,548], [1059,558]]  // bacia do chafariz (água e borda de pedra)
  ],

  // Partes do cenário que ficam NA FRENTE de quem passa atrás delas.
  // Cada uma é recortada da própria imagem e desenhada por cima do personagem
  // quando os pés dele estão acima da linha "base" (ou seja, mais ao fundo).
  frente: [
    {
      id: 'moinho', base: 945,
      polis: [
        [[693, 655], [670, 690], [767, 758], [776, 746]],                                        // pá de cima, esquerda
        [[836, 645], [864, 662], [781, 756], [767, 750]],                                        // pá de cima, direita
        [[776, 752], [862, 810], [836, 846], [770, 782]],                                        // pá de baixo, direita
        [[758, 758], [774, 768], [692, 872], [669, 850]],                                        // pá de baixo, esquerda
        [[700, 690], [735, 666], [778, 690], [796, 760], [803, 945], [673, 945], [676, 800], [679, 740]] // capuz e torre
      ]
    },
    {
      // chafariz: quem passa ao norte do centro da bacia fica atrás da taça e do jato
      id: 'chafariz', base: 575,
      polis: [
        [[1061,568], [1059,578], [1052,588], [1041,596], [1026,603], [1010,607], [992,608], [974,607], [958,603], [943,596], [932,588], [925,578], [923,568], [925,558], [932,548], [943,540], [958,533], [974,529], [992,528], [1010,529], [1026,533], [1041,540], [1052,548], [1059,558]],
        [[985, 482], [1005, 482], [1008, 500], [1022, 505], [1026, 520], [1016, 542], [969, 542], [961, 520], [966, 505], [982, 500]]
      ]
    },
    {
      // poste das luzinhas: fica no meio do chafariz, então quem passa ao norte dele está atrás
      id: 'poste-luzinhas', base: 575,
      polis: [
        [[995, 413], [1005, 413], [1005, 500], [995, 500]]
      ]
    }
    // os demais prédios entram sozinhos: a página recorta cada um pelo contorno de "areas" e pela máscara
  ]
};
