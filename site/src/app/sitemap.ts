import type { MetadataRoute } from "next";

const BASE = "https://eggodia.com";

// Cambia la fecha cuando cambie el contenido de una página: Google usa lastModified, no changefreq ni priority.
const PAGINAS: { ruta: string; cambio: string }[] = [
  { ruta: "/", cambio: "2026-12-20" },
  // Con barra final: Cloudflare Pages manda /descargar a /descargar/ con un 308, y el sitemap solo debe tener URLs que den 200.
  { ruta: "/guia", cambio: "2026-12-20" },
  { ruta: "/guia/mejor-tropa", cambio: "2026-12-20" },
  { ruta: "/guia/tropas", cambio: "2026-12-20" },
  { ruta: "/guia/ardides", cambio: "2026-12-20" },
  { ruta: "/descargar/", cambio: "2026-12-10" },
  { ruta: "/privacidad", cambio: "2026-11-24" },
  { ruta: "/terminos", cambio: "2026-11-24" },
  { ruta: "/borrar-cuenta", cambio: "2026-11-24" },
];

// Se genera al compilar: la página se publica como archivos estáticos.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGINAS.map(({ ruta, cambio }) => ({
    url: `${BASE}${ruta}`,
    lastModified: new Date(cambio),
  }));
}
