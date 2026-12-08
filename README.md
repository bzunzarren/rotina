# Rotina de treino — Bruna & Fran

## Atualizar o treino
O treino vem da planilha **`public/treino.xlsx`** (aba "Cronograma").
Para mudar ou continuar o treino: edite a planilha e **substitua o `public/treino.xlsx` no GitHub** (mesmo nome).
O Netlify publica sozinho e o app já mostra o novo treino.

Regras da planilha:
- Colunas: `Data | Dia | Modalidade | Feito | Treino | Horário | Observações | Semana` (as que o app usa: Data, Modalidade, Treino, Horário, Observações).
- Modalidades: Corrida, Pedal, Natação, Musculação, Pilates, Jiu-jitsu, Futevôlei, Descanso.
- Minutos: o app lê do texto do treino (ex.: `50'`, `~34'`). Natação: soma os metros do texto (ex.: `200m + 6x100m`).
- Pode adicionar semanas novas no fim. As marcações já feitas continuam, desde que a data e a modalidade daquele treino não mudem.

## Outros arquivos
- `public/planos.js` — nomes, treinos fixos de cada pessoa (jiu e futevôlei da Bruna) e meta padrão de corrida.
- `public/app.js` — lógica da página. `public/xlsx.mini.min.js` — leitor de planilha.
- `netlify/functions/api.mts` — login pelo nome (BRUNA / FRAN) e gravação dos dados (Netlify Blobs).

## Como funciona
- Cada uma marca só o que é seu; no topo dá pra ver a rotina da outra (só leitura).
- Corrida e natação pedem os km; pedal pede os minutos; musculação e pilates contam dias. Tudo soma na meta da semana (segunda a domingo).
- Metas padrão vêm da planilha (pedal = minutos previstos, natação = metros previstos, musculação/pilates = dias previstos); corrida usa a última meta definida. Dá pra ajustar em "Ajustar meta".
- "Não fiz" joga o treino pro dia mais leve que sobra na semana (descanso só em último caso). Jiu e futevôlei não são remanejados.
- "+ Adicionar treino feito neste dia" registra extras. Histórico mostra as duas lado a lado.

Variável necessária no Netlify: `AUTH_SECRET`.
