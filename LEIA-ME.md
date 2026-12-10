# Orçamento BSL Light + painel no seu espaço (3D)

Cópia do simulador de orçamento (bsl-light.vercel.app) com uma diferença: na tela do resultado, no lugar do botão do WhatsApp, aparece **Visualizar no seu espaço em 3D**.

- **iPhone (Safari):** abre o AR do próprio iPhone. Dentro do Instagram/Facebook, a página tenta abrir no Safari sozinha; se não der, mostra como fazer (⋯ → Abrir no navegador externo).
- **Android:** abre o visualizador AR do Google (o mesmo que lojas usam). Dentro do Instagram, se não abrir, mostra o botão "Abrir no Chrome".
- **Celular antigo ou computador:** aparece só o botão do WhatsApp, com um aviso.
- Depois de ver no espaço, o resultado vira **"Gostou dessa medida? Tente outras."** com régua de largura e altura (de 50 em 50 cm, até 18 m²; largura até 8 m, altura até 4 m).

## Arquivos 3D
`ar/v6/i/<id>.usdz` (iPhone) e `ar/v6/a/<id>.gltf` (Android). id: `7x3` = rental 50×100 no chão, `7x3-p` = na parede, `m4x2` = magnético 96×96 indoor (4 × 2 placas), `m4x2-p` = magnético na parede + `base.bin` + texturas (Android). Medida no nome: `4x2`, `3x1-5`, `5-5x2` etc.
O painel em 3D é sempre o gabinete Rental Outdoor P3.91 de 50×100 cm (deitado quando a altura quebra em meio metro).
Se gerar os modelos de novo, troque a pasta para `ar/v3/` e ajuste `AR_BASE` no index.html (os arquivos ficam em cache por 1 ano).

## Configuração
No topo do index.html: `SHEET_URL` (planilha dos leads) e `PIXEL_ID` (Pixel do Meta), igual ao simulador.

## Código
O `index.html` da raiz é gerado e vem embaralhado (difícil de ler e copiar). O código legível fica em `fonte/index.html`, que não vai para o site (`.vercelignore`).
Para mudar algo: edite `fonte/index.html` e rode `node fonte/gerar.mjs` (precisa de `npm i javascript-obfuscator`).
