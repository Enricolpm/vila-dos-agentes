/*
  Personagens da vila.
  Cada um tem uma folha de caminhada (3 colunas x 5 linhas, sem fundo) e 5 rostos.
  Linhas da folha: 0 baixo, 1 cima, 2 direita, 3 esquerda, 4 aceno (só a coluna 0).
  "altura" é a altura do personagem em pixels da imagem do cenário (2000 x 1116).
*/
window.VILA_PERSONAGENS = {
  prefeito: {
    nome: 'Prefeito',
    folha: 'personagens/enrico/caminhada.png?v=4',
    colunas: 3, linhas: 5,
    quadro: [200, 250],
    altura: 60,               // altura do quadro; o Prefeito ocupa 96% dele
    velocidade: 150,          // pixels do cenário por segundo
    inicio: [1000, 440],      // em frente à Prefeitura
    direcoes: { baixo: 0, cima: 1, direita: 2, esquerda: 3 },
    andar: [0, 1, 2, 1],      // passo, pernas juntas, outro passo, pernas juntas
    parado: [0, 1],           // [linha, coluna]: de frente, pernas juntas
    aceno: [4, 0],
    aprovar: [4, 1],          // com o carimbo (para quando você aprova um rascunho)
    pensando: [4, 2],         // mão no queixo: aparece depois de um tempo parado
    rostos: {
      neutro: 'personagens/enrico/expressoes/neutro.png?v=3',
      feliz: 'personagens/enrico/expressoes/feliz.png?v=3',
      surpreso: 'personagens/enrico/expressoes/surpreso.png?v=3',
      pensativo: 'personagens/enrico/expressoes/pensativo.png?v=3',
      preocupado: 'personagens/enrico/expressoes/preocupado.png?v=3'
    }
  },
  otavio: {
    nome: 'Otávio',
    folha: 'personagens/otavio/caminhada.png?v=4',
    colunas: 3, linhas: 5,
    quadro: [200, 250],       // um pouco mais baixo que o Prefeito com a mesma altura de quadro
    direcoes: { baixo: 0, cima: 1, direita: 2, esquerda: 3 },
    andar: [0, 1, 2, 1],
    parado: [0, 1],
    aceno: [4, 0],
    telefone: [[4, 1], [4, 2]], // falando, ouvindo
    rostos: {
      neutro: 'personagens/otavio/expressoes/neutro.png?v=1',
      feliz: 'personagens/otavio/expressoes/feliz.png?v=1',
      surpreso: 'personagens/otavio/expressoes/surpreso.png?v=1',
      pensativo: 'personagens/otavio/expressoes/pensativo.png?v=1',
      preocupado: 'personagens/otavio/expressoes/preocupado.png?v=1'
    }
  },
  lia: {
    nome: 'Lia',
    folha: 'personagens/lia/caminhada.png',
    colunas: 3, linhas: 5,
    quadro: [200, 250],
    direcoes: { baixo: 0, cima: 1, direita: 2, esquerda: 3 },
    andar: [0, 1, 2, 1],
    parado: [0, 1],
    aceno: [4, 0],
    entregar: [4, 1],
    ocupado: [[4, 2]],         // lendo uma carta
    // por enquanto só o rosto neutro (tirado do modelo 3D escolhido); as outras expressões vêm da folha B
    rostos: { neutro: 'personagens/lia/expressoes/neutro.png?v=1' }
  }
};
