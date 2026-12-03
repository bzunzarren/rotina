// ============================================================
// CICLO DE TREINO — igual para as duas pessoas
// Linha: [data, modalidade, horário, treino, observação, minutos]
// Modalidades: run=Corrida, bike=Pedal, nat=Natação, musc=Musculação, pil=Pilates, jiu, fut, rest=Descanso
// Para mudar algo: edite aqui. As marcações já feitas continuam (a chave é a posição da linha).
// ============================================================
window.CICLO={
  inicio:'2026-12-03',
  dias:21,
  // Meta padrão de cada semana (cada uma pode ajustar a sua no app)
  // run = km de corrida · bike = min de pedal · nat = km de natação · musc e pil = dias
  metas:{
    1:{run:8, bike:110,nat:1.7,musc:4,pil:1},
    2:{run:9, bike:130,nat:2.2,musc:4,pil:1},
    3:{run:10,bike:140,nat:2.4,musc:4,pil:1}
  }
};

window.PLANO=[
  ["2026-12-03", "run", "Manhã", "5' caminhada + 8x (1' trote leve / 2' caminhada) + 5' caminhada (~34')", "Início! Trote em ritmo de conversa", 34],
  ["2026-12-03", "musc", "Tarde", "Superior A: supino (ou flexão), remada baixa, desenvolvimento, puxada frente, rosca + tríceps — 3x12, carga moderada", "", 0],
  ["2026-12-04", "bike", "05:00", "50' contínuo em Z2 (leve), cadência 85–90 rpm", "", 50],
  ["2026-12-04", "musc", "Tarde", "Inferior A: agachamento, leg press, stiff, panturrilha em pé, prancha 3x30\" — 3x12", "Depois do pedal: carga moderada", 0],
  ["2026-12-05", "run", "Manhã", "5' caminhada + 10x (1' trote / 1'30\" caminhada) + 5' caminhada (~35')", "Pernas podem estar pesadas do dia anterior — vá leve", 35],
  ["2026-12-05", "musc", "Tarde", "Superior B: puxada frente, supino inclinado, remada unilateral, elevação lateral, face pull — 3x12", "", 0],
  ["2026-12-06", "nat", "Manhã", "~30': 200m aquecimento + 8x50m educativos (desc. 30\") + 200m solto", "Foco em técnica e respiração", 30],
  ["2026-12-06", "musc", "Tarde", "Inferior B + Core: afundo/búlgaro, cadeira flexora, elevação pélvica, panturrilha sentado, prancha lateral, dead bug — 3x12", "", 0],
  ["2026-12-07", "nat", "Manhã", "~30': 200m aquecimento + 6x100m leve (desc. 30\") + 100m solto", "", 30],
  ["2026-12-07", "pil", "14:00", "Aula com professor", "", 60],
  ["2026-12-08", "bike", "05:00", "60' contínuo em Z2 → transição direta para a corrida", "Brick: deixe o tênis pronto", 60],
  ["2026-12-08", "run", "Logo após o pedal", "Brick: 10' alternando 1' trote / 1' caminhada", "", 10],
  ["2026-12-09", "rest", "—", "Descanso total (alongamento leve opcional)", "", 0],
  ["2026-12-10", "run", "Manhã", "5' caminhada + 8x (2' trote / 1'30\" caminhada) + 5' caminhada (~38')", "", 38],
  ["2026-12-10", "musc", "Tarde", "Superior A — 3x10, aumente um pouco a carga", "", 0],
  ["2026-12-11", "bike", "05:00", "60' em Z2 com 4x 3' de cadência alta (95–100 rpm), 3' leve entre", "", 60],
  ["2026-12-11", "musc", "Tarde", "Inferior A — 3x10, aumente um pouco a carga", "Depois do pedal: carga moderada", 0],
  ["2026-12-12", "run", "Manhã", "5' caminhada + 8x (2' trote / 1' caminhada) + 5' caminhada (~34')", "", 34],
  ["2026-12-12", "musc", "Tarde", "Superior B — 3x10, aumente um pouco a carga", "", 0],
  ["2026-12-13", "nat", "Manhã", "~35': 200m aquec. + 4x50m educativos + 6x100m moderado (desc. 20\") + 100m solto", "", 35],
  ["2026-12-13", "musc", "Tarde", "Inferior B + Core — 3x10, aumente um pouco a carga", "", 0],
  ["2026-12-14", "nat", "Manhã", "~35': 200m aquec. + 2x300m contínuo leve (desc. 1') + 4x50m forte + 100m solto", "", 35],
  ["2026-12-14", "pil", "14:00", "Aula com professor", "", 60],
  ["2026-12-15", "bike", "05:00", "70' contínuo em Z2 → transição direta para a corrida", "Brick", 70],
  ["2026-12-15", "run", "Logo após o pedal", "Brick: 12' alternando 2' trote / 1' caminhada", "", 12],
  ["2026-12-16", "rest", "—", "Descanso total (alongamento leve opcional)", "", 0],
  ["2026-12-17", "run", "Manhã", "5' caminhada + 6x (3' trote / 1' caminhada) + 5' caminhada (~34')", "", 34],
  ["2026-12-17", "musc", "Tarde", "Superior A — 4x10", "", 0],
  ["2026-12-18", "bike", "05:00", "60' em Z2 com 5x 4' moderado (Z3) / 3' leve", "", 60],
  ["2026-12-18", "musc", "Tarde", "Inferior A — 4x10", "Depois do pedal: carga moderada", 0],
  ["2026-12-19", "run", "Manhã", "5' caminhada + 5x (4' trote / 1' caminhada) + 5' caminhada (~35')", "", 35],
  ["2026-12-19", "musc", "Tarde", "Superior B — 4x10", "", 0],
  ["2026-12-20", "nat", "Manhã", "~40': 300m aquec. + 4x50m educativos + 8x100m moderado (desc. 20\") + 100m solto", "Véspera de Natal — confira o horário da piscina", 40],
  ["2026-12-20", "musc", "Tarde", "Inferior B + Core — 4x10", "", 0],
  ["2026-12-21", "nat", "Manhã", "~40': 200m aquec. + 500m contínuo + 4x50m forte + 100m solto", "Natal — se a piscina estiver fechada, passe para sábado à tarde", 40],
  ["2026-12-21", "pil", "14:00", "Aula com professor", "Natal — se não houver aula, faça 20' de mobilidade em casa", 60],
  ["2026-12-22", "bike", "05:00", "80' contínuo em Z2 → transição direta para a corrida", "Brick", 80],
  ["2026-12-22", "run", "Logo após o pedal", "Brick: 15' alternando 3' trote / 1' caminhada", "", 15],
  ["2026-12-23", "rest", "—", "Descanso total — fim do ciclo de 21 dias!", "", 0]
];

// Pessoas. "fixos" = treinos que se repetem toda semana no ciclo: [diaDaSemana(0=Seg..6=Dom), horário, modalidade, título, minutos]
window.PESSOAS={
  a:{nome:'Bruna',fixos:[
    [0,'20:00','jiu','Jiu-jitsu',90],[2,'20:00','jiu','Jiu-jitsu',90],[4,'20:00','jiu','Jiu-jitsu',90],
    [1,'21:00','fut','Futevôlei',90],[3,'21:00','fut','Futevôlei',90]
  ]},
  b:{nome:'Fran',fixos:[]}
};
