/* Datos de La Lucha por el Reino Torrija — reglas de campaña y resumen de facciones de SAGA: Edad de la Magia */
window.T = (function () {

const MOTIVACIONES = [
  { id: 'tierras', nombre: 'Dominios del Trono', valor: 'Tierras', d6: '1-2', texto: 'Un reino que gobernar: los trigales de Torrija, sus villas y sus vasallos.' },
  { id: 'riqueza', nombre: 'El Tesoro del Dragón', valor: 'Riqueza', d6: '3-4', texto: 'Oro, gemas, reliquias y artefactos mágicos; con ellos se compran ejércitos y lealtades.' },
  { id: 'reputacion', nombre: 'La Canción de los Bardos', valor: 'Reputación', d6: '5-6', texto: 'Que su nombre se cante en todas las tabernas mucho después de su muerte.' }
];

const DONES = [
  ['Sangre de Dragón', 'La primera vez en cada partida que tu Señor use Resistencia, cada FATIGA cancela 2 bajas en lugar de 1.'],
  ['Aura de Mando', 'Tu Señor usa Estamos a sus Órdenes sobre unidades a M o menos, en lugar de C.'],
  ['Arma Ancestral', 'Tu Señor obtiene +1 en sus dados de ataque en Cuerpo a cuerpo, sin penalizar su Armadura.'],
  ['Favor de los Dioses', 'Una vez por partida, en tu fase de Órdenes, puedes volver a lanzar cualquier número de tus dados SAGA.'],
  ['Afinidad Arcana', 'Cuando uno de tus Hechiceros tira en la Tabla de Abuso de Poder, puede modificar el total en +1 o -1.'],
  ['Montura Legendaria', 'Montado: no sufre FATIGA por terminar en terreno accidentado. A pie: su distancia de carga es L.']
];

const FEUDOS = [
  { id: 'trigales', nombre: 'Marca de los Trigales', ventaja: 'En el paso de Reclutamiento post-batalla, añade 2 Levas gratis a una unidad existente.', x: 785, y: 345 },
  { id: 'sal', nombre: 'Paso de la Sal', ventaja: 'Una vez por Temporada, contrata Mercenarios sin gastar Riqueza.', x: 985, y: 455 },
  { id: 'abadia', nombre: 'Abadía de las Ánimas', ventaja: 'Una vez por Temporada, repite una tirada en la Tabla de Heridas o en la de Bajas de Héroes y Monstruos.', x: 992, y: 552 },
  { id: 'llanuras', nombre: 'Llanuras del Pan Dorado', ventaja: 'Ignora los resultados Cosecha Pobre y Plaga y Maleficio de la Tabla del Destino.', x: 705, y: 573 },
  { id: 'melado', nombre: 'Puerto Melado', ventaja: 'Cuando declaras Defensa, ganas +1 Riqueza adicional por el comercio marítimo.', x: 640, y: 482 },
  { id: 'colmenares', nombre: 'Colmenares del Bosque Viejo', ventaja: 'Una vez por Temporada, ignora un resultado Gravemente Herido de tu Señor (la miel de los elfos cura).', x: 570, y: 370 }
];
const CIUDADELA = { id: 'ciudadela', nombre: 'Ciudadela de Torrija', ventaja: '+1 Punto de Victoria de Campaña al final de cada Temporada que la conserves. Solo se toma con El Asalto a la Ciudadela: un Pretendiente con al menos 2 Feudos puede declarar Invasión contra ella. Al final de la campaña vale +3 PV.', x: 800, y: 500 };

const LUGARES = [
  { nombre: 'Puente del Troll', x: 990, y: 744, esc: 9 },
  { nombre: 'Círculo de Piedras', x: 620, y: 675, esc: 5 },
  { nombre: 'Colina del Coloso', x: 973, y: 363, esc: 6 },
  { nombre: 'Torre de Valkeras', x: 580, y: 766, esc: 12 },
  { nombre: 'Bosque Hechizado', x: 378, y: 420, esc: 10 }
];

/* Zonas pulsables del mapa (coordenadas de mapa.jpg, 1536 × 1024) */
const ZONAS = {"faccion":{"reinos":"M537,22 L601,263 L621,263 L633,256 L675,256 L682,245 L767,244 L783,238 L825,238 L842,248 L879,249 L901,259 L939,259 L952,266 L994,269 L1007,273 L1103,27 L1103,22Z","subterraneos":"M1106,22 L1007,274 L1017,289 L1040,298 L1041,340 L1057,360 L1064,395 L1104,428 L1104,453 L1127,483 L1127,507 L1118,526 L1118,543 L1112,550 L1103,550 L1092,566 L1507,452 L1507,22Z","nomuertos":"M1507,454 L1088,569 L1063,583 L1060,589 L1052,590 L1187,1001 L1191,1001 L1192,787 L1507,787Z","horda":"M1052,597 L1046,598 L1028,626 L983,628 L955,648 L925,652 L915,664 L832,668 L815,659 L794,656 L787,643 L777,642 L777,633 L773,630 L705,630 L535,986 L532,1001 L1185,1001Z","otros":"M160,483 L151,541 L241,720 L256,810 L266,817 L531,817 L532,983 L536,983 L702,636 L702,630 L691,630 L659,614 L634,612 L614,588 L595,584 L592,555 L577,554 L568,546 L555,514 L536,500 L532,474 L504,446 L501,438Z","naturaleza":"M227,22 L241,90 L181,165 L181,256 L211,360 L166,449 L161,481 L498,437 L492,418 L457,392 L457,370 L466,358 L469,322 L493,303 L500,283 L525,256 L549,256 L561,263 L599,263 L536,23Z"},"feudo":{"trigales":"M669,257 L683,382 L731,433 L762,416 L800,409 L838,416 L867,432 L955,272 L955,267 L939,260 L901,260 L879,250 L842,249 L825,239 L783,239 L767,245 L682,246 L675,257Z","sal":"M958,268 L868,431 L881,468 L877,486 L863,508 L1126,495 L1126,483 L1103,453 L1103,428 L1063,395 L1056,360 L1040,340 L1039,298 L1017,290 L1000,271Z","abadia":"M1126,496 L865,509 L845,516 L856,666 L915,663 L925,651 L955,647 L983,627 L1028,625 L1051,589 L1060,588 L1063,582 L1080,574 L1103,549 L1114,547 L1117,526 L1126,507Z","llanuras":"M599,580 L599,584 L614,587 L634,611 L659,613 L691,629 L773,629 L778,633 L778,642 L787,642 L794,655 L815,658 L832,667 L855,666 L844,519 L814,526 L775,524 L748,513 L727,492 L723,492Z","melado":"M684,384 L533,470 L537,500 L556,514 L572,549 L593,555 L595,579 L603,577 L723,491 L720,459 L731,434Z","colmenares":"M668,257 L633,257 L621,264 L561,264 L549,257 L525,257 L501,283 L494,303 L470,322 L467,358 L458,370 L458,392 L493,418 L505,446 L528,469 L535,468 L682,382Z"}};

const ESCENARIOS = window.ESC;

const EVENTOS = {
  A: { nombre: 'Defensa', esc: 'Sin batalla propia: +1 Riqueza y un reclutamiento al empezar la Temporada.' },
  B: { nombre: 'Incursión', esc: '1-3 El Saqueo del Colmenar · 4-5 La Caravana del Mago · 6 Profanación del Santuario' },
  C: { nombre: 'Invasión', esc: '1-3 Las Puertas del Castillo · 4-5 El Círculo de Piedras · 6 El Despertar del Coloso' },
  D: { nombre: 'Encuentro', esc: '1-3 La Niebla de los Espíritus · 4-5 El Desafío del Campeón · 6 El Puente del Troll' },
  E: { nombre: 'Emboscada', esc: '1-3 Emboscada en el Bosque Hechizado · 4-5 La Caravana del Mago · 6 El Puente del Troll' },
  F: { nombre: 'Campo de batalla', esc: '1-3 El Torneo de los Pretendientes · 4-5 La Batalla de la Conjunción · 6 El Círculo de Piedras' },
  X: { nombre: 'Asalto a la Ciudadela', esc: 'Se juega siempre El Asalto a la Ciudadela de Torrija.' }
};
const TABLA_EVENTOS = { defensa: { defensa: 'A', incursion: 'A', invasion: 'A' }, incursion: { defensa: 'B', incursion: 'D', invasion: 'E' }, invasion: { defensa: 'C', incursion: 'E', invasion: 'F' } };

const ACCIONES = {
  incursion: { nombre: 'Incursión', sub: 'Ataque y saqueo', texto: 'Saqueo rápido contra un Señor rival. Si ganas: +1 Riqueza.' },
  invasion: { nombre: 'Invasión', sub: 'Conquista', texto: 'Ataque a gran escala contra un Feudo que linde con tu tierra natal o con uno de tus Feudos (o contra la Ciudadela, si eres Pretendiente con 2 Feudos). Lo defiende su dueño o la guarnición de la Regencia. Si ganas el asalto: +1 Tierras y el Feudo.' },
  defensa: { nombre: 'Defensa', sub: 'Descanso en tus tierras', texto: '+1 Riqueza al empezar y un reclutamiento (8 Levas, 20 Descerebrados, 4 Guerreros, 2 Guardias o 1 Criatura). Si te atacan y ganas: +1 Reputación. Podrás proponer una Alianza la Temporada siguiente. Puede tocarte llevar la guarnición de la Regencia.' }
};

/* Tipos de unidad: clase = categoría para los límites de campaña. porPunto = figuras por punto; coste = puntos de reclutamiento fijos por unidad;
   canje = figuras que se retiran para reclutarla (1/2 punto = 2 Guardias = 4 Guerreros = 6 Levas = 1 Criatura);
   dados = dados SAGA que genera en partida (no tiene nada que ver con su coste); solo = Banda legendaria que puede usarla */
const U = {
  senor: { nombre: 'Señor de la Guerra', clase: 'senor', dados: '1', coste: 0, fig: 1, arm: '5 (5)', agr: '8 (4)', nota: 'Obligatorio. Montado en bestia: Agresividad 10 e Imponente.' },
  hechicero: { nombre: 'Hechicero', clase: 'heroe', dados: '0', coste: 1, fig: 1, arm: '3 (4)', agr: '2 (0)', nota: 'Magia, Guardaespaldas, Desarmado.' },
  paladin: { nombre: 'Paladín', clase: 'heroe', dados: '0', coste: 0.5, canje: '2 Guardias, 4 Guerreros o 6 Levas', fig: 1, arm: '5 (5)', agr: '5 (0)', nota: 'Heroico: Agresividad 10 contra Monstruos y Criaturas.' },
  carro: { nombre: 'Carro de Guerra', clase: 'heroe', dados: '1', coste: 1, fig: 1, arm: '5 (5)', agr: '4 (2)', nota: 'Carga devastadora: Agresividad 8 al cargar sin FATIGA.' },
  behemoth: { nombre: 'Monstruo: Behemoth', clase: 'monstruo', dados: '1', coste: 1, fig: 1, arm: '4 (4)', agr: '14 (0)', nota: 'Imponente, Primitivo, Resistencia (2).' },
  titan: { nombre: 'Monstruo: Titán', clase: 'monstruo', dados: '1', coste: 1, fig: 1, arm: '5 (5)', agr: '12 (0)', nota: 'Imponente, Primitivo, Resistencia (2), Lento.' },
  azote: { nombre: 'Monstruo: Azote', clase: 'monstruo', dados: '1', coste: 1, fig: 1, arm: '4 (4)', agr: '10 (4)', nota: 'Vuela. Aliento, Imponente, Primitivo, Resistencia (2).' },
  bipedas: { nombre: 'Criaturas bípedas', clase: 'criatura', dados: '1', porPunto: 2, canje: '2 Guardias, 4 Guerreros o 6 Levas por Criatura', arm: '4 (4)', agr: '5 (1)', nota: 'Unidades de 2 a 6. Imponente, Resistencia (1).' },
  cuadrupedas: { nombre: 'Criaturas cuadrúpedas', clase: 'criatura', dados: '1', porPunto: 2, canje: '2 Guardias, 4 Guerreros o 6 Levas por Criatura', arm: '4 (3)', agr: '5 (1)', nota: 'Unidades de 2 a 6. Imponente, Veloz.' },
  voladoras: { nombre: 'Criaturas voladoras', clase: 'criatura', dados: '1', porPunto: 2, canje: '2 Guardias, 4 Guerreros o 6 Levas por Criatura', arm: '4 (3)', agr: '4 (1)', nota: 'Unidades de 2 a 6. Vuelan.' },
  guardias: { nombre: 'Guardias', clase: 'guardia', dados: '1', porPunto: 4, arm: '5 (5)', agr: '2 (1)', nota: '' },
  guerreros: { nombre: 'Guerreros', clase: 'guerrero', dados: '1 (4+ figuras)', porPunto: 8, arm: '4 (4)', agr: '1 (1/2)', nota: '' },
  levas: { nombre: 'Levas', clase: 'leva', dados: '1 (6+ figuras)', porPunto: 12, arm: '3 (3)', agr: '1/3 (1/2)', nota: '' },
  descerebrados: { nombre: 'Descerebrados', clase: 'leva', dados: '0', porPunto: 20, arm: '4 (4)', agr: '1/5 (0)', nota: 'Horda, Lento. Legales con 12-24 figuras. Nunca sufren FATIGA.' },
  enjambre: { nombre: 'Enjambre', clase: 'leva', dados: '1 (6+ figuras)', porPunto: 12, arm: '4 (3)', agr: '1/2 (0)', nota: 'Una unidad de Levas convertida sin coste. Insignificante, Diminuto.' },
  cazadores: { nombre: 'Cazadores', clase: 'guerrero', dados: '1 (4+ figuras)', porPunto: 8, arm: '3 (3)', agr: '1 (0)', nota: 'Hasta la mitad de tus Guerreros. Caza: Agresividad 2 al cargar, carga L.' },
  equipo: { nombre: 'Equipo de Destrucción', clase: 'guerrero', dados: '0', coste: 0.25, canje: '2 Guerreros', fig: 1, arm: '3 (4)', agr: '1 (3)', nota: 'Armas de fuego, Inestable y Peligroso. Máximo 2.' },
  maquina: { nombre: 'Máquina de Guerra', clase: 'maquina', dados: '0', coste: 0.5, canje: '4 Guerreros o 6 Levas', fig: 1, arm: '3-4 (4)', agr: '1-2 (4)', nota: 'Estática, Móvil o Voladora.' },
  lugarteniente: { nombre: 'Lugarteniente', clase: 'heroe', dados: '0', coste: 0.5, canje: '1 Criatura, 2 Guardias, 4 Guerreros o 6 Levas', fig: 1, arm: '5 (5)', agr: '4 (2)', nota: 'Uno por banda.' },
  fanaticos: { nombre: 'Fanáticos Entusiastas', clase: 'guerrero', dados: '1 (4+ figuras)', porPunto: 8, arm: '3 (3)', agr: '2 (0)', solo: 'La Orden Militante', nota: 'Unidades de 8, hasta 3. Primitivo.' },
  carrosDinastia: { nombre: 'Carros de la Dinastía', clase: 'guardia', dados: '1', porPunto: 2, fig: 4, arm: '4 (4)', agr: '2 (2)', solo: 'La Dinastía Real de Nephren-Ka', nota: 'Una unidad de 4 a 6. Arcos compuestos, Imponente, Resistencia (1).' }
};

const FACCIONES = [
  {
    id: 'reinos', nombre: 'Los Grandes Reinos', color: '#56708c', sector: 0,
    tierra: 'Imperio de Terranova y Santuario de la Aurora Blanca', feudo: 'trigales',
    lema: 'Civilización, héroes, ingenieros y el Memorial a los antiguos campeones.',
    intro: 'Imperios, ducados, ciudades-estado y teocracias: las civilizaciones más avanzadas, gobernadas por un poder central y envidiadas por sus vecinos. Sus soldados van bien armados y sus magos y sacerdotes acompañan a los ejércitos.',
    lugarteniente: ['Capitán', 'Usa Estamos a sus Órdenes, pero solo sobre Guardias, Guerreros o Levas.'],
    reglas: [
      'Señor montado en animal, bestia o montura alada; a pie puede llevar arma pesada.',
      'Hasta 2 Paladines (Héroes): retiran 2 Guardias, 4 Guerreros o 6 Levas cada uno.',
      'Hechiceros de las Escuelas de Energía y Luz.',
      '1 Monstruo, 1 unidad de Criaturas (no voladoras) y 1 Máquina de Guerra como máximo.',
      'Guardias montados o en montura alada (Volar); los montados pueden llevar arma pesada.',
      'Guerreros pueden ir montados. Levas con arco, ballesta o armas de fuego.'
    ],
    terreno: ['Memorial', 'Con una unidad de 8+ figuras a MC del Memorial y ningún enemigo a C, repites 1 dado SAGA en la fase de Órdenes.'],
    magia: 'Energía y Luz', monstruos: 1, maquinas: 1,
    tipos: ['senor', 'lugarteniente', 'paladin', 'hechicero', 'behemoth', 'titan', 'azote', 'bipedas', 'cuadrupedas', 'guardias', 'guerreros', 'fanaticos', 'levas', 'maquina'],
    legendarias: [
      { nombre: 'El Cónclave', coste: 3, fig: 4, clase: 'guardia', texto: 'Brazo militar del Gran Colegio de Magia: 4 figuras que cuentan como Guardias. Sin Hechiceros en la banda.' },
      { nombre: 'La Increíble y Extraordinaria Máquina', coste: 2, fig: 1, clase: 'maquina', texto: 'Máquina de Guerra legendaria en una base enorme (de 150 × 100 a 200 × 150 mm).' }
    ],
    motiv: ['Restaurar la ley y el orden de la Corona', 'Las arcas del reino y los gremios', 'La gesta del paladín que salvó Torrija'],
    rasgos: [
      ['Cartas de Fuero', 'Empieza con +1 Tierras. Cada victoria de Invasión: recluta 4 Levas gratis.'],
      ['Constructor de Memoriales', 'Cada Feudo conquistado: +1 Reputación. Tu Memorial afecta a C (en lugar de MC).'],
      ['Tesoro de la Corona', 'Empieza con +2 Riqueza. Puedes comprar Tierras dos veces por secuencia post-batalla.'],
      ['Gremios de Ingenieros', 'Una Máquina de Guerra extra al límite. Victoria en la que tu Máquina causó baja: +1 Riqueza.'],
      ['Paladín Juramentado', 'Tu Señor tiene Heroico. Si mata a un Monstruo o Héroe en Cuerpo a cuerpo: +1 Reputación.'],
      ['Estandarte del Sol', 'Empieza con +1 Reputación y Estandarte de Guerra. Nunca puede pagar el Tributo.']
    ],
    leyendas: [
      ['El Senescal Sin Nombre y los Caballeros de la Luz Dorada', 'Señor legendario', 'reputacion', ['Paladín Juramentado', 'Constructor de Memoriales'], 'Si muere, su heredero tampoco tiene nombre. Puede incluir un Paladín en Pegaso desde el inicio.'],
      ['Los Elfos Zafiro', 'Banda legendaria', 'riqueza', ['Tesoro de la Corona', 'Constructor de Memoriales'], 'Sin Levas: el límite de Tierras solo cuenta para Feudos y Poder.'],
      ['La Orden Militante', 'Banda legendaria', 'tierras', ['Cartas de Fuero', 'Estandarte del Sol'], 'No se alía con No Muertos ni Otros Mundos. Fanáticos Entusiastas (1 punto, 8 Guerreros, hasta 3).']
    ]
  },
  {
    id: 'subterraneos', nombre: 'Los Pueblos Subterráneos', color: '#4a4d52', sector: 1,
    tierra: 'Montañas de Plata y Ciudad-Piedra', feudo: 'sal',
    lema: 'Minas, túneles, máquinas, tozudez y rencores que nunca se olvidan.',
    intro: 'Razas que prosperan bajo las montañas y en laberintos de cuevas, desde enanos tecnológicos hasta alimañas que salen por las alcantarillas. Tozudos, ingeniosos y armados con artefactos peligrosos.',
    lugarteniente: ['Alquimista', 'Dispara una vez por turno a L sin FATIGA; a M o menos gana 1D3 dados de ataque, baja la Armadura del objetivo a 4 y le causa FATIGA si hace bajas.'],
    reglas: [
      'Señor montado en bestia; a pie puede llevar arma pesada.',
      'Hechiceros de las Escuelas de Metal y Tiempo.',
      '1 Monstruo, 1 unidad de Criaturas (no voladoras) y hasta 2 Máquinas de Guerra.',
      'Hasta 2 Equipos de Destrucción (retiran 2 Guerreros cada uno).',
      'Guardias montados en animales o con arma pesada. Guerreros con arma pesada, ballestas o armas de fuego.',
      'Levas con arcos u hondas.'
    ],
    terreno: ['Red Subterránea', 'Dos entradas de túnel. Una unidad que haga Maniobra a MC de una sale a MC de la otra (una unidad por fase).'],
    magia: 'Metal y Tiempo', monstruos: 1, maquinas: 2,
    tipos: ['senor', 'lugarteniente', 'hechicero', 'behemoth', 'titan', 'azote', 'bipedas', 'cuadrupedas', 'guardias', 'guerreros', 'equipo', 'levas', 'maquina'],
    legendarias: [
      { nombre: 'La Excavadora', coste: 1, fig: 1, clase: 'maquina', texto: 'Máquina de Guerra Móvil que excava y transporta tropas bajo tierra; cuenta como una de tus 2 Máquinas.' },
      { nombre: 'La Aberración Mutante', coste: 1, porPunto: 2, precio: '+1 punto sobre sus Criaturas', fig: 4, clase: 'criatura', texto: 'Promociona una unidad de hasta 4 Criaturas bípedas por 1 punto más (4 figuras: 2 + 1 = 3 puntos): ganan Regeneración.' }
    ],
    motiv: ['Túneles bajo cada villa del reino', 'Plata, sal y gemas de las minas', 'Vengar cada agravio escrito en el Libro'],
    rasgos: [
      ['Excavador Infatigable', 'Puedes invadir cualquier Feudo del mapa, aunque no linde con tu tierra natal ni con tus Feudos. Tu Red Subterránea va en todas tus partidas.'],
      ['Bastión de Piedra', 'Empieza con +1 Tierras. Si te ganan una Invasión, con 4+ conservas el Feudo.'],
      ['Minas Inagotables', 'Ignora Cosecha Pobre. Cada Temporada en Defensa: +1 Riqueza adicional.'],
      ['Maestro de Máquinas', 'Tus Máquinas no cuentan para el límite de campaña. 1 Riqueza: repite una tirada de Bajas de Máquina.'],
      ['Libro de Agravios', 'Anota a quien te derrote. Al vencerle: +1 Reputación y +1 PV, y tachas su nombre.'],
      ['Estoico', 'Tus unidades a M del Señor aguantan una FATIGA más antes de quedar agotadas.']
    ],
    leyendas: [
      ['Olfred Guntharsson y la Guarnición de Ciudad-Piedra', 'Señor legendario', 'reputacion', ['Bastión de Piedra', 'Maestro de Máquinas'], 'Defendiendo en Las Puertas del Castillo, su refuerzo llega con 5+.'],
      ['Los Enanos de las Montañas de Plata', 'Banda legendaria', 'riqueza', ['Minas Inagotables', 'Estoico'], 'Sin Monstruos, Levas ni Equipos. Estóicos y Decididos. Pueden incluir la Excavadora.'],
      ['Las Alimañas', 'Banda legendaria', 'tierras', ['Excavador Infatigable', 'Libro de Agravios'], 'Sin Guerreros, hasta 2 Monstruos. Pueden incluir Aberraciones Mutantes.']
    ]
  },
  {
    id: 'nomuertos', nombre: 'Las Legiones de los No Muertos', color: '#3d4857', sector: 2,
    tierra: 'Ducado de Sangre-Dragón y Pirámides de Nephren-Ka', feudo: 'abadia',
    lema: 'Reanimación, desgaste, terror y señores que no conocen la muerte.',
    intro: 'Nigromantes, vampiros, reyes momificados y espíritus que odian a los vivos. Sus hordas de cadáveres no sienten miedo ni cansancio y los muertos de cada batalla engrosan sus filas.',
    lugarteniente: ['Caballero Negro', 'Una vez por turno puede recibir la FATIGA que iba a sufrir un Héroe amigo.'],
    reglas: [
      'Señor montado en animal, bestia o bestia alada. Puede ser Nigromante (lanza hechizos).',
      'Hechiceros de las Escuelas de Muerte y Tiempo.',
      '1 Monstruo, 1 o más unidades de Criaturas y 1 Máquina Estática (solo retirando Guerreros).',
      'Guardias montados o con arma pesada. Guerreros con arco, nunca más unidades con arco que sin él.',
      'Sus Levas son Descerebrados: 20 por punto, unidades de 12 a 24, nunca sufren FATIGA y no generan dados.',
      'No puedes gastar más puntos en Descerebrados que en el resto de la banda.'
    ],
    terreno: ['La Cripta', 'Al usar Nigromancia sobre una unidad a C de la Cripta, la unidad gana 1 figura más.'],
    magia: 'Muerte y Tiempo', monstruos: 1, maquinas: 1,
    tipos: ['senor', 'lugarteniente', 'hechicero', 'behemoth', 'titan', 'azote', 'bipedas', 'cuadrupedas', 'voladoras', 'guardias', 'carrosDinastia', 'guerreros', 'descerebrados', 'maquina'],
    legendarias: [
      { nombre: 'Espectros', coste: 0, porPunto: 4, precio: 'como Guardias: 4 por punto', fig: 4, clase: 'guardia', texto: 'Sustituyen a una unidad de Guardias del mismo tamaño sin coste adicional. Aparecen cada turno, son intangibles y atraviesan al enemigo.' },
      { nombre: 'Los Cuatro Jinetes del Apocalipsis', coste: 2, fig: 4, clase: 'senor', texto: 'Son el Señor de la banda (Guardias montados). La banda no puede incluir otros Héroes.' }
    ],
    motiv: ['Un reino eterno de tumbas y vasallos sumisos', 'Los ajuares funerarios de reyes olvidados', 'Que los vivos tiemblen al oír su nombre'],
    rasgos: [
      ['Cosecha de Cadáveres', 'Al reclutar post-batalla, añade tantos Descerebrados como figuras perdió el enemigo (máx. 8).'],
      ['Tierra Maldita', 'Al ganar una Invasión, el perdedor pierde 1 Tierras. Ignora ¡Revuelta!, pero Fama no te afecta.'],
      ['Saqueador de Tumbas', 'Empieza con +1 Riqueza. Si murió algún Héroe en la batalla: +1 Riqueza.'],
      ['Usurero Inmortal', 'Al empezar cada Temporada con 4+ de Riqueza: +1 Riqueza.'],
      ['El Terror que Camina', 'Empieza con +1 Reputación. Contratar Mercenarios contra ti cuesta 2 Riqueza.'],
      ['Inmortal', 'Si tu Señor sale Muerto, con 3+ en 1D6 queda Gravemente Herido.']
    ],
    leyendas: [
      ['El Duque de Sangre-Dragón y los Malditos', 'Señor legendario', 'tierras', ['Inmortal', 'Cosecha de Cadáveres'], 'Cuando le toque elegir escenario, puede elegir La Niebla de los Espíritus.'],
      ['Los Cuatro Jinetes del Apocalipsis', 'Señor legendario (unidad)', 'reputacion', ['El Terror que Camina', 'Tierra Maldita'], 'Los Jinetes son el Señor; sin otros Héroes. Cada Jinete muerto vuelve con 3+.'],
      ['La Dinastía Real de Nephren-Ka', 'Banda legendaria', 'tierras', ['Usurero Inmortal', 'Inmortal'], 'Sin Descerebrados. La mitad de figuras, Guerreros. Carros de la Dinastía (2 por punto, cuentan como Guardias).'],
      ['El Reino de los Necrófagos', 'Banda legendaria', 'riqueza', ['Saqueador de Tumbas', 'Tierra Maldita'], 'Los Refuerzos de Levas se convierten en Guerreros (1 por cada 2).']
    ]
  },
  {
    id: 'horda', nombre: 'La Horda', color: '#7a5233', sector: 3,
    tierra: 'Acantilados Ahumados y Estepas de Damakar', feudo: 'llanuras',
    lema: 'Saqueo, fuerza bruta, tribus errantes y sacrificios a los viejos dioses.',
    intro: 'Tribus de orcos, bárbaros, pielesverdes y nómadas de la estepa unidos por la fuerza del más fuerte. Viven del saqueo y honran a viejos dioses con sangre.',
    lugarteniente: ['Campeón', 'Agresividad 6 en Cuerpo a cuerpo (en lugar de 4) y regla Orgullo.'],
    reglas: [
      'Señor montado en animal o bestia (puede ser un carro); a pie, arma pesada.',
      'Hasta 2 Carros de Guerra (Héroes, 1 punto, Carga devastadora).',
      'Hechiceros de las Escuelas de Tierra y Metal.',
      '1 Monstruo, Criaturas no voladoras y 1 Máquina de Guerra no voladora.',
      'Guardias montados o con arma pesada. Guerreros montados con arco compuesto o a pie con arma pesada.',
      'Levas con arcos.'
    ],
    terreno: ['Piedra de Sacrificio', 'Tus unidades en Cuerpo a cuerpo a C de la Piedra ganan 1 dado de ataque.'],
    magia: 'Tierra y Metal', monstruos: 1, maquinas: 1,
    tipos: ['senor', 'lugarteniente', 'carro', 'hechicero', 'behemoth', 'titan', 'azote', 'bipedas', 'cuadrupedas', 'guardias', 'guerreros', 'levas', 'maquina'],
    legendarias: [
      { nombre: 'Monstruo de Guerra', coste: 3, fig: 1, clase: 'monstruo', texto: 'Una bestia colosal con plataforma de disparo y Presencia Terrorífica. No puedes incluir otro Monstruo.' },
      { nombre: 'Los Berserkers', coste: 1, fig: 4, clase: 'guardia', texto: 'Unidades de 4 Guardias destinados a morir; hasta 3 por banda.' }
    ],
    motiv: ['Una tierra fértil para la tribu errante', 'El saqueo de las villas de Torrija', 'Ser el jefe más fuerte que jamás ha existido'],
    rasgos: [
      ['Gran Khan', 'Al ganar una Invasión, recluta gratis 6 Levas, 4 Guerreros o 1 Criatura.'],
      ['Campamento Errante', 'Nunca pierdes Tierras por el Destino (pierdes Riqueza). Puedes invadir estando Gravemente Herido.'],
      ['Saqueador Insaciable', 'Victoria en Incursión: +2 Riqueza. Nunca Defensa dos Temporadas seguidas.'],
      ['Olor a Botín', 'Rescates de 2 Riqueza. Tras cada victoria, con 5+: +1 Riqueza.'],
      ['El Más Fuerte', 'Empieza con +1 Reputación. Si tu Señor mata a un Héroe: +1 Reputación (+2 si era el Señor).'],
      ['Sangre para los Viejos Dioses', 'Tu Piedra va en todas tus partidas. Si ningún enemigo acabó a C de ella: +1 Reputación.']
    ],
    leyendas: [
      ['Gazag el Fuerte y la Tribu del Ojo que todo lo Ve', 'Señor legendario', 'riqueza', ['Saqueador Insaciable', 'Sangre para los Viejos Dioses'], 'En la Temporada 3 debe declarar Incursión. Puede incluir trolls desde el inicio.'],
      ['Los Rufianes de Rh\'um', 'Banda legendaria', 'reputacion', ['El Más Fuerte', 'Olor a Botín'], 'Sin Piedra de Sacrificio. Solo Héroes, Guardias, Criaturas cuadrúpedas y Carros; dos Campeones.'],
      ['La Isla de Morrow', 'Banda legendaria', 'tierras', ['Campamento Errante', 'El Más Fuerte'], 'Solo Monstruos; el Alfa es el Señor. Sus Monstruos cuentan contra Tierras + 1.']
    ]
  },
  {
    id: 'otros', nombre: 'Otros Mundos', color: '#a3221a', sector: 4,
    tierra: 'El Caldero de Neggaruth e Isla de Qwan T\'ang', feudo: 'melado',
    lema: 'Cultos, portales, pactos demoníacos y sacrificios.',
    intro: 'Demonios, horrores de otras dimensiones y los cultos que les abren la puerta. Sacrifican a sus propios seguidores para invocar poder y sus portales arrastran a los enemigos.',
    lugarteniente: ['Conjurador', 'Una vez por turno sacrifica una figura amiga a MC para lanzar 2 dados SAGA y quedarse con uno.'],
    reglas: [
      'Señor montado en bestia o bestia alada (Volar); a pie, arma pesada.',
      'Hechiceros de las Escuelas de Muerte y Energía, sin equipo.',
      'Hasta 3 Monstruos (nunca Titanes) y hasta 2 unidades de Criaturas.',
      'Sin Levas ni Máquinas de Guerra.',
      'Hasta la mitad de los Guerreros pueden ser Cazadores sin coste.',
      'Héroes, Guardias y Guerreros pueden ser Alados (Volar); los Alados no llevan arma pesada.'
    ],
    terreno: ['Portal Inestable', 'Al final de cada turno suyo, el rival tira 1D6 por unidad a C del Portal: con 6 sufre 1 baja.'],
    magia: 'Muerte y Energía', monstruos: 3, maquinas: 0,
    tipos: ['senor', 'lugarteniente', 'hechicero', 'behemoth', 'azote', 'bipedas', 'cuadrupedas', 'voladoras', 'guardias', 'guerreros', 'cazadores'],
    legendarias: [
      { nombre: 'El Archidemonio', coste: 1, fig: 1, clase: 'senor', texto: 'Tu Señor se transforma en el Archidemonio, un Héroe en base de Monstruo con Magia.' },
      { nombre: 'El Avatar', coste: 2, fig: 1, clase: 'monstruo', texto: 'Un dios encarnado: Monstruo con Terror y un Rasgo de Avatar; cuenta como uno de tus 3 Monstruos.' }
    ],
    motiv: ['Anclar el mundo al plano de sus amos', 'Almas y esclavos para las forjas', 'El favor de los dioses del abismo'],
    rasgos: [
      ['Culto Extendido', 'Cada Temporada en Invasión o Incursión: recluta 4 Guerreros gratis.'],
      ['Ritual de Anclaje', 'Empieza con +1 Tierras. Un Monstruo extra al límite de campaña.'],
      ['Contrato Infernal', 'Empieza con +1 Riqueza. Puedes pagar Mercenarios con 1 Reputación.'],
      ['Forjador de Armas Demoníacas', 'Empieza con +1 Riqueza. Una unidad de Guardias con Arma demoníaca permanente.'],
      ['Profeta del Más Allá', 'Empieza con +1 Reputación. Tu Señor tiene también Conjurador.'],
      ['Elegido del Abismo', 'Empieza con +1 Reputación. Quien cargue contra tu Señor sufre 1 FATIGA antes del combate.']
    ],
    leyendas: [
      ['Baalor el Apóstata y los Enanos Negros de Neggaruth', 'Señor legendario', 'riqueza', ['Forjador de Armas Demoníacas', 'Contrato Infernal'], 'Cada Señor que capture vale +1 Riqueza. Nunca se alía con el Duque de Sangre-Dragón.'],
      ['El Archidemonio', 'Señor legendario (unidad)', 'tierras', ['Ritual de Anclaje', 'Elegido del Abismo'], 'Si muere, el heredero es un Señor normal.'],
      ['La Marea de las Profundidades', 'Banda legendaria', 'tierras', ['Culto Extendido', 'Ritual de Anclaje'], 'Sin Héroes ni Señor. Nunca tira Heridas; al perder, -1 Reputación. Sale del mar junto a Puerto Melado.'],
      ['La Teocracia de Qwan T\'ang', 'Banda legendaria', 'reputacion', ['Profeta del Más Allá', 'Elegido del Abismo'], 'Sin Guardias. Cada Héroe elige un don demoníaco (Armadura, Liderazgo o Arma).']
    ]
  },
  {
    id: 'naturaleza', nombre: 'Los Señores de la Naturaleza', color: '#6b7350', sector: 5,
    tierra: 'Bosque de la Espina Negra y Colinas Negras', feudo: 'colmenares',
    lema: 'Bosques primordiales, cacerías, emboscadas y criaturas salvajes.',
    intro: 'Elfos silvanos, hombres-bestia, gnomos y tribus que viven en armonía con la naturaleza. Temidos por sus vecinos, defienden sus bosques con emboscadas, flechas y criaturas salvajes.',
    lugarteniente: ['Ranger', 'Mueve por terreno accidentado sin penalización; si está en él, tu banda lo trata como terreno abierto.'],
    reglas: [
      'Señor montado en animal, bestia o montura alada; con arco a pie o arco compuesto montado.',
      'Hechiceros de las Escuelas de Tierra y Luz.',
      'Hasta 2 Monstruos y 1 o más unidades de Criaturas. Sin Máquinas de Guerra.',
      'Guardias montados con arco compuesto, o a pie con arma pesada o arco.',
      'Guerreros montados con arco compuesto o a pie con arco.',
      'Levas con jabalinas; una unidad puede ser un Enjambre sin coste.'
    ],
    terreno: ['Tótem Ancestral', 'Al final de tu Activación, cada enemigo a MC del Tótem sufre 1 FATIGA si tienes una unidad que genere dado a MC.'],
    magia: 'Tierra y Luz', monstruos: 2, maquinas: 0,
    tipos: ['senor', 'lugarteniente', 'hechicero', 'behemoth', 'titan', 'azote', 'bipedas', 'cuadrupedas', 'voladoras', 'guardias', 'guerreros', 'levas', 'enjambre'],
    legendarias: [
      { nombre: 'El Cazador y la Gran Caza', coste: 1, fig: 3, clase: 'senor', texto: 'Sustituye al Señor: el Cazador (Héroe) y dos Compañeros (Criaturas), montados.' },
      { nombre: 'Los Cambiapieles', coste: 1, fig: 4, clase: 'guardia', texto: '4 Cambiapieles por 1 punto (máximo 4): ocultos entre tus tropas hasta que atacan por sorpresa.' }
    ],
    motiv: ['Devolver el valle al bosque primordial', 'Ámbar, miel, pieles y trofeos de caza', 'Ser recordado como el Gran Cazador'],
    rasgos: [
      ['Guardián del Primer Bosque', 'Defendiendo eres el agresor y añades un bosque. Si ganas defendiendo: +1 Tierras.'],
      ['Raíces Profundas', 'Tus Tierras nunca bajan de 2. Ignora Plaga y Maleficio. En Defensa: 2 Guerreros gratis.'],
      ['Recolector', 'Al empezar cada Temporada, con 4+ en 1D6: +1 Riqueza.'],
      ['Cazador de Trofeos', 'Cada Monstruo o unidad de Criaturas enemiga eliminada: +1 Riqueza.'],
      ['Señor de la Gran Caza', 'Designa una Presa antes de desplegar. Si la eliminas: +1 Reputación y +1 PV (una vez por Temporada).'],
      ['Voz de los Espíritus', 'Empieza con +1 Reputación. Una vez por partida tu Señor lanza un hechizo de Tierra.']
    ],
    leyendas: [
      ['Tamerlane y los Rastreadores Sangrientos', 'Señor legendario', 'reputacion', ['Guardián del Primer Bosque', 'Señor de la Gran Caza'], 'Monta a Ciervo Plateado. Tierra natal: Bosque de la Espina Negra.'],
      ['El Cazador y la Gran Caza', 'Señor legendario (unidad)', 'reputacion', ['Cazador de Trofeos', 'Voz de los Espíritus'], 'La unidad del Cazador es el Señor. Un Compañero muerto vuelve con 4+.'],
      ['Minotauros de las Colinas Negras', 'Banda legendaria', 'tierras', ['Raíces Profundas', 'Cazador de Trofeos'], 'Solo Señor, Hechiceros, Criaturas y 1 Monstruo. Criaturas contra Reputación + Tierras.'],
      ['La Jungla de las Arañas', 'Banda legendaria', 'riqueza', ['Recolector', 'Guardián del Primer Bosque'], 'Sin Guardias, Levas, Criaturas ni Lugarteniente. Todo montado en arañas; flechas con veneno.']
    ]
  }
];

const COLORES = ['#8c2a1c', '#2f5d8a', '#4c6a2c', '#b07d1f', '#5e4b6e', '#1f6b62', '#a2562a', '#3b3b3b'];

return { MOTIVACIONES, DONES, FEUDOS, CIUDADELA, LUGARES, ZONAS, ESCENARIOS, EVENTOS, TABLA_EVENTOS, ACCIONES, U, FACCIONES, COLORES };
})();
