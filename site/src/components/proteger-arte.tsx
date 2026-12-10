"use client";

import { useEffect } from "react";

/** Lo que cuenta como arte: las imágenes y los videos del juego. */
const ARTE = "img, video";

/**
 * El arte del juego no se arrastra (sin la "sombra" que sigue al mouse) ni se guarda con el menú del clic derecho
 * o de mantener presionado en el celular ("Guardar imagen como…", "Descargar imagen"). La parte de CSS está en
 * globals.css (img, video). Lo hace más difícil, no imposible: una captura de pantalla o las herramientas del
 * navegador lo siguen permitiendo, como en cualquier página.
 */
export function ProtegerArte() {
  useEffect(() => {
    const esArte = (e: Event) =>
      e.target instanceof Element && (e.target.closest(ARTE) !== null || e.target.querySelector(ARTE) !== null);
    const bloquear = (e: Event) => {
      if (esArte(e)) e.preventDefault();
    };
    document.addEventListener("contextmenu", bloquear);
    document.addEventListener("dragstart", bloquear);
    return () => {
      document.removeEventListener("contextmenu", bloquear);
      document.removeEventListener("dragstart", bloquear);
    };
  }, []);
  return null;
}
