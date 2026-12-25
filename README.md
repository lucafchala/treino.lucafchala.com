# treino.lucafchala.com

"Nippard UPPPL → Hevy": o programa de cinco dias (upper, lower, pull, push, legs) em cartões, para escolher a variação de cada exercício e copiar a lista pronta para montar os modelos no Hevy.

**No ar:** <https://treino.lucafchala.com> (Cloudflare Pages, publica cada push na `main`). A página é `noindex`.

## Como é feito

Sem build: `index.html` (estrutura e estilo) e `app.js`. O programa é o objeto `PROGRAM`, no começo do `app.js`: dias, exercícios, séries, repetições, descanso e alternativas. Para mudar o treino, edite ali.

- **Filtro por dia**, preso no topo ao rolar. O último dia escolhido fica salvo no navegador (`localStorage`, chave `nippard_hevy_day`) e é o que abre na próxima visita.
- **Cartões** que abrem com os detalhes de cada exercício, também pelo teclado (Enter ou espaço).
- **Escolhas salvas só no navegador** (`localStorage`, chave `nippard_hevy_v2`). Duas abas abertas não apagam a escolha uma da outra: a lista é relida antes de gravar, e a aba que volta à tela mostra o que está salvo.
- **"Copy Hevy List"** copia a lista com as escolhas feitas. Com um dia filtrado, o botão vira "Copy This Day" e copia só aquele dia. Se o navegador recusar, um aviso diz.
- **Impresso ou em PDF**, sai em preto no branco, sem os botões; os cartões abertos saem com os detalhes. Sem JavaScript, a página diz que precisa dele.
- **Endereço errado:** `404.html`, com um 404 de verdade. Sem ela, o Cloudflare Pages devolvia o programa para qualquer endereço.
- **Cabeçalhos** em `_headers`: CSP que não deixa a página carregar nem mandar nada para fora (só o aviso do fotos), e bloqueio de moldura (`frame-ancestors 'none'`). Só roda script de arquivo: um `<script>` ou `onclick` escrito no HTML não roda, então todo botão é tratado no ouvinte de `click` do `app.js`. A mesma regra barra o script contra robôs que a Cloudflare põe nas páginas, e com ele o cookie de 1 ano que ele gravava.
- **O primeiro desenho espera o `app.js`** (`blocking="render"`, só funciona no `<head>`): a página nasce com a lista pronta.
- **Testes:** `node --test tests/*.test.mjs`, a cada PR (`.github/workflows/checks.yml`).
- **Contrato com o status.lucafchala.com:** a página precisa conter a palavra `Hevy`; é o que o monitor procura.

## Aviso de lançamento de álbum (fotos)

O `index.html` carrega `https://fotos.lucafchala.com/destaque.js` (com `async fetchpriority="high"`, antes do `</body>`, e um `preload` no `<head>`). O script já vem com os dados do álbum, não faz outro pedido e **só desenha algo quando o fotos lança um álbum com "Destaque máximo no site"** marcado: uma faixa azul no topo, "TURMA 2026 · COLÉGIO SANTA CRUZ **Entre Nós** · o álbum está no ar · Ver o álbum →". Em 21/12/2026 o destaque está ligado, com o Entre Nós; quando for desligado no painel do fotos, nada aparece.

- A faixa vive num shadow root fechado, então o CSS desta página não a afeta e ela não afeta a página. É montada sem `innerHTML` e sem cookie.
- O × esconde a faixa por 3 dias naquele aparelho (`localStorage`).
- Se o fotos estiver fora do ar, nada aparece e a página segue normal.
- **O `preload` pede o aviso cedo, e ele roda no fim do `<body>`.** Com a página esperando o `app.js`, a faixa costuma sair junto com o primeiro desenho, sem empurrar nada (medido em 24/12/2026 num celular lento simulado: em 9 de 12 aberturas; antes, em nenhuma, e a página descia 44 px). No `<head>` o script não pode ficar: ele desiste se rodar antes de existir `<body>`. Nada espera por ele: com o fotos lento ou fora do ar, a página aparece e funciona igual.
- A CSP do site (`_headers`) libera `https://fotos.lucafchala.com` em `script-src` por causa deste aviso.
- Para tirar: apague a linha do script e a do `preload`.
- O quadro de todos os sites (quais usam este script e quais usam a versão posta pelo servidor) está no `docs/ALBUM.md` do fotos, "Aviso nos outros sites".
