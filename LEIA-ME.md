# Orçamento BSL Light + painel no seu espaço (3D)

> **26/12: visualização pela câmera (AR) desligada.** O site mostra só o painel 3D que gira na tela. Para ligar de novo: `AR_CAMERA=true` no `fonte/index.html` e gerar o site. O texto abaixo sobre AR vale para quando ela está ligada.

Cópia do simulador de orçamento (bsl-light.vercel.app) com uma diferença: na tela do resultado, no lugar do botão do WhatsApp, aparece **Visualizar no seu espaço em 3D**.

- **iPhone (Safari):** abre o AR do próprio iPhone. Dentro do Instagram/Facebook, a página tenta abrir no Safari sozinha; se não der, mostra como fazer (⋯ → Abrir no navegador externo).
- **Android:** abre o visualizador AR do Google (o mesmo que lojas usam). Dentro do Instagram, se não abrir, mostra o botão "Abrir no Chrome".
- **Android:** o 3D só aparece em **Samsung topo de linha** (Galaxy S20 em diante, S FE, Ultra, Note 10/20, Z Fold/Flip). Outros Android (Motorola, Xiaomi, Samsung linha A/M etc.) veem só o botão do WhatsApp, sem aviso.
- **Computador:** aparece só o botão do WhatsApp, com o aviso para abrir no celular.
- Depois de ver no espaço, o resultado vira **"Gostou dessa medida? Tente outras."** com régua de largura e altura (de 50 em 50 cm, até 18 m²; largura até 8 m, altura até 4 m).

## Fluxo simplificado (26/12)
- Sem capa para ninguém; a primeira tela tem "Faça seu orçamento de painel de LED" e a pergunta.
- Tipo de projeto e prazo só com título. Prazo com 3 opções (`NECS`): "Imediato" e "Nos próximos dias" levam ao Kauan; "Mais pra frente" leva ao grupo. Para a planilha vão os nomes de antes (`pl`): Imediato, Na próxima semana, Sem previsão.
- "Último passo" aparece no pedido do WhatsApp e a barra só enche no resultado.
- Resultado: painel 3D, tamanho, modelo, valor e botão.
- Rastreio do formulário (`t.js`): `form_apareceu`, `form_digitou`, `form_erro`, `form_whats_ok`, `form_pulou`.

## Arquivos 3D
`ar/v13/i/<id>.usdz` (iPhone) e `ar/v13/a/<id>.gltf` (Android). O id diz o gabinete, a medida, a resolução e onde fica:
- `f7x3_5-p` = fixo outdoor 1×1 (publicidade/vitrine), 7 × 3 m, P5, na parede. Sem sufixo = no chão; `-e` = totem com a estrutura e o poste do desenho do site (ilustrativo, a BSL não vende).
- `4x2_39` = rental 50×100 (residencial externo), P3.9 (ou `_29` = P2.9).
- `m4x2_18-p` = magnético 96×96 indoor, 4 × 2 placas (`m3-5x2` = 3 placas + 1 meia de 48×96), P1.8 (ou `_4`, `_30`, `_25`), sempre na parede.
O site escolhe o arquivo pelo modelo indicado no orçamento. Se gerar os modelos de novo, use uma pasta nova (`ar/v10/`) e ajuste os caminhos no `fonte/index.html` (os arquivos ficam em cache por 1 ano).

## Configuração
No topo do index.html: `SHEET_URL` (planilha dos leads) e `PIXEL_ID` (Pixel do Meta), igual ao simulador.

## Código
O `index.html` da raiz é gerado e vem embaralhado (difícil de ler e copiar). O código legível fica em `fonte/index.html`, que não vai para o site (`.vercelignore`).
Para mudar algo: edite `fonte/index.html` e rode `node fonte/gerar.mjs` (precisa de `npm i javascript-obfuscator`).

Obs.: o site foi gerado de novo em 16/12. `ar-gate.js` e `lembrar.js` não são mais usados (as regras estão no `fonte/index.html`). O `<script src="t.js">` (rastreio) precisa continuar no fim da página.

## Lembrar o WhatsApp (16/12)
Depois que a pessoa coloca WhatsApp e nome uma vez, as próximas simulações no mesmo aparelho vão direto para o resultado. Cada simulação continua indo para a planilha dos leads (todas as tentativas ficam salvas). No resultado aparece "Não é você? Trocar WhatsApp". No Pixel, só a primeira conta como Lead; as seguintes viram NovaSimulacaoSimulador. No código: `fonte/index.html` (LEMBRAR).

## Primeiro acesso e Eventos / Locadora (16/12)
- No primeiro acesso a capa não aparece: o site abre na primeira pergunta. A capa só aparece quando a pessoa fecha e abre de novo (`bslVisto` no aparelho).
- No Pixel, `IniciouSimulacao` conta quando a pessoa responde a primeira pergunta (antes era ao sair da capa).
- "Eventos / Locadora" é um caminho curto: metragem (3 a 400 m², de 3 em 3), indoor/outdoor, P3.9/P2.9/tanto faz, necessidade de compra, WhatsApp e nome, botão do WhatsApp. Sem 3D e sem valor. No rastreio, as telas usam os nomes 04 Tamanho (metragem), 05 Distância (modelo), 06 Necessidade, 07 Formulário e 08 Resultado.
