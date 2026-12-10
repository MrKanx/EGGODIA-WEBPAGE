import type { MetadataRoute } from "next";

const BASE = "https://eggodia.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/descargar", "/privacidad", "/terminos", "/borrar-cuenta"].map((ruta) => ({
    url: `${BASE}${ruta}`,
    changeFrequency: ruta === "" || ruta === "/descargar" ? "weekly" : "yearly",
    priority: ruta === "" ? 1 : ruta === "/descargar" ? 0.8 : 0.3,
  }));
}
