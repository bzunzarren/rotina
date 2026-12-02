// ============================================================
// PLANOS DE CADA PESSOA
// Para mudar o plano de alguém: edite aqui e AUMENTE o número "v".
// Quando "v" muda, as semanas futuras (sem marcações) são refeitas com o plano novo.
// Linha de treino: [dia(0=Seg..6=Dom), 'HH:MM', modalidade, título, minutos, intensidade, horárioFixo(1/0), treinoChave(1/0)]
// "detalhes" usa a chave t0, t1, t2... = posição do treino na lista (começando em 0)
// Modalidades: nat, bike, run, brick, musc, jiu, fut, pil
// Intensidade: leve | moderado | forte
// ============================================================
const COACH={coach:true,tip:'Treino com o professor. Leve 750 ml de água.'};

window.PLANOS={
a:{
nome:'Bruna',
v:1,
treinos:[
[0,'05:00','bike','Pedal — Z2 contínuo',60,'moderado'],[0,'12:30','musc','Musculação — superiores',45,'moderado'],[0,'20:00','jiu','Jiu-jitsu',90,'forte',1],
[1,'06:00','run','Corrida — intervalado (tiros)',45,'forte',0,1],[1,'12:30','musc','Musculação — core + inferiores leve',40,'moderado'],[1,'21:00','fut','Futevôlei',90,'moderado',1],
[2,'06:30','nat','Natação — técnica e educativos',40,'moderado'],[2,'12:30','musc','Musculação — core + mobilidade',30,'leve'],[2,'20:00','jiu','Jiu-jitsu',90,'forte',1],
[3,'06:00','nat','Natação — séries de ritmo',45,'forte',0,1],[3,'12:30','musc','Musculação — superiores',45,'moderado'],[3,'21:00','fut','Futevôlei',90,'moderado',1],
[4,'06:30','run','Corrida — rodagem leve Z2',35,'leve'],[4,'12:30','musc','Musculação — core curto',20,'leve'],[4,'14:00','pil','Pilates',60,'leve',1],[4,'20:00','jiu','Jiu-jitsu',90,'forte',1],
[5,'05:00','brick','Brick — pedal longo + corrida de transição',140,'moderado',0,1],[5,'17:00','musc','Mobilidade / alongamento',20,'leve'],
[6,'07:00','run','Corrida longa Z2',70,'moderado',0,1],[6,'10:00','nat','Natação leve (opcional)',30,'leve'],[6,'17:00','musc','Musculação — inferiores',40,'moderado']
],
rotina:[
 {wake:'04:30',bed:'22:30'},
 {wake:'05:20',bed:'23:15'},
 {wake:'05:50',bed:'22:30'},
 {wake:'05:20',bed:'23:15'},
 {wake:'05:50',bed:'22:15'},
 {wake:'04:30',bed:'21:30',nap:'Cochilo de 30–40 min depois do almoço'},
 {wake:'06:00',bed:'21:30'}
],
detalhes:{
t0:{warm:['10 min bem leve, cadência 85–90 rpm'],main:['40 min em Z2 (esforço 4/10, dá pra conversar em frases)','A cada 10 min: 1 min de cadência alta (100+ rpm), sem aumentar a força'],cool:['10 min soltando, marcha leve'],tip:'É treino de base: se a respiração apertar, diminua. 1 caramanhola de água.'},
t1:{warm:['5 min de mobilidade de ombro: rotação de braços, elástico puxando pro peito'],main:['Supino com halteres — 3×10','Remada curvada — 3×10','Desenvolvimento com halteres — 3×10','Puxada na frente — 3×10','Rosca direta + tríceps na corda, um seguido do outro — 2×12','Prancha — 3×30 s'],cool:['Alongar peito e costas, 1 min cada'],tip:'Descanso de 60–90 s. Carga certa: termina a série sentindo que faria mais 2.'},
t2:COACH,
t3:{warm:['12 min de trote leve','Educativos 2× cada: skipping, anfersen (calcanhar no bumbum), elevação de joelho','3 acelerações de 20 s'],main:['6 × 400 m forte (esforço 8/10) com 1 min 30 s de trote entre eles','Sem pista? 6 × 2 min forte com 1 min 30 s de trote'],cool:['8 min de trote bem leve'],tip:'O 6º tiro tem que sair no mesmo ritmo do 1º. Se cair muito, comece mais devagar na próxima semana.'},
t4:{warm:['5 min de bike ou escada leve + 10 agachamentos sem peso'],main:['Agachamento goblet — 3×12','Afundo alternado — 3×10 cada perna','Elevação pélvica — 3×12','Panturrilha em pé — 3×15','Prancha lateral — 3×25 s cada lado','Dead bug — 3×10'],cool:['Alongar quadríceps e posterior, 1 min cada'],tip:'Carga moderada: hoje teve tiro de manhã. O objetivo é manter a força, não destruir a perna.'},
t5:COACH,
t6:{warm:['200 m de crawl fácil'],main:['Educativos 8 × 25 m (20 s de descanso): 2 braçada de um braço só, 2 cabeça fora d’água, 2 respirando a cada 3 braçadas, 2 nado completo alongando bem a braçada','4 × 100 m confortável respirando a cada 3, 30 s de descanso'],cool:['100 m solto (costas ou crawl)'],tip:'Total ~900 m. Foco em técnica, não em velocidade: braçada longa e corpo reto.'},
t7:{warm:['Gato-vaca — 10 vezes'],main:['Quadril 90/90 — 8 de cada lado','Ponte — 3×12','Bird-dog (braço e perna opostos) — 3×10','Prancha — 3×40 s'],cool:['Alongar posterior de coxa e flexor do quadril, 1 min cada lado'],tip:'Treino de recuperação: devagar e controlado.'},
t8:COACH,
t9:{warm:['200 m de crawl fácil + 100 m de pernada com prancha','4 × 25 m forte, 20 s de descanso'],main:['10 × 50 m em ritmo de prova (esforço 7–8/10), 30 s de descanso','1 × 200 m em ritmo constante, sem parar'],cool:['100 m bem solto'],tip:'Total ~1.100 m. Os 50 m são o ritmo dos seus 500 m de prova: forte, mas igual do 1º ao 10º.'},
t10:{warm:['5 min de mobilidade de ombro com elástico'],main:['Flexão de braço — 3 séries, parando 2 antes do máximo','Remada unilateral com halter — 3×10 cada','Desenvolvimento Arnold — 3×10','Puxada com pegada neutra — 3×10','Face pull (corda na polia alta) — 3×15','Pallof press (anti-rotação) — 3×10 cada lado'],cool:['Alongar ombro e peito, 1 min cada'],tip:'Face pull e remada protegem o ombro da natação e do jiu. Não pule.'},
t11:COACH,
t12:{warm:['5 min caminhando e trotando'],main:['25 min em Z2 (conversando tranquilo)'],cool:['5 min solto + alongamento leve de panturrilha'],tip:'Corrida de recuperação. Se estiver muito cansado do jiu, pode trocar por 30 min de caminhada rápida.'},
t13:{warm:['1 min de polichinelo leve'],main:['3 voltas sem pausa: prancha 30 s, dead bug 10, ponte de uma perna 8 cada, superman 10'],cool:['Respiração lenta 1 min'],tip:'Curto de propósito: hoje ainda tem pilates e jiu.'},
t14:COACH,
t15:COACH,
t16:{warm:['Pedal: 15 min leve subindo a cadência aos poucos'],main:['Pedal: 90 min em Z2, com 3 × 8 min em ritmo de prova (6–7/10) e 5 min leve entre eles','Transição: deixe o tênis pronto e troque em menos de 2 min','Corrida: 5 min achando o ritmo, 10 min em ritmo de prova, 5 min de trote'],cool:['5 min caminhando + alongamento'],tip:'É o treino mais importante da semana. A perna “pesada” no começo da corrida é normal: passa em 5 min.'},
t17:{warm:['Gato-vaca — 10'],main:['Quadril 90/90 — 8 cada lado','Alongamento de flexor do quadril — 1 min cada','Panturrilha na parede — 1 min cada','Peito na porta — 1 min'],cool:['Deitar de pernas pra cima na parede — 3 min'],tip:'Recupera do brick. Sem pressa.'},
t18:{warm:['10 min de trote bem leve'],main:['55 min em Z2 (conversando)','Se cansar, pode caminhar 1 min a cada 10 min'],cool:['5 min solto'],tip:'Ritmo lento de propósito: o longão ensina o corpo a queimar gordura.'},
t19:{warm:['100 m bem solto'],main:['600 m contínuos alternando 100 m de crawl e 50 m de costas'],cool:['100 m solto'],tip:'Opcional. É natação de recuperação, sem esforço.'},
t20:{warm:['5 min de bike leve + 10 agachamentos sem peso'],main:['Agachamento (livre ou goblet) — 4×8','Levantamento terra romeno — 3×10','Agachamento búlgaro — 3×8 cada perna','Elevação pélvica — 3×10','Panturrilha — 3×15','Prancha copenhagen (adutor) — 2×20 s cada'],cool:['Alongar quadril e posterior, 1 min cada'],tip:'É o dia de perna mais pesado: segunda começa com pedal leve, dá tempo de recuperar.'}
}
},

b:{
nome:'Fran',
v:1,
treinos:[
// (aguardando o cronograma da Fran)
],
rotina:[
 {wake:'06:00',bed:'22:30'},{wake:'06:00',bed:'22:30'},{wake:'06:00',bed:'22:30'},{wake:'06:00',bed:'22:30'},{wake:'06:00',bed:'22:30'},{wake:'07:00',bed:'23:00'},{wake:'07:00',bed:'22:30'}
],
detalhes:{}
}
};
