# Painel BSL em realidade aumentada

Página que mostra o painel de LED Rental Outdoor P3.91 em tamanho real pela câmera do celular.

## Fluxo da página

1. Capa igual à do bsl-light.vercel.app (logo, BSL LIGHT, 2 botões; o segundo abre o WhatsApp do Kauan).
2. Escolha da medida com o fader, na mesma cena 3D do site (parede, porta e pessoa). 8 medidas: 2x1, 2x1,5, 3x1,5, 3x2, 3,5x2, 4x2, 5x3, 6x3.
3. "Carregando sua visualização em AR" com os dados do painel.
4. WhatsApp e primeiro nome. O lead vai para a mesma planilha do site (mesmo Google Apps Script), com finalidade "Visualização em AR".
5. Fogos + "sua visualização está pronta" + um botão que abre a câmera.

## O que tem na pasta

- `index.html`: a página.
- `model-viewer.min.js`: biblioteca do Google que abre a câmera (versão 4.1.0, já incluída, não depende de outro site).
- `modelos/painel-*.glb`: os 8 tamanhos montados (2x1, 2x1,5, 3x1,5, 3x2, 3,5x2, 4x2, 5x3, 6x3).

## Como subir na Vercel

Opção 1, dentro do site que você já tem:

1. Copie a pasta inteira para dentro da pasta pública do projeto (em Next.js é `public/`), por exemplo `public/painel/`.
2. Faça o deploy normalmente.
3. O link fica `https://seu-site.com/painel/` (com a barra no final).

Opção 2, projeto separado:

1. Em vercel.com, clique em Add New → Project e arraste esta pasta.
2. O link fica no domínio que a Vercel gerar, ou num subdomínio seu (ex.: `3d.bsllight.com.br`).

A página precisa abrir em `https://` para a câmera funcionar. A Vercel já faz isso sozinha.

## Como funciona em cada celular

- Android (Chrome): a câmera abre dentro do navegador. Dá para mover, girar e ligar/desligar a tela.
- iPhone (Safari): abre o visualizador da Apple. Tamanho, imagem e tela ligada são escolhidos antes de tocar em "Ver no meu espaço". O painel aparece no chão.
- O painel fica sempre em tamanho real: não dá para aumentar ou diminuir com os dedos.

## Trocar a imagem padrão

A imagem padrão está dentro de cada `.glb`. Pelo botão "Trocar imagem", o cliente usa qualquer foto do celular. Para mudar a imagem padrão de todos os tamanhos, é preciso gerar os modelos de novo.
