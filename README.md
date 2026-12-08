# Rotina de treino — Bruna & Fran (ciclo de 21 dias)

- `public/planos.js` — **o ciclo** (data de início, metas da semana, treinos dia a dia) e os treinos fixos de cada pessoa (jiu e futevôlei da Bruna).
- `public/app.js` — a lógica da página.
- `public/index.html` — a página.
- `netlify/functions/api.mts` — login pelo nome e gravação dos dados (Netlify Blobs).

## Como funciona
- Login digitando o nome: BRUNA ou FRAN (lista `NAMES` em `api.mts`).
- Cada uma marca só o que é seu; no topo dá pra ver a rotina da outra (só leitura).
- Corrida e natação pedem os km; pedal pede os minutos; musculação e pilates contam dias. Tudo soma na meta da semana.
- "+ Adicionar treino feito neste dia" registra treinos extras.
- "Não fiz" joga o treino pro dia mais leve que sobra na semana (descanso só em último caso). Jiu e futevôlei (horário fixo) não são remanejados.
- Histórico mostra as duas lado a lado, dia a dia, mais o total por modalidade.

## Publicar mudanças
Suba os arquivos no GitHub (repositório `rotina`) — o Netlify publica sozinho.
Variável necessária no Netlify: `AUTH_SECRET`.
