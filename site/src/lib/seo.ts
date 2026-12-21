import { CORREO, INSTAGRAM_URL } from "@/lib/datos";

export const SITIO = "https://eggodia.com";

/** La frase que responde "¿Qué es Eggodia?". Sale de la ficha de Google Play del juego (Despliegue/GOOGLE-PLAY.md).
 *  Se usa en la FAQ, el JSON-LD, la guía y llms.txt (src/lib/guia.ts). */
export const QUE_ES =
  "Eggodia es un juego de cartas de batalla por turnos para Android, uno contra uno, en tres carriles: armas tu mazo con tropas y ardides, defiendes tu huevo y rompes el del rival.";

/** Preguntas frecuentes. La sección visible y el FAQPage del JSON-LD salen de esta misma lista: no pueden diferir. */
export const PREGUNTAS = [
  {
    pregunta: "¿Qué es Eggodia?",
    respuesta: QUE_ES,
  },
  {
    pregunta: "¿Cómo se gana una partida de Eggodia?",
    respuesta:
      "Los dos huevos empiezan con 2200 de vida. Cada turno tienes 3 de energía: poner tropas es gratis, y atacar, defender y usar ardides gasta energía. Tu huevo pierde vida cuando cae una de tus tropas o si dejas un carril vacío. Gana quien deje el huevo del otro en cero.",
  },
  {
    pregunta: "¿Cuánto dura una partida de Eggodia?",
    respuesta:
      "Tres minutos, con turnos de 20 segundos. Si se acaba el tiempo y ningún huevo se rompió, gana el que tenga más vida; si tienen la misma, es empate.",
  },
  {
    pregunta: "¿Eggodia es gratis?",
    respuesta: "Sí. Todo se gana jugando: no hay compras con dinero.",
  },
  {
    pregunta: "¿Dónde puedo descargar Eggodia?",
    respuesta: "En Google Play, para Android. Todavía no está publicado; cuando salga, el enlace va a estar en eggodia.com/descargar.",
  },
  {
    pregunta: "¿Qué modos de juego tiene Eggodia?",
    respuesta:
      "Tres: Práctica, contra la computadora y hasta sin internet; Batalla, en línea contra otros jugadores y con ranking; y Amigos, para retar a un duelo a alguien que agregaste por su nombre.",
  },
  {
    pregunta: "¿Qué cartas hay en Eggodia?",
    respuesta:
      "18 tropas de cinco mundos (Ajedrez, Medieval, Pacífico, Papel y Toons) de tres tipos: Táctico, Asesino y Coloso, y 12 ardides como Fuerza, Veneno, Terremoto o la Nuclear. Un mazo lleva 8 tropas (3 Tácticos, 3 Asesinos y 2 Colosos) y hasta 6 ardides. Todas, con sus números, en eggodia.com/guia/tropas y eggodia.com/guia/ardides.",
  },
  {
    pregunta: "¿Qué son los ardides o hechizos de Eggodia?",
    respuesta:
      "Son las cartas de hechizo del juego. Cuestan energía, puedes usar uno por turno y llevas hasta 6 en el mazo. Hay 12: unos castigan al rival, como la Nuclear, el Terremoto o el Veneno, y otros ayudan a tus tropas, como Milagro, Curación o Encebollado. Qué hace cada uno: eggodia.com/guia/ardides.",
  },
  {
    pregunta: "¿Cuál es la mejor tropa de Eggodia?",
    respuesta:
      "Depende del rol que le falte a tu mazo. Paperex tiene el ataque (370) y la vida (840) más altos y un mordisco de 400 que atraviesa escudos, pero si cae tu huevo pierde 550. La Dama pega 500 a cualquier posición, el Tiburón se hace más fuerte cada turno y la Machi cura a todo tu equipo una vez por partida. La respuesta completa está en eggodia.com/guia/mejor-tropa.",
  },
  {
    pregunta: "¿Cómo contacto al equipo de Eggodia?",
    respuesta: `Escríbenos a ${CORREO} o síguenos en Instagram como @eggodia_ec.`,
  },
] as const;

const ID_ORG = `${SITIO}/#organizacion`;
const ID_WEB = `${SITIO}/#sitio`;
const ID_JUEGO = `${SITIO}/#juego`;

export const DATOS_ESTRUCTURADOS = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ID_ORG,
      name: "Eggodia",
      url: `${SITIO}/`,
      logo: { "@type": "ImageObject", url: `${SITIO}/images/logo.webp`, width: 960, height: 434 },
      email: CORREO,
      sameAs: [INSTAGRAM_URL],
    },
    {
      "@type": "WebSite",
      "@id": ID_WEB,
      name: "Eggodia",
      url: `${SITIO}/`,
      inLanguage: "es",
      publisher: { "@id": ID_ORG },
      about: { "@id": ID_JUEGO },
    },
    {
      "@type": "VideoGame",
      "@id": ID_JUEGO,
      name: "Eggodia",
      description: QUE_ES,
      url: `${SITIO}/`,
      image: `${SITIO}/images/og-eggodia.jpg`,
      genre: ["Juego de cartas", "Estrategia por turnos"],
      gamePlatform: "Android",
      operatingSystem: "Android",
      applicationCategory: "GameApplication",
      inLanguage: "es",
      playMode: ["SinglePlayer", "MultiPlayer"],
      numberOfPlayers: { "@type": "QuantitativeValue", minValue: 1, maxValue: 2 },
      author: { "@id": ID_ORG },
      publisher: { "@id": ID_ORG },
      sameAs: [INSTAGRAM_URL],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITIO}/#preguntas`,
      inLanguage: "es",
      mainEntity: PREGUNTAS.map((p) => ({
        "@type": "Question",
        name: p.pregunta,
        acceptedAnswer: { "@type": "Answer", text: p.respuesta },
      })),
    },
  ],
};
