"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { fijarLenis } from "@/lib/scroll";

/**
 * Scroll suave con Lenis, movido por el mismo reloj de GSAP (un solo bucle por cuadro).
 * Sigue siendo scroll nativo: sticky, anclas, teclado y lectores de pantalla funcionan igual.
 * Con movimiento reducido Lenis no suaviza nada (respectReducedMotion) y queda el scroll del sistema.
 * En táctil tampoco toca nada: el dedo ya da su propia inercia.
 */
export function ScrollSuave() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.12,
      wheelMultiplier: 1,
      // Lenis ya respeta scroll-padding-top (5rem en globals.css): las anclas quedan debajo del encabezado fijo.
      anchors: true,
      autoRaf: false,
      respectReducedMotion: true,
    });
    fijarLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);
    const tic = (tiempo: number) => lenis.raf(tiempo * 1000);
    gsap.ticker.add(tic);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tic);
      lenis.destroy();
      fijarLenis(null);
    };
  }, []);

  return null;
}
