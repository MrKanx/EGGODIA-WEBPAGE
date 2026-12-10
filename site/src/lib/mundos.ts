/**
 * Cinco mundos: un color por mundo del juego. Cada sección lleva data-mundo con una de estas claves;
 * globals.css le da su --acento y TinteMundos pasa ese mundo al encabezado y a la barra de scroll.
 * Todos pasan 4.5:1 sobre el carbón #17131f, y el carbón pasa 4.5:1 encima de ellos.
 */
export const ACENTOS = {
  medieval: "#ff7a2f", // fuego
  ajedrez: "#ef4b5c", // carmesí
  pacifico: "#2bb5e8", // océano
  papel: "#8bd448", // lima
  toons: "#a77bff", // violeta
  corona: "#ffc531", // dorado de la marca
} as const;

export type ClaveMundo = keyof typeof ACENTOS;

// Los escenarios del juego no se llaman igual que los mundos de las tropas.
const ALIAS: Record<string, ClaveMundo> = {
  papeleo: "papel",
  digital: "pacifico",
};

export function colorMundo(clave: string | undefined): string {
  if (!clave) return ACENTOS.medieval;
  if (clave.startsWith("#")) return clave;
  const k = (ALIAS[clave] ?? clave) as ClaveMundo;
  return ACENTOS[k] ?? ACENTOS.medieval;
}

/** El mismo color, bajito, para los halos de fondo. */
export function colorSuave(hex: string, alfa = 0.2): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alfa})`;
}

/** Variables para fijar el acento en una sección (pestañas que elige el usuario). */
export function estiloAcento(clave: string) {
  const c = colorMundo(clave);
  return { "--acento": c, "--acento-suave": colorSuave(c) } as Record<string, string>;
}

/** Evento que lanza una sección cuando el usuario le cambia el mundo. */
export const EVENTO_MUNDO = "eggodia:mundo";
