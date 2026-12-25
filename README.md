# treino.lucafchala.com

"Nippard UPPPL → Hevy": o programa de cinco dias (upper, lower, pull, push, legs) em cartões, para escolher a variação de cada exercício e copiar a lista pronta para montar os modelos no Hevy.

**No ar:** <https://treino.lucafchala.com> (Cloudflare Pages, publica cada push na `main`). A página é `noindex`.

## Como é feito

Um arquivo só, `index.html`, sem build. O programa é o objeto `PROGRAM` no `<script>`: dias, exercícios, séries, repetições, descanso e alternativas. Para mudar o treino, edite ali.

- **Filtro por dia**, preso no topo ao rolar. O último dia escolhido fica salvo no navegador (`localStorage`, chave `nippard_hevy_day`) e é o que abre na próxima visita.
- **Cartões** que abrem com os detalhes de cada exercício, também pelo teclado (Enter ou espaço).
- **Escolhas salvas só no navegador** (`localStorage`, chave `nippard_hevy_v2`).
- **"Copy Hevy List"** copia a lista com as escolhas feitas. Com um dia filtrado, o botão vira "Copy This Day" e copia só aquele dia. Se o navegador recusar, um aviso diz.
- **Endereço errado:** `404.html`, com um 404 de verdade. Sem ela, o Cloudflare Pages devolvia o programa para qualquer endereço.
- **Cabeçalhos** em `_headers`: CSP que não deixa a página carregar nem mandar nada para fora (só o aviso do fotos), e bloqueio de moldura (`frame-ancestors 'none'`).
- **Contrato com o status.lucafchala.com:** a página precisa conter a palavra `Hevy`; é o que o monitor procura.

## Aviso de lançamento de álbum (fotos)

O `index.html` carrega `https://fotos.lucafchala.com/destaque.js` (com `async fetchpriority="high"`, antes do `</body>`). O script já vem com os dados do álbum, não faz outro pedido e **só desenha algo quando o fotos lança um álbum com "Destaque máximo no site"** marcado: uma faixa azul no topo, "TURMA 2026 · COLÉGIO SANTA CRUZ **Entre Nós** · o álbum está no ar · Ver o álbum →". Em 21/12/2026 o destaque está ligado, com o Entre Nós; quando for desligado no painel do fotos, nada aparece.

- A faixa vive num shadow root fechado, então o CSS desta página não a afeta e ela não afeta a página. É montada sem `innerHTML` e sem cookie.
- O × esconde a faixa por 3 dias naquele aparelho (`localStorage`).
- Se o fotos estiver fora do ar, nada aparece e a página segue normal.
- **O `fetchpriority="high"` é o mesmo dos outros sites, mas aqui não evita o empurrão:** esta página aparece sem esperar por nenhum script, então a faixa entra logo depois do primeiro desenho e empurra o resto 44 px para baixo. Medido em 24/12/2026 num celular lento simulado: uns 80 ms depois, CLS 0,05 (o limite do Google é 0,1), igual com e sem o atributo. No lucafchala.com, no url e no paste, que esperam os próprios scripts, ela já sai no primeiro desenho.
- A CSP do site (`_headers`) libera `https://fotos.lucafchala.com` em `script-src` por causa deste aviso.
- Para tirar: apague a linha do script.
- O quadro de todos os sites (quais usam este script e quais usam a versão posta pelo servidor) está no `docs/ALBUM.md` do fotos, "Aviso nos outros sites".
