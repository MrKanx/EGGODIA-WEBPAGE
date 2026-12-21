# Eggodia — la página web (eggodia.com)

Contexto para asistentes de IA y para quien dirige el proyecto. **Leerlo entero antes de tocar nada.** Lo de aquí manda
sobre las costumbres del asistente. Si una nota nombra un archivo o una función, comprobar que siga así antes de
apoyarse en ella y, si cambió, corregir la nota.

## Qué es

- La página oficial de **Eggodia**, un juego de cartas de batalla por turnos para Android (1 contra 1, tres carriles).
  `https://eggodia.com` es la página oficial, también para las páginas legales: privacidad, términos y borrar la cuenta
  (lo decidió el usuario el 2026-12-10).
- El juego está en otro repositorio, privado: `JeremyGomezf/Eggodia` (en la PC de Jeremy,
  `C:\Users\Jeremy\Repositorios\Eggodia`, con su propio `CLAUDE.md`). Desde aquí se puede leer para sacar datos, pero
  no se cambia nada allí.
- `api.eggodia.com` es el servidor del juego, otra máquina detrás de un túnel de Cloudflare. No se toca desde aquí.

## Reglas

- **Idioma:** todo en español **neutro**, con tuteo: textos de la página, comentarios, commits y respuestas. Nunca
  voseo ni giros regionales ("tocá", "podés", "acá", "dale").
- **Commits:** en español y cortos, una sola línea que diga qué cambió. **Ninguna referencia ni crédito a herramientas
  de IA**: nada de "Co-Authored-By" ni "Generated with…", ni en commits ni en pull requests.
- **Directo sobre `main`** (lo decidió el usuario el 2026-12-10). Cada push a `main` se publica solo, así que se
  compila antes (`pnpm build`) y no se sube algo que no compila.
- **Lo visual se cambia solo si lo piden:** diseño, colores, imágenes, animaciones y tamaños. Los textos sí se pueden
  corregir.
- **Nada de APK ni de descargas directas.** El juego sale solo por Google Play. Hasta que salga a producción, los
  botones de Google Play dicen **"Próximamente"** (lo decidió el usuario el 2026-12-10).
- **Sin secretos en el repositorio:** ni claves, ni contraseñas, ni tokens, ni `.env`. Tampoco datos personales del
  equipo (teléfonos, direcciones).
- **Todo se prueba antes de darlo por hecho**, y al terminar se dice qué se probó y qué no.
- **Los textos sobre el juego salen del repositorio del juego** (lo pidió el usuario el 2026-12-10), con sus mismas
  palabras: la ficha de Google Play (`Despliegue/GOOGLE-PLAY.md`), las guías del juego (`*.Guia.cs`,
  `MenuPrincipal.Guias.cs`) y su `CLAUDE.md`. En el juego se habla de energía (3 por turno), tropas por tipo (Táctico,
  Asesino, Coloso), ardides, mazo de 8 tropas y 6 ardides, y el huevo. **No "elementos"** ni "elixir".

## Estructura

- `site/`: Next.js 16 (App Router), React 19, Tailwind 4, GSAP y Lenis.
  - Next 16 cambió APIs: leer `site/AGENTS.md` antes de escribir código.
  - Las páginas están en `site/src/app/`: la portada (`page.tsx`), `privacidad/`, `terminos/`, `borrar-cuenta/`,
    `robots.ts` y `sitemap.ts`.
  - Las secciones de la portada están en `site/src/components/`. Las páginas legales usan `pagina-legal.tsx`, que
    tiene la fecha (`FECHA_LEGAL`).
  - `site/public/favicon.ico` está hecho de `site/src/app/icon.png` (16, 32 y 48 px). Si cambia el ícono, rehacerlo.
  - Los datos (correo de contacto `CORREO`, Instagram, tropas, ardides, huevos…) están en `site/src/lib/datos.ts`.
- `site/public/app-ads.txt` es el de AdMob (ver abajo).
- `/descargar` es otra página: el repositorio `MrKanx/descargas-eggodia`, hecho con Vite.
  - Se copia en `site/public/descargar/` con `pnpm sincronizar-descargas` desde `site/`. Por defecto la busca en
    `../../DESCARGAS-EGGODIA`, que en Windows es la misma carpeta que `descargas-eggodia`.
  - **No editar `site/public/descargar/` a mano**: la próxima sincronización lo borra. Se cambia el otro repositorio y
    se sincroniza.
- La página es estática: `output: "export"` en `site/next.config.ts`, sale en `site/out/`. Sin servidor: nada de
  `cookies()`, `headers()`, optimización de imágenes (van con `unoptimized`) ni rutas dinámicas; las rutas que
  devuelven texto (`llms.txt`, `sitemap.ts`, `robots.ts`) llevan `export const dynamic = "force-static"`.
- Las cabeceras de seguridad, la política de contenido (CSP) y la caché están en `site/public/_headers`, y las
  redirecciones en `site/public/_redirects` (formato de Cloudflare Pages; `next dev` no los lee). Todo se sirve desde
  el mismo sitio: nada de scripts, fuentes ni imágenes de otros dominios sin cambiar la CSP.
- `.agents/skills/` son guías del orquestador del equipo (Antigravity). No son parte de la página.

## Probar y publicar

- Desde la raíz: `pnpm install`, `pnpm build`, y `pnpm dev` para verla en `http://localhost:3000`.
  - En Windows, `pnpm install` deja `pnpm-lock.yaml` como cambiado solo por los fines de línea: no se sube, se
    devuelve con `git checkout -- pnpm-lock.yaml`.
- Para probarla como en producción (con `_headers` y `_redirects`): `pnpm build` y después, desde `site/`,
  `npx wrangler pages dev out`.
- **Cloudflare Pages** (desde el 2026-12-21; antes Netlify, que ponía el cartel "Powered by Netlify" en el plan
  gratis), proyecto "eggodia" (`eggodia.pages.dev`), conectado a GitHub. Configuración en el panel: directorio
  `site`, comando `pnpm run build`, salida `out`, variables `NODE_VERSION=22`, `PNPM_VERSION=11.10.0` y
  `NEXT_TELEMETRY_DISABLED=1`. Cada push a `main` publica. Si la construcción falla, queda la versión anterior.
- **DNS en Cloudflare:** `eggodia.com` y `www` son dominios del proyecto de Pages (CNAME a `eggodia.pages.dev`, con
  el proxy). `www` redirige a `https://eggodia.com` con la regla "www a eggodia.com" (Rules → Redirect Rules) y
  `http://` pasa a `https://` solo. `api.eggodia.com` es del juego: no se cambia.
- **Cloudflare no debe tocar el HTML:** "Email Address Obfuscation" (Security → Settings) va apagado; encendido
  cambia el correo de contacto por "[email protected]" para Google y las IAs. En AI Crawl Control → Security todos los
  bots están permitidos (no bloquear Googlebot, Bingbot, GPTBot, ClaudeBot, PerplexityBot…).

## Lo que tiene que coincidir con el juego

- **`site/public/app-ads.txt`** igual al del servidor del juego (`https://api.eggodia.com/app-ads.txt`). AdMob lo busca
  en el sitio web del desarrollador de la ficha de Google Play, que es `https://eggodia.com`.
- **Las páginas legales dicen lo que el juego guarda y borra de verdad.** Eso lo manda el repositorio del juego:
  - `Backend/Eggodia/Servicios/BorrarCuenta.cs`;
  - las páginas que da su servidor (`Backend/Eggodia/Controllers/WebController.cs`);
  - su `specs/cuenta.md`.
  Si el juego cambia lo que guarda, se cambia aquí también y se pone la fecha nueva.
- **`/borrar-cuenta`** es la dirección que pide Google Play para borrar la cuenta. Explica cómo hacerlo desde el juego
  (Ajustes → MI CUENTA → "Borrar mi cuenta", con la contraseña) y fuera de él.

## Estado y pendientes (al 2026-12-10)

- **La insignia de Google Play en `/descargar` sigue diciendo "DISPONIBLE EN".** Es la imagen oficial de Google
  (`descargas-eggodia/assets/web/google-play*.webp`): quedó sin enlace, con el texto alternativo y la línea de abajo
  "Próximamente en Google Play". Falta que el usuario decida si la imagen también cambia: las normas de Google piden no
  modificar su insignia.
- Textos de `descargas-eggodia` que todavía dicen que se descargue ya: "¡descárgalo gratis!", "Descarga Eggodia gratis
  y arma tu primer mazo hoy." y la descripción ("Descárgalo gratis en Google Play."). No se tocaron: el pedido era
  solo los botones.
- Cuando el juego salga a producción, volver a poner el enlace a la tienda y "Disponible en":
  - en `descargas-eggodia/index.html`, los dos `<a class="tienda">` (enlace, `aria-label`, `alt` y la línea
    `.requisito`);
  - aquí, en `site/scripts/descargar-encabezado.html`, los dos `<a class="eg-barra__boton">`; después
    `pnpm sincronizar-descargas`;
  - en la portada, el texto de `boton-play.tsx` y del menú del celular (`encabezado.tsx`).
- La barra de `/descargar` (`site/scripts/descargar-encabezado.html`) es una copia a mano del menú de
  `encabezado.tsx` y ya se desfasó: le falta "Tu huevo".
- Hay contenido repetido: `/descargar` vuelve a contar lo que ya cuenta la portada (batalla, huevo, tienda, mazo),
  con otros videos, y en otro repositorio. Las páginas legales están en dos lugares (aquí y en `api.eggodia.com`).
  Falta que el equipo decida si `/descargar` se queda; se le propuso al usuario el 2026-12-10.
- `https://eggodia.com/descargar` redirige (308 en Cloudflare Pages) a `/descargar/`. Desde el 2026-12-20 los enlaces, el
  sitemap y la canónica usan `/descargar/` con la barra.
- `/borrar-cuenta` no tiene el formulario (correo y contraseña) que sí tiene `api.eggodia.com/borrar-cuenta`: desde
  `eggodia.com` haría falta que el servidor del juego lo acepte (CORS) y cambiar la CSP. Por ahora explica cómo
  borrarla desde el juego o por correo.
- La privacidad del servidor (y por lo tanto esta) dice del correo de "¿Olvidaste tu contraseña?": "Solo ese correo, y
  solo cuando lo pides". Desde el 10 de diciembre el servidor también manda el aviso de contraseña cambiada, y un
  administrador puede mandar el código (`admin_enviar_codigo`). Si se corrige, primero en el juego
  (`WebController.cs`) y después aquí.
- `site/README.md` es el de create-next-app, en inglés.
- De vez en cuando, `pnpm audit` desde `site/` (el 2026-12-10 quedó en cero, ver el Historial).
- `datos.ts` todavía guarda el `elemento` de cada tropa, aunque la página ya no lo muestra. Se puede borrar.
- El repositorio es público porque Netlify gratis no construía repositorios privados con varios contribuidores (pasó
  el 2026-12-10). Cloudflare Pages no tiene esa limitación: si el equipo quiere hacerlo privado, primero hay que
  probar que Pages siga construyendo.
- Cloudflare Pages gratis: 500 construcciones por mes. Igual conviene juntar los cambios.
- En Netlify, equipo "Kankox", queda el proyecto viejo `eggodia-viejo`, sin dominio. Sigue conectado a este
  repositorio: falta borrarlo desde la cuenta de ese equipo (no se puede desde la de "eggodiasupport").
- La app de Netlify sigue instalada en la cuenta de GitHub (MrKanx → Settings → Applications); se puede quitar cuando
  ya no quede ningún proyecto de Netlify. El `netlify.toml` de `descargas-eggodia` ya no lo usa nadie: esa página se
  publica solo copiada aquí, en `/descargar/`.

## Historial (lo más nuevo arriba)

Al terminar cada pedido se anota aquí, corto: quién lo pidió y con qué palabras, qué se hizo, qué se probó y qué quedó
pendiente. Lo pendiente va arriba, en "Estado y pendientes".
- **2026-12-21, Google y las IAs después del cambio a Cloudflare** (MrKanx: "haz que Google Search Console vea esto y
  que conozca más de Eggodia", "también haz para que las IAs conozcan más de Eggodia con lo que hicimos").
  - Search Console: sitemap reenviado (ahora descubre las 9 páginas; antes 6); prueba en tiempo real de la portada
    "La URL está disponible para Google" (servida por Cloudflare); indexación solicitada de la portada. `/descargar/`
    ya estaba indexada.
  - `pnpm indexnow`: 200 OK, 11 direcciones (Bing, que alimenta ChatGPT y Copilot).
  - Cloudflare: estaba encendida "Email Address Obfuscation", que metía un script y escondía el correo de contacto
    en el HTML ("[email protected]"); se apagó. AI Crawl Control: ningún bot bloqueado; Googlebot (7) y ClaudeBot (1)
    ya entraron sin errores. "Crawler Hints" no se encendió: pide aceptar términos de Cloudflare.
- **2026-12-21, de Netlify a Cloudflare Pages** (MrKanx: "quitar el logo de Netlify… que no salga eso", "hazlo en
  Cloudflare Pages", "haz que ya no funcione en Netlify, bórralo de ahí").
  - El cartel "Powered by Netlify" lo ponía Netlify con su propio script (`/.netlify/scripts/hud`) en los proyectos
    gratis nuevos; quitarlo pedía el plan pago.
  - La página pasó a estática (`output: "export"`, imágenes `unoptimized`, sin `cacheComponents`, que no va con la
    exportación y no se usaba), con `public/_headers` (la CSP y las cabeceras que antes estaban en `next.config.ts`)
    y `public/_redirects`. Fuera `netlify.toml` y `@netlify/plugin-nextjs`.
  - Cloudflare: la app "Cloudflare Workers and Pages" instalada en GitHub solo para este repositorio; proyecto de
    Pages "eggodia"; `eggodia.com` y `www` agregados como dominios (los CNAME que iban a Netlify pasaron a
    `eggodia.pages.dev`); regla de redirección de `www`. El proyecto "eggodia" de Netlify (equipo "eggodiasupport")
    se borró.
  - Probado: `pnpm build`, `pnpm lint`, `tsc`; con `wrangler pages dev`, todas las rutas, las cabeceras y la
    navegación entre páginas en Chrome (72 imágenes, sin errores). En `https://eggodia.com`: las páginas, `llms*.txt`,
    sitemap, robots, `app-ads.txt` (igual al del servidor) e IndexNow en 200; `www` y `http://` con 301 a
    `https://eggodia.com`; CSP y HSTS; certificado de Google Trust Services; sin el script de Netlify.
  - `descarga.eggodia.com` apuntaba a `descargaeggodia.netlify.app`, un proyecto de Netlify que ya no existía (daba
    404, y un nombre libre de Netlify lo podía tomar otro). Ahora es CNAME a `eggodia.pages.dev` con el proxy y la
    regla "descarga a eggodia.com/descargar" lo manda con 301 a `https://eggodia.com/descargar/`. Probado con curl.
- **2026-12-20, una página por búsqueda** (MrKanx: "cuando la gente busque acerca de la mejor tropa de eggodia,
  hechizos o qué quieren saber del juego… salga el juego y la descripción").
  - La guía se partió en cuatro páginas, cada una con el título de lo que la gente busca (`GUIA_PAGINAS` en
    `src/lib/guia.ts`): `/guia` (reglas y cómo se juega), `/guia/mejor-tropa`, `/guia/tropas` y `/guia/ardides`.
    Cada una con JSON-LD `Article` + `BreadcrumbList` (`datosGuia`) y enlaces a las demás (`guia-enlaces.tsx`).
  - "Hechizos": el juego también los llama así (la tienda dice "ARDIDES Y HECHIZOS", `Tienda.Guia.cs`), y solo se usa
    uno por turno (`_hechizoUsadoEsteTurno`, `Campo1.cs`). Pregunta nueva: "¿Qué son los ardides o hechizos de Eggodia?".
  - Sitemap, `llms.txt` y `llms-full.txt` con las páginas nuevas. En `globals.css`, `.legal`: espacio entre una lista
    o una tabla y el párrafo que sigue.
  - Probado: `pnpm build`, `pnpm lint`; las cuatro páginas en Chrome a 1488 px (no a ancho de celular).
- **2026-12-20, Google y Bing al día** (MrKanx: "continúa lo de que las IAs tengan todo el conocimiento de eggodia y
  que salga en Google Search Console").
  - Search Console: indexación solicitada de `https://eggodia.com/guia` (no estaba en Google) y de la portada; sitemap
    reenviado (en una propiedad de dominio hay que escribir la dirección entera).
  - IndexNow (Bing, que alimenta la búsqueda de ChatGPT y Copilot): clave en `site/public/<clave>.txt` (es pública a
    propósito) y `pnpm indexnow` desde `site/`, que manda las páginas del sitemap y los `llms*.txt`. Correrlo después
    de cada publicación con cambios de texto.
- **2026-12-20, eggodia.com pasó a otro equipo de Netlify** (MrKanx: "pasa el eggodia.com al nuevo netlify").
  - Equipo nuevo "eggodiasupport": proyecto importado de GitHub (`netlify.toml` sin cambios), pasado de privado a
    público (los proyectos nuevos empiezan privados), con el nombre `eggodia` y `eggodia.com` + `www`. Force HTTPS
    encendido.
  - Equipo viejo "Kankox": se quitó `eggodia.com` y el proyecto pasó a llamarse `eggodia-viejo`, para liberar
    `eggodia.netlify.app` (el CNAME de `www` en Cloudflare apunta ahí). Cloudflare no se tocó.
  - La página estuvo caída (404) unos minutos, entre quitar el dominio y agregarlo en el equipo nuevo.
  - Probado en `https://eggodia.com`: portada con el 2200, `/guia`, `llms.txt`, `llms-full.txt`, sitemap, robots,
    `/descargar/`, páginas legales, favicon e imagen para compartir en 200; `www` y `http://` redirigen con 301 a
    `https://eggodia.com`; certificado de Let's Encrypt para los dos nombres; `app-ads.txt` igual al del servidor.
- **2026-12-20, Netlify sin créditos** (MrKanx: "sale esto, arréglalo", con el aviso "Kankox is now running on
  operational credits"). El equipo (en Netlify su dirección es `teams/carlosjuradochiri`) gastó 306 de los 300
  créditos del período del 2 de diciembre al 1 de enero. Los deploys de producción están pausados: `395babe` quedó
  "Skipped" y `https://eggodia.com` sigue en `202088c`. La página no se cae. Se reanuda el 2 de enero de 2027 o si se
  sube de plan; después hay que hacer "Trigger deploy" (o un push), porque los deploys omitidos no se repiten solos.
- **2026-12-20, más contexto del juego para Google y las IAs** (MrKanx: "hay pocos conceptos de eggodia… que busque
  qué es eggodia o de qué trata o la mejor tropa… actualizar todos los cambios del repositorio de Eggodia").
  - Datos al día con el juego del 2026-12-20 (70 commits nuevos): el huevo empieza con **2200** (`Huevo.cs`), no 2000;
    turnos de habilidad nuevos (Dama 3, Dragón 2, Gólem 2, Soldado Real 2, Machi 2, Maguín 3, Calamar 2, Paperex 3,
    Tanque 3, Campero 2); Granadero 180/500/75; textos de Ka-Bar, Veneno, Nuclear, Bloqueo, Fuerza, Robar, Calamar,
    Dragón y Maguín como en sus `.tres`. Fuera el campo `elemento` de `datos.ts`.
  - Página nueva `/guia` (reglas, castigos, mazo 3-3-2 y 6 ardides, las 18 tropas y los 12 ardides en tablas, la mejor
    tropa, modos, tienda). `llms.txt` y `llms-full.txt` ahora salen de `src/lib/guia.ts` (rutas en `src/app/`).
    Preguntas nuevas: duración de la partida y la mejor tropa. Enlace a la guía en la sección de preguntas.
  - Probado: `pnpm build`, `pnpm lint`; `/guia` vista en Chrome a 1528 px. Sin ver en un celular.
- **2026-12-20, SEO, Search Console y GEO** (MrKanx: auditar eggodia.com para Google y para las IAs, "si no es así solucionalo").
  - En Search Console la portada ya estaba indexada, pero sin canónica declarada y sin sitemap enviado.
  - `layout.tsx`: título "Eggodia: juego de cartas 1 contra 1 para Android", descripción nueva, `robots` con
    `max-snippet:-1` y `max-image-preview:large`, imagen para compartir `public/images/og-eggodia.jpg` (1200×630).
  - Canónica `/` solo en la portada (`page.tsx`). JSON-LD con `Organization`, `WebSite`, `VideoGame` y `FAQPage`
    en `src/lib/seo.ts`; la sección visible `preguntas.tsx` sale de la misma lista. Textos de la ficha de Google Play.
  - `robots.ts` permite de forma explícita a Googlebot y a los bots de IA. `sitemap.ts` con `/descargar/` y fechas.
    `public/llms.txt` nuevo. `sincronizar-descargas` agrega la canónica y la imagen absoluta a `/descargar/`.
  - Al poner Eggodia en Google Play, agregar su enlace a `sameAs` en `src/lib/seo.ts` y actualizar `llms.txt`.
- **2026-12-20, videos sin pausa** (MrKanx: "que no se pueda poner pausa… que sea como un gif en bucle").
  `video-juego.tsx` ya no tiene botón: corre en bucle a la vista, sin clics (`pointer-events: none`). Con
  movimiento reducido queda el póster quieto.
  - Probado: `pnpm build`, `pnpm lint`; en Chrome, el video sigue andando después de un clic y no hay botón.
- **2026-12-10, Netlify no publicaba** (Jeremy: "no veo los cambios"; después "ya dejé público").
  - MrKanx pasó este repositorio a privado esa tarde. Desde `c12f033` (18:22), los deploys decían "Build failed:
    unrecognized Git contributor. Your plan allows only one contributor on private repos." y `https://eggodia.com`
    se quedó en `5f76d98` (16:29). Se vio en Netlify (Deploys), con la sesión que abrió Jeremy.
  - Se volvió a hacer público, y este push publica todo lo que estaba pendiente.

- **2026-12-10, el arte no se arrastra ni se guarda** (Jeremy: "el arte de Eggodia de la página no se puede copiar ni
  descargar como imagen o webp, en el apartado de cartas, cuando arrastro sale una sombra, quita la posibilidad").
  - `proteger-arte.tsx` (montado en `layout.tsx`) bloquea el clic derecho, el mantener presionado en Android y el
    arrastre sobre `img` y `video`, también dentro de un enlace (el logo). En `globals.css`, `img, video` llevan
    `-webkit-user-drag: none`, `user-select: none` y `-webkit-touch-callout: none` (el menú del iPhone).
  - Lo hace más difícil, no imposible: una captura o las herramientas del navegador siguen sirviendo.
  - `/descargar` (Jeremy: "sí, aplícalo también en /descargar"): lo mismo en `descargas-eggodia` (`f7fc679`), con el
    CSS al final de su `<style>` y el bloqueo al principio de su último `<script>`. Sincronizado.
  - Probado: `pnpm build` y `pnpm lint`, y `pnpm build` de `descargas-eggodia`. En Chrome, en la portada: las 72
    imágenes y el video bloquean el arrastre y el clic derecho; el texto y los enlaces sin imagen mantienen su menú;
    arrastrar con el mouse la carta del Calamar no empieza ningún arrastre y el clic la sigue eligiendo. En
    `/descargar`: las 45 imágenes (con el logo de la barra) y los 3 videos, igual; el texto y el pie mantienen su
    menú y los videos siguen andando. Sin probar en un celular de verdad ni en `eggodia.com` (Netlify no publica).

- **2026-12-10, sin el costo de las tropas y el texto de Robar** (Jeremy: "ese costo de dónde lo sacas, explica" y
  después "sí, quita el costo de las tropas y cambia lo de robar").
  - El número de energía de cada tropa salía del campo `Costo` de su `.tres`, que el juego no usa en la partida (solo
    ordena el bestiario). Poner una tropa es gratis: "Atacar, defender y usar ardides gasta energía; poner tropas es
    gratis." (`Campo1.Tutorial.cs`), y `TropaInvocada` (`Campo1.Flujo.cs`) no gasta energía. Se quitó el número de la
    ficha (`tropas.tsx`) y el dato `costo` de las tropas en `datos.ts`.
  - "Cómo se juega", paso 2: "Cada tropa cuesta energía…" pasó a "Poner tropas es gratis. Cada una va a un carril…".
  - Robar: "Le drena energía al rival y tú cargas más rápido." (la descripción vieja de `robo_hechizo.tres`) pasó a
    "Le quitas una carta de la mano al rival." (lo que hace `Campo1.RoboCarta.cs`).
  - Los costos de los ardides no cambiaron: coinciden con `reglas/Ardides.cs` (Nuclear, Terremoto y Milagro 2; los
    demás 1).
  - Probado: `pnpm build` y `pnpm lint`; en Chrome headless, la ficha del Tiburón sin el número a 375 y 1280 px; en
    Chrome, Robar con el texto nuevo.

- **2026-12-10, tipos en vez de elementos, el pie y los enlaces legales de `/descargar`** (Jeremy: "cuando le doy a
  descarga y entro a términos y privacidad, abre otra extensión de una web vieja… api.eggodia.com… déjalo con la
  estructura que tenemos", "los elementos quita y cámbialos por tipos Táctico, Asesino o Coloso", "quita lo del
  elixir"; lo de la tilde en `/terminos` lo pidió y después dijo "olvida lo de la tilde": no se hizo).
  - `descargas-eggodia` (`0547964`): el pie enlaza `https://eggodia.com/privacidad` y `/terminos`, en la misma
    pestaña. Sincronizado.
  - Sección Tropas (`tropas.tsx`): "Elemento: …" pasó a "Tipo: …". Se quitó el cartel del tipo que iba más abajo,
    porque quedaba repetido. Solo queda la línea de "Habilidad lista…" cuando la tropa la tiene.
  - Pie: quedó solo "Defiende tu huevo y rompe el del rival." (sin la energía).
  - Probado: `pnpm build` de los dos y `pnpm lint`; en Chrome headless, la ficha del Tiburón (pasiva: solo el tipo) a
    375 y 1280 px, el pie, y los enlaces del pie de `/descargar`. En Chrome, el Calamar Gigante: "Tipo: Coloso" y
    "Habilidad lista en 4 turnos". "Elemento" ya no aparece en la portada.

- **2026-12-10, el pie, tercera vez** (Jeremy: "no son elementos, accede a la repo del juego para que puedas hacer bien
  los textos, eso de elementos no va, te dije que quites lo de hecho en Ecuador"). La versión de abajo estaba mal: hablaba
  de elementos y dejaba "Hecho en Ecuador". Ahora dice "Cada turno tienes 3 de energía para jugar tropas y ardides.
  Defiende tu huevo y rompe el del rival." (`pie.tsx`). Datos sacados del juego: `ENERGIA_MAXIMA = 3`, "fija" y se
  repone cada turno (`Campo1.cs`); "rompe el huevo rival" es de la ficha de Google Play. Se agregó la regla de los
  textos (arriba, en "Reglas"). Probado: `pnpm build` y `pnpm lint`; visto en Chrome headless a 375 px (dos líneas) y a
  1280 px (tres).

- **2026-12-10, el pie otra vez** (Jeremy: "no quitaste lo de 'Cartas, tres carriles y un huevo que defender…' y algo
  como sistema de elixir y elementos"). Ahora dice "Administra tu energía y saca ventaja de los elementos. Hecho en
  Ecuador por un equipo pequeño." (`pie.tsx`). Dice "energía" y no "elixir" porque así se llama en el juego (no hay
  "elixir" en su código) y "elixir" es la palabra de Clash Royale. Los elementos sí cuentan en la batalla:
  `Frontend/reglas/Combate.cs`, fuego → naturaleza → metal → sombra → agua → fuego, ×1,25 con ventaja y ×0,80 en
  contra, usado en `Campo1.Combate.cs`. Probado: `pnpm build` y `pnpm lint`; visto en Chrome headless a 375 px y a
  1280 px (tres líneas).

- **2026-12-10, fuera "Android 7 o superior"** (Jeremy: "quítalo"). El juego sí pide Android 7 (`minSdk 24` en
  `Frontend/export_presets.cfg`), pero Google Play ya muestra si el celular es compatible. Se quitó del botón de la
  portada (`boton-play.tsx`) y de `descargas-eggodia` (`62c24bf`, la línea de abajo de las dos insignias quedó en
  "Próximamente en Google Play."); sincronizado. Probado: `pnpm build` de los dos y `pnpm lint`; el botón visto a 375
  px (dos líneas) y a 1280 px (una), y la insignia de `/descargar` a 375 px, en Chrome headless.

- **2026-12-10, `pnpm audit`** (Jeremy: "actualiza shadcn y vuelve a correr pnpm audit"). Antes, `pnpm audit --prod`
  daba 5 avisos (1 crítico, 2 altos, 2 moderados) de `cross-spawn` y `minimatch`, que venían de la herramienta
  `shadcn`. Ese código corre solo al usar `shadcn` en una computadora con Windows, no en la página. Se subió `shadcn`
  de 4.23.0 a 4.24.1: `--prod` quedó en cero. Sin `--prod` quedaban 4 avisos de lo mismo, que traía `eslint` (solo
  desarrollo); se subieron `cross-spawn` (7.1.2) y `minimatch` (11.0.12) dentro de los rangos que pide `eslint`, solo
  en el lockfile. `pnpm audit` entero: "No known vulnerabilities found".
  - Probado: `shadcn/tailwind.css`, lo único de `shadcn` que usa la página, es igual en la 4.23.0 y en la 4.24.1;
    `pnpm install --frozen-lockfile`, `pnpm build` y `pnpm lint`; el CSS que sale es idéntico, byte por byte, al
    publicado.

- **2026-12-10, el texto del pie** (Jeremy: "recomiéndame un mejor texto" y "aplica 1"). "Un juego de cartas 1 contra 1
  para Android, hecho por un equipo pequeño en Ecuador." pasó a "Cartas, tres carriles y un huevo que defender. Hecho
  en Ecuador por un equipo pequeño." (`pie.tsx`). Probado: `pnpm build` y `pnpm lint`; visto en Chrome headless a
  375 px y a 1280 px (dos líneas en los dos). De paso, `pnpm audit --prod` (ver los pendientes).

- **2026-12-10, "Próximamente", páginas legales y favicon** (Jeremy: "los botones de Google Play dicen 'Próximamente en
  Google Play' y no llevan a la tienda", "Solo el texto y el enlace: no cambies el diseño", "Pon /privacidad, /terminos
  y /borrar-cuenta al día con lo que dice el servidor del juego al 10 de diciembre", "Agrega el favicon.ico").
  - Portada: "Descarga Eggodia gratis" pasó a "Próximamente en Google Play" (`boton-play.tsx` y el menú del celular en
    `encabezado.tsx`), con "Google Play" sin cortarse entre líneas. Siguen llevando a `/descargar`, no a la tienda.
  - `/descargar`: en `descargas-eggodia` (`4a65a64`, subido a su `main`), las dos insignias quedaron sin enlace, con el
    texto alternativo y la línea de abajo "Próximamente en Google Play". La imagen no cambió (ver los pendientes). La
    barra de arriba (`site/scripts/descargar-encabezado.html`) dice "Próximamente en Google Play" y no tiene enlace.
    Sincronizado con `pnpm sincronizar-descargas`.
  - Páginas legales al día con `WebController.cs` (`ad31245` del juego), que es lo mismo que sirve hoy
    `api.eggodia.com`. Fecha: 10 de diciembre de 2026. Privacidad: el código por correo de "¿Olvidaste tu contraseña?"
    (para qué se usa el correo, el servicio de envío, que vence a los 15 minutos y se borra al día siguiente, y que se
    borra con la cuenta) y "el equipo de Eggodia" como responsable. `/borrar-cuenta`: "¿Olvidaste tu contraseña?"
    explica el código en el juego, y el correo de contacto queda para quien no tiene acceso a su correo. Términos: solo
    la fecha.
  - `site/public/favicon.ico`, hecho de `icon.png` (16, 32 y 48 px).
  - Probado: `pnpm build` y `pnpm lint` de la web y `pnpm build` de `descargas-eggodia`, antes de cada push. Con la
    versión compilada en local: la privacidad y los términos, comparados palabra por palabra con las páginas de
    `api.eggodia.com`, solo difieren en el formato de la fecha y en el enlace para borrar la cuenta (aquí "estos
    pasos"). Ningún enlace a `play.google.com` en la portada ni en `/descargar`. `/favicon.ico` responde 200
    `image/x-icon` y Chrome lo abre como imagen de 48x48. Visto en Chrome a 1280 px (botón de la portada, insignia y
    barra de `/descargar`) y en Chrome headless a 375 px (botón de la portada, menú del celular, `/borrar-cuenta` e
    insignia).
  - Publicado (`c7a53bf`) y revisado en `https://eggodia.com`: `/favicon.ico` 200 y el mismo archivo; la privacidad y
    los términos con la fecha nueva y la misma comparación con `api.eggodia.com`; `/borrar-cuenta` con el código;
    portada y `/descargar` con "Próximamente" y sin enlaces a `play.google.com`.
  - Sin probar: un celular de verdad y la página de `descargas-eggodia` en su propio Netlify.

- **2026-12-10, este archivo** (Jeremy: "cambia el CLAUDE.md de la web", "eggodia.com es la página oficial", "el md
  ponlo en español", "privado", "déjalo en próximamente", "directo al main"). Antes había una plantilla genérica en
  inglés ("Claude Web Builder") que empezaba con un cuestionario para armar una página desde cero. Se borraron su
  `docs/` y el `README.md` viejo (estaba en UTF-16).
  - Lo de "privado" quedó pendiente: la cuenta de Jeremy puede subir cambios, pero no cambiar la visibilidad.
  - "Próximamente" quedó pendiente: está en el otro repositorio.
