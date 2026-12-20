import { CORREO, INSTAGRAM_URL } from "@/lib/datos";

export const SITIO = "https://eggodia.com";

/** La frase que responde "¿Qué es Eggodia?". Sale de la ficha de Google Play del juego (Despliegue/GOOGLE-PLAY.md).
 *  Se usa en la FAQ, el JSON-LD y, con las mismas ideas, en la meta description y en public/llms.txt. */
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
      "Los dos huevos empiezan con 2000 de vida. Cada turno tienes 3 de energía: poner tropas es gratis, y atacar, defender y usar ardides gasta energía. Gana quien deje el huevo del otro en cero.",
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
      "Tropas de cinco mundos (Ajedrez, Medieval, Pacífico, Papel y Toons) de tres tipos: Táctico, Asesino y Coloso. Además hay ardides como Fuerza, Veneno, Terremoto o la Nuclear. Un mazo lleva ocho tropas y seis ardides.",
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
