# Otávio: folha A (caminhada + telefone)

Design escolhido: versão 3 dos protótipos, corpo inteiro (`prototipos.webp`, recorte em `conceito.png`).

## Como usar

1. Abra uma **conversa nova** no Nano Banana.
2. Anexe nesta ordem:
   1. `otavio/conceito.png` (o personagem);
   2. `referencias/grade-caminhada.png` (o modelo de grade e poses).
3. Cole o prompt abaixo.
4. Salve o resultado em `personagens/otavio/caminhada-original.png` (ou .webp) e me avise. Eu recorto, tiro o magenta e monto a folha final.

## Prompt

```
Anexei duas imagens.

IMAGEM 1 é o personagem, o Otávio. Copie exatamente o rosto, o cabelo com as têmporas grisalhas, os óculos ovais de armação fina prateada, o corpo baixo e robusto e a roupa: paletó terracota sobre colete terracota, camisa creme, gravata-borboleta verde-sálvia, relógio de bolso dourado preso no paletó com a corrente no colete, calça caqui e sapatos marrons. Use o mesmo traço e as mesmas cores da imagem 1.

IMAGEM 2 é a folha de caminhada de outro personagem da mesma vila. Use-a como modelo de GRADE, CÂMERA e POSES: a mesma grade de 3 colunas por 5 linhas, o mesmo enquadramento de corpo inteiro, o mesmo ângulo de câmera e o mesmo tipo de passo em cada quadro. NÃO copie o rosto, o cabelo, a barba nem a roupa dele. O Otávio tem a cabeça do mesmo tamanho, mas é um pouco mais baixo e mais largo, com barriga arredondada.

Crie a folha de sprites do Otávio para jogo 2D, imagem vertical no formato 2:3, numa grade exata de 3 colunas por 5 linhas. Todas as células do mesmo tamanho, com o personagem centralizado e de corpo inteiro, sem nada cortado.

Regras para todos os quadros:
- mesmo tamanho e mesma escala do personagem em todas as células;
- os pés sempre na mesma altura dentro da célula, perto da borda de baixo;
- nenhum quadro repetido: cada quadro é uma pose diferente;
- câmera levemente de cima, cerca de 30 graus, como na imagem 2;
- luz suave e quente vinda de cima;
- a prancheta de madeira fica sempre na mão DIREITA dele, como na imagem 1, encostada no corpo; a mão esquerda fica livre e balança no passo;
- o telefone aparece SOMENTE nos quadros 1 e 3 da linha 5; em nenhum outro quadro;
- fundo magenta chapado (#FF00FF), uniforme, sem degradê;
- sem sombra no chão, sem linhas, sem grade desenhada, sem texto e sem números.

Nas 4 primeiras linhas, os 3 quadros são sempre, nesta ordem: (1) passo com o pé ESQUERDO à frente, (2) pernas juntas, no meio do passo, (3) passo com o pé DIREITO à frente. Os quadros 1 e 3 usam pés diferentes.

Linha 1, PARA BAIXO: andando reto em direção à câmera, totalmente de frente, peito e rosto virados para a câmera.
Linha 2, PARA CIMA: andando reto para longe da câmera, totalmente de costas. Só aparecem a nuca, o cabelo de trás com as laterais grisalhas e as costas do paletó; o rosto e os óculos NÃO aparecem. Ombros retos e paralelos à borda da imagem, sem girar o tronco nem a cabeça para o lado, nada na diagonal.
Linha 3, PARA A DIREITA: de perfil completo, o corpo inteiro (cabeça, peito, barriga, braços, pernas e pontas dos pés) virado para a borda DIREITA da imagem.
Linha 4, PARA A ESQUERDA: exatamente a linha 3 espelhada horizontalmente. O corpo inteiro, e não só a cabeça, virado para a borda ESQUERDA da imagem: rosto, peito, braços, joelhos e pontas dos pés apontando para a esquerda.
Linha 5, três quadros de frente, parado com as pernas juntas:
- coluna 1: FALANDO AO TELEFONE. Segura com a mão esquerda um fone de telefone antigo, curvo, de gancho, sem fio, na cor creme, encostado na orelha esquerda. A boca está aberta, falando. A prancheta continua na mão direita;
- coluna 2: acenando com a mão esquerda levantada acima da cabeça, sorrindo. A prancheta continua na mão direita;
- coluna 3: OUVINDO AO TELEFONE. Mesma pose da coluna 1, com o mesmo fone na orelha esquerda, mas com a boca fechada, olhar atento e a cabeça levemente inclinada para o lado do fone.
```

## Se uma linha sair errada

Use as correções do arquivo geral (`personagens/prompts.md`): "linha para a esquerda" e "só a linha de costas", na mesma conversa.

Correção para o telefone (se ele aparecer em outros quadros, ou se as colunas 1 e 3 saírem iguais):

```
Mantenha a imagem exatamente igual, com as mesmas linhas, posições, tamanhos e fundo. Refaça SOMENTE a linha 5. Coluna 1: de frente, fone de telefone antigo creme na orelha esquerda, segurado pela mão esquerda, boca aberta falando. Coluna 2: de frente, acenando com a mão esquerda acima da cabeça. Coluna 3: igual à coluna 1, mas de boca fechada, ouvindo, com a cabeça levemente inclinada para o fone. Em todas, a prancheta continua na mão direita. Nas linhas 1 a 4, nenhum telefone.
```

## Ajustes da primeira geração (`caminhada-v1.webp`)

Um pedido por vez, na mesma conversa, esperando o resultado de cada um.

1. Linha 1:
```
Mantenha a imagem exatamente igual, com as mesmas linhas, posições, tamanhos e fundo. Refaça SOMENTE a linha 1. Coluna 1: mesma pose, mas com a boca fechada e o sorriso leve da coluna 2 (ele está andando, não falando). Coluna 3: totalmente de frente para a câmera, como nas colunas 1 e 2, sem virar o corpo na diagonal, dando o passo com o pé DIREITO à frente (o pé que fica do lado esquerdo da imagem) e segurando a prancheta na mão direita, encostada no peito, exatamente na mesma posição das colunas 1 e 2.
```

2. Linha 5:
```
Mantenha a imagem exatamente igual, com as mesmas linhas, posições, tamanhos e fundo. Refaça SOMENTE a linha 5, com o personagem do mesmo tamanho das linhas de cima. Colunas 1 e 3: troque as mãos. O fone fica na mão ESQUERDA dele, encostado na orelha esquerda, do lado DIREITO da imagem. A prancheta fica na mão DIREITA, encostada no peito, do lado ESQUERDO da imagem, na mesma posição da linha 1. O fone não tem fio. Coluna 2: continua acenando com a mão esquerda, mas agora segura a prancheta na mão direita, encostada no peito, como na linha 1.
```

3. Linha 3:
```
Mantenha a imagem exatamente igual, com as mesmas linhas, posições, tamanhos e fundo. Refaça SOMENTE a linha 3. A prancheta fica na MESMA posição nos 3 quadros: embaixo do braço, encostada na lateral do corpo, como nas colunas 2 e 3. Na coluna 2, as pernas ficam juntas, retas e lado a lado, no meio do passo. Nas colunas 1 e 3, os passos usam pés diferentes.
```

Se a linha 5 não ceder, eu espelho os quadros do telefone no recorte. O tamanho maior da linha 5 eu também acerto no recorte.

# Otávio no estilo novo (3 protótipos livres, como os do Prefeito)

Só as informações já definidas, para a IA ter liberdade de reformular. Anexe apenas `referencias/estilo-prefeito-3opcoes.jpg`.

```
A imagem anexada é a REFERÊNCIA DE ESTILO: três versões de outro personagem da mesma vila. Copie o estilo gráfico (renderização 3D no estilo de filme de animação Pixar, cabeça um pouco grande para o corpo, olhos expressivos, tecidos com textura visível, luz de estúdio suave e quente, fundo creme claro liso, sombra leve no chão) e o enquadramento (três personagens lado a lado, de corpo inteiro, de frente, em pé, do mesmo tamanho e com os pés na mesma linha). NÃO copie o rosto, o cabelo, a barba nem as roupas dele.

Crie três protótipos visuais diferentes do Otávio, o chefe de gabinete do Prefeito da vila. Ele é calmo, organizado e discreto, cordial e objetivo, o tipo que nunca deixa nada cair no chão.

O que já está definido:
- um senhor de uns 55 anos, baixo e gordinho, simpático;
- cabelo grisalho, bem penteado;
- óculos;
- colete terracota claro sobre camisa creme, com gravata-borboleta verde-sálvia;
- relógio de bolso com corrente;
- uma prancheta na mão.

O resto fica com você: rosto, formato dos óculos, corte de cabelo, peças extras de roupa, calça, sapatos e postura. Faça as três versões bem diferentes entre si, cada uma com uma personalidade visual própria, mantendo o que está definido acima.

Regras:
- imagem horizontal no formato 3:2;
- os três de corpo inteiro, nada cortado, mesma escala;
- sem telefone;
- sem texto, sem números, sem logotipo e sem marca d'água.
```

# Otávio 3D: escolhido o da esquerda (`prototipos-3d.webp`, recorte em `conceito-3d.png`)

## Folha A (caminhada + telefone)

Conversa nova. Anexe nesta ordem: 1) `otavio/conceito-3d.png`; 2) `enrico/caminhada.png` (grade, câmera e poses).

```
Anexei duas imagens.

IMAGEM 1 é o personagem, o Otávio. Copie exatamente o rosto redondo e barbeado, as bochechas rosadas, os óculos redondos de armação fina dourada, o cabelo castanho penteado para o lado com as laterais grisalhas, o corpo baixo e gordinho e a roupa: colete terracota claro abotoado, camisa creme de mangas compridas, gravata-borboleta verde-sálvia, relógio de bolso dourado com a corrente no bolsinho do colete, relógio de pulso de couro marrom no pulso esquerdo, cinto marrom, calça bege com a barra dobrada e mocassins marrons. Ele segura uma prancheta de madeira na mão ESQUERDA (do lado direito da imagem). Use o mesmo estilo de render 3D no estilo Pixar da imagem 1.

IMAGEM 2 é a folha de caminhada do Prefeito, outro morador da mesma vila. Use-a como modelo de GRADE, CÂMERA, POSES e PROPORÇÃO: a mesma grade de 3 colunas por 5 linhas, o mesmo enquadramento de corpo inteiro, o mesmo ângulo, o mesmo tipo de passo em cada quadro e o mesmo acabamento 3D. O Otávio tem a cabeça do mesmo tamanho, mas é um pouco mais baixo e mais largo, com barriga arredondada. NÃO copie o rosto, o cabelo, a barba nem a roupa do Prefeito.

Crie a folha de sprites do Otávio para jogo 2D, imagem vertical no formato 9:16, numa grade exata de 3 colunas por 5 linhas. Todas as células do mesmo tamanho, com o personagem centralizado e de corpo inteiro, sem nada cortado (os pés e o cabelo sempre inteiros dentro da célula).

Regras para todos os quadros:
- mesmo tamanho e mesma escala do personagem em todas as células;
- os pés sempre na mesma altura dentro da célula, perto da borda de baixo;
- o mesmo rosto, de boca fechada e sorriso leve, em todos os quadros de andar;
- nenhum quadro repetido: cada quadro é uma pose diferente;
- a prancheta fica sempre na mão ESQUERDA dele, encostada no corpo; a mão direita fica livre e balança no passo;
- o telefone aparece SOMENTE nas colunas 2 e 3 da linha 5; em nenhum outro quadro;
- fundo magenta chapado (#FF00FF), uniforme, sem degradê;
- sem sombra no chão, sem linhas, sem grade desenhada, sem texto, sem números e sem marca d'água.

Nas 4 primeiras linhas, os 3 quadros são sempre, nesta ordem: (1) passo com o pé ESQUERDO à frente, (2) pernas juntas, no meio do passo, (3) passo com o pé DIREITO à frente. Os quadros 1 e 3 usam pés diferentes.

Linha 1, PARA BAIXO: andando reto em direção à câmera, totalmente de frente.
Linha 2, PARA CIMA: andando reto para longe da câmera, totalmente de costas. Só aparecem a nuca, o cabelo de trás com as laterais grisalhas, as costas do colete e as mangas creme; o rosto e os óculos NÃO aparecem. Ombros retos, nada na diagonal.
Linha 3, PARA A DIREITA: de perfil completo, o corpo inteiro (cabeça, peito, barriga, braços, pernas e pontas dos pés) virado para a borda DIREITA da imagem.
Linha 4, PARA A ESQUERDA: exatamente a linha 3 espelhada horizontalmente, o corpo inteiro virado para a borda ESQUERDA da imagem.
Linha 5, três quadros de frente, parado com as pernas juntas, a prancheta sempre na mão esquerda:
- coluna 1: acenando com a mão direita levantada acima da cabeça, sorrindo;
- coluna 2: FALANDO AO TELEFONE: segura com a mão direita um fone de telefone antigo, curvo, sem fio, na cor creme, encostado na orelha direita; boca aberta, falando, olhar simpático;
- coluna 3: OUVINDO AO TELEFONE: mesma pose da coluna 2, com o mesmo fone na orelha direita, mas de boca fechada, olhar atento e a cabeça levemente inclinada para o lado do fone.
```

Se o telefone aparecer em outros quadros ou as colunas 2 e 3 saírem iguais, na mesma conversa:

```
Mantenha a imagem exatamente igual, com as mesmas linhas, posições, tamanhos e fundo. Refaça SOMENTE a linha 5. Coluna 1: acenando com a mão direita acima da cabeça, sem telefone. Coluna 2: fone antigo creme sem fio na orelha direita, segurado pela mão direita, boca aberta falando. Coluna 3: igual à coluna 2, mas de boca fechada, ouvindo, com a cabeça levemente inclinada para o fone. Em todas, a prancheta continua na mão esquerda. Nas linhas 1 a 4, nenhum telefone.
```

## Folha B (expressões)

Conversa nova. Anexe nesta ordem: 1) `otavio/conceito-3d.png`; 2) `enrico/expressoes-v2.png` (só o formato).

```
Folha de expressões de personagem no estilo de animação 3D da Pixar, render 3D de alta qualidade, sobre fundo magenta chapado.

REFERÊNCIA: a IMAGEM 1 é o Otávio; copie exatamente esse rosto, a idade, o cabelo e os óculos. A IMAGEM 2 é a folha de expressões de outro personagem da mesma vila: use-a SOMENTE como modelo de formato, enquadramento e acabamento; NÃO copie o rosto, os óculos nem a barba dele.

PERSONAGEM: o Otávio, senhor de uns 55 anos, rosto redondo e bem barbeado, sem barba e sem bigode, bochechas cheias e rosadas, leves linhas de expressão perto dos olhos; cabelo castanho penteado para o lado com as laterais grisalhas; óculos redondos de armação fina dourada; gola da camisa creme, gravata-borboleta verde-sálvia e começo do colete terracota claro. Proporções estilizadas de animação de cinema: cabeça levemente grande, olhos grandes e expressivos com brilho, pele macia, traços gentis.

Monte a imagem em formato 16:9 com exatamente uma linha e nada mais: cinco retratos de cabeça, pescoço e começo dos ombros do mesmo personagem, igualmente espaçados, todos exatamente do mesmo tamanho, todos de frente, com o queixo na mesma linha horizontal e um bom espaço entre um retrato e outro. Da esquerda para a direita:
1) NEUTRO: olhar tranquilo e atento, sobrancelhas relaxadas, sorriso leve de boca fechada.
2) MUITO FELIZ: olhos apertados de alegria, bochechas levantadas, sorriso enorme e aberto mostrando os dentes.
3) SURPRESO: olhos muito grandes e redondos atrás dos óculos, sobrancelhas lá em cima, boca num pequeno "o".
4) PENSATIVO: olhos voltados para cima e para o lado, uma sobrancelha arqueada, boca fechada puxada para um lado.
5) PREOCUPADO: olhar um pouco para baixo, sobrancelhas franzidas e erguidas no meio, boca numa linha reta e tensa, sem chorar.

REGRA ABSOLUTA: o cabelo com as laterais grisalhas, os óculos redondos dourados, a gola creme, a gravata-borboleta verde-sálvia e o colete terracota aparecem exatamente iguais nos cinco rostos. Só a emoção dos olhos, das sobrancelhas e da boca muda de um rosto para o outro. A cabeça não gira e não inclina.

Luz de estúdio suave e uniforme, de três pontos, detalhes nítidos. A luz não pega a cor do fundo: nenhum reflexo rosa na pele, no cabelo, nos óculos ou na roupa.
Fundo magenta chapado (#FF00FF), uniforme, sem degradê e sem sombras. Nada mais na imagem: sem mãos, sem objetos soltos, sem outros personagens, sem texto, sem legendas e sem marca d'água.
```
