import type Lenis from "lenis";

// La instancia de Lenis de la página, para pararla mientras un panel (el menú del celular) está abierto.
let actual: Lenis | null = null;

export function fijarLenis(lenis: Lenis | null) {
  actual = lenis;
}

/** Pausa (true) o reanuda (false) el scroll suave. Sin Lenis no hace nada. */
export function pausarScroll(pausar: boolean) {
  if (pausar) actual?.stop();
  else actual?.start();
}
