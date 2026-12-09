import type { MetadataRoute } from "next";

const BASE = "https://eggodia.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacidad", "/terminos", "/borrar-cuenta"].map((ruta) => ({
    url: `${BASE}${ruta}`,
    changeFrequency: ruta === "" ? "weekly" : "yearly",
    priority: ruta === "" ? 1 : 0.3,
  }));
}
