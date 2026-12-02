# Rotina de treino — 2 pessoas

- `public/index.html` — a página (login, dia, semana, editor).
- `public/planos.js` — **o plano de cada pessoa** (nome, treinos, horários de acordar/dormir, detalhes dos treinos).
  Para trocar o plano de alguém: edite e **aumente o `v`** daquela pessoa.
- `netlify/functions/api.mts` — login e gravação dos dados (Netlify Blobs).

## Acesso
- Cada pessoa entra digitando o nome: BRUNA ou FRAN (os nomes aceitos ficam em `NAMES`, em `netlify/functions/api.mts`).
- Cada uma só marca os próprios treinos; a outra vê em modo leitura pelo seletor no topo.

## Publicar
O site precisa de build (tem função), então **não funciona arrastando a pasta** no Netlify Drop.
Use o GitHub: suba estes arquivos num repositório e, no Netlify, em
Project configuration → Build & deploy → Link repository, escolha o repo.
Build command: vazio · Publish directory: `public`.
