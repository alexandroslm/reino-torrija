/* Los 13 escenarios de La Lucha por el Reino Torrija. Coordenadas del plano en cm sobre una mesa de 120 × 90.
   Borde superior (y = 0): defensor. Borde inferior (y = 90): atacante. MC 5 cm · C 10 cm · M 15 cm · L 30 cm */
window.ESC = [
  {
    n: 'El Saqueo del Colmenar', tipo: 'Incursión', ev: ['B'], turnos: 6,
    resumen: 'Los incursores caen sobre una aldea de Torrija famosa por su miel.',
    mesa: '3 casas (una puede ser grande) a L o menos del centro y 3 colmenares (marcadores de 4 cm) a M o menos de alguna casa. El resto del terreno con el Método Universal, nunca a menos de M de casas y colmenares.',
    fuerzas: 'Atacante: el incursor (agresor de la campaña). Defensor: el Señor saqueado. Las dos bandas completas al tamaño que fije el agresor.',
    despliegue: 'El defensor coloca primero una unidad de Levas o Guerreros a M de una casa. Después se alternan unidades a L de sus bordes largos, empezando por el atacante. El atacante juega primero.',
    objetivos: 'Una unidad atacante en contacto con una casa o un colmenar intacto puede activarse para saquearlo (no mueve en esa activación). Con 3+ en 1D6 queda saqueado. Al saquear un colmenar, la unidad sufre 1 FATIGA: las abejas no perdonan.',
    victoria: 'Puntos de masacre. El atacante suma +3 por casa y +2 por colmenar saqueados. Si los saquea todos, gana automáticamente.',
    plano: [
      { z: 'zona', x: 0, y: 0, w: 120, h: 30, b: 'def', t: 'Despliegue defensor (a L)' },
      { z: 'zona', x: 0, y: 60, w: 120, h: 30, b: 'atk', t: 'Despliegue atacante (a L)' },
      { z: 'circulo', x: 60, y: 45, r: 30, b: 'neu', t: 'L del centro' },
      { z: 'casa', x: 46, y: 36, w: 10, h: 7 }, { z: 'casa', x: 68, y: 40, w: 12, h: 8 }, { z: 'casa', x: 55, y: 52, w: 10, h: 7 },
      { z: 'marca', x: 38, y: 30, f: 'colmenar', t: 'Colmenar' }, { z: 'marca', x: 86, y: 47, f: 'colmenar' }, { z: 'marca', x: 66, y: 66, f: 'colmenar' },
      { z: 'marca', x: 51, y: 24, f: 'unidad', t: '1.ª unidad del defensor' }
    ]
  },
  {
    n: 'La Caravana del Mago', tipo: 'Incursión o Emboscada', ev: ['B', 'E'], turnos: 6,
    resumen: 'Un carro con reliquias arcanas cruza el territorio por el camino.',
    mesa: 'Un camino de lado corto a lado corto por el centro. Resto del terreno con el Método Universal.',
    fuerzas: 'Defensor: escolta la caravana (en Emboscada, el bando emboscado). Atacante: quiere destruirla.',
    despliegue: 'La caravana (base de 60 × 120 mm) empieza en el camino a C del borde corto izquierdo. La escolta despliega a M de ella. El atacante despliega a L o más de la caravana. El atacante juega primero.',
    objetivos: 'En su turno, el defensor puede mover la caravana C por el camino si tiene una unidad amiga a C de ella (no es una activación). La caravana tiene Armadura 5 contra Cuerpo a cuerpo y disparos y queda destruida con 6 impactos acumulados.',
    victoria: 'Si la caravana sale por el borde corto opuesto, gana el defensor. Si es destruida, gana el atacante. Si no, puntos de masacre, y el defensor suma +4 si la caravana sigue intacta.',
    plano: [
      { z: 'camino', d: 'M0 45 C30 40 50 50 70 44 S100 46 120 45' },
      { z: 'circulo', x: 16, y: 45, r: 15, b: 'def', t: 'Escolta a M' },
      { z: 'zona', x: 46, y: 0, w: 74, h: 90, b: 'atk', t: 'Atacante: a L o más de la caravana' },
      { z: 'carro', x: 10, y: 42, w: 12, h: 6, t: 'Caravana' },
      { z: 'cota', x1: 0, y1: 55, x2: 10, y2: 55, t: 'C' },
      { z: 'flecha', x1: 100, y1: 52, x2: 119, y2: 52, t: 'Salida' }
    ]
  },
  {
    n: 'Profanación del Santuario', tipo: 'Incursión', ev: ['B'], turnos: 6,
    resumen: 'El atacante quiere profanar un lugar sagrado del defensor.',
    mesa: 'El Terreno Sagrado del defensor (o un santuario de C × C) en el centro. Resto con el Método Universal.',
    fuerzas: 'Atacante: el incursor. Defensor: el guardián del santuario.',
    despliegue: 'El defensor despliega a M o menos del santuario. El atacante, a L de su borde. El atacante juega primero.',
    objetivos: 'Al final de cada turno del atacante, si tiene una unidad en contacto con el santuario y no hay unidades del defensor a C, coloca un marcador de Profanación. Las unidades del defensor a M del santuario tienen +1 dado de defensa en Cuerpo a cuerpo.',
    victoria: 'Con 3 marcadores de Profanación gana el atacante. Si el defensor mata al Señor atacante, gana el defensor. Si no, puntos de masacre.',
    plano: [
      { z: 'circulo', x: 60, y: 45, r: 20, b: 'def', t: 'Defensor a M del santuario' },
      { z: 'zona', x: 0, y: 60, w: 120, h: 30, b: 'atk', t: 'Despliegue atacante (a L)' },
      { z: 'santuario', x: 55, y: 40, w: 10, h: 10, t: 'Santuario' },
      { z: 'circulo', x: 60, y: 45, r: 15, b: 'linea', t: '' }
    ]
  },
  {
    n: 'Las Puertas del Castillo', tipo: 'Invasión', ev: ['C'], turnos: 6,
    resumen: 'Los aldeanos se han refugiado tras las murallas de un castillo de la frontera.',
    mesa: 'Una muralla con una puerta en el centro, a L o menos del borde del defensor, que encierra el castillo. Fuera, 3 elementos de terreno a más de L de la muralla.',
    fuerzas: 'Defensor: aparta una unidad de Guardias (o Guerreros) como refuerzo. Atacante: el invasor con toda su banda.',
    despliegue: 'El defensor despliega el resto de su banda dentro de la muralla. El atacante despliega a más de L de la muralla. El atacante juega primero.',
    objetivos: 'La muralla es cobertura pesada y obstáculo. La puerta tiene Armadura 5 y cae con 10 impactos (armas pesadas, Monstruos y Máquinas cuentan doble). Desde el turno 2, el refuerzo llega con un 6 en un dado SAGA, a M de un extremo de la muralla.',
    victoria: 'Puntos de masacre. El atacante gana +3 si derriba la puerta y +1 por cada 4 figuras (o Héroe, Criatura o Monstruo) dentro del castillo al final.',
    plano: [
      { z: 'zona', x: 26, y: 0, w: 68, h: 27, b: 'def', t: 'Defensor dentro' },
      { z: 'zona', x: 0, y: 58, w: 120, h: 32, b: 'atk', t: 'Atacante a más de L de la muralla' },
      { z: 'muro', d: 'M25 0 L25 28 L55 28 M65 28 L95 28 L95 0' },
      { z: 'puerta', x: 55, y: 26, w: 10, h: 4, t: 'Puerta' },
      { z: 'circulo', x: 25, y: 28, r: 15, b: 'refuerzo', t: 'Refuerzo' }, { z: 'circulo', x: 95, y: 28, r: 15, b: 'refuerzo', t: 'Refuerzo' },
      { z: 'casa', x: 52, y: 8, w: 16, h: 10, t: 'Torre' },
      { z: 'cota', x1: 110, y1: 0, x2: 110, y2: 28, t: '≤ L' }
    ]
  },
  {
    n: 'El Círculo de Piedras', tipo: 'Invasión o Campo de batalla', ev: ['C', 'F'], turnos: 6,
    resumen: 'Un antiguo círculo de menhires canaliza las líneas ley del valle.',
    mesa: '5 piedras (marcadores de 4 cm): una en el centro y cuatro a L del centro, una hacia cada esquina. Nada de terreno a menos de C de ellas.',
    fuerzas: 'Bandas completas. El atacante elige borde y juega primero.',
    despliegue: 'Alternado, unidad a unidad, a L de cada borde largo.',
    objetivos: 'Controlas una piedra si tienes a C una unidad de 4+ figuras, un Héroe o un Monstruo, y el enemigo no. Un Hechicero a C de una piedra de su bando puede volver a lanzar un dado de Magia por hechizo.',
    victoria: 'Desde el turno 2, al final de cada turno de cada jugador, ese jugador gana 1 punto por piedra controlada (2 por la central). Gana quien tenga más puntos; con empate, puntos de masacre.',
    plano: [
      { z: 'zona', x: 0, y: 0, w: 120, h: 30, b: 'def', t: 'Despliegue (a L)' },
      { z: 'zona', x: 0, y: 60, w: 120, h: 30, b: 'atk', t: 'Despliegue atacante (a L)' },
      { z: 'menhir', x: 60, y: 45, t: 'Central (2 pt)' }, { z: 'menhir', x: 36, y: 27 }, { z: 'menhir', x: 84, y: 27 }, { z: 'menhir', x: 36, y: 63 }, { z: 'menhir', x: 84, y: 63 },
      { z: 'cota', x1: 60, y1: 45, x2: 84, y2: 63, t: 'L' }
    ]
  },
  {
    n: 'El Despertar del Coloso', tipo: 'Invasión', ev: ['C'], turnos: 6,
    resumen: 'El combate despierta a un titán de piedra que dormía bajo la colina.',
    mesa: 'Una colina en el centro con un Monstruo neutral dormido (cualquier miniatura grande). Resto con el Método Universal.',
    fuerzas: 'Bandas completas y el Coloso, que no es de nadie: cualquier bando puede atacarlo.',
    despliegue: 'Alternado, a L de cada borde largo. El atacante juega primero.',
    objetivos: 'El Coloso despierta en cuanto una unidad termina a M de él o es objetivo de un hechizo. Despierto, al final de cada turno de cada jugador mueve M hacia la unidad más cercana y, si la alcanza, combate: Agresividad 8, Armadura 5 (5), Resistencia (2), nunca sufre FATIGA y no se retira.',
    victoria: 'Puntos de masacre; quien mate al Coloso gana +8.',
    plano: [
      { z: 'zona', x: 0, y: 0, w: 120, h: 30, b: 'def', t: 'Despliegue defensor (a L)' },
      { z: 'zona', x: 0, y: 60, w: 120, h: 30, b: 'atk', t: 'Despliegue atacante (a L)' },
      { z: 'colina', x: 60, y: 45, rx: 16, ry: 11 },
      { z: 'circulo', x: 60, y: 45, r: 15, b: 'linea', t: 'M: lo despierta' },
      { z: 'coloso', x: 60, y: 45, t: 'Coloso' }
    ]
  },
  {
    n: 'La Niebla de los Espíritus', tipo: 'Encuentro', ev: ['D'], turnos: 6,
    resumen: 'Una niebla sobrenatural cubre el valle y algo se mueve entre los árboles.',
    mesa: 'Método Universal; mejor con bosques y pantanos. Algodón o guata para la niebla, si queréis.',
    fuerzas: 'Cada banda empieza con una sola unidad sobre la mesa (no el Señor); el resto entra como refuerzo.',
    despliegue: 'Cada jugador despliega una unidad a L de su borde. Desde el turno 2, al inicio de su turno, lanza un dado SAGA: 1-3 entra una unidad de Guerreros o Levas, 4-5 una de Guardias, Criaturas o un Héroe, 6 cualquiera. Entra por su borde; si no tiene de ese tipo, elige otra.',
    objetivos: 'No se puede cargar ni disparar a más de M. Al final de cada turno, una unidad dentro de un bosque o pantano sufre 1 FATIGA con un 1 en 1D6. Al empezar el turno 4, con 5+ en 1D6 la niebla se levanta y estas reglas dejan de aplicarse.',
    victoria: 'Puntos de masacre. Cada jugador genera siempre al menos 2 dados SAGA.',
    plano: [
      { z: 'niebla' },
      { z: 'zona', x: 0, y: 0, w: 120, h: 30, b: 'def', t: 'Primera unidad (a L)' },
      { z: 'zona', x: 0, y: 60, w: 120, h: 30, b: 'atk', t: 'Primera unidad (a L)' },
      { z: 'bosque', x: 25, y: 45, r: 10 }, { z: 'bosque', x: 92, y: 40, r: 9 }, { z: 'pantano', x: 60, y: 48, rx: 10, ry: 6 },
      { z: 'flecha', x1: 40, y1: -2, x2: 40, y2: 12, t: 'Refuerzos' }, { z: 'flecha', x1: 80, y1: 92, x2: 80, y2: 78, t: 'Refuerzos' }
    ]
  },
  {
    n: 'El Desafío del Campeón', tipo: 'Encuentro', ev: ['D'], turnos: 6,
    resumen: 'Los heraldos acuerdan un duelo antes de la batalla.',
    mesa: 'Terreno solo a L o menos de los bordes. Cuatro estacas marcan un palenque a M de cada borde.',
    fuerzas: 'Bandas completas más un Campeón por bando: un Guardia, una Criatura o un Héroe que no sea el Señor (el Señor solo con Paladín Juramentado o El Más Fuerte).',
    despliegue: 'Quien gane 1D6 despliega primero, todo a M de su lado del palenque; después el otro. El primero puede intercambiar dos unidades.',
    objetivos: 'Antes del turno 1, los Campeones luchan en el centro con 4 dados SAGA cada uno hasta que uno muere; nadie más actúa. El ganador vuelve a su unidad y su bando juega primero.',
    victoria: 'Puntos de masacre; +3 por ganar el duelo y -1 por cada unidad propia que salga del palenque.',
    plano: [
      { z: 'marco', x: 0, y: 0, w: 120, h: 90, t: 'Terreno solo en esta franja' },
      { z: 'zona', x: 15, y: 15, w: 90, h: 15, b: 'def', t: 'Despliegue a M del palenque' },
      { z: 'zona', x: 15, y: 60, w: 90, h: 15, b: 'atk', t: 'Despliegue a M del palenque' },
      { z: 'palenque', x: 15, y: 15, w: 90, h: 60 },
      { z: 'marca', x: 60, y: 45, f: 'duelo', t: 'Duelo' },
      { z: 'cota', x1: 0, y1: 82, x2: 15, y2: 82, t: 'M' }
    ]
  },
  {
    n: 'El Puente del Troll', tipo: 'Encuentro o Emboscada', ev: ['D', 'E'], turnos: 6,
    resumen: 'Un río cruza la mesa y bajo el único puente vive algo que cobra peaje.',
    mesa: 'Un río de lado corto a lado corto por el centro, intransitable, con un puente en el centro y un vado (terreno accidentado) a L de él.',
    fuerzas: 'Bandas completas. El agresor juega primero.',
    despliegue: 'Alternado, a M de cada borde largo.',
    objetivos: 'La primera vez que una unidad entra en el puente, lanza 1D6: con 1-2 el troll la ataca y sufre 1D3 bajas; con 3-6 paga el peaje y no pasa nada. Controlas el puente con una unidad a C y ninguna enemiga.',
    victoria: 'Puntos de masacre; quien controle el puente al final gana +5.',
    plano: [
      { z: 'zona', x: 0, y: 0, w: 120, h: 15, b: 'def', t: 'Despliegue (a M)' },
      { z: 'zona', x: 0, y: 75, w: 120, h: 15, b: 'atk', t: 'Despliegue (a M)' },
      { z: 'rio', d: 'M0 44 C25 38 40 52 60 45 S95 40 120 46' },
      { z: 'puente', x: 55, y: 37, w: 10, h: 16, t: 'Puente' },
      { z: 'vado', x: 87, y: 43, t: 'Vado' },
      { z: 'cota', x1: 60, y1: 58, x2: 90, y2: 58, t: 'L' }
    ]
  },
  {
    n: 'Emboscada en el Bosque Hechizado', tipo: 'Emboscada', ev: ['E'], turnos: 7,
    resumen: 'El invasor espera al incursor en un bosque donde los árboles obedecen.',
    mesa: 'Un camino de lado corto a lado corto. Se colocan 1D6+2 bosques, colinas o pantanos, cada uno con parte a menos de L del camino.',
    fuerzas: 'Emboscador: el invasor. Emboscado: el incursor, en columna de marcha.',
    despliegue: 'El emboscado coloca todas sus unidades en columna sobre el camino, a más de L de los bordes, con el Señor en el centro. El emboscador despliega en terreno o fuera de línea de visión, a más de L del enemigo, y juega primero.',
    objetivos: 'En el turno 1, el emboscado lanza la mitad de sus dados SAGA. Una vez por partida, el emboscador puede despertar las raíces: una unidad enemiga a C de un bosque sufre 1 FATIGA.',
    victoria: 'Puntos de masacre; el emboscado suma los puntos de masacre de sus figuras que salgan por cualquier borde. Si su Señor sale de la mesa, gana automáticamente.',
    plano: [
      { z: 'camino', d: 'M0 46 C30 50 45 40 60 45 S90 50 120 44' },
      { z: 'zona', x: 30, y: 40, w: 60, h: 11, b: 'atk', t: 'Columna emboscada' },
      { z: 'bosque', x: 20, y: 30, r: 9 }, { z: 'bosque', x: 50, y: 64, r: 10 }, { z: 'bosque', x: 78, y: 28, r: 9 }, { z: 'colina', x: 100, y: 66, rx: 12, ry: 8 }, { z: 'pantano', x: 15, y: 66, rx: 9, ry: 6 },
      { z: 'texto', x: 60, y: 82, t: 'El emboscador se esconde en el terreno, a más de L de la columna' },
      { z: 'cota', x1: 0, y1: 56, x2: 30, y2: 56, t: '> L' }
    ]
  },
  {
    n: 'El Torneo de los Pretendientes', tipo: 'Campo de batalla', ev: ['F'], turnos: 6,
    resumen: 'Dos aspirantes a la Corona de Miel se enfrentan ante los heraldos del reino.',
    mesa: 'Método Universal; estandartes o pabellones como decorado, si queréis.',
    fuerzas: 'Bandas completas. Los Señores son los protagonistas.',
    despliegue: 'Alternado, a L de cada borde largo; los Señores se despliegan los últimos. Quien gane 1D6 juega primero.',
    objetivos: 'Los Señores deben terminar cada uno de sus turnos a L o menos de una unidad enemiga si pueden. Matar a un Héroe enemigo vale el doble de puntos de masacre.',
    victoria: 'Si un Señor muere, gana el otro. Si no, puntos de masacre, con +2 por cada unidad enemiga eliminada por tu Señor.',
    plano: [
      { z: 'zona', x: 0, y: 0, w: 120, h: 30, b: 'def', t: 'Despliegue (a L)' },
      { z: 'zona', x: 0, y: 60, w: 120, h: 30, b: 'atk', t: 'Despliegue (a L)' },
      { z: 'marca', x: 60, y: 24, f: 'senor', t: 'Señor' }, { z: 'marca', x: 60, y: 66, f: 'senor', t: 'Señor' },
      { z: 'flecha', x1: 60, y1: 30, x2: 60, y2: 42, t: '' }, { z: 'flecha', x1: 60, y1: 60, x2: 60, y2: 48, t: '' }
    ]
  },
  {
    n: 'La Batalla de la Conjunción', tipo: 'Campo de batalla', ev: ['F'], turnos: 6,
    resumen: 'Las lunas se alinean y la magia se desborda sobre el campo.',
    mesa: 'Como Choque de Señores: Método Universal.',
    fuerzas: 'Bandas completas. Los Hechiceros tienen +1 dado de Magia al invocar.',
    despliegue: 'Como Choque de Señores: alternado, a L de cada borde largo.',
    objetivos: 'Al inicio de cada turno, el jugador activo lanza 1D6: 1 Tormenta arcana (cada Hechicero sufre 1 FATIGA); 2-3 sin efecto; 4 Viento de poder (recupera un dado SAGA descartado); 5 Lluvia de estrellas (una unidad enemiga a elegir sufre 1 baja con 4+); 6 Conjunción (cualquier Héroe puede invocar un hechizo de su facción este turno).',
    victoria: 'Puntos de masacre.',
    plano: [
      { z: 'zona', x: 0, y: 0, w: 120, h: 30, b: 'def', t: 'Despliegue (a L)' },
      { z: 'zona', x: 0, y: 60, w: 120, h: 30, b: 'atk', t: 'Despliegue (a L)' },
      { z: 'lunas', x: 60, y: 45 }
    ]
  },
  {
    n: 'El Asalto a la Ciudadela de Torrija', tipo: 'Especial', ev: ['X'], turnos: 7,
    resumen: 'Un Pretendiente intenta tomar la capital y la Corona de Miel.',
    mesa: 'Como Las Puertas del Castillo, con dos edificios dentro de la muralla. El grande es la Sala del Trono.',
    fuerzas: 'Atacante: un Pretendiente con al menos 2 Feudos. Defensor: el Señor que controla la Ciudadela o, si es neutral, el jugador elegido por el grupo, que recibe además 8 Guerreros gratuitos de la Guardia de la Regencia.',
    despliegue: 'Como Las Puertas del Castillo: el defensor aparta un refuerzo y despliega dentro; el atacante, a más de L de la muralla, y juega primero.',
    objetivos: 'Las reglas de muralla, puerta y refuerzo de Las Puertas del Castillo. Hay que llegar a la Sala del Trono.',
    victoria: 'Si al final el atacante tiene una unidad en la Sala del Trono y el defensor no, el atacante gana y toma la Ciudadela. Si no, gana el defensor. Se aplica el botín normal de Invasión.',
    plano: [
      { z: 'zona', x: 26, y: 0, w: 68, h: 27, b: 'def', t: '' },
      { z: 'zona', x: 0, y: 58, w: 120, h: 32, b: 'atk', t: 'Atacante a más de L de la muralla' },
      { z: 'muro', d: 'M25 0 L25 28 L55 28 M65 28 L95 28 L95 0' },
      { z: 'puerta', x: 55, y: 26, w: 10, h: 4, t: 'Puerta' },
      { z: 'casa', x: 32, y: 6, w: 20, h: 12, t: 'Sala del Trono', trono: 1 }, { z: 'casa', x: 70, y: 8, w: 12, h: 9 },
      { z: 'circulo', x: 25, y: 28, r: 15, b: 'refuerzo', t: 'Refuerzo' }, { z: 'circulo', x: 95, y: 28, r: 15, b: 'refuerzo', t: 'Refuerzo' }
    ]
  }
];
