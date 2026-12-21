// Avisa a Bing (y a los buscadores que usan IndexNow) que las páginas de eggodia.com cambiaron.
// Lee las direcciones del sitemap publicado. Usar después de que Cloudflare Pages publique: `pnpm indexnow`.
// La clave no es secreta: IndexNow la pide pública, en un archivo .txt en la raíz del sitio (public/).
import { readdirSync } from "node:fs";

const SITIO = "https://eggodia.com";
const clave = readdirSync(new URL("../public/", import.meta.url))
  .find((f) => /^[0-9a-f]{32}\.txt$/.test(f))
  ?.slice(0, -4);
if (!clave) throw new Error("Falta el archivo de la clave de IndexNow en public/");

const sitemap = await (await fetch(`${SITIO}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
urls.push(`${SITIO}/llms.txt`, `${SITIO}/llms-full.txt`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "eggodia.com", key: clave, keyLocation: `${SITIO}/${clave}.txt`, urlList: urls }),
});
console.log(res.status, res.statusText, `(${urls.length} direcciones)`);
console.log(urls.join("\n"));
