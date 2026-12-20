// Datos sacados del juego: Frontend/DatosCartas/*.tres (estadísticas y textos), ClasificacionCartas.cs (tipo) y
// TurnoDesbloqueoHabilidad de cada "cartas prime/*Prime.cs". Al día con el juego del 2026-12-20. Si cambian, actualizar aquí.

/** Página de descargas del juego. Todos los botones de "Descargar" llevan aquí. */
export const DESCARGA_URL = "/descargar/";

export const INSTAGRAM_URL = "https://www.instagram.com/eggodia_ec/";
export const CORREO = "eggodiasupport@gmail.com";

export type Tropa = {
  id: string;
  nombre: string;
  ataque: number;
  escudo: number;
  vida: number;
  habilidad: string;
  /** Rol en el mazo, como lo dice la carta en el juego (ClasificacionCartas.cs). */
  tipo: TipoTropa;
  /** Turnos que tarda en estar lista la habilidad (TurnoDesbloqueoHabilidad). null = pasiva, no se activa. */
  desbloqueo: number | null;
  carta: string;
  render: string;
};

export type TipoTropa = "Táctico" | "Asesino" | "Coloso";

export type Mundo = {
  id: string;
  nombre: string;
  lema: string;
  tropas: Tropa[];
};

const t = (
  id: string,
  nombre: string,
  ataque: number,
  escudo: number,
  vida: number,
  habilidad: string,
  tipo: TipoTropa,
  desbloqueo: number | null,
  carta = id,
  render = id,
): Tropa => ({
  id,
  nombre,
  ataque,
  escudo,
  vida,
  habilidad,
  tipo,
  desbloqueo,
  carta: `/images/cartas/${carta}.webp`,
  render: `/images/tropas/${render}.webp`,
});

export const MUNDOS: Mundo[] = [
  {
    id: "ajedrez",
    nombre: "Ajedrez",
    lema: "Piezas que se mueven como en el tablero. Y pegan más fuerte.",
    tropas: [
      t("peon", "Peón", 150, 150, 150, "Promoción: se convierte en Torre, Dama, Caballo o Arfil y gana +150 de vida, escudo y ataque.", "Táctico", 3),
      t("caballo", "Caballo", 250, 250, 300, "Carga en L: salta a un carril rival y hace daño igual a su ataque.", "Táctico", 2),
      t("arfil", "Arfil", 235, 240, 320, "Diagonal Extrema: solo desde el carril 1 o 3, salta en diagonal y pega su ataque +100.", "Táctico", 2),
      t("torre", "Torre", 330, 450, 500, "Enroque Táctico: cambia de carril con un aliado de al lado, desde el turno en que la invocas.", "Coloso", 0),
      t("dama", "Dama", 350, 300, 380, "Ataca a cualquier posición del tablero por 500 de daño (su ataque +150).", "Asesino", 3),
    ],
  },
  {
    id: "medieval",
    nombre: "Medieval",
    lema: "Caballeros, magia vieja y un dragón con muy mal carácter.",
    tropas: [
      t("dragonflama", "Dragón de Flama", 270, 380, 340, "Bola de Fuego: 320 de daño directo y una quemadura de 12 cada 2 segundos durante 10 segundos.", "Asesino", 2, "dragonflama", "dragon"),
      t("golempedregal", "Golem Pedregal", 330, 500, 450, "Muros: levanta muros de piedra frente a los aliados de sus otros dos carriles.", "Coloso", 2, "golempedregal", "golem"),
      t("soldreal", "Soldado Real", 170, 300, 260, "Parry: se cubre y, si lo atacan, contraataca al instante por 300 de daño fijo.", "Asesino", 2, "soldreal", "soldadoreal"),
      t("machi", "Machi", 160, 320, 260, "Curación en área, una vez por partida: cura a todos tus aliados la mitad de su vida máxima.", "Táctico", 2),
      t("maguin", "Maguín", 245, 280, 200, "Transmutación: convierte a la tropa rival con más vida en Tortuga o Pez durante 2 rondas.", "Táctico", 3),
    ],
  },
  {
    id: "pacifico",
    nombre: "Pacífico",
    lema: "Lo que sale del fondo del mar no viene a saludar.",
    tropas: [
      t("tiburon", "Tiburón", 230, 250, 310, "Pasiva: gana +35 de ataque en cada cambio de turno. Se acumula.", "Asesino", null),
      t("calamar", "Calamar Gigante", 300, 380, 420, "Tentáculos: atrapa a los enemigos de los carriles de al lado, suma la mitad de su escudo máximo y se queda en guardia hasta perderlo.", "Coloso", 2),
    ],
  },
  {
    id: "papel",
    nombre: "Papel",
    lema: "Hecho de papel. Muerde como si no lo fuera.",
    tropas: [
      t("paperex", "Paperex", 370, 0, 840, "Mordisco Devastador: 400 de daño verdadero que atraviesa escudos y muros.", "Coloso", 3),
    ],
  },
  {
    id: "toons",
    nombre: "Toons",
    lema: "Una guerra de caricatura, con tanques de verdad.",
    tropas: [
      t("tanque", "Tanque", 350, 0, 820, "Doble Disparo: dispara al momento y suelta un segundo misil 2 segundos después.", "Coloso", 3),
      t("soldcartoon", "Soldado Cartoon", 50, 350, 230, "Ráfaga en Cobertura: mientras tenga escudo, dispara ráfagas extra cada 5 segundos sin bajar la guardia.", "Asesino", 2, "soldcartoon", "soldadocartoon"),
      t("campero", "Campero", 250, 300, 200, "Camuflaje: dispara a dos carriles rivales con todo su ataque en cada uno.", "Táctico", 2),
      t("granadero", "Granadero", 180, 500, 75, "Mortero: lanza un misil vertical de 350 de daño fijo.", "Asesino", 3),
      t("kabar", "Ka-Bar", 130, 330, 250, "Sin habilidad activa: al morir vuelve como fantasma invulnerable en el campo rival y ataca cada 5 segundos (30 de daño) durante 25 segundos.", "Asesino", null),
    ],
  },
];

export type Ardid = {
  id: string;
  nombre: string;
  costo: number;
  efecto: string;
  imagen: string;
};

const a = (id: string, nombre: string, costo: number, efecto: string, imagen = id): Ardid => ({
  id,
  nombre,
  costo,
  efecto,
  imagen: `/images/ardides/${imagen}.webp`,
});

export const ARDIDES: Ardid[] = [
  a("nuclear", "Nuclear", 2, "Suelta una bomba que cae a los 20 segundos y le quita 300 a cada tropa rival (no pasa el muro del Gólem ni la defensa del Calamar). En sus últimos 7 segundos no puedes romper la defensa del rival, pero sí bajarle el escudo."),
  a("terremoto", "Terremoto", 2, "Sacude el campo rival: 75 de daño a todas sus tropas y les tumba la defensa."),
  a("milagro", "Milagro", 2, "Vida extra escondida: cuando tu tropa cae, vuelve con 100 de vida y 50 de escudo."),
  a("veneno", "Veneno", 1, "Envenena a una tropa rival: le quita 50 a los 2 segundos, 50 a los 12 y 75 a los 22."),
  a("robo", "Robar", 1, "Mira la mano del rival y quítale una carta: pasa a tu mano."),
  a("encebo", "Encebollado", 1, "Furia de guiso: +50 de ataque, +50 de escudo y +100 de vida para una tropa tuya, para siempre."),
  a("fuerza", "Fuerza", 1, "+100 de ataque a una tropa tuya durante 2 turnos."),
  a("bloqueo", "Bloqueo", 1, "Bloquea a una tropa rival: no puede actuar en el próximo turno de su dueño."),
  a("cura", "Curación", 1, "Devuelve hasta 200 de vida a una tropa tuya al instante."),
  a("escudo", "Escudo", 1, "Recupera la mitad del escudo máximo de una tropa tuya."),
  a("debil", "Débil", 1, "Le quita 100 de ataque a una tropa rival. Para siempre."),
  a("desprotegido", "Desprotegido", 1, "Le quita a una tropa rival la mitad de su escudo máximo. Si ya lo tenía bajo, le quita el 75% de lo que le queda."),
];

export type Escenario = {
  id: string;
  nombre: string;
  texto: string;
  fondo: string;
  suelo: string;
  /** Dos tropas enfrentadas sobre el escenario (render de lib/tropas). */
  rivales: [string, string];
};

export const ESCENARIOS: Escenario[] = [
  { id: "medieval", nombre: "Medieval", texto: "Una roca en lo alto de un valle de castillos.", fondo: "/images/escenarios/medieval-fondo.webp", suelo: "/images/escenarios/medieval-suelo.webp", rivales: ["dragon", "soldadoreal"] },
  { id: "ajedrez", nombre: "Ajedrez", texto: "Un tablero sobre una mesa de madera, bajo los árboles. Aquí las piezas sí muerden.", fondo: "/images/escenarios/ajedrez-fondo.webp", suelo: "/images/escenarios/ajedrez-suelo.webp", rivales: ["torre", "caballo"] },
  { id: "toons", nombre: "Toons", texto: "Una ciudad en ruinas pintada en blanco y negro.", fondo: "/images/escenarios/toons-fondo.webp", suelo: "/images/escenarios/toons-suelo.webp", rivales: ["tanque", "soldadocartoon"] },
  { id: "papeleo", nombre: "Papeleo", texto: "Todo hecho de hojas, lápices y cuaderno.", fondo: "/images/escenarios/papeleo-fondo.webp", suelo: "/images/escenarios/papeleo-suelo.webp", rivales: ["paperex", "kabar"] },
  { id: "digital", nombre: "Digital", texto: "Una arena de luces y pantallas.", fondo: "/images/escenarios/digital-fondo.webp", suelo: "/images/escenarios/digital-suelo.webp", rivales: ["tiburon", "calamar"] },
];

export const HUEVOS = [
  { id: "rey", nombre: "Rey Huevo" },
  { id: "dino", nombre: "Dino Huevo" },
  { id: "paper", nombre: "Paper Dino Huevo" },
  { id: "coronel", nombre: "Coronel Huevo" },
  { id: "capitan", nombre: "Capitán Huevo" },
  { id: "dorado", nombre: "Huevo Dorado" },
  { id: "majestad", nombre: "Majestad Huevo" },
  { id: "rosa", nombre: "Huevo Rosa" },
  { id: "anti", nombre: "Anti-Huevo" },
  { id: "elegido", nombre: "Huevo Elegido" },
];

export const TRONOS = [
  { id: "real", nombre: "Trono Real" },
  { id: "ajedrez", nombre: "Trono Ajedrez" },
  { id: "dado", nombre: "Trono Dado" },
  { id: "cofre", nombre: "Trono Cofre" },
  { id: "bomba", nombre: "Trono Bomba" },
  { id: "papel", nombre: "Trono de Papel" },
  { id: "piedra", nombre: "Trono de Piedra" },
  { id: "rocoso", nombre: "Trono Rocoso" },
  { id: "verde", nombre: "Trono Verde" },
  { id: "metralleta", nombre: "Trono Metralleta" },
];
