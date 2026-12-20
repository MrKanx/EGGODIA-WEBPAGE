// Copia la página de descargas (repositorio DESCARGAS-EGGODIA) dentro de este sitio,
// para servirla en eggodia.com/descargar.
//
// Uso (desde site/):  pnpm sincronizar-descargas [ruta-al-repo-de-descargas]
// Por defecto busca el repositorio en ../../DESCARGAS-EGGODIA.
//
// Compila la página con Vite usando /descargar/ como base y deja el resultado en
// public/descargar/. Las imágenes y videos de public/ del otro repo quedan con rutas
// relativas ("img/...", "videos/..."), así que aquí se vuelven absolutas.
import { execSync } from "node:child_process";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BASE = "/descargar/";
const URL_DESCARGAS = "https://eggodia.com/descargar/";

/** Canónica y Open Graph con URLs absolutas: la página viene de otro repo y no las trae. */
export function seoDescargas(html) {
  if (html.includes('rel="canonical"')) return html;
  return html
    .replace(
      "</title>",
      () => `</title>\n  <link rel="canonical" href="${URL_DESCARGAS}">\n  <meta property="og:url" content="${URL_DESCARGAS}">\n  <meta property="og:type" content="website">`,
    )
    .replace(/(<meta property="og:image" content=")\//, "$1https://eggodia.com/");
}
const sitio = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const origen = path.resolve(process.argv[2] ?? path.join(sitio, "..", "..", "DESCARGAS-EGGODIA"));
const destino = path.join(sitio, "public", "descargar");

if (!existsSync(path.join(origen, "index.html"))) {
  console.error(`No encuentro la página de descargas en ${origen}`);
  process.exit(1);
}

rmSync(destino, { recursive: true, force: true });
execSync(`npx vite build --base=${BASE} --outDir "${destino}" --emptyOutDir`, {
  cwd: origen,
  stdio: "inherit",
  // Git Bash convertiría "/descargar/" en una ruta de Windows.
  env: { ...process.env, MSYS_NO_PATHCONV: "1" },
});

const indice = path.join(destino, "index.html");
// Barra de navegación para volver a eggodia.com (vive en este repo, no en el de descargas).
const encabezado = readFileSync(path.join(sitio, "scripts", "descargar-encabezado.html"), "utf8");
const original = readFileSync(indice, "utf8");
if (!original.includes("<body>")) {
  console.error("No encuentro <body> en la página de descargas para insertar la barra.");
  process.exit(1);
}
const html = original.replace("<body>", () => `<body>\n${encabezado}`).replace(
  /((?:src|href|poster)=")((?:img|videos)\/)/g,
  `$1${BASE}$2`,
).replace(
  /((?:srcset)="[^"]*)/g,
  (attr) => attr.replace(/(^srcset="|,\s*)((?:img|videos)\/)/g, `$1${BASE}$2`),
);
writeFileSync(indice, seoDescargas(html));
// El robots.txt del otro sitio no sirve dentro de una carpeta.
rmSync(path.join(destino, "robots.txt"), { force: true });

const sueltas = html.match(/(?:src|href|poster|srcset)="(?:img|videos)\//g);
if (sueltas) {
  console.error("Quedaron rutas relativas sin corregir:", sueltas);
  process.exit(1);
}
console.log(`Página de descargas copiada en ${path.relative(sitio, destino)}`);
