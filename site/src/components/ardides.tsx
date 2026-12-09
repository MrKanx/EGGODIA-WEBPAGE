"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { Zap } from "lucide-react";
import { ARDIDES } from "@/lib/datos";
import { cn } from "@/lib/utils";
import { Grieta } from "@/components/grieta";
import { gsap, useGSAP, CONDICIONES } from "@/lib/gsap";

export function Ardides() {
  const [elegido, setElegido] = useState(ARDIDES[0].id);
  const actual = ARDIDES.find((a) => a.id === elegido) ?? ARDIDES[0];
  const mitad = (ARDIDES.length - 1) / 2;
  const raiz = useRef<HTMLElement>(null);

  // La mano se reparte: cada carta sube desde abajo con un giro que se endereza, una tras otra.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(CONDICIONES, (ctx) => {
        const { reducido } = ctx.conditions as { reducido: boolean };
        gsap.fromTo(
          "[data-ardid]",
          reducido ? { autoAlpha: 0 } : { autoAlpha: 0, y: 90, rotation: (i) => (i - mitad) * 4 },
          {
            autoAlpha: 1,
            y: 0,
            rotation: 0,
            duration: reducido ? 0.4 : 0.6,
            ease: "salida",
            stagger: 0.04,
            scrollTrigger: { trigger: "[data-mano]", start: "top 85%", once: true },
          },
        );
      });
    },
    { scope: raiz },
  );

  return (
    <section
      ref={raiz}
      id="ardides"
      aria-labelledby="titulo-ardides"
      data-mundo="toons"
      className="mundo overflow-hidden bg-carbon py-24 [--halo-x:50%] [--halo-y:78%] lg:py-32"
    >
      <Grieta />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <div data-revela className="marca-mundo" aria-hidden="true" />
            <h2 id="titulo-ardides" data-revela className="titulo-contorno text-fluid-3xl font-bold leading-none">
              12 ardides para voltear la partida
            </h2>
            <p data-revela className="mt-5 max-w-lg text-fluid-lg text-muted-foreground">
              Una bomba con cuenta regresiva, un terremoto, un milagro guardado
              para el peor momento.
            </p>
          </div>

          <div
            aria-live="polite"
            data-revela
            className="marco-oro p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="titulo-contorno text-fluid-2xl font-bold">{actual.nombre}</h3>
              <p className="flex items-center gap-1 rounded-full bg-corona px-3 py-1 font-bold text-[#2a1600]">
                <Zap className="size-4 fill-current" aria-hidden="true" />
                <span className="tabular-nums">{actual.costo}</span>
                <span className="sr-only">de energía</span>
              </p>
            </div>
            <p className="mt-2 text-fluid-lg text-cascaron/90">{actual.efecto}</p>
          </div>
        </div>

        {/* La mano de cartas: abanico en pantallas grandes, fila deslizable en el celular */}
        <div className="mt-12">
          <ul
            data-mano
            aria-label="Elige un ardid"
            className="sin-barra -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-6 pt-6 lg:mx-0 lg:justify-center lg:gap-0 lg:overflow-visible lg:px-0 lg:pt-16"
          >
            {ARDIDES.map((a, i) => {
              const activo = a.id === actual.id;
              const giro = (i - mitad) * 3.2;
              const caida = Math.abs(i - mitad) ** 2 * 1.6;
              return (
                <li
                  key={a.id}
                  data-ardid
                  className="shrink-0 snap-center lg:-mx-3"
                  style={{ "--giro": `${giro}deg`, "--caida": `${caida}px`, zIndex: activo ? 20 : i } as CSSProperties}
                >
                  <button
                    type="button"
                    onClick={() => setElegido(a.id)}
                    onMouseEnter={() => setElegido(a.id)}
                    onFocus={() => setElegido(a.id)}
                    aria-pressed={activo}
                    aria-label={a.nombre}
                    className={cn(
                      "block w-[104px] rounded-xl transition-transform duration-200 ease-[var(--ease-out)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-acento active:scale-[0.97] sm:w-[120px]",
                      "lg:[transform:translateY(var(--caida))_rotate(var(--giro))]",
                      activo && "lg:[transform:translateY(-28px)_rotate(0deg)_scale(1.08)]",
                      activo && "max-lg:-translate-y-2",
                    )}
                  >
                    <Image
                      src={a.imagen}
                      alt=""
                      width={246}
                      height={324}
                      sizes="120px"
                      className={cn(
                        "h-auto w-full rounded-xl border-2 shadow-[0_10px_18px_rgb(0_0_0/45%)] transition-[border-color] duration-200",
                        activo ? "border-acento" : "border-transparent",
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
