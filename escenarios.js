/* Los 13 escenarios de La Lucha por el Reino Torrija. Coordenadas del plano en cm sobre una mesa de 120 × 90.
   Borde superior (y = 0): defensor. Borde inferior (y = 90): atacante. MC 5 cm · C 10 cm · M 15 cm · L 30 cm */
window.ESC = [
 {
  "n": "El Saqueo del Colmenar",
  "tipo": "Incursión",
  "ev": [
   "B"
  ],
  "turnos": 6,
  "resumen": "Los incursores caen sobre una aldea de Torrija famosa por su miel.",
  "mesa": "3 casas (una puede ser grande) a L o menos del centro y 3 colmenares (marcadores de 4 cm) a M o menos de alguna casa. El resto del terreno con el Método Universal, nunca a menos de M de casas y colmenares.",
  "fuerzas": "El atacante es el incursor; el defensor, el Señor de la aldea.",
  "despliegue": "El defensor coloca primero una unidad de Levas o Guerreros a M de una casa. Después se alternan unidades, empezando por el atacante, a L o menos de su propio borde. El atacante juega primero.",
  "objetivos": "Una unidad del atacante en contacto con una casa o un colmenar intacto puede activarse para saquearlo, sin mover en esa activación; con 3+ en 1D6 queda saqueado. Al saquear un colmenar, la unidad sufre 1 FATIGA: las abejas no perdonan.",
  "victoria": "Puntos de masacre. El atacante suma +3 por cada casa y +2 por cada colmenar saqueados. Si saquea los seis objetivos, gana automáticamente.",
  "plano": [
   {
    "z": "zona",
    "x": 0,
    "y": 0,
    "w": 120,
    "h": 30,
    "b": "def",
    "t": "Despliegue defensor (a L)"
   },
   {
    "z": "zona",
    "x": 0,
    "y": 60,
    "w": 120,
    "h": 30,
    "b": "atk",
    "t": "Despliegue atacante (a L)"
   },
   {
    "z": "circulo",
    "x": 60,
    "y": 45,
    "r": 30,
    "b": "neu",
    "t": "L del centro"
   },
   {
    "z": "casa",
    "x": 46,
    "y": 36,
    "w": 10,
    "h": 7
   },
   {
    "z": "casa",
    "x": 68,
    "y": 40,
    "w": 12,
    "h": 8
   },
   {
    "z": "casa",
    "x": 55,
    "y": 52,
    "w": 10,
    "h": 7
   },
   {
    "z": "marca",
    "x": 38,
    "y": 30,
    "f": "colmenar",
    "t": "Colmenar"
   },
   {
    "z": "marca",
    "x": 86,
    "y": 47,
    "f": "colmenar"
   },
   {
    "z": "marca",
    "x": 66,
    "y": 66,
    "f": "colmenar"
   },
   {
    "z": "marca",
    "x": 51,
    "y": 24,
    "f": "unidad",
    "t": "1.ª unidad del defensor"
   }
  ],
  "retirada": "El atacante, si no tiene ninguna unidad a M o menos de un objetivo intacto. El defensor, si ya hay 4 objetivos saqueados."
 },
 {
  "n": "La Caravana del Mago",
  "tipo": "Incursión o Emboscada",
  "ev": [
   "B",
   "E"
  ],
  "turnos": 6,
  "resumen": "Un carro con reliquias arcanas cruza el territorio por el camino.",
  "mesa": "Un camino de lado corto a lado corto por el centro. Resto del terreno con el Método Universal.",
  "fuerzas": "El atacante quiere destruir la caravana (el incursor o, en Emboscada, el emboscador); el defensor la escolta.",
  "despliegue": "La caravana (base de 60 × 120 mm) empieza sobre el camino a C de un borde corto, elegido por el defensor. Toda la escolta despliega a M o menos de ella. Después el atacante despliega en cualquier punto a más de L de la caravana. El atacante juega primero.",
  "objetivos": "Una vez en cada uno de sus turnos, el defensor puede mover la caravana C por el camino si tiene una unidad amiga a C de ella; no es una activación. La caravana tiene Armadura 5 contra Cuerpo a cuerpo y disparos, y queda destruida con 6 impactos acumulados.",
  "victoria": "Si la caravana sale por el borde corto opuesto, gana el defensor. Si es destruida, gana el atacante. Si no ocurre ninguna de las dos, puntos de masacre, y el defensor suma +4 si la caravana sigue intacta.",
  "plano": [
   {
    "z": "camino",
    "d": "M0 45 C30 40 50 50 70 44 S100 46 120 45"
   },
   {
    "z": "circulo",
    "x": 16,
    "y": 45,
    "r": 15,
    "b": "def",
    "t": "Escolta a M"
   },
   {
    "z": "zona",
    "x": 46,
    "y": 0,
    "w": 74,
    "h": 90,
    "b": "atk",
    "t": "Atacante: a L o más de la caravana"
   },
   {
    "z": "carro",
    "x": 10,
    "y": 42,
    "w": 12,
    "h": 6,
    "t": "Caravana"
   },
   {
    "z": "cota",
    "x1": 0,
    "y1": 55,
    "x2": 10,
    "y2": 55,
    "t": "C"
   },
   {
    "z": "flecha",
    "x1": 100,
    "y1": 52,
    "x2": 119,
    "y2": 52,
    "t": "Salida"
   }
  ],
  "retirada": "El atacante, si la caravana está a M o menos del borde de salida. El defensor, si la caravana ha recibido 4 impactos o más."
 },
 {
  "n": "Profanación del Santuario",
  "tipo": "Incursión",
  "ev": [
   "B"
  ],
  "turnos": 6,
  "resumen": "El atacante quiere profanar un lugar sagrado del defensor.",
  "mesa": "El Terreno Sagrado del defensor (o un santuario de C × C) en el centro. Resto con el Método Universal.",
  "fuerzas": "El atacante es el incursor; el defensor, el guardián del santuario.",
  "despliegue": "El defensor despliega toda su banda a M o menos del santuario. Después el atacante despliega a L o menos de su borde. El atacante juega primero.",
  "objetivos": "Desde su turno 2, al inicio de cada turno del atacante, si tiene en contacto con el santuario una unidad que pueda controlar (ver Control de objetivos) y no hay ninguna unidad del defensor a C de él, coloca un marcador de Profanación. Así, la unidad tiene que aguantar allí todo el turno del defensor. Las unidades del defensor a M del santuario tienen +1 dado de defensa en Cuerpo a cuerpo.",
  "victoria": "Con 3 marcadores de Profanación gana el atacante. Si el defensor mata al Señor atacante, gana el defensor. Si no ocurre ninguna de las dos, puntos de masacre.",
  "plano": [
   {
    "z": "circulo",
    "x": 60,
    "y": 45,
    "r": 20,
    "b": "def",
    "t": "Defensor a M del santuario"
   },
   {
    "z": "zona",
    "x": 0,
    "y": 60,
    "w": 120,
    "h": 30,
    "b": "atk",
    "t": "Despliegue atacante (a L)"
   },
   {
    "z": "santuario",
    "x": 55,
    "y": 40,
    "w": 10,
    "h": 10,
    "t": "Santuario"
   },
   {
    "z": "circulo",
    "x": 60,
    "y": 45,
    "r": 15,
    "b": "linea",
    "t": ""
   }
  ],
  "retirada": "El atacante, si no tiene ninguna unidad a L o menos del santuario. El defensor, si ya hay 2 marcadores de Profanación."
 },
 {
  "n": "Las Puertas del Castillo",
  "tipo": "Invasión",
  "ev": [
   "C"
  ],
  "turnos": 6,
  "resumen": "Los aldeanos se han refugiado tras las murallas de un castillo de la frontera.",
  "mesa": "Una muralla con una puerta en el centro, a L o menos del borde del defensor y de lado a lado, que encierra el castillo contra ese borde. Fuera, 3 elementos de terreno a más de L de la muralla.",
  "fuerzas": "El atacante es el invasor; el defensor, el dueño del Feudo o la guarnición de la Regencia.",
  "despliegue": "El defensor aparta una unidad de Guardias como refuerzo (de Guerreros, si no tiene Guardias) y despliega el resto dentro de la muralla. Después el atacante despliega a L o menos de su borde. El atacante juega primero.",
  "objetivos": "La muralla es cobertura pesada y obstáculo. La puerta solo se ataca en Cuerpo a cuerpo, tiene Armadura 5 y cae con 10 impactos; los de armas pesadas, Monstruos y Máquinas de Guerra cuentan doble. Desde el turno 2, al inicio de su turno, el defensor lanza un dado SAGA: con un 6 llega el refuerzo, a M de un extremo de la muralla.",
  "victoria": "Puntos de masacre. El atacante suma +3 si derriba la puerta y +1 por cada 4 figuras, o por cada Héroe, Criatura o Monstruo, que tenga dentro del castillo al final.",
  "plano": [
   {
    "z": "zona",
    "x": 26,
    "y": 0,
    "w": 68,
    "h": 27,
    "b": "def",
    "t": "Defensor dentro"
   },
   {
    "z": "zona",
    "x": 0,
    "y": 60,
    "w": 120,
    "h": 30,
    "b": "atk",
    "t": "Despliegue atacante (a L de su borde)"
   },
   {
    "z": "muro",
    "d": "M25 0 L25 28 L55 28 M65 28 L95 28 L95 0"
   },
   {
    "z": "puerta",
    "x": 55,
    "y": 26,
    "w": 10,
    "h": 4,
    "t": "Puerta"
   },
   {
    "z": "circulo",
    "x": 25,
    "y": 28,
    "r": 15,
    "b": "refuerzo",
    "t": "Refuerzo"
   },
   {
    "z": "circulo",
    "x": 95,
    "y": 28,
    "r": 15,
    "b": "refuerzo",
    "t": "Refuerzo"
   },
   {
    "z": "casa",
    "x": 52,
    "y": 8,
    "w": 16,
    "h": 10,
    "t": "Torre"
   },
   {
    "z": "cota",
    "x1": 110,
    "y1": 0,
    "x2": 110,
    "y2": 28,
    "t": "≤ L"
   }
  ],
  "retirada": "El atacante, desde el final de su turno 4, si la puerta sigue en pie. El defensor, si la puerta ha caído y hay al menos 2 unidades enemigas dentro del castillo."
 },
 {
  "n": "El Círculo de Piedras",
  "tipo": "Invasión o Campo de batalla",
  "ev": [
   "C",
   "F"
  ],
  "turnos": 6,
  "resumen": "Un antiguo círculo de menhires canaliza las líneas ley del valle.",
  "mesa": "5 piedras (marcadores de 4 cm): una en el centro y cuatro a L del centro, una hacia cada esquina. Nada de terreno a menos de C de ellas.",
  "fuerzas": "En Invasión, el atacante es el invasor y el defensor, el dueño o la guarnición. En Campo de batalla, el atacante es el agresor.",
  "despliegue": "Alternado, unidad a unidad y empezando el defensor, a L o menos de cada borde. El atacante juega primero.",
  "objetivos": "Cada piedra se controla como dice Control de objetivos. Un Hechicero a C de una piedra que controle su bando puede volver a lanzar un dado de Magia por hechizo.",
  "victoria": "Desde el turno 2, al final del turno de cada jugador, su rival gana 1 punto por cada piedra que controle (2 por la central). Es decir, puntúas las piedras que sigues teniendo después de que el rival haya jugado. Gana quien tenga más puntos de piedras; a igualdad, puntos de masacre.",
  "plano": [
   {
    "z": "zona",
    "x": 0,
    "y": 0,
    "w": 120,
    "h": 30,
    "b": "def",
    "t": "Despliegue (a L)"
   },
   {
    "z": "zona",
    "x": 0,
    "y": 60,
    "w": 120,
    "h": 30,
    "b": "atk",
    "t": "Despliegue atacante (a L)"
   },
   {
    "z": "menhir",
    "x": 60,
    "y": 45,
    "t": "Central (2 pt)"
   },
   {
    "z": "menhir",
    "x": 36,
    "y": 27
   },
   {
    "z": "menhir",
    "x": 84,
    "y": 27
   },
   {
    "z": "menhir",
    "x": 36,
    "y": 63
   },
   {
    "z": "menhir",
    "x": 84,
    "y": 63
   },
   {
    "z": "cota",
    "x1": 60,
    "y1": 45,
    "x2": 84,
    "y2": 63,
    "t": "L"
   }
  ],
  "retirada": "Cualquiera de los dos, si va 6 o más puntos de piedras por detrás."
 },
 {
  "n": "El Despertar del Coloso",
  "tipo": "Invasión",
  "ev": [
   "C"
  ],
  "turnos": 6,
  "resumen": "El combate despierta a un titán de piedra que dormía bajo la colina.",
  "mesa": "Una colina en el centro con un Monstruo neutral dormido (cualquier miniatura grande). Resto con el Método Universal.",
  "fuerzas": "El atacante es el invasor; el defensor, el dueño del Feudo o la guarnición de la Regencia.",
  "despliegue": "Alternado, unidad a unidad y empezando el defensor, a L o menos de cada borde. El atacante juega primero.",
  "objetivos": "El Coloso despierta en cuanto una unidad termina a M de él o es objetivo de un hechizo. Despierto, al final de cada turno de cada jugador mueve M hacia la unidad más cercana, de cualquier bando, y si la alcanza combate con ella: Agresividad 8, Armadura 5 (5), Resistencia (2), nunca sufre FATIGA y no se retira. Cualquier bando puede atacarlo.",
  "victoria": "Puntos de masacre. Quien mate al Coloso suma +8. Las figuras que elimina el Coloso no dan puntos a nadie.",
  "plano": [
   {
    "z": "zona",
    "x": 0,
    "y": 0,
    "w": 120,
    "h": 30,
    "b": "def",
    "t": "Despliegue defensor (a L)"
   },
   {
    "z": "zona",
    "x": 0,
    "y": 60,
    "w": 120,
    "h": 30,
    "b": "atk",
    "t": "Despliegue atacante (a L)"
   },
   {
    "z": "colina",
    "x": 60,
    "y": 45,
    "rx": 16,
    "ry": 11
   },
   {
    "z": "circulo",
    "x": 60,
    "y": 45,
    "r": 15,
    "b": "linea",
    "t": "M: lo despierta"
   },
   {
    "z": "coloso",
    "x": 60,
    "y": 45,
    "t": "Coloso"
   }
  ],
  "retirada": "Cualquiera de los dos, si el Coloso le ha eliminado una unidad entera o a un Héroe."
 },
 {
  "n": "La Niebla de los Espíritus",
  "tipo": "Encuentro",
  "ev": [
   "D"
  ],
  "turnos": 6,
  "resumen": "Una niebla sobrenatural cubre el valle y algo se mueve entre los árboles.",
  "mesa": "Método Universal; mejor con bosques y pantanos. Algodón o guata para la niebla, si queréis.",
  "fuerzas": "El atacante es quien declaró la Incursión contra el otro; si fue mutua, se tira 1D6.",
  "despliegue": "Cada jugador, empezando el defensor, despliega una sola unidad (no el Señor) a L o menos de su borde. Desde el turno 2, al inicio de su turno, cada jugador lanza un dado SAGA: 1-3 entra una unidad de Guerreros o Levas; 4-5, una de Guardias, Criaturas o un Héroe; 6, la que quiera. Entra por su borde. Si no le quedan de ese tipo, elige otra. El atacante juega primero.",
  "objetivos": "No se puede cargar ni disparar a más de M. Al final de cada turno, una unidad dentro de un bosque o pantano sufre 1 FATIGA con un 1 en 1D6: los espíritus susurran. Al comienzo del turno 4, con 5+ en 1D6 la niebla se levanta y estas reglas dejan de aplicarse.",
  "victoria": "Puntos de masacre. Cada jugador genera siempre al menos 2 dados SAGA.",
  "plano": [
   {
    "z": "niebla"
   },
   {
    "z": "zona",
    "x": 0,
    "y": 0,
    "w": 120,
    "h": 30,
    "b": "def",
    "t": "Primera unidad (a L)"
   },
   {
    "z": "zona",
    "x": 0,
    "y": 60,
    "w": 120,
    "h": 30,
    "b": "atk",
    "t": "Primera unidad (a L)"
   },
   {
    "z": "bosque",
    "x": 25,
    "y": 45,
    "r": 10
   },
   {
    "z": "bosque",
    "x": 92,
    "y": 40,
    "r": 9
   },
   {
    "z": "pantano",
    "x": 60,
    "y": 48,
    "rx": 10,
    "ry": 6
   },
   {
    "z": "flecha",
    "x1": 40,
    "y1": -2,
    "x2": 40,
    "y2": 12,
    "t": "Refuerzos"
   },
   {
    "z": "flecha",
    "x1": 80,
    "y1": 92,
    "x2": 80,
    "y2": 78,
    "t": "Refuerzos"
   }
  ],
  "retirada": "Cualquiera de los dos, desde el turno 4, si tiene sobre la mesa la mitad de unidades que el rival o menos, contando las que ya han entrado."
 },
 {
  "n": "El Desafío del Campeón",
  "tipo": "Encuentro",
  "ev": [
   "D"
  ],
  "turnos": 6,
  "resumen": "Los heraldos acuerdan un duelo antes de la batalla.",
  "mesa": "Terreno solo a L o menos de los bordes. Cuatro estacas marcan un palenque a M de cada borde.",
  "fuerzas": "El atacante es quien declaró la Incursión contra el otro; si fue mutua, se tira 1D6.",
  "despliegue": "El defensor elige un lado del palenque y despliega toda su banda a M o menos de ese lado; después, el atacante en el lado opuesto. Por último, el defensor puede intercambiar la posición de dos de sus unidades.",
  "objetivos": "Antes del turno 1, cada bando elige un Campeón: un Guardia, una Criatura o un Héroe que no sea el Señor (el Señor solo si tiene Paladín Juramentado o El Más Fuerte). Luchan en el centro con 4 dados SAGA cada uno hasta que uno muere, y nadie más actúa. El ganador vuelve a su unidad y su bando juega primero.",
  "victoria": "Puntos de masacre; +3 por ganar el duelo y -1 por cada unidad propia que salga del palenque.",
  "plano": [
   {
    "z": "marco",
    "x": 0,
    "y": 0,
    "w": 120,
    "h": 90,
    "t": "Terreno solo en esta franja"
   },
   {
    "z": "zona",
    "x": 15,
    "y": 15,
    "w": 90,
    "h": 15,
    "b": "def",
    "t": "Despliegue a M del palenque"
   },
   {
    "z": "zona",
    "x": 15,
    "y": 60,
    "w": 90,
    "h": 15,
    "b": "atk",
    "t": "Despliegue a M del palenque"
   },
   {
    "z": "palenque",
    "x": 15,
    "y": 15,
    "w": 90,
    "h": 60
   },
   {
    "z": "marca",
    "x": 60,
    "y": 45,
    "f": "duelo",
    "t": "Duelo"
   },
   {
    "z": "cota",
    "x1": 0,
    "y1": 82,
    "x2": 15,
    "y2": 82,
    "t": "M"
   }
  ],
  "retirada": "Cualquiera de los dos, si perdió el duelo y va 5 o más puntos de masacre por detrás."
 },
 {
  "n": "El Puente del Troll",
  "tipo": "Encuentro o Emboscada",
  "ev": [
   "D",
   "E"
  ],
  "turnos": 6,
  "resumen": "Un río cruza la mesa y bajo el único puente vive algo que cobra peaje.",
  "mesa": "Un río de lado corto a lado corto por el centro, intransitable, con un puente en el centro y un vado (terreno accidentado) a L de él.",
  "fuerzas": "En Encuentro, el atacante es quien declaró la Incursión contra el otro (si fue mutua, 1D6). En Emboscada, el atacante es el invasor.",
  "despliegue": "Alternado, unidad a unidad y empezando el defensor, a M o menos de cada borde. El atacante juega primero.",
  "objetivos": "La primera vez que una unidad entra en el puente, lanza 1D6: con 1-2 el troll la ataca y sufre 1D3 bajas; con 3-6 paga el peaje y no pasa nada. El puente se controla como dice Control de objetivos.",
  "victoria": "Puntos de masacre; quien controle el puente al final suma +5.",
  "plano": [
   {
    "z": "zona",
    "x": 0,
    "y": 0,
    "w": 120,
    "h": 15,
    "b": "def",
    "t": "Despliegue (a M)"
   },
   {
    "z": "zona",
    "x": 0,
    "y": 75,
    "w": 120,
    "h": 15,
    "b": "atk",
    "t": "Despliegue (a M)"
   },
   {
    "z": "rio",
    "d": "M0 44 C25 38 40 52 60 45 S95 40 120 46"
   },
   {
    "z": "puente",
    "x": 55,
    "y": 37,
    "w": 10,
    "h": 16,
    "t": "Puente"
   },
   {
    "z": "vado",
    "x": 87,
    "y": 43,
    "t": "Vado"
   },
   {
    "z": "cota",
    "x1": 60,
    "y1": 58,
    "x2": 90,
    "y2": 58,
    "t": "L"
   }
  ],
  "retirada": "Cualquiera de los dos, si el rival controla el puente al final de dos de tus turnos seguidos."
 },
 {
  "n": "Emboscada en el Bosque Hechizado",
  "tipo": "Emboscada",
  "ev": [
   "E"
  ],
  "turnos": 7,
  "resumen": "El invasor espera al incursor en un bosque donde los árboles obedecen.",
  "mesa": "Un camino de lado corto a lado corto. Se colocan 1D6+2 bosques, colinas o pantanos, cada uno con parte a menos de L del camino.",
  "fuerzas": "El atacante es el emboscador (el invasor); el defensor, el emboscado (el incursor).",
  "despliegue": "El defensor coloca todas sus unidades en columna sobre el camino, a más de L de los bordes cortos, con el Señor en el centro de la columna. Después el atacante despliega dentro de elementos de terreno, o fuera de línea de visión, a más de L de cualquier unidad enemiga. El atacante juega primero.",
  "objetivos": "En el turno 1, el defensor solo lanza la mitad de sus dados SAGA. Una vez por partida, el atacante puede despertar las raíces: una unidad enemiga a C de un bosque sufre 1 FATIGA. Se juegan 7 turnos.",
  "victoria": "Puntos de masacre; el defensor suma además los puntos de masacre de sus propias figuras que salgan por cualquier borde. Si su Señor sale de la mesa, gana automáticamente.",
  "plano": [
   {
    "z": "camino",
    "d": "M0 46 C30 50 45 40 60 45 S90 50 120 44"
   },
   {
    "z": "zona",
    "x": 30,
    "y": 40,
    "w": 60,
    "h": 11,
    "b": "atk",
    "t": "Columna emboscada"
   },
   {
    "z": "bosque",
    "x": 20,
    "y": 30,
    "r": 9
   },
   {
    "z": "bosque",
    "x": 50,
    "y": 64,
    "r": 10
   },
   {
    "z": "bosque",
    "x": 78,
    "y": 28,
    "r": 9
   },
   {
    "z": "colina",
    "x": 100,
    "y": 66,
    "rx": 12,
    "ry": 8
   },
   {
    "z": "pantano",
    "x": 15,
    "y": 66,
    "rx": 9,
    "ry": 6
   },
   {
    "z": "texto",
    "x": 60,
    "y": 82,
    "t": "El emboscador se esconde en el terreno, a más de L de la columna"
   },
   {
    "z": "cota",
    "x1": 0,
    "y1": 56,
    "x2": 30,
    "y2": 56,
    "t": "> L"
   }
  ],
  "retirada": "El defensor, si ha perdido la mitad de sus unidades o más. El atacante, si la mitad de las unidades del defensor o más han salido ya de la mesa."
 },
 {
  "n": "El Torneo de los Pretendientes",
  "tipo": "Campo de batalla",
  "ev": [
   "F"
  ],
  "turnos": 6,
  "resumen": "Dos aspirantes a la Corona se enfrentan ante los heraldos del reino.",
  "mesa": "Método Universal; estandartes o pabellones como decorado, si queréis.",
  "fuerzas": "El atacante es el agresor; en una pugna de aspirantes, se tira 1D6.",
  "despliegue": "Alternado, unidad a unidad y empezando el defensor, a L o menos de cada borde; los Señores se despliegan los últimos. El atacante juega primero.",
  "objetivos": "Los Señores deben terminar cada uno de sus turnos a L o menos de una unidad enemiga si pueden. Matar a un Héroe enemigo vale el doble de puntos de masacre.",
  "victoria": "Si un Señor muere, gana el otro bando. Si no, puntos de masacre, con +2 por cada unidad enemiga eliminada por tu Señor.",
  "plano": [
   {
    "z": "zona",
    "x": 0,
    "y": 0,
    "w": 120,
    "h": 30,
    "b": "def",
    "t": "Despliegue (a L)"
   },
   {
    "z": "zona",
    "x": 0,
    "y": 60,
    "w": 120,
    "h": 30,
    "b": "atk",
    "t": "Despliegue (a L)"
   },
   {
    "z": "marca",
    "x": 60,
    "y": 24,
    "f": "senor",
    "t": "Señor"
   },
   {
    "z": "marca",
    "x": 60,
    "y": 66,
    "f": "senor",
    "t": "Señor"
   },
   {
    "z": "flecha",
    "x1": 60,
    "y1": 30,
    "x2": 60,
    "y2": 42,
    "t": ""
   },
   {
    "z": "flecha",
    "x1": 60,
    "y1": 60,
    "x2": 60,
    "y2": 48,
    "t": ""
   }
  ],
  "retirada": "Solo con las condiciones generales, y quien se retira de un Torneo pierde además 1 Reputación."
 },
 {
  "n": "La Batalla de la Conjunción",
  "tipo": "Campo de batalla",
  "ev": [
   "F"
  ],
  "turnos": 6,
  "resumen": "Las lunas se alinean y la magia se desborda sobre el campo.",
  "mesa": "Como Choque de Señores: Método Universal.",
  "fuerzas": "El atacante es el agresor; en una pugna de aspirantes, se tira 1D6.",
  "despliegue": "Como Choque de Señores: alternado, unidad a unidad y empezando el defensor, a L o menos de cada borde. El atacante juega primero.",
  "objetivos": "Los Hechiceros tienen +1 dado de Magia al invocar. Al inicio de cada turno, el jugador activo lanza 1D6: 1 Tormenta arcana (cada Hechicero sufre 1 FATIGA); 2-3 sin efecto; 4 Viento de poder (el jugador activo recupera un dado SAGA descartado); 5 Lluvia de estrellas (una unidad enemiga a su elección sufre 1 baja con 4+); 6 Conjunción (cualquier Héroe puede invocar un hechizo de su facción este turno como si fuera Hechicero).",
  "victoria": "Puntos de masacre.",
  "plano": [
   {
    "z": "zona",
    "x": 0,
    "y": 0,
    "w": 120,
    "h": 30,
    "b": "def",
    "t": "Despliegue (a L)"
   },
   {
    "z": "zona",
    "x": 0,
    "y": 60,
    "w": 120,
    "h": 30,
    "b": "atk",
    "t": "Despliegue (a L)"
   },
   {
    "z": "lunas",
    "x": 60,
    "y": 45
   }
  ],
  "retirada": "Cualquiera de los dos, si ha perdido todos sus Hechiceros y va 6 o más puntos de masacre por detrás."
 },
 {
  "n": "El Asalto a la Ciudadela de Torrija",
  "tipo": "Especial",
  "ev": [
   "X"
  ],
  "turnos": 7,
  "resumen": "Un Pretendiente intenta tomar la capital y la Corona.",
  "mesa": "Como Las Puertas del Castillo, con dos edificios dentro de la muralla. El grande es la Sala del Trono.",
  "fuerzas": "El atacante es un Pretendiente con al menos 2 Feudos (el último aspirante en pie, si hubo pugna). El defensor es el Señor que controla la Ciudadela o, si está bajo la Regencia, la guarnición, que recibe además 8 Guerreros gratuitos de la Guardia de la Regencia.",
  "despliegue": "Como Las Puertas del Castillo: el defensor aparta un refuerzo y despliega el resto dentro de la muralla; el atacante despliega a L o menos de su borde y juega primero.",
  "objetivos": "La muralla, la puerta y el refuerzo funcionan como en Las Puertas del Castillo. Hay que llegar a la Sala del Trono. Se juegan 7 turnos.",
  "victoria": "Si al final el atacante tiene una unidad en la Sala del Trono y el defensor no, gana el atacante y toma la Ciudadela. Si no, gana el defensor. Se aplica el botín normal de Invasión.",
  "plano": [
   {
    "z": "zona",
    "x": 26,
    "y": 0,
    "w": 68,
    "h": 27,
    "b": "def",
    "t": ""
   },
   {
    "z": "zona",
    "x": 0,
    "y": 60,
    "w": 120,
    "h": 30,
    "b": "atk",
    "t": "Despliegue atacante (a L de su borde)"
   },
   {
    "z": "muro",
    "d": "M25 0 L25 28 L55 28 M65 28 L95 28 L95 0"
   },
   {
    "z": "puerta",
    "x": 55,
    "y": 26,
    "w": 10,
    "h": 4,
    "t": "Puerta"
   },
   {
    "z": "casa",
    "x": 32,
    "y": 6,
    "w": 20,
    "h": 12,
    "t": "Sala del Trono",
    "trono": 1
   },
   {
    "z": "casa",
    "x": 70,
    "y": 8,
    "w": 12,
    "h": 9
   },
   {
    "z": "circulo",
    "x": 25,
    "y": 28,
    "r": 15,
    "b": "refuerzo",
    "t": "Refuerzo"
   },
   {
    "z": "circulo",
    "x": 95,
    "y": 28,
    "r": 15,
    "b": "refuerzo",
    "t": "Refuerzo"
   }
  ],
  "retirada": "El atacante, desde el final de su turno 5, si la puerta sigue en pie. El defensor solo con las condiciones generales, y si se retira entrega la Ciudadela."
 }
];
