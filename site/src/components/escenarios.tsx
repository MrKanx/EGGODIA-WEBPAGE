"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ESCENARIOS } from "@/lib/datos";
import { cn } from "@/lib/utils";
import { gsap, useGSAP, CONDICIONES } from "@/lib/gsap";
import { Grieta } from "@/components/grieta";
import { colorMundo, estiloAcento, EVENTO_MUNDO } from "@/lib/mundos";

export function Escenarios() {
  const [i, setI] = useState(0);
  const actual = ESCENARIOS[i];
  const escena = useRef<HTMLDivElement>(null);
  const haCambiado = useRef(false);
  const seccion = useRef<HTMLElement>(null);

  // Cada escenario trae el color de su mundo; si la sección está en pantalla, la página lo toma.
  useEffect(() => {
    if (haCambiado.current) seccion.current?.dispatchEvent(new Event(EVENTO_MUNDO, { bubbles: true }));
  }, [i]);

  const ir = (paso: number) => {
    haCambiado.current = true;
    setI((n) => (n + paso + ESCENARIOS.length) % ESCENARIOS.length);
  };

  const elegir = (indice: number) => {
    if (indice === i) return;
    haCambiado.current = true;
    setI(indice);
  };

  // Al cambiar de mundo, las dos tropas entran desde su lado y chocan en el centro.
  // Responde a un clic del usuario: corta (menos de un segundo) y se puede interrumpir.
  useGSAP(
    () => {
      if (!haCambiado.current) return;
      const mm = gsap.matchMedia();
      mm.add(CONDICIONES, (ctx) => {
        const { reducido } = ctx.conditions as { reducido: boolean };
        const izq = `[data-escena="${i}"] [data-lado="0"]`;
        const der = `[data-escena="${i}"] [data-lado="1"]`;
        if (reducido) return;
        const tl = gsap.timeline({ defaults: { ease: "salida" } });
        tl.fromTo(izq, { xPercent: -40, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.35 })
          .fromTo(der, { xPercent: 40, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.35 }, "<")
          .to(izq, { xPercent: 14, duration: 0.12, ease: "vaiven", yoyo: true, repeat: 1 }, ">-0.05")
          .to(der, { xPercent: -14, duration: 0.12, ease: "vaiven", yoyo: true, repeat: 1 }, "<");
      });
    },
    { dependencies: [i], scope: escena, revertOnUpdate: true },
  );

  return (
    <section
      ref={seccion}
      id="escenarios"
      aria-labelledby="titulo-escenarios"
      data-mundo={actual.id}
      style={estiloAcento(actual.id) as CSSProperties}
      className="mundo acento-local bg-hondo py-24 [--halo-x:20%] [--halo-y:70%] lg:py-32"
    >
      <Grieta />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <div data-revela className="marca-mundo" aria-hidden="true" />
            <h2 id="titulo-escenarios" data-revela className="titulo-contorno text-fluid-3xl font-bold leading-none">
              Cinco lugares para pelear
            </h2>
          </div>
          <p data-revela className="max-w-sm text-fluid-base text-muted-foreground">
            La batalla cambia de lugar: un tablero de ajedrez, una roca medieval, una ciudad de caricatura y más. Cada uno con su música.
          </p>
        </div>

        <div className="mt-10">
          <div
            ref={escena}
            role="group"
            aria-roledescription="carrusel"
            aria-label="Escenarios del juego"
            className="relative overflow-hidden rounded-[1.25rem] border-4 border-sombra bg-sombra shadow-[0_12px_0_var(--sombra),0_0_0_1px_var(--acento-suave),0_40px_80px_-30px_var(--acento-suave)] transition-shadow duration-300 ease-[var(--ease-out)]"
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/8]">
            {ESCENARIOS.map((e, n) => {
              // Solo se cargan el escenario actual y sus dos vecinos (los que traen las flechas).
              const dist = Math.min(Math.abs(n - i), ESCENARIOS.length - Math.abs(n - i));
              return (
              <div
                key={e.id}
                data-escena={n}
                aria-hidden={n !== i}
                className={cn(
                  "absolute inset-0 transition-opacity duration-300 ease-[var(--ease-out)]",
                  n === i ? "opacity-100" : "opacity-0",
                )}
              >
                {dist <= 1 && (
                <>
                <Image src={e.fondo} alt="" fill sizes="(min-width: 1280px) 1240px, 100vw" className="object-cover object-[center_20%]" />
                <Image
                  src="/images/escenarios/nube1.webp"
                  alt=""
                  width={1364}
                  height={516}
                  sizes="(min-width: 1280px) 560px, 45vw"
                  className={cn("pointer-events-none absolute -left-[5%] top-[4%] w-[45%] opacity-80", n === i && "nube")}
                />
                <Image
                  src={e.suelo}
                  alt={`Escenario ${e.nombre}`}
                  fill
                  sizes="(min-width: 1280px) 1240px, 100vw"
                  className="object-cover object-[center_20%]"
                />
                {/* Dos tropas enfrentadas sobre el suelo */}
                {e.rivales.map((r, lado) => (
                  <div
                    key={r}
                    data-lado={lado}
                    className={cn(
                      "absolute bottom-[24%] w-[24%] sm:bottom-[22%] sm:w-[22%]",
                      lado === 0 ? "left-[19%] sm:left-[12%]" : "right-[19%] sm:right-[12%]",
                    )}
                  >
                    <Image
                      src={`/images/tropas/${r}.webp`}
                      alt=""
                      width={800}
                      height={660}
                      sizes="(min-width: 640px) 22vw, 26vw"
                      className={cn("h-auto w-full drop-shadow-[0_14px_10px_rgb(0_0_0/45%)]", lado === 1 && "-scale-x-100")}
                    />
                  </div>
                ))}
                </>
                )}
              </div>
              );
            })}

            <button
              type="button"
              onClick={() => ir(-1)}
              aria-label="Escenario anterior"
              className="boton-flecha absolute flex items-center justify-center left-3 top-1/2 size-12 -translate-y-1/2"
            >
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => ir(1)}
              aria-label="Escenario siguiente"
              className="boton-flecha absolute flex items-center justify-center right-3 top-1/2 size-12 -translate-y-1/2"
            >
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
            </div>

            {/* En el celular el texto va debajo de la imagen para no tapar a las tropas */}
            <div className="p-4 sm:absolute sm:inset-x-0 sm:bottom-0 sm:bg-gradient-to-t sm:from-hondo sm:via-hondo/70 sm:to-transparent sm:p-8 sm:pt-24" aria-live="polite">
              <div key={actual.id} className="aparece">
                <p className="titulo-contorno font-heading text-fluid-2xl font-bold">{actual.nombre}</p>
                <p className="mt-1 max-w-md text-fluid-base text-cascaron/90">{actual.texto}</p>
              </div>
            </div>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Elegir escenario">
            {ESCENARIOS.map((e, n) => (
              <li key={e.id}>
                <button
                  type="button"
                  onClick={() => elegir(n)}
                  aria-pressed={n === i}
                  style={{ "--pestana": colorMundo(e.id) } as CSSProperties}
                  className="pestana-mundo"
                >
                  {e.nombre}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
