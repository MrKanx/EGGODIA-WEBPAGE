"use client";

import { gsap, ScrollTrigger, useGSAP, CONDICIONES } from "@/lib/gsap";
import { colorMundo, colorSuave, EVENTO_MUNDO } from "@/lib/mundos";

/**
 * Tiñe la página con el color del mundo de la sección que cruza el centro de la pantalla.
 * Mueve --acento y --acento-suave en <html>; halos, rayas, chips y anillos de foco lo leen.
 * También revela los títulos (data-revela) y dibuja las grietas entre secciones (data-grieta).
 * Va montado una sola vez en la página de inicio.
 */
export function TinteMundos() {
  useGSAP(() => {
    const raiz = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add(CONDICIONES, (ctx) => {
      const { reducido } = ctx.conditions as { reducido: boolean };
      let activa: HTMLElement | null = null;

      // El cambio de color se queda también con movimiento reducido: no mueve nada, solo tiñe.
      const tenir = (seccion: HTMLElement) => {
        const color = colorMundo(seccion.dataset.mundo);
        gsap.to(raiz, {
          "--acento": color,
          "--acento-suave": colorSuave(color),
          duration: reducido ? 0.3 : 0.6,
          ease: "salida",
          overwrite: "auto",
        });
      };

      gsap.utils.toArray<HTMLElement>("[data-mundo]").forEach((seccion) => {
        // Las animaciones CSS que no paran (huevo que respira, nubes, brillo) se pausan fuera de pantalla.
        ScrollTrigger.create({ trigger: seccion, start: "top bottom", end: "bottom top", toggleClass: "en-vista" });
        ScrollTrigger.create({
          trigger: seccion,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            if (!self.isActive) return;
            activa = seccion;
            ctx.add(() => tenir(seccion));
          },
        });
      });

      // Tropas y Escenarios avisan cuando el usuario elige otro mundo.
      const alCambiar = (e: Event) => {
        if (e.target === activa && activa) ctx.add(() => tenir(activa as HTMLElement));
      };
      document.addEventListener(EVENTO_MUNDO, alCambiar);

      // Títulos y textos de entrada: una vez, opacidad + 24px.
      const revela = gsap.utils.toArray<HTMLElement>("[data-revela]");
      gsap.set(revela, reducido ? { autoAlpha: 0 } : { autoAlpha: 0, y: 24 });
      const mostrar = (lote: Element[]) =>
        gsap.to(lote, {
          autoAlpha: 1,
          y: 0,
          duration: reducido ? 0.4 : 0.7,
          ease: "salida",
          stagger: 0.06,
          overwrite: true,
        });
      // onLeave también revela: si el scroll salta por encima (ancla, tecla Fin), nada se queda invisible.
      ScrollTrigger.batch(revela, { start: "top 88%", once: true, onEnter: mostrar, onLeave: mostrar });

      // Grietas: se abren de izquierda a derecha (clip-path), o solo aparecen.
      gsap.utils.toArray<HTMLElement>("[data-grieta]").forEach((grieta) => {
        gsap.fromTo(
          grieta,
          reducido ? { autoAlpha: 0 } : { clipPath: "inset(0% 100% 0% 0%)" },
          {
            ...(reducido ? { autoAlpha: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }),
            duration: reducido ? 0.4 : 0.8,
            ease: "salida",
            scrollTrigger: { trigger: grieta, start: "top 85%", once: true },
          },
        );
      });

      // Videos, escenas e imágenes que se cargan al acercarse cambian el alto de la página:
      // se recalculan las posiciones de todos los ScrollTrigger para que ninguno quede corrido.
      let espera = 0;
      let alto = document.body.scrollHeight;
      const vigia = new ResizeObserver(() => {
        const nuevo = document.body.scrollHeight;
        if (Math.abs(nuevo - alto) < 2) return;
        alto = nuevo;
        window.clearTimeout(espera);
        espera = window.setTimeout(() => ScrollTrigger.refresh(), 150);
      });
      vigia.observe(document.body);

      return () => {
        vigia.disconnect();
        window.clearTimeout(espera);
        document.removeEventListener(EVENTO_MUNDO, alCambiar);
        raiz.style.removeProperty("--acento");
        raiz.style.removeProperty("--acento-suave");
      };
    });
  });

  return null;
}
