# Lia: protótipos de design

Conversa nova no Nano Banana. Anexe `personagens/referencias/estilo-vila.png`.

```
A imagem anexada é a referência de ESTILO e de ESCALA dos personagens de um jogo: em cima, dois moradores da mesma vila como aparecem andando no mapa (cartoon com volume suave, cabeça grande, corpo com cerca de 3,5 cabeças de altura, contorno discreto, cores suaves); embaixo, o rosto de um deles em close no estilo de animação 3D da Pixar. NÃO copie o rosto, o cabelo nem a roupa de nenhum deles: é uma personagem nova, que mora na mesma vila e precisa parecer do mesmo jogo.

PERSONAGEM: a Lia, diretora de comunicação e carteira da vila. Mulher de uns 48 anos, cabelo cacheado castanho-escuro preso, com alguns fios grisalhos, sorriso acolhedor, boina azul-acinzentada de carteira, colete da mesma cor sobre blusa creme, saia midi escura, sapatos baixos, bolsa de carteiro cruzada no peito. Carrega um envelope. Personalidade: diplomática, atenta ao tom das pessoas, rápida e simpática.

Crie uma folha de conceito com 3 versões diferentes dessa personagem, para eu escolher uma. Imagem horizontal 3:2, dividida em 3 colunas iguais, uma versão por coluna:
- em cima, o rosto em close (cabeça, pescoço e começo dos ombros), de frente, sorriso leve, render 3D no estilo da Pixar, igual ao de baixo da referência: volume, pele macia, cabelo com mechas, luz de estúdio suave; NÃO é desenho 2D com contorno;
- embaixo, o corpo inteiro, de frente, parada com as pernas juntas e os braços relaxados, no estilo cartoon do mapa, igual ao de cima da referência, com a mesma proporção de cabeça e corpo dos personagens anexados e um pouco mais baixa que o homem de suéter.

Os três rostos e os três corpos têm o mesmo tamanho e ficam alinhados na mesma altura. O close e o corpo de cada coluna são claramente a mesma pessoa. O envelope fica sempre na mão esquerda dela (do lado direito da imagem).

As 3 versões seguem a ficha, mas mudam a silhueta e o jeito para eu ver opções bem diferentes:
1) Carteira clássica: corpo médio, postura animada; cachos presos num coque baixo com fios grisalhos soltos; boina reta; colete abotoado; bolsa de carteiro de couro marrom; envelope junto ao peito.
2) Moderna e prática: mais alta e magra; cachos presos num rabo alto; boina inclinada para o lado; colete aberto e mangas da blusa dobradas até o cotovelo; bolsa de lona azul-acinzentada; envelope na mão, como quem acabou de receber.
3) Acolhedora: mais baixa e arredondada, rosto redondo e risonho; cachos volumosos presos com um lenço creme; óculos pequenos de meia-lua pendurados numa correntinha no pescoço; colete de tricô azul-acinzentado; bolsa de couro gasta; segura um maço de envelopes amarrado com barbante.

Paleta suave e um pouco dessaturada, que combine com uma vila aconchegante: azul-acinzentado, creme, marrom de couro e um toque de vermelho no lacre do envelope. Luz suave e quente, sem reflexo da cor do fundo na pele ou na roupa.
Fundo creme claro chapado (#F3EEE3), uniforme. Sem sombra no chão, sem linhas divisórias, sem texto, sem números e sem marca d'água.
```

Para ajustar uma versão, na mesma conversa: "Gere de novo só a versão [1/2/3], do mesmo jeito, mudando [o que quiser]: rosto em close em cima e corpo inteiro embaixo, mesmo estilo e mesmo fundo."

## Folha A (caminhada) a partir da versão 1

Design escolhido: versão 1 (`prototipos.webp`), com o rosto do ajuste (`rosto.png`). Conversa nova. Anexe nesta ordem:
1. `personagens/lia/rosto.png` (o rosto);
2. `personagens/lia/prototipos.webp` (a roupa: versão 1, a da esquerda);
3. `personagens/referencias/grade-caminhada-v3.png` (grade, câmera, poses e proporção).

```
Anexei três imagens.

IMAGEM 1 é o rosto da Lia: copie exatamente o rosto, a idade (uns 48 anos), os cachos castanho-escuros com fios grisalhos presos num coque baixo e a boina azul-acinzentada reta.

IMAGEM 2 tem três versões dela; use SOMENTE a da ESQUERDA para a roupa: colete azul-acinzentado abotoado, blusa creme de mangas compridas, saia midi azul-marinho escura, sapatos baixos pretos, bolsa de carteiro de couro marrom com a alça cruzada no peito, e um envelope creme com lacre vermelho.

IMAGEM 3 é a folha de caminhada de outro morador da mesma vila. Use-a como modelo de GRADE, CÂMERA, POSES e PROPORÇÃO: a mesma grade de 3 colunas por 5 linhas, o mesmo enquadramento de corpo inteiro, o mesmo ângulo, o mesmo tipo de passo em cada quadro e o mesmo estilo de desenho (cartoon com volume suave e sombreado macio). A Lia tem a MESMA proporção dele: cabeça grande e corpo com cerca de 3,5 cabeças de altura, e é um pouco mais baixa que ele. NÃO copie o rosto, o cabelo nem a roupa dele.

Crie a folha de sprites da Lia para jogo 2D, imagem vertical no formato 1:2, numa grade exata de 3 colunas por 5 linhas. Todas as células do mesmo tamanho, com a personagem centralizada e de corpo inteiro, sem nada cortado (os pés e a boina sempre inteiros dentro da célula).

Regras para todos os quadros:
- mesmo tamanho e mesma escala da personagem em todas as células;
- os pés sempre na mesma altura dentro da célula, perto da borda de baixo;
- o mesmo rosto, de boca fechada e sorriso leve, em todos os quadros de frente e de lado;
- nenhum quadro repetido: cada quadro é uma pose diferente;
- o envelope fica sempre na mão DIREITA dela, junto ao corpo; a bolsa marrom fica sempre do lado esquerdo do corpo dela, com a alça cruzando o peito;
- a mão esquerda fica livre e balança no passo;
- fundo magenta chapado (#FF00FF), uniforme, sem degradê;
- sem sombra no chão, sem linhas, sem grade desenhada, sem texto e sem números.

Nas 4 primeiras linhas, os 3 quadros são sempre, nesta ordem: (1) passo com o pé ESQUERDO à frente, (2) pernas juntas, no meio do passo, (3) passo com o pé DIREITO à frente. Os quadros 1 e 3 usam pés diferentes. A saia acompanha o passo.

Linha 1, PARA BAIXO: andando reto em direção à câmera, totalmente de frente.
Linha 2, PARA CIMA: andando reto para longe da câmera, totalmente de costas. Só aparecem a boina, o coque e os cachos de trás, as costas do colete e a alça da bolsa; o rosto NÃO aparece. Ombros retos, nada na diagonal.
Linha 3, PARA A DIREITA: de perfil completo, o corpo inteiro (cabeça, peito, braços, pernas e pontas dos pés) virado para a borda DIREITA da imagem.
Linha 4, PARA A ESQUERDA: exatamente a linha 3 espelhada horizontalmente, o corpo inteiro virado para a borda ESQUERDA da imagem.
Linha 5, três quadros de frente, parada com as pernas juntas:
- coluna 1: acenando com a mão esquerda levantada acima da cabeça, sorrindo; o envelope continua na mão direita;
- coluna 2: ENTREGANDO uma carta: estende o braço direito para a frente, oferecendo o envelope, com um sorriso simpático;
- coluna 3: LENDO uma carta: segura o envelope aberto com as duas mãos na altura do peito, olhando para o papel, com a sobrancelha levemente erguida, atenta.
```

## Folha B (expressões)

Conversa nova. Anexe nesta ordem: 1) `personagens/lia/rosto.png`, 2) `personagens/enrico/expressoes-original.jpg` (só o formato).

```
Folha de expressões de personagem no estilo de animação 3D da Pixar, render 3D de alta qualidade, sobre fundo magenta chapado.

REFERÊNCIA: a IMAGEM 1 é o rosto da Lia; copie exatamente esse rosto, a idade, o cabelo e a boina. A IMAGEM 2 é a folha de expressões de outro personagem da mesma vila: use-a SOMENTE como modelo de formato, enquadramento e acabamento; NÃO copie o rosto, os óculos nem a barba dele.

PERSONAGEM: a Lia, mulher de uns 48 anos, rosto acolhedor com leves linhas de expressão, cachos castanho-escuros com fios grisalhos presos num coque baixo, alguns cachos soltos perto das orelhas, boina azul-acinzentada reta, gola da blusa creme e começo do colete azul-acinzentado, com a alça marrom da bolsa de carteiro cruzando o ombro. Proporções estilizadas de animação de cinema: cabeça levemente grande, olhos grandes e expressivos com brilho, pele macia, traços simpáticos e acolhedores.

Monte a imagem em formato 16:9 com exatamente uma linha e nada mais: cinco retratos de cabeça, pescoço e começo dos ombros da mesma personagem, igualmente espaçados, todos exatamente do mesmo tamanho, todos de frente, com o queixo na mesma linha horizontal. Da esquerda para a direita:
1) NEUTRO: olhar tranquilo e atento, sobrancelhas relaxadas, sorriso leve de boca fechada.
2) MUITO FELIZ: olhos apertados de alegria, bochechas levantadas, sorriso enorme e aberto mostrando os dentes.
3) SURPRESO: olhos muito grandes e redondos, sobrancelhas lá em cima, boca num pequeno "o".
4) PENSATIVO: olhos voltados para cima e para o lado, uma sobrancelha arqueada, boca fechada puxada para um lado.
5) PREOCUPADO: olhar um pouco para baixo, sobrancelhas franzidas e erguidas no meio, boca numa linha reta e tensa, sem chorar.

REGRA ABSOLUTA: a boina azul-acinzentada, os cachos com fios grisalhos, a gola creme com o colete azul-acinzentado e a alça marrom da bolsa aparecem exatamente iguais nos cinco rostos. Só a emoção dos olhos, das sobrancelhas e da boca muda de um rosto para o outro. A cabeça não gira e não inclina.

Luz de estúdio suave e uniforme, de três pontos, detalhes nítidos. A luz não pega a cor do fundo: nenhum reflexo rosa na pele, no cabelo, na boina ou na roupa.
Fundo magenta chapado (#FF00FF), uniforme, sem degradê e sem sombras. Nada mais na imagem: sem mãos, sem objetos soltos, sem outros personagens, sem texto, sem legendas e sem marca d'água.
```

# Lia no estilo novo (3 protótipos livres, como os do Prefeito e do Otávio)

Só as informações já definidas, para a IA ter liberdade de reformular. Conversa nova; anexe apenas `referencias/estilo-prefeito-3opcoes.jpg`.

```
A imagem anexada é a REFERÊNCIA DE ESTILO: três versões de outro personagem da mesma vila. Copie o estilo gráfico (renderização 3D no estilo de filme de animação Pixar, cabeça um pouco grande para o corpo, olhos expressivos, tecidos com textura visível, luz de estúdio suave e quente, fundo creme claro liso, sombra leve no chão) e o enquadramento (três personagens lado a lado, de corpo inteiro, de frente, em pé, do mesmo tamanho e com os pés na mesma linha). NÃO copie o rosto, o cabelo, a barba nem as roupas dele.

Crie três protótipos visuais diferentes da Lia, a diretora de comunicação e carteira da vila. Ela é diplomática, atenta ao tom das pessoas, rápida e simpática; sabe escrever do jeito certo para cada pessoa.

O que já está definido:
- uma mulher de uns 48 anos, sorriso acolhedor;
- cabelo cacheado castanho-escuro, preso, com alguns fios grisalhos;
- boina azul-acinzentada de carteira;
- colete azul-acinzentado sobre blusa creme;
- bolsa de carteiro cruzada no peito;
- um envelope na mão.

O resto fica com você: rosto, penteado, peças extras de roupa, saia ou calça, sapatos e postura. Faça as três versões bem diferentes entre si, cada uma com uma personalidade visual própria, mantendo o que está definido acima.

Regras:
- imagem horizontal no formato 3:2;
- as três de corpo inteiro, nada cortado, mesma escala;
- luz suave e uniforme, sem luz forte estourando nas laterais do corpo;
- sem texto, sem números, sem logotipo e sem marca d'água.
```

# Lia 3D: escolhida a da esquerda (`prototipos-3d.webp`, recorte em `conceito-3d.png`)

## Folha A (caminhada + carta)

Conversa nova. Anexe nesta ordem: 1) `lia/conceito-3d.png`; 2) `enrico/caminhada.png` (grade, câmera e poses).

```
Anexei duas imagens.

IMAGEM 1 é a personagem, a Lia. Copie exatamente o rosto, o sorriso, os brincos de pérola pequenos, o cabelo castanho-escuro cacheado preso em rolos baixos dos lados, com mechas grisalhas nas têmporas, a boina azul-acinzentada e a roupa: colete azul-acinzentado com plaquinha dourada no peito, blusa creme de mangas compridas e gola, saia azul-acinzentada até o joelho, mocassins marrons, e a bolsa de carteiro de couro marrom com a alça cruzando do ombro direito dela até o quadril esquerdo (do lado direito da imagem). Use o mesmo estilo de render 3D no estilo Pixar da imagem 1.

IMAGEM 2 é a folha de caminhada do Prefeito, outro morador da mesma vila. Use-a como modelo de GRADE, CÂMERA, POSES e PROPORÇÃO: a mesma grade de 3 colunas por 5 linhas, o mesmo enquadramento de corpo inteiro, o mesmo ângulo, o mesmo tipo de passo em cada quadro e o mesmo acabamento 3D. A Lia tem a cabeça do mesmo tamanho e é um pouco mais baixa que ele. NÃO copie o rosto, o cabelo, a barba nem a roupa do Prefeito.

Crie a folha de sprites da Lia para jogo 2D, imagem vertical no formato 9:16, numa grade exata de 3 colunas por 5 linhas. Todas as células do mesmo tamanho, com a personagem centralizada e de corpo inteiro, sem nada cortado (os pés e a boina sempre inteiros dentro da célula), com espaço de fundo entre uma linha e outra: nenhuma personagem encosta na de cima ou na de baixo.

Regras para todos os quadros:
- mesmo tamanho e mesma escala da personagem em todas as células e em todas as linhas;
- os pés sempre na mesma altura dentro da célula, perto da borda de baixo;
- o mesmo rosto, de boca fechada e sorriso leve, em todos os quadros de andar;
- nenhum quadro repetido: cada quadro é uma pose diferente;
- nas linhas 1 a 4 as duas mãos ficam livres e balançam no passo; a bolsa fica sempre no quadril esquerdo dela, com a alça cruzando o peito; o envelope aparece SOMENTE nas colunas 2 e 3 da linha 5;
- luz suave e uniforme, igual à da imagem 1, sem luz forte estourando nas laterais do corpo e sem reflexo rosa do fundo na pele ou na roupa;
- fundo magenta chapado (#FF00FF), uniforme, sem degradê;
- sem sombra no chão, sem linhas, sem grade desenhada, sem texto, sem números e sem marca d'água.

Nas 4 primeiras linhas, os 3 quadros são sempre, nesta ordem: (1) passo com o pé ESQUERDO à frente, (2) pernas juntas, no meio do passo, (3) passo com o pé DIREITO à frente. Os quadros 1 e 3 usam pés diferentes, também na linha de costas. A saia acompanha o passo.

Linha 1, PARA BAIXO: andando reto em direção à câmera, totalmente de frente.
Linha 2, PARA CIMA: andando reto para longe da câmera, totalmente de costas. Só aparecem a boina, o cabelo de trás com os rolos e as mechas grisalhas, as costas do colete, a alça da bolsa e as mangas creme; o rosto NÃO aparece. Ombros retos, nada na diagonal.
Linha 3, PARA A DIREITA: de perfil completo, o corpo inteiro (cabeça, peito, braços, pernas e pontas dos pés) virado para a borda DIREITA da imagem.
Linha 4, PARA A ESQUERDA: de perfil completo, o corpo inteiro virado para a borda ESQUERDA da imagem; aqui a bolsa fica do lado de perto da câmera.
Linha 5, três quadros de frente, parada com as pernas juntas:
- coluna 1: acenando com UMA mão só, a direita, levantada acima da cabeça, sorrindo; a mão esquerda fica abaixada, ao lado da bolsa;
- coluna 2: ENTREGANDO uma carta: estende o braço direito para a frente, oferecendo um envelope creme com lacre vermelho, com um sorriso simpático;
- coluna 3: LENDO uma carta: segura o envelope aberto com as duas mãos na altura do peito, olhando para o papel, com a sobrancelha levemente erguida, atenta.
```

Se a linha 5 sair errada, na mesma conversa:

```
Mantenha a imagem exatamente igual, com as mesmas linhas, posições, tamanhos e fundo. Refaça SOMENTE a linha 5, com a personagem do mesmo tamanho das linhas de cima. Coluna 1: acenando só com a mão direita acima da cabeça, a esquerda abaixada, sem envelope. Coluna 2: estendendo o braço direito para a frente com um envelope creme de lacre vermelho. Coluna 3: lendo o envelope aberto com as duas mãos na altura do peito. Nas linhas 1 a 4, nenhum envelope.
```

## Folha B (expressões)

Conversa nova. Anexe nesta ordem: 1) `lia/conceito-3d.png`; 2) `enrico/expressoes-v2.png` (só o formato).

```
Folha de expressões de personagem no estilo de animação 3D da Pixar, render 3D de alta qualidade, sobre fundo magenta chapado.

REFERÊNCIA: a IMAGEM 1 é a Lia; copie exatamente esse rosto, a idade, o cabelo, a boina e os brincos. A IMAGEM 2 é a folha de expressões de outro personagem da mesma vila: use-a SOMENTE como modelo de acabamento; NÃO copie o rosto, os óculos nem a barba dele.

PERSONAGEM: a Lia, mulher de uns 48 anos, rosto acolhedor, olhos castanhos grandes, sobrancelhas castanhas bem desenhadas; cabelo castanho-escuro cacheado preso em rolos baixos dos lados, com mechas grisalhas nas têmporas; boina azul-acinzentada; brincos de pérola pequenos; gola da blusa creme, começo do colete azul-acinzentado e a alça marrom da bolsa cruzando o ombro. Proporções estilizadas de animação de cinema: cabeça levemente grande, olhos grandes e expressivos com brilho, pele macia, traços simpáticos.

Monte a imagem em formato 16:9 com exatamente uma linha e nada mais: cinco retratos de cabeça, pescoço e começo dos ombros da mesma personagem, todos exatamente do mesmo tamanho, todos de frente, com o queixo na mesma linha horizontal. Os retratos são MENORES que a largura de cada quinto da imagem: cada um fica inteiro, com fundo magenta visível dos dois lados da cabeça e entre um retrato e outro. Nenhum retrato encosta no vizinho nem nas bordas da imagem; a boina, o cabelo e as orelhas nunca são cortados. Da esquerda para a direita:
1) NEUTRO: olhar tranquilo e atento, sobrancelhas relaxadas, sorriso leve de boca fechada.
2) MUITO FELIZ: olhos apertados de alegria, bochechas levantadas, sorriso enorme e aberto mostrando os dentes.
3) SURPRESA: olhos muito grandes e redondos, sobrancelhas lá em cima, boca num pequeno "o".
4) PENSATIVA: olhos voltados para cima e para o lado, uma sobrancelha arqueada, boca fechada puxada para um lado.
5) PREOCUPADA: olhar um pouco para baixo, sobrancelhas franzidas e erguidas no meio, boca numa linha reta e tensa, sem chorar.

REGRA ABSOLUTA: a boina, o cabelo com as mechas grisalhas, os brincos, a gola creme, o colete e a alça da bolsa aparecem exatamente iguais nos cinco rostos. Só a emoção dos olhos, das sobrancelhas e da boca muda de um rosto para o outro. A cabeça não gira e não inclina.

Luz de estúdio suave e uniforme, de três pontos, sem luz forte estourando nas laterais do rosto. A luz não pega a cor do fundo: nenhum reflexo rosa na pele, no cabelo, na boina ou na roupa.
Fundo magenta chapado (#FF00FF), uniforme, sem degradê e sem sombras. Nada mais na imagem: sem mãos, sem objetos soltos, sem outros personagens, sem texto, sem legendas e sem marca d'água.
```
