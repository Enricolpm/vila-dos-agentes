# Folhas padrão dos personagens (Nano Banana)

Cada personagem tem duas folhas, sempre no mesmo formato:

- **Folha A, caminhada:** o boneco que anda no mapa (estilo cartoon, cabeça grande).
- **Folha B, expressões:** 5 rostos para o painel lateral e os balões de fala (estilo 3D).

## Como usar

1. Abra uma **conversa nova** no Nano Banana para cada personagem.
2. Anexe a referência:
   - **Você (Prefeito):** as suas imagens de rascunho (`enrico/rascunhos`).
   - **Os outros:** as folhas aprovadas do Prefeito (A para a folha A e B para a folha B). Elas servem só como referência de estilo.
3. Cole o **Prompt A** com a ficha do personagem no lugar de `[FICHA]`. Ajuste até ficar bom.
4. **Na mesma conversa**, cole o **Prompt B** com a mesma ficha, para o rosto continuar igual.
5. Salve as duas em `personagens/<nome>/` como `caminhada.png` e `expressoes.png` e me avise. Eu recorto, tiro o fundo e alinho.

Se a grade sair um pouco torta, tudo bem: eu corrijo no recorte. O que precisa estar certo é o personagem, as direções e o fundo magenta.

---

## Prompt 0: protótipos de design (antes das folhas)

Use quando o visual do personagem ainda não está decidido. Ele gera 3 versões lado a lado para você escolher, e a escolhida vira a referência das folhas A e B (anexe-a junto com a do Prefeito).

Anexe `referencias/estilo-prefeito.png`. Troque `[FICHA]` pela ficha e `[VERSÃO 1/2/3]` pelas variações do personagem.

```
A imagem anexada é a referência de ESTILO e de ESCALA: em cima, o personagem como ele aparece andando no mapa do jogo (cartoon com volume suave, cabeça grande, corpo com cerca de 3,5 cabeças de altura, contorno discreto, cores suaves); embaixo, o rosto dele em close no estilo de animação 3D da Pixar. NÃO copie o rosto, o cabelo, a barba nem a roupa dele: é um personagem diferente, que mora na mesma vila e precisa parecer do mesmo jogo.

PERSONAGEM: [FICHA]

Crie uma folha de conceito com 3 versões diferentes desse personagem, para eu escolher uma. Imagem horizontal 3:2, dividida em 3 colunas iguais, uma versão por coluna:
- em cima, o rosto em close (cabeça, pescoço e começo dos ombros), de frente, sorriso leve, no estilo 3D da Pixar igual ao de baixo da referência;
- embaixo, o corpo inteiro, de frente, parado com as pernas juntas e os braços relaxados, no estilo cartoon do mapa igual ao de cima da referência, com a mesma altura e a mesma proporção de cabeça e corpo do personagem anexado.

Os três rostos e os três corpos têm o mesmo tamanho e ficam alinhados na mesma altura. O close e o corpo de cada coluna são claramente a mesma pessoa.

As 3 versões seguem a ficha, mas mudam a silhueta e o jeito para eu ver opções bem diferentes:
1) [VERSÃO 1]
2) [VERSÃO 2]
3) [VERSÃO 3]

Paleta suave e um pouco dessaturada, que combine com uma vila aconchegante. Luz suave e quente vinda de cima, sem reflexo da cor do fundo na pele ou na roupa.
Fundo creme claro chapado (#F3EEE3), uniforme. Sem sombra no chão, sem linhas divisórias, sem texto, sem números e sem marca d'água.
```

Depois de escolher, se quiser ajustar só uma versão, na mesma conversa: "Gere de novo só a versão [1/2/3], do mesmo jeito, mudando [o que quiser]: rosto em close em cima e corpo inteiro embaixo, mesmo estilo e mesmo fundo."

### Versões do Otávio

1. Clássico, igual à ficha: corpo médio e postura bem reta; cabelo castanho penteado para o lado com risca; óculos redondos de armação fina dourada; colete terracota abotoado; corrente do relógio de bolso aparecendo; prancheta junto ao peito.
2. Moderno e leve: mais alto e magro; cabelo castanho com um leve volume penteado para trás; óculos redondos de armação grossa caramelo; colete terracota aberto e mangas da camisa creme dobradas até o cotovelo; prancheta embaixo do braço; sorriso mais aberto.
3. Formal de gabinete: mais baixo e um pouco robusto, rosto redondo e simpático; cabelo castanho curto bem alinhado; óculos redondos pequenos; paletó curto terracota por cima do colete, com o relógio de bolso no bolsinho; segura a prancheta com as duas mãos na frente do corpo.

## Prompt A: folha de caminhada

Para o Prefeito, troque a primeira linha por: "Use o personagem da imagem anexada, com o mesmo rosto, cabelo, barba, óculos e roupa, no mesmo estilo de desenho da folha de caminhada."

```
A imagem anexada é a referência de ESTILO: copie o tipo de desenho (cartoon com volume suave, cabeça grande, corpo com cerca de 3,5 cabeças de altura, contorno discreto, cores suaves), mas NÃO copie o rosto nem a roupa. O personagem é este:

[FICHA]

Crie uma folha de sprites para jogo 2D, imagem vertical no formato 2:3, numa grade exata de 3 colunas por 5 linhas. Todas as células do mesmo tamanho, com o personagem centralizado e de corpo inteiro, sem nada cortado.

Regras para todos os quadros:
- mesmo tamanho e mesma escala do personagem em todas as células;
- os pés sempre na mesma altura dentro da célula, perto da borda de baixo;
- nenhum quadro repetido: cada um dos 13 quadros é uma pose diferente;
- câmera levemente de cima, cerca de 30 graus, como num jogo visto de cima;
- luz suave e quente vinda de cima;
- o objeto que ele carrega fica sempre na mão esquerda;
- fundo magenta chapado (#FF00FF), uniforme, sem degradê;
- sem sombra no chão, sem linhas, sem grade desenhada, sem texto e sem números.

Nas 4 primeiras linhas, os 3 quadros são sempre, nesta ordem: (1) passo com o pé ESQUERDO à frente, (2) pernas juntas, no meio do passo, (3) passo com o pé DIREITO à frente. Os quadros 1 e 3 usam pés diferentes.

Linha 1, PARA BAIXO: andando reto em direção à câmera, totalmente de frente, peito e rosto virados para a câmera.
Linha 2, PARA CIMA: andando reto para longe da câmera, totalmente de costas. Só aparecem a nuca, o cabelo de trás e as costas; o rosto e os óculos NÃO aparecem. Ombros retos e paralelos à borda da imagem, sem girar o tronco nem a cabeça para o lado, nada na diagonal.
Linha 3, PARA A DIREITA: de perfil completo, o corpo inteiro (cabeça, peito, braços, pernas e pontas dos pés) virado para a borda DIREITA da imagem.
Linha 4, PARA A ESQUERDA: exatamente a linha 3 espelhada horizontalmente. O corpo inteiro, e não só a cabeça, virado para a borda ESQUERDA da imagem: rosto, peito, braços, joelhos e pontas dos pés apontando para a esquerda.
Linha 5: um único quadro, na coluna do meio: de frente, acenando com a mão direita levantada acima da cabeça. As outras duas células da linha 5 ficam vazias, só com o fundo magenta.
```

Se uma linha sair errada, use as correções abaixo em vez de gerar tudo de novo.

### Correção: linha para a esquerda (erro comum: corpo para a direita e só a cabeça virada)

Na mesma conversa, com a folha gerada:

```
Mantenha a imagem exatamente igual, com as mesmas linhas, posições, tamanhos e fundo. Refaça SOMENTE a linha 4: ela deve ser a linha 3 espelhada horizontalmente, quadro por quadro. Hoje o corpo da linha 4 anda para a direita e só a cabeça olha para a esquerda; está errado. Na nova linha 4, o corpo inteiro anda para a ESQUERDA: rosto, peito, braços, joelhos e pontas dos tênis apontando para a borda esquerda da imagem, como num espelho da linha 3.
```

### Correção: só a linha de costas

Na mesma conversa, com a folha gerada:

```
Mantenha a imagem exatamente igual, com as mesmas linhas, posições, tamanhos e fundo. Refaça SOMENTE a linha 2: o personagem andando reto para longe da câmera, totalmente de costas, ombros retos e paralelos à borda da imagem. Só aparecem a nuca, o cabelo de trás e as costas: sem rosto, sem óculos, sem girar a cabeça ou o tronco. 3 quadros: passo com o pé esquerdo, pernas juntas, passo com o pé direito.
```

## Prompt B: folha de expressões (estilo Pixar)

Junta o nosso formato com o modelo de "model sheet" estilo Pixar. Troque `[FICHA]` pela ficha e `[TRAÇOS FIXOS]` pela linha de traços fixos do personagem.

Para o Prefeito, troque a linha REFERÊNCIA por: "REFERÊNCIA: use o personagem das imagens anexadas, com o mesmo rosto, cabelo, barba e óculos."

```
Folha de expressões de personagem no estilo de animação 3D da Pixar, render 3D de alta qualidade, sobre fundo magenta chapado.

REFERÊNCIA: a imagem anexada mostra o ESTILO de render desejado; NÃO copie o rosto nem a roupa dela. O personagem é o mesmo da folha de caminhada desta conversa.

PERSONAGEM: [FICHA] Proporções estilizadas de animação de cinema: cabeça levemente grande, olhos grandes e expressivos com brilho, pele macia, traços simpáticos e acolhedores.

Monte a imagem em formato 16:9 com exatamente uma linha e nada mais: cinco retratos de cabeça, pescoço e começo dos ombros (mostrando a gola da roupa) do mesmo personagem, igualmente espaçados, todos exatamente do mesmo tamanho, todos de frente, com o queixo na mesma linha horizontal. Da esquerda para a direita:
1) NEUTRO: olhar tranquilo e atento, sobrancelhas relaxadas, sorriso leve de boca fechada.
2) MUITO FELIZ: olhos apertados de alegria, bochechas levantadas, sorriso enorme e aberto mostrando os dentes.
3) SURPRESO: olhos muito grandes e redondos, sobrancelhas lá em cima, boca num pequeno "o".
4) PENSATIVO: olhos voltados para cima e para o lado, uma sobrancelha arqueada, boca fechada puxada para um lado.
5) PREOCUPADO: olhar um pouco para baixo, sobrancelhas franzidas e erguidas no meio, boca numa linha reta e tensa, sem chorar.

REGRA ABSOLUTA: [TRAÇOS FIXOS] aparecem exatamente iguais nos cinco rostos. Só a emoção dos olhos, das sobrancelhas e da boca muda de um rosto para o outro. A cabeça não gira e não inclina.

Luz de estúdio suave e uniforme, de três pontos, detalhes nítidos. A luz não pega a cor do fundo: nenhum reflexo rosa na pele, no cabelo ou na roupa.
Fundo magenta chapado (#FF00FF), uniforme, sem degradê e sem sombras. Nada mais na imagem: sem mãos, sem objetos soltos, sem outros personagens, sem texto, sem legendas e sem marca d'água.
```

Depois de aprovada, essa folha vira a referência oficial do rosto do personagem. Anexe-a em qualquer pedido futuro com ele (pose nova, cena, retrato) para o rosto não mudar entre as imagens.

O que cada expressão vai indicar na vila:

| Expressão | Quando aparece |
|---|---|
| Neutro | Padrão: parado, falando normalmente |
| Muito feliz | Concluiu uma tarefa, boa notícia |
| Surpreso | Chegou algo novo ou inesperado |
| Pensativo | Trabalhando, pesquisando |
| Preocupado | Precisa de você, prazo ou alerta |

---

## Fichas

Cole a ficha inteira no lugar de `[FICHA]` e a linha de traços fixos no lugar de `[TRAÇOS FIXOS]` (só no prompt B). A roupa de cada um leva a cor do telhado da sua casa.

**Prefeito (você)**
```
Homem adulto, cabelo castanho curto com topete leve, barba curta castanha, óculos redondos de armação tartaruga, suéter grafite escuro com a barra branca da camiseta aparecendo, calça jeans escura e tênis cinza. Mãos livres.
```

Traços fixos: Os óculos redondos de armação tartaruga, a barba curta castanha, o topete leve e a gola do suéter grafite com a gola branca da camiseta.

**Otávio, sub-prefeito (Prefeitura)**: design escolhido em 2026-11-30 (versão 3 dos protótipos, corpo inteiro; ver `otavio/conceito.png` e `otavio/prompts.md`)
```
Homem de uns 40 anos, baixo e robusto, com barriga arredondada e rosto redondo e simpático; cabelo castanho curto penteado para o lado, com as têmporas grisalhas; barba feita; óculos ovais pequenos de armação fina prateada; paletó terracota sobre colete terracota e camisa creme; gravata-borboleta verde-sálvia; calça caqui; sapatos marrons; relógio de bolso dourado preso no paletó, com a corrente no colete. Carrega uma prancheta de madeira na mão direita. Só nas poses de telefone, segura um fone de telefone antigo creme na mão esquerda.
```

Traços fixos: Os óculos ovais de armação fina prateada, as têmporas grisalhas, o rosto redondo sem barba, o colarinho creme e a gravata-borboleta verde-sálvia.

**Ada, gestora de recursos (Prefeitura)**
```
Mulher de uns 30 anos, cabelo escuro preso num coque com um lápis atravessado, óculos de aro fino, avental de oficina terracota claro sobre camisa creme, calça escura, botinas, cinto de ferramentas com uma pequena engrenagem de latão. Carrega um medidor de ponteiro de latão.
```

Traços fixos: O coque com o lápis atravessado, os óculos de aro fino, o colarinho creme e as alças do avental terracota.

**Kim, diretor financeiro (Financeiro)**
```
Homem de ascendência leste-asiática, de uns 50 anos, cabelo preto curto com fios grisalhos nas têmporas, óculos de aro fino, cardigã verde-sálvia sobre camisa creme, calça cinza, sapatos escuros, um lápis no bolso. Carrega um livro-caixa de capa de couro debaixo do braço.
```

Traços fixos: Os óculos de aro fino, o cabelo preto curto com as têmporas grisalhas, o colarinho creme e a gola do cardigã verde-sálvia.

**Lia, diretora de comunicação (Comunicação)**
```
Mulher de uns 48 anos, cabelo cacheado preso com alguns fios grisalhos, sorriso acolhedor, boina azul-acinzentada de carteira, colete da mesma cor sobre blusa creme, saia midi escura, sapatos baixos, bolsa de carteiro cruzada no peito. Carrega um envelope.
```

Traços fixos: A boina azul-acinzentada, os cachos presos com fios grisalhos, a gola do colete azul-acinzentado e a alça da bolsa cruzando o peito.

**Nico, diretor de compras (Mercado)**
```
Homem de uns 35 anos, sorriso largo, barba curta bem aparada, avental listrado creme e verde-oliva sobre camiseta clara, calça jeans, tênis de lona, lápis atrás da orelha. Carrega um caixote de frutas.
```

Traços fixos: A barba curta bem aparada, o lápis atrás da orelha e as alças do avental listrado creme e verde-oliva.

**Marina, diretora de viagens (Viagens)**
```
Mulher de uns 35 anos, chapéu de aba curta, lenço mostarda no pescoço, jaqueta de lona cor areia, calça cargo, botas de caminhada, mochila pequena nas costas. Carrega um mapa dobrado.
```

Traços fixos: O chapéu de aba curta, o lenço mostarda no pescoço e a gola da jaqueta de lona cor areia.

**Tom, diretor de produtividade (Tempo e produtividade)**
```
Homem de uns 65 anos, barba branca curta, rugas de quem sorri muito, chapéu de palha, camisa rosa antigo com as mangas dobradas, avental de moleiro, calça marrom, botas, uma pequena ampulheta presa no cinto. Mãos livres.
```

Traços fixos: O chapéu de palha, a barba branca curta, as rugas de sorriso e a gola da camisa rosa antigo.

**Jim, diretora de conteúdo (Redes sociais)**
```
Jovem japonesa de 21 anos, cabelo liso na altura do queixo com franja e uma mecha lavanda, fones de ouvido sem fio no pescoço, jaqueta tech lavanda com detalhes refletivos, calça preta larga, tênis brancos robustos, smartwatch. Carrega um tablet com caneta digital.
```

Traços fixos: A franja com a mecha lavanda, os fones de ouvido sem fio no pescoço e a gola da jaqueta tech lavanda.

**Leo, diretor de P&D (Pesquisa e desenvolvimento)**
```
Homem de uns 35 anos, cabelo castanho ondulado na altura dos ombros, barba castanha cheia, gorro de artesão renascentista, túnica de linho com detalhes cor de cobre, avental de couro, calça escura, botas de couro, uma pena atrás da orelha. Carrega um caderno de esboços.
```

Traços fixos: O gorro renascentista, o cabelo ondulado na altura dos ombros, a barba castanha cheia, a pena atrás da orelha e a gola da túnica de linho.

Os ajudantes (Tito, Chip, Bia, Juca, Zeca, Duda, Lulu, Teca, Faísca) ficam para depois. Vão ser menores, com colete amarelo, e só precisam da folha A.

### Versões da Lia (para o Prompt 0)

1. Carteira clássica: corpo médio, postura animada; cachos presos num coque baixo com fios grisalhos soltos; boina azul-acinzentada; colete abotoado; bolsa de carteiro de couro cruzada; envelope junto ao peito.
2. Moderna e prática: mais alta e magra; cachos presos num rabo alto; boina inclinada para o lado; colete aberto com mangas da blusa dobradas; bolsa de lona azul-acinzentada; envelope na mão, como quem acabou de receber.
3. Acolhedora: mais baixa e arredondada, rosto redondo e risonho; cachos volumosos presos com um lenço creme; óculos pequenos de meia-lua pendurados numa correntinha; colete de tricô azul-acinzentado; bolsa de couro gasta; segura um maço de envelopes com as duas mãos.
