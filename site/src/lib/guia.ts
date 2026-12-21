import { ARDIDES, CORREO, ESCENARIOS, HUEVOS, INSTAGRAM_URL, MUNDOS, TRONOS, type Tropa } from "@/lib/datos";
import { PREGUNTAS, QUE_ES, SITIO } from "@/lib/seo";

// Reglas del juego para la guía (/guia), llms.txt y llms-full.txt. Salen del repositorio del juego (al 2026-12-20):
// Frontend/reglas/Huevo.cs (vida y castigos), Revision.cs (energía y duración), Ardides.cs (límites del mazo),
// Campo1.Tutorial.cs y las guías del menú (MenuPrincipal.Guias.cs, MenuConstructor.Guia.cs, Tienda.Guia.cs).

export const VIDA_HUEVO = 2200;
export const ENERGIA_POR_TURNO = 3;
export const SEGUNDOS_TURNO = 20;
export const MINUTOS_PARTIDA = 3;
export const CASTIGO_CARRIL_VACIO = 150;
/** Las tropas con castigo fijo al morir; las demás le cuestan al huevo la vida de su carta. */
export const CASTIGOS_FIJOS = [
  { tropa: "Paperex", castigo: 550 },
  { tropa: "Tanque", castigo: 500 },
  { tropa: "Granadero", castigo: 300 },
];

export const TODAS_LAS_TROPAS = MUNDOS.flatMap((m) => m.tropas.map((t) => ({ ...t, mundo: m.nombre })));

const mayor = (campo: "ataque" | "escudo" | "vida") =>
  TODAS_LAS_TROPAS.reduce((a, b) => (b[campo] > a[campo] ? b : a));

export const RECORDS = {
  ataque: mayor("ataque"),
  escudo: mayor("escudo"),
  vida: mayor("vida"),
};

/** Fecha de los datos de la guía: va en el JSON-LD (dateModified) y en el sitemap. */
export const GUIA_ACTUALIZADA = "2026-12-20";

/** Las páginas de la guía. Cada una responde una búsqueda: el título es lo que la gente escribe en Google. */
export const GUIA_PAGINAS = [
  {
    ruta: "/guia",
    titulo: "Guía de Eggodia: reglas y cómo se juega",
    corto: "Reglas y cómo se juega",
    descripcion: `Cómo se juega Eggodia: el huevo de ${VIDA_HUEVO} de vida, la energía, los turnos, los castigos, cómo armar el mazo, los modos de juego y la tienda.`,
  },
  {
    ruta: "/guia/mejor-tropa",
    titulo: "¿Cuál es la mejor tropa de Eggodia?",
    corto: "La mejor tropa",
    descripcion: `La mejor tropa de Eggodia según lo que le falta a tu mazo: las más fuertes por ataque, vida y escudo, las habilidades que más daño hacen y las mejores de cada tipo (Táctico, Asesino y Coloso).`,
  },
  {
    ruta: "/guia/tropas",
    titulo: `Tropas de Eggodia: las ${TODAS_LAS_TROPAS.length}, con su ataque, escudo, vida y habilidad`,
    corto: `Las ${TODAS_LAS_TROPAS.length} tropas`,
    descripcion: `Las ${TODAS_LAS_TROPAS.length} tropas de Eggodia de los cinco mundos (${MUNDOS.map((m) => m.nombre).join(", ")}): tipo, ataque, escudo, vida, habilidad y en cuántos turnos está lista.`,
  },
  {
    ruta: "/guia/ardides",
    titulo: `Ardides de Eggodia: los ${ARDIDES.length} hechizos y qué hace cada uno`,
    corto: `Los ${ARDIDES.length} ardides (hechizos)`,
    descripcion: `Los ${ARDIDES.length} ardides de Eggodia, las cartas de hechizo del juego: cuánta energía cuesta cada uno, qué hace y cómo elegir los 6 de tu mazo.`,
  },
] as const;

export type RutaGuia = (typeof GUIA_PAGINAS)[number]["ruta"];
export const paginaGuia = (ruta: RutaGuia) => GUIA_PAGINAS.find((p) => p.ruta === ruta)!;

/** JSON-LD de una página de la guía: artículo + migas de pan, enlazado al juego y al sitio de la portada. */
export function datosGuia(ruta: RutaGuia) {
  const p = paginaGuia(ruta);
  const url = `${SITIO}${ruta}`;
  const migas = [
    { nombre: "Eggodia", url: `${SITIO}/` },
    { nombre: "Guía", url: `${SITIO}/guia` },
    ...(ruta === "/guia" ? [] : [{ nombre: p.corto, url }]),
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#articulo`,
        headline: p.titulo,
        description: p.descripcion,
        inLanguage: "es",
        url,
        mainEntityOfPage: url,
        image: `${SITIO}/images/og-eggodia.jpg`,
        dateModified: GUIA_ACTUALIZADA,
        author: { "@id": `${SITIO}/#organizacion` },
        publisher: { "@id": `${SITIO}/#organizacion` },
        about: { "@id": `${SITIO}/#juego` },
        isPartOf: { "@id": `${SITIO}/#sitio` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: migas.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.nombre, item: m.url })),
      },
    ],
  };
}

/** Habilidades que hacen daño directo, de mayor a menor (números de las cartas en datos.ts). */
export const HABILIDADES_DE_DANO = [
  { tropa: "Dama", dano: 500, texto: "a cualquier posición del tablero" },
  { tropa: "Paperex", dano: 400, texto: "daño verdadero que atraviesa escudos y muros" },
  { tropa: "Granadero", dano: 350, texto: "misil vertical de daño fijo" },
  { tropa: "Dragón de Flama", dano: 320, texto: "más una quemadura de 12 cada 2 segundos durante 10 segundos" },
  { tropa: "Soldado Real", dano: 300, texto: "de contraataque fijo si lo atacan mientras se cubre" },
];

export const desbloqueoTexto = (t: Tropa) =>
  t.desbloqueo === null ? "pasiva" : t.desbloqueo === 0 ? "desde que entra" : `${t.desbloqueo} turnos`;

/** Respuesta a "¿cuál es la mejor tropa?": no hay una sola, depende del rol que le falte al mazo. */
export const MEJOR_TROPA = [
  `No hay una tropa mejor que todas: el mazo pide 3 Tácticos, 3 Asesinos y 2 Colosos, así que la mejor es la que mejor cumple su rol en tu mazo.`,
  `Por números: Paperex tiene el ataque más alto (370) y la vida más alta (840), y su Mordisco Devastador hace 400 de daño que atraviesa escudos y muros; pero si cae, tu huevo pierde 550.`,
  `El Tanque es casi igual de resistente (820 de vida, 350 de ataque) y cuesta 500 si cae. El Golem Pedregal y el Granadero tienen el escudo más alto (500).`,
  `Entre los Asesinos, la Dama pega 500 a cualquier posición del tablero y el Tiburón gana +35 de ataque en cada cambio de turno, así que mientras más dure, más fuerte es.`,
  `Entre los Tácticos, la Machi cura a todo tu equipo la mitad de su vida una vez por partida y el Maguín convierte en Tortuga o Pez a la tropa rival con más vida.`,
];

/** El resumen de llms.txt: qué es, datos clave y enlaces. */
export function textoLlms(): string {
  return `# Eggodia

> ${QUE_ES} Sitio oficial: ${SITIO}

Guía del juego: ${SITIO}/guia
La mejor tropa: ${SITIO}/guia/mejor-tropa
Las ${TODAS_LAS_TROPAS.length} tropas: ${SITIO}/guia/tropas
Los ${ARDIDES.length} ardides (hechizos): ${SITIO}/guia/ardides
Versión larga para IAs: ${SITIO}/llms-full.txt

## Datos clave

- Nombre: Eggodia (una sola palabra, con mayúscula inicial)
- Tipo: juego de cartas de batalla por turnos, 1 contra 1, en tres carriles
- Plataforma: Android, por Google Play. Todavía no está publicado: muy pronto
- Precio: gratis. Todo se gana jugando: no hay compras con dinero
- Idioma: español
- Sitio oficial: ${SITIO}
- Instagram: ${INSTAGRAM_URL} (@eggodia_ec)
- Contacto: ${CORREO}

## Resumen de las reglas

- Cada jugador tiene un huevo en su trono con ${VIDA_HUEVO} de vida. Gana quien rompa el huevo rival.
- La partida dura ${MINUTOS_PARTIDA} minutos. Si se acaba el tiempo, gana el huevo con más vida; si tienen la misma, es empate.
- Cada turno dura ${SEGUNDOS_TURNO} segundos y tienes ${ENERGIA_POR_TURNO} de energía. Poner tropas es gratis; atacar, defender y usar ardides gasta energía.
- El huevo pierde vida cuando muere una tropa de su lado y por cada carril vacío al cambiar de turno (${CASTIGO_CARRIL_VACIO} por carril).
- Mazo: 8 tropas (3 Tácticos, 3 Asesinos y 2 Colosos) y hasta 6 ardides.
- Ardides: las cartas de hechizo del juego (en la tienda, "Ardides y hechizos"). Cuestan energía y se usa uno por turno.
- ${TODAS_LAS_TROPAS.length} tropas de cinco mundos (${MUNDOS.map((m) => m.nombre).join(", ")}) y ${ARDIDES.length} ardides.
- Modos: Práctica (contra la computadora), Batalla (en línea, con ranking) y Amigos (duelos).

## Páginas

- [Inicio](${SITIO}/): qué es Eggodia, cómo se juega, tropas, ardides, escenarios, modos y preguntas frecuentes
${GUIA_PAGINAS.map((p) => `- [${p.titulo}](${SITIO}${p.ruta}): ${p.descripcion}`).join("\n")}
- [Descargar](${SITIO}/descargar/): página de descarga (Google Play, próximamente)
- [Política de privacidad](${SITIO}/privacidad)
- [Términos de uso](${SITIO}/terminos)
- [Borrar cuenta](${SITIO}/borrar-cuenta)

## Para no confundir

- Eggodia es una app para Android, no un juego de navegador ni de PC.
- No tiene relación con "Egg" de Game of Thrones ni con otros juegos o marcas parecidas.
- En Eggodia no hay "elixir" ni "elementos": se habla de energía, tropas por tipo (Táctico, Asesino, Coloso) y ardides.
`;
}

/** llms-full.txt: todo lo de la guía en texto plano. */
export function textoLlmsCompleto(): string {
  const tropas = MUNDOS.map(
    (m) =>
      `### ${m.nombre}\n\n${m.lema}\n\n` +
      m.tropas
        .map(
          (t) =>
            `- **${t.nombre}** (${t.tipo}): ataque ${t.ataque}, escudo ${t.escudo}, vida ${t.vida}. Habilidad (${desbloqueoTexto(t)}): ${t.habilidad}`,
        )
        .join("\n"),
  ).join("\n\n");
  const ardides = ARDIDES.map((a) => `- **${a.nombre}** (${a.costo} de energía): ${a.efecto}`).join("\n");
  const preguntas = PREGUNTAS.map((p) => `### ${p.pregunta}\n\n${p.respuesta}`).join("\n\n");

  return `${textoLlms()}
## Cómo se juega, en detalle

- Cada lado tiene tres carriles. Arrastras una tropa de tu mano a un carril libre; ponerla es gratis.
- Toca una tropa para abrir su menú: ATAQUE golpea a la tropa que tiene en frente y DEFENSA la protege durante el turno rival. Las dos gastan energía.
- Las tropas que sobreviven unos turnos ganan su HABILIDAD. El número de turnos depende de la tropa (ver la lista).
- BARAJAR te da cartas nuevas. SACRIFICAR saca a una tropa tuya del campo y deja su carril libre para otra.

## Lo que le baja vida al huevo

- Cuando muere una tropa tuya, tu huevo pierde la vida de su carta. Tres colosos cobran un castigo fijo: ${CASTIGOS_FIJOS.map((c) => `${c.tropa} ${c.castigo}`).join(", ")}.
- Si la tropa estaba convertida en animal por el Maguín, el castigo es la mitad.
- Las mejoras (Encebollado, la corona del Peón) no hacen que perderla cueste más.
- Cada carril vacío al cambiar de turno cuesta ${CASTIGO_CARRIL_VACIO}: ${CASTIGO_CARRIL_VACIO} con uno, ${CASTIGO_CARRIL_VACIO * 2} con dos y ${CASTIGO_CARRIL_VACIO * 3} con los tres.

## Cómo armar el mazo

- 8 tropas: 3 Tácticos (apoyan), 3 Asesinos (pegan fuerte) y 2 Colosos (aguantan).
- Hasta 6 ardides, y como máximo 2 de los que cuestan 2 de energía.
- El mazo se guarda solo. Las cartas en gris todavía están bloqueadas: se consiguen en la tienda, con códigos o jugando.

## Las ${TODAS_LAS_TROPAS.length} tropas

${tropas}

## Los ${ARDIDES.length} ardides

${ardides}

## ¿Cuál es la mejor tropa de Eggodia?

${MEJOR_TROPA.join("\n\n")}

Las habilidades que más daño hacen:

${HABILIDADES_DE_DANO.map((h, i) => `${i + 1}. ${h.tropa}: ${h.dano} de daño, ${h.texto}.`).join("\n")}

Más en ${SITIO}/guia/mejor-tropa

## Escenarios

${ESCENARIOS.map((e) => `- **${e.nombre}**: ${e.texto}`).join("\n")}

## Progreso, tienda y personalización

- Monedas: se ganan jugando. Práctica paga poco y no da experiencia; Batalla da más monedas y experiencia para subir de nivel.
- Ranking: los jugadores con más victorias en Batalla contra otros jugadores (Práctica y los duelos no cuentan).
- Ruleta diaria: un giro gratis cada día para ganar monedas. Con la llave del menú se canjean códigos promocionales.
- Tienda: skins de huevo, packs, estilos, accesorios y caras para armar tu propio huevo, tronos, tropas y ardides. Todo se compra con monedas del juego.
- Huevos: ${HUEVOS.map((h) => h.nombre).join(", ")}.
- Tronos: ${TRONOS.map((t) => t.nombre).join(", ")}.
- Sin cuenta se puede jugar Práctica, pero sin premios. Con cuenta se juega en línea, se ganan monedas y se entra al ranking.

## Preguntas frecuentes

${preguntas}
`;
}
