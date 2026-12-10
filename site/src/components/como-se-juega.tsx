"use client";

import Image from "next/image";
import { useRef } from "react";
import { TablaCastigos } from "@/components/tabla-castigos";
import { Grieta } from "@/components/grieta";
import { Telefono, VideoJuego } from "@/components/video-juego";
import { gsap, useGSAP, CONDICIONES } from "@/lib/gsap";

const PASOS = [
  {
    n: "1",
    titulo: "Arma tu mazo",
    texto: "Ocho tropas y seis ardides. Mezcla Ajedrez, Medieval, Pacífico, Papel y Toons, y guarda los ardides para las jugadas sucias.",
  },
  {
    n: "2",
    titulo: "Llena tus tres carriles",
    texto: "Poner tropas es gratis. Cada una va a un carril y ataca al rival que tenga en frente, o usa su habilidad.",
  },
  {
    n: "3",
    titulo: "Rompe el huevo del rival",
    texto: "Los dos huevos empiezan con 2000 de vida. Gana quien deje el del otro en cero.",
  },
];

export function ComoSeJuega() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(CONDICIONES, (ctx) => {
        const { reducido } = ctx.conditions as { reducido: boolean };
        if (reducido) {
          // Sin scroll que arrastre nada: el carril ya está trazado y los pasos encendidos.
          gsap.set("[data-carril]", { scaleY: 1 });
          gsap.set("[data-encendido]", { autoAlpha: 1 });
          return;
        }

        // El carril se traza con el scroll y cada paso se enciende cuando el carril llega a él, como una jugada.
        const pasos = gsap.utils.toArray<HTMLElement>("[data-paso]");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: "[data-pasos]", start: "top 72%", end: "bottom 55%", scrub: 0.5 },
        });
        tl.fromTo("[data-carril]", { scaleY: 0 }, { scaleY: 1, duration: 1 }, 0);
        pasos.forEach((paso, n) => {
          const t = (n / Math.max(pasos.length - 1, 1)) * 0.9;
          tl.fromTo(
            paso.querySelector("[data-encendido]"),
            { autoAlpha: 0, scale: 0.95, rotation: -8 },
            { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.12, ease: "salida" },
            t,
          );
        });

        // El huevo del rey se va rajando mientras bajas por las reglas que le quitan vida.
        gsap.fromTo(
          "[data-raja]",
          { clipPath: "inset(0% 100% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            stagger: 0.5,
            scrollTrigger: { trigger: raiz.current, start: "top 30%", end: "bottom 85%", scrub: 0.6 },
          },
        );
      });
    },
    { scope: raiz },
  );

  return (
    <section
      ref={raiz}
      id="como-se-juega"
      aria-labelledby="titulo-como"
      data-mundo="ajedrez"
      className="mundo bg-carbon py-24 [--halo-x:22%] [--halo-y:24%] lg:py-32"
    >
      <Grieta />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* El huevo en su trono */}
        <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[380px] lg:sticky lg:top-28 lg:self-start">
          <div aria-hidden="true" className="latido absolute left-1/2 top-[38%] size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-acento/25 blur-3xl" />
          <div className="relative flex flex-col items-center">
            <div className="respira relative z-10 -mb-[22%] w-[46%]">
              <Image src="/images/huevos/rey-grande.webp" alt="El Rey Huevo" width={361} height={661} sizes="(min-width: 640px) 175px, 120px" className="h-auto w-full" />
              {/* Rajaduras dibujadas encima del cascarón; se abren con el scroll */}
              <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute left-[13%] top-[58%] h-[28%] w-[74%] overflow-visible">
                <polyline
                  data-raja
                  points="0,22 11,12 20,36 33,18 44,50 56,34 67,68 80,50 91,80 100,72"
                  fill="none"
                  stroke="#2a1600"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  style={{ clipPath: "inset(0% 100% 0% 0%)" }}
                />
                <path
                  data-raja
                  d="M33,18 L30,-2 L38,-16 M56,34 L62,70 L54,96"
                  fill="none"
                  stroke="#2a1600"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  style={{ clipPath: "inset(0% 100% 0% 0%)" }}
                />
              </svg>
            </div>
            <Image src="/images/tronos/real-grande.webp" alt="" width={570} height={427} sizes="(min-width: 640px) 380px, 260px" className="h-auto w-full" />
          </div>
          <p className="absolute -right-2 top-6 rotate-6 rounded-lg border-[3px] border-tinta bg-corona px-4 py-2 text-center leading-none text-tinta shadow-[0_5px_0_var(--tinta)] sm:right-0">
            <span className="block font-heading text-fluid-2xl font-bold tabular-nums">2000</span>
            <span className="text-fluid-sm font-semibold">de vida</span>
          </p>
        </div>

        <div>
          <div data-revela className="marca-mundo" aria-hidden="true" />
          <h2 id="titulo-como" data-revela className="titulo-contorno text-fluid-3xl font-bold leading-none">
            El huevo es tu vida
          </h2>
          <p data-revela className="mt-5 max-w-xl text-fluid-lg text-muted-foreground">
            Partidas por turnos, uno contra uno. Tú tienes tres carriles, el rival también, y detrás de cada lado hay un huevo
            sentado en su trono.
          </p>

          <figure data-revela className="mt-9">
            <Telefono>
              <VideoJuego
                nombre="batalla"
                etiqueta="Partida en el escenario Medieval: el Campero le dispara al Dragón de Flama del rival y lo tumba"
              />
            </Telefono>
            <figcaption className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-fluid-sm text-muted-foreground">
              <span className="cartel-juego text-xs">Tu turno</span>
              Grabado en una partida de verdad. El Campero dispara y el dragón del rival se va al suelo.
            </figcaption>
          </figure>

          <ol data-pasos className="relative mt-10 space-y-7">
            {/* El carril que une los pasos */}
            <span aria-hidden="true" className="absolute bottom-7 left-[1.625rem] top-7 w-[3px] -translate-x-1/2 rounded-full bg-cascaron/10" />
            <span
              data-carril
              aria-hidden="true"
              className="absolute bottom-7 left-[1.625rem] top-7 w-[3px] origin-top -translate-x-1/2 rounded-full bg-acento"
            />
            {PASOS.map((p) => (
              <li key={p.n} data-paso className="relative flex gap-5">
                <span
                  aria-hidden="true"
                  className="relative flex size-[3.25rem] shrink-0 items-center justify-center rounded-lg border-[3px] border-sombra bg-superficie font-heading text-fluid-xl font-bold text-cascaron shadow-[0_4px_0_var(--sombra)]"
                >
                  {p.n}
                  {/* El mismo número, encendido con el color del mundo */}
                  <span
                    data-encendido
                    className="absolute -inset-[3px] flex items-center justify-center rounded-lg border-[3px] border-sombra bg-acento text-carbon"
                  >
                    {p.n}
                  </span>
                </span>
                <div className="pt-1">
                  <h3 className="text-fluid-xl font-bold text-cascaron">{p.titulo}</h3>
                  <p className="mt-1 max-w-lg text-fluid-base text-muted-foreground">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>

          <TablaCastigos />
        </div>
      </div>
    </section>
  );
}
