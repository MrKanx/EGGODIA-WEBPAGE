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

## Estructura

- `site/`: Next.js 16 (App Router), React 19, Tailwind 4, GSAP y Lenis.
  - Next 16 cambió APIs: leer `site/AGENTS.md` antes de escribir código.
  - Las páginas están en `site/src/app/`: la portada (`page.tsx`), `privacidad/`, `terminos/`, `borrar-cuenta/`,
    `robots.ts` y `sitemap.ts`.
  - Las secciones de la portada están en `site/src/components/`. Las páginas legales usan `pagina-legal.tsx`.
  - Los datos (correo de contacto `CORREO`, Instagram, tropas, ardides, huevos…) están en `site/src/lib/datos.ts`.
- `site/public/app-ads.txt` es el de AdMob (ver abajo).
- `/descargar` es otra página: el repositorio `MrKanx/descargas-eggodia`, hecho con Vite.
  - Se copia en `site/public/descargar/` con `pnpm sincronizar-descargas` desde `site/`. Por defecto la busca en
    `../../DESCARGAS-EGGODIA`, que en Windows es la misma carpeta que `descargas-eggodia`.
  - **No editar `site/public/descargar/` a mano**: la próxima sincronización lo borra. Se cambia el otro repositorio y
    se sincroniza.
- Las cabeceras de seguridad y la política de contenido (CSP) están en `site/next.config.ts`. Todo se sirve desde el
  mismo sitio: nada de scripts, fuentes ni imágenes de otros dominios sin cambiar la CSP.
- `.agents/skills/` son guías del orquestador del equipo (Antigravity). No son parte de la página.

## Probar y publicar

- Desde la raíz: `pnpm install`, `pnpm build`, y `pnpm dev` para verla en `http://localhost:3000`.
- **Netlify**, proyecto "eggodia". Construye desde `site/` (`netlify.toml`: `pnpm run build`, Node 22 y el adaptador
  `@netlify/plugin-nextjs`). Cada push a `main` publica. Si la construcción falla, Netlify deja la versión anterior.
- **DNS en Cloudflare:** `eggodia.com` y `www` apuntan a Netlify en "solo DNS" (sin el proxy). `www` y `http://`
  redirigen a `https://eggodia.com`. `api.eggodia.com` es del juego: no se cambia.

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

- Los botones de Google Play tienen que decir "Próximamente". Falta en `descargas-eggodia` (y luego sincronizar) y en
  los textos de la portada ("Descarga Eggodia gratis").
- Las páginas legales están atrasadas frente a las del servidor del juego: estas son del 21 de noviembre y las del
  servidor, del 10 de diciembre.
  - Falta el correo con el código para recuperar la contraseña ("¿Olvidaste tu contraseña?" en el juego).
  - `/borrar-cuenta` todavía dice que se escriba al correo si se olvidó la contraseña.
- Pasar a privado este repositorio y `descargas-eggodia`. Lo hace su dueño (MrKanx) en GitHub → Settings → Danger Zone
  → Change visibility. Después, revisar que Netlify siga construyendo.
- `/favicon.ico` da 404. El ícono sale de `site/src/app/icon.png`.
- `site/README.md` es el de create-next-app, en inglés.

## Historial (lo más nuevo arriba)

Al terminar cada pedido se anota aquí, corto: quién lo pidió y con qué palabras, qué se hizo, qué se probó y qué quedó
pendiente. Lo pendiente va arriba, en "Estado y pendientes".

- **2026-12-10, este archivo** (Jeremy: "cambia el CLAUDE.md de la web", "eggodia.com es la página oficial", "el md
  ponlo en español", "privado", "déjalo en próximamente", "directo al main"). Antes había una plantilla genérica en
  inglés ("Claude Web Builder") que empezaba con un cuestionario para armar una página desde cero. Se borraron su
  `docs/` y el `README.md` viejo (estaba en UTF-16).
  - Lo de "privado" quedó pendiente: la cuenta de Jeremy puede subir cambios, pero no cambiar la visibilidad.
  - "Próximamente" quedó pendiente: está en el otro repositorio.
