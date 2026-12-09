"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HUEVOS, TRONOS } from "@/lib/datos";
import { gsap, useGSAP, CONDICIONES } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Modo = "huevo" | "trono";

/**
 * Probador al estilo "elige tu avatar": el huevo sentado en su trono, uno por uno,
 * con flechas, deslizar con el dedo y una tira para saltar directo. Igual que el
 * selector HUEVO / TRONO del juego.
 */
export function ProbadorHuevo() {
  const [modo, setModo] = useState<Modo>("huevo");
  const [huevo, setHuevo] = useState(0);
  const [trono, setTrono] = useState(0);
  const direccion = useRef(1);
  const ultimoCambio = useRef<Modo | null>(null);
  const escenario = useRef<HTMLDivElement>(null);
  const tira = useRef<HTMLUListElement>(null);
  const inicioToque = useRef<number | null>(null);

  const lista = modo === "huevo" ? HUEVOS : TRONOS;
  const indice = modo === "huevo" ? huevo : trono;
  const actual = lista[indice];

  const elegir = (n: number, dir: number) => {
    const total = lista.length;
    const siguiente = (n + total) % total;
    if (siguiente !== indice) {
      direccion.current = dir;
      ultimoCambio.current = modo;
      if (modo === "huevo") setHuevo(siguiente);
      else setTrono(siguiente);
    }
    // Lleva la miniatura elegida a la vista sin mover la página.
    const boton = tira.current?.children[siguiente] as HTMLElement | undefined;
    if (boton && tira.current) {
      const t = tira.current;
      const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      t.scrollTo({
        left: boton.offsetLeft - t.clientWidth / 2 + boton.clientWidth / 2,
        behavior: reducido ? "auto" : "smooth",
      });
    }
  };

  // Cuando cambia el huevo o el trono, la pieza nueva entra desde el lado hacia el que se avanzó.
  // Corto (300ms) porque responde a un toque; revertOnUpdate lo deja interrumpible.
  useGSAP(
    () => {
      const cambio = ultimoCambio.current;
      if (!cambio) return;
      const mm = gsap.matchMedia();
      mm.add(CONDICIONES, (ctx) => {
        const { reducido } = ctx.conditions as { reducido: boolean };
        const pieza = cambio === "huevo" ? "[data-pieza='huevo']" : "[data-pieza='trono']";
        if (reducido) {
          gsap.fromTo(pieza, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 });
          return;
        }
        gsap.fromTo(
          pieza,
          { autoAlpha: 0, xPercent: direccion.current * 28, y: cambio === "huevo" ? -14 : 0, scale: 0.95 },
          { autoAlpha: 1, xPercent: 0, y: 0, scale: 1, duration: 0.3, ease: "salida" },
        );
      });
    },
    { dependencies: [huevo, trono], scope: escenario, revertOnUpdate: true },
  );

  const teclado = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") elegir(indice + 1, 1);
    if (e.key === "ArrowLeft") elegir(indice - 1, -1);
  };

  // Deslizar con el dedo sobre el escenario: un gesto corto basta.
  const tocar = (e: PointerEvent) => {
    inicioToque.current = e.clientX;
  };
  const soltar = (e: PointerEvent) => {
    if (inicioToque.current === null) return;
    const dx = e.clientX - inicioToque.current;
    inicioToque.current = null;
    if (Math.abs(dx) > 40) elegir(indice + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  };

  return (
    <div className="tarjeta min-w-0 p-4 sm:p-6">
      {/* Huevo / Trono, como en el juego */}
      <div className="flex items-center justify-between gap-3">
        <p className="whitespace-nowrap font-heading text-fluid-lg font-bold text-acento">Elige tu {modo}</p>
        <div role="group" aria-label="Qué quieres cambiar" className="flex gap-2">
          {(["huevo", "trono"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={modo === m}
              onClick={() => setModo(m)}
              className={cn(
                "h-11 rounded-lg border-2 px-4 font-heading font-bold capitalize transition-[transform,background-color,color,border-color] duration-150 ease-[var(--ease-out)] active:scale-[0.97]",
                modo === m ? "border-sombra bg-acento text-carbon shadow-[0_3px_0_var(--sombra)]" : "border-cascaron/25 text-cascaron/80",
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Escenario: el huevo sentado en su trono */}
      <div
        ref={escenario}
        role="group"
        aria-roledescription="selector"
        aria-label={`${actual.nombre}, ${indice + 1} de ${lista.length}`}
        tabIndex={0}
        onKeyDown={teclado}
        onPointerDown={tocar}
        onPointerUp={soltar}
        onPointerCancel={() => (inicioToque.current = null)}
        className="relative mt-4 aspect-square touch-pan-y select-none overflow-hidden rounded-lg bg-[radial-gradient(55%_50%_at_50%_58%,var(--acento-suave),transparent_70%),linear-gradient(180deg,var(--superficie-alta),var(--hondo))] outline-none focus-visible:ring-3 focus-visible:ring-acento sm:aspect-[5/4]"
      >
        {/* Piso */}
        <div aria-hidden="true" className="absolute inset-x-[14%] bottom-[9%] h-[9%] rounded-[50%] bg-black/35 blur-md" />
        <div data-pieza="trono" key={`t-${trono}`} className="absolute inset-x-0 bottom-[8%] mx-auto w-[64%] sm:w-[54%]">
          <Image
            src={`/images/probador/tronos/${TRONOS[trono].id}.webp`}
            alt={TRONOS[trono].nombre}
            width={570}
            height={427}
            sizes="(min-width: 1024px) 300px, 64vw"
            className="h-auto w-full"
            draggable={false}
          />
        </div>
        <div data-pieza="huevo" key={`h-${huevo}`} className="absolute inset-x-0 bottom-[41%] z-10 mx-auto w-[46%] sm:bottom-[40%] sm:w-[36%]">
          <Image
            src={`/images/probador/huevos/${HUEVOS[huevo].id}.webp`}
            alt={HUEVOS[huevo].nombre}
            width={600}
            height={661}
            sizes="(min-width: 1024px) 200px, 40vw"
            className="h-auto w-full drop-shadow-[0_10px_8px_rgb(0_0_0/35%)]"
            draggable={false}
          />
        </div>

        <button
          type="button"
          onClick={() => elegir(indice - 1, -1)}
          aria-label={`${modo === "huevo" ? "Huevo" : "Trono"} anterior`}
          className="boton-flecha absolute flex items-center justify-center left-2 top-1/2 z-20 size-12 -translate-y-1/2"
        >
          <ChevronLeft className="size-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => elegir(indice + 1, 1)}
          aria-label={`${modo === "huevo" ? "Huevo" : "Trono"} siguiente`}
          className="boton-flecha absolute flex items-center justify-center right-2 top-1/2 z-20 size-12 -translate-y-1/2"
        >
          <ChevronRight className="size-6" aria-hidden="true" />
        </button>
      </div>

      {/* Nombre */}
      <div className="mt-4 flex items-baseline justify-between gap-3" aria-live="polite">
        <p className="font-heading text-fluid-xl font-bold text-cascaron">{actual.nombre}</p>
        <p className="shrink-0 text-fluid-sm tabular-nums text-muted-foreground">
          {indice + 1} de {lista.length}
        </p>
      </div>

      {/* Tira para saltar directo */}
      <ul
        ref={tira}
        aria-label={modo === "huevo" ? "Huevos disponibles" : "Tronos disponibles"}
        className="sin-barra tira-desvanecida mt-3 flex snap-x gap-2 overflow-x-auto scroll-px-6 px-1 pb-1 pt-1"
      >
        {lista.map((item, n) => (
          <li key={item.id} className="shrink-0 snap-start">
            <button
              type="button"
              onClick={() => elegir(n, n >= indice ? 1 : -1)}
              aria-label={item.nombre}
              aria-pressed={n === indice}
              className={cn(
                "flex size-16 items-center justify-center rounded-lg border-2 bg-superficie-alta p-1.5 transition-[transform,border-color] duration-150 ease-[var(--ease-out)] active:scale-[0.97]",
                n === indice ? "border-acento" : "border-transparent opacity-70",
              )}
            >
              <Image
                src={modo === "huevo" ? `/images/huevos/${item.id}.webp` : `/images/probador/tronos/${item.id}.webp`}
                alt=""
                width={160}
                height={160}
                sizes="64px"
                className="size-full object-contain"
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
