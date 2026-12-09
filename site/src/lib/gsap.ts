"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

// Se registra una sola vez, solo en el navegador.
if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase);
  // Las mismas curvas que --ease-out y --ease-in-out de globals.css.
  CustomEase.create("salida", "0.23, 1, 0.32, 1");
  CustomEase.create("vaiven", "0.77, 0, 0.175, 1");
}

/** Media queries que comparten todas las animaciones GSAP de la página. */
export const CONDICIONES = {
  normal: "(prefers-reduced-motion: no-preference)",
  reducido: "(prefers-reduced-motion: reduce)",
};

export { gsap, ScrollTrigger, useGSAP };
