// ============================================================
// CONFIGURAÇÃO
// O treino vem da planilha public/treino.xlsx (aba "Cronograma").
// Para atualizar o treino: troque o treino.xlsx no GitHub mantendo as colunas
//   Data | Dia | Modalidade | Feito | Treino | Horário | Observações | Semana
// Modalidades aceitas: Corrida, Pedal, Natação, Musculação, Pilates, Jiu-jitsu, Futevôlei, Descanso
// ============================================================
window.CONFIG={
  planilha:'treino.xlsx',
  metaCorridaKm:8   // meta padrão de corrida por semana (cada uma pode ajustar no app)
};

// Pessoas. "fixos" = treinos que se repetem toda semana: [diaDaSemana(0=Seg..6=Dom), horário, modalidade, título, minutos]
window.PESSOAS={
  a:{nome:'Bruna',fixos:[
    [0,'20:00','jiu','Jiu-jitsu',90],[2,'20:00','jiu','Jiu-jitsu',90],[4,'20:00','jiu','Jiu-jitsu',90],
    [1,'21:00','fut','Futevôlei',90],[3,'21:00','fut','Futevôlei',90]
  ]},
  b:{nome:'Fran',fixos:[]}
};
