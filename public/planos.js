// ============================================================
// CICLO DE TREINO — igual para as duas pessoas
// Linha: [data, modalidade, horário, treino, observação, minutos]
// Modalidades: run=Corrida, bike=Pedal, nat=Natação, musc=Musculação, pil=Pilates, jiu, fut, rest=Descanso
// Para mudar algo: edite aqui. As marcações já feitas continuam (a chave é a posição da linha).
// ============================================================
window.CICLO={
  inicio:'2026-12-07',
  dias:21,
  // Meta padrão de cada semana (cada uma pode ajustar a sua no app)
  metas:{1:{km:8,min:110},2:{km:9,min:130},3:{km:10,min:140}}
};

window.PLANO=[
  ["2026-12-07", "run", "Manhã", "5' caminhada + 8x (1' trote leve / 2' caminhada) + 5' caminhada (~34')", "Início! Trote em ritmo de conversa", 34],
  ["2026-12-07", "musc", "Tarde", "Superior A: supino (ou flexão), remada baixa, desenvolvimento, puxada frente, rosca + tríceps — 3x12, carga moderada", "", 0],
  ["2026-12-08", "bike", "05:00", "50' contínuo em Z2 (leve), cadência 85–90 rpm", "", 50],
  ["2026-12-08", "musc", "Tarde", "Inferior A: agachamento, leg press, stiff, panturrilha em pé, prancha 3x30\" — 3x12", "Depois do pedal: carga moderada", 0],
  ["2026-12-09", "run", "Manhã", "5' caminhada + 10x (1' trote / 1'30\" caminhada) + 5' caminhada (~35')", "Pernas podem estar pesadas do dia anterior — vá leve", 35],
  ["2026-12-09", "musc", "Tarde", "Superior B: puxada frente, supino inclinado, remada unilateral, elevação lateral, face pull — 3x12", "", 0],
  ["2026-12-10", "nat", "Manhã", "~30': 200m aquecimento + 8x50m educativos (desc. 30\") + 200m solto", "Foco em técnica e respiração", 30],
  ["2026-12-10", "musc", "Tarde", "Inferior B + Core: afundo/búlgaro, cadeira flexora, elevação pélvica, panturrilha sentado, prancha lateral, dead bug — 3x12", "", 0],
  ["2026-12-11", "nat", "Manhã", "~30': 200m aquecimento + 6x100m leve (desc. 30\") + 100m solto", "", 30],
  ["2026-12-11", "pil", "14:00", "Aula com professor", "", 60],
  ["2026-12-12", "bike", "05:00", "60' contínuo em Z2 → transição direta para a corrida", "Brick: deixe o tênis pronto", 60],
  ["2026-12-12", "run", "Logo após o pedal", "Brick: 10' alternando 1' trote / 1' caminhada", "", 10],
  ["2026-12-13", "rest", "—", "Descanso total (alongamento leve opcional)", "", 0],
  ["2026-12-14", "run", "Manhã", "5' caminhada + 8x (2' trote / 1'30\" caminhada) + 5' caminhada (~38')", "", 38],
  ["2026-12-14", "musc", "Tarde", "Superior A — 3x10, aumente um pouco a carga", "", 0],
  ["2026-12-15", "bike", "05:00", "60' em Z2 com 4x 3' de cadência alta (95–100 rpm), 3' leve entre", "", 60],
  ["2026-12-15", "musc", "Tarde", "Inferior A — 3x10, aumente um pouco a carga", "Depois do pedal: carga moderada", 0],
  ["2026-12-16", "run", "Manhã", "5' caminhada + 8x (2' trote / 1' caminhada) + 5' caminhada (~34')", "", 34],
  ["2026-12-16", "musc", "Tarde", "Superior B — 3x10, aumente um pouco a carga", "", 0],
  ["2026-12-17", "nat", "Manhã", "~35': 200m aquec. + 4x50m educativos + 6x100m moderado (desc. 20\") + 100m solto", "", 35],
  ["2026-12-17", "musc", "Tarde", "Inferior B + Core — 3x10, aumente um pouco a carga", "", 0],
  ["2026-12-18", "nat", "Manhã", "~35': 200m aquec. + 2x300m contínuo leve (desc. 1') + 4x50m forte + 100m solto", "", 35],
  ["2026-12-18", "pil", "14:00", "Aula com professor", "", 60],
  ["2026-12-19", "bike", "05:00", "70' contínuo em Z2 → transição direta para a corrida", "Brick", 70],
  ["2026-12-19", "run", "Logo após o pedal", "Brick: 12' alternando 2' trote / 1' caminhada", "", 12],
  ["2026-12-20", "rest", "—", "Descanso total (alongamento leve opcional)", "", 0],
  ["2026-12-21", "run", "Manhã", "5' caminhada + 6x (3' trote / 1' caminhada) + 5' caminhada (~34')", "", 34],
  ["2026-12-21", "musc", "Tarde", "Superior A — 4x10", "", 0],
  ["2026-12-22", "bike", "05:00", "60' em Z2 com 5x 4' moderado (Z3) / 3' leve", "", 60],
  ["2026-12-22", "musc", "Tarde", "Inferior A — 4x10", "Depois do pedal: carga moderada", 0],
  ["2026-12-23", "run", "Manhã", "5' caminhada + 5x (4' trote / 1' caminhada) + 5' caminhada (~35')", "", 35],
  ["2026-12-23", "musc", "Tarde", "Superior B — 4x10", "", 0],
  ["2026-12-24", "nat", "Manhã", "~40': 300m aquec. + 4x50m educativos + 8x100m moderado (desc. 20\") + 100m solto", "Véspera de Natal — confira o horário da piscina", 40],
  ["2026-12-24", "musc", "Tarde", "Inferior B + Core — 4x10", "", 0],
  ["2026-12-25", "nat", "Manhã", "~40': 200m aquec. + 500m contínuo + 4x50m forte + 100m solto", "Natal — se a piscina estiver fechada, passe para sábado à tarde", 40],
  ["2026-12-25", "pil", "14:00", "Aula com professor", "Natal — se não houver aula, faça 20' de mobilidade em casa", 60],
  ["2026-12-26", "bike", "05:00", "80' contínuo em Z2 → transição direta para a corrida", "Brick", 80],
  ["2026-12-26", "run", "Logo após o pedal", "Brick: 15' alternando 3' trote / 1' caminhada", "", 15],
  ["2026-12-27", "rest", "—", "Descanso total — fim do ciclo de 21 dias!", "", 0]
];

// Pessoas. "fixos" = treinos que se repetem toda semana no ciclo: [diaDaSemana(0=Seg..6=Dom), horário, modalidade, título, minutos]
window.PESSOAS={
  a:{nome:'Bruna',fixos:[
    [0,'20:00','jiu','Jiu-jitsu',90],[2,'20:00','jiu','Jiu-jitsu',90],[4,'20:00','jiu','Jiu-jitsu',90],
    [1,'21:00','fut','Futevôlei',90],[3,'21:00','fut','Futevôlei',90]
  ]},
  b:{nome:'Fran',fixos:[]}
};
