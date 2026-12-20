"use client";

import Image from "next/image";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import { BotonPlay } from "@/components/boton-play";
import { CartaInclinable } from "@/components/carta-inclinable";
import { gsap, useGSAP, CONDICIONES } from "@/lib/gsap";

// Abanico en porcentajes del ancho de cada carta: se adapta solo del celular a la pantalla grande.
// "abre" es cuánto más se separa cada carta al bajar por la página.
const ABANICO = [
  { src: "/images/cartas/tiburon.webp", alt: "Carta del Tiburón", giro: -16, x: -112, y: -39, abre: { x: -16, giro: -7 } },
  { src: "/images/cartas/dragonflama.webp", alt: "Carta del Dragón de Flama", giro: 0, x: -50, y: -50, abre: { x: 0, giro: 0 } },
  { src: "/images/cartas/paperex.webp", alt: "Carta de Paperex", giro: 16, x: 12, y: -39, abre: { x: 16, giro: 7 } },
];

// El título en dos renglones que suben desde su propia máscara.
const RENGLONES = ["Rompe huevos", "y mantén el trono."];

export function Portada() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ ...CONDICIONES, ancha: "(min-width: 1024px)" }, (ctx) => {
        const { reducido, ancha } = ctx.conditions as { reducido: boolean; ancha: boolean };
        const cartas = gsap.utils.toArray<HTMLElement>("[data-carta]");
        // La posición de respaldo (sin JS) va en style; GSAP la reemplaza por la suya para no sumarlas.
        gsap.set(cartas, { clearProps: "transform" });
        gsap.set(cartas, {
          xPercent: (i) => ABANICO[i].x,
          yPercent: (i) => ABANICO[i].y,
          rotation: (i) => ABANICO[i].giro,
        });

        if (reducido) {
          // Más suave, no cero: solo aparece, sin moverse ni seguir el scroll.
          gsap.to(".entra-portada", { autoAlpha: 1, duration: 0.3, stagger: 0.04 });
          return;
        }

        const tl = gsap.timeline({ defaults: { ease: "salida" } });
        tl.fromTo("[data-logo]", { autoAlpha: 0, scale: 0.95 }, { autoAlpha: 1, scale: 1, duration: 0.6 })
          .fromTo(
            "[data-renglon]",
            { autoAlpha: 0, yPercent: 105 },
            { autoAlpha: 1, yPercent: 0, duration: 0.75, stagger: 0.07 },
            "<0.1",
          )
          .fromTo(
            "[data-texto]",
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.05 },
            "<0.25",
          )
          .fromTo(
            cartas,
            { autoAlpha: 0, xPercent: -50, yPercent: -40, rotation: 0, scale: 0.95 },
            {
              autoAlpha: 1,
              xPercent: (i) => ABANICO[i].x,
              yPercent: (i) => ABANICO[i].y,
              rotation: (i) => ABANICO[i].giro,
              scale: 1,
              duration: 0.8,
              stagger: 0.06,
            },
            "<0.05",
          )
          .fromTo("[data-roca]", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7 }, "<");

        // En el celular no hay parallax: menos trabajo en cada scroll y nada que se note en una pantalla chica.
        if (!ancha) return;

        // Al bajar: el abanico se abre, la roca se queda atrás y el valle se aleja más despacio.
        // Cada capa tiene su propio elemento, así el scroll no pelea con la entrada.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: raiz.current, start: "top top", end: "bottom top", scrub: 0.6 },
          })
          .to("[data-abre]", { xPercent: (i) => ABANICO[i].abre.x, rotation: (i) => ABANICO[i].abre.giro, yPercent: -8 }, 0)
          .to("[data-capa='valle']", { yPercent: 8 }, 0)
          .to("[data-capa='roca']", { yPercent: 18 }, 0);
      });
    },
    { scope: raiz },
  );

  return (
    <section
      ref={raiz}
      aria-labelledby="titulo-portada"
      data-mundo="medieval"
      className="mundo relative isolate overflow-hidden bg-hondo [--halo-x:72%] [--halo-y:52%]"
    >
      {/* Capa 1: el valle medieval, que se aleja más despacio que la página */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div data-capa="valle" className="absolute inset-x-0 -top-[10%] h-[120%]">
          <Image
            src="/images/escenarios/medieval-fondo.webp"
            alt=""
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover object-[center_30%] opacity-70"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(16_13_22/82%)_0%,rgb(16_13_22/88%)_55%,rgb(23_19_31/80%)_100%)] lg:bg-[linear-gradient(90deg,#100d16_0%,rgb(16_13_22/92%)_34%,rgb(23_19_31/50%)_66%,rgb(23_19_31/25%)_100%)]" />
        {/* Brasas: el fuego del mundo Medieval detrás del abanico */}
        <div className="absolute inset-0 bg-[radial-gradient(40%_45%_at_74%_58%,var(--acento-suave),transparent_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-carbon" />
      </div>

      <div className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-6 px-5 pb-16 pt-24 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-20 lg:pt-20">
        <div className="max-w-xl">
          <div data-logo className="entra-portada origin-left">
            <Image
              src="/images/logo.webp"
              alt="Eggodia"
              width={960}
              height={434}
              preload
              sizes="(min-width: 640px) 340px, 64vw"
              className="h-auto w-[min(64vw,340px)] drop-shadow-[0_8px_0_rgb(10_8_14/70%)]"
            />
          </div>

          <h1 id="titulo-portada" className="titulo-contorno mt-5 text-fluid-4xl font-bold leading-[0.95] lg:mt-6">
            {RENGLONES.map((r, n) => (
              <span key={r} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                <span data-renglon className="entra-portada block">
                  {r}
                  {n < RENGLONES.length - 1 && " "}
                </span>
              </span>
            ))}
          </h1>

          <p data-texto className="entra-portada mt-5 max-w-md text-fluid-lg text-cascaron/90 lg:mt-6">
            No dejes que te rompan el huevo. Tú revienta el suyo.
          </p>
          <p data-texto className="entra-portada mt-2 max-w-md text-fluid-base text-muted-foreground">
            Eggodia es un juego de cartas gratis para Android, uno contra uno. Arma tu mazo con tropas de cinco mundos y
            gánale a la computadora, a alguien en línea o a tu mejor amigo.
          </p>

          <div data-texto className="entra-portada mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:mt-8">
            <BotonPlay grande className="w-full sm:w-auto" />
            <a href="#como-se-juega" className="boton-secundario w-full sm:w-auto">
              Cómo se juega
              <ChevronDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Abanico de cartas sobre la roca de la arena medieval */}
        <div className="relative mx-auto h-[300px] w-full max-w-[460px] sm:h-[380px] lg:h-[480px]">
          {/* Capa 2: la roca, que baja más rápido que el valle */}
          <div data-capa="roca" aria-hidden="true" className="absolute inset-x-[-18%] bottom-[-30%] [mask-image:radial-gradient(ellipse_56%_56%_at_50%_42%,#000_60%,transparent_98%)] lg:bottom-[-24%]">
            <div data-roca className="entra-portada">
              <Image
                src="/images/escenarios/medieval-suelo.webp"
                alt=""
                width={2304}
                height={1296}
                loading="eager"
                sizes="(min-width: 1024px) 660px, 120vw"
                className="h-auto w-full brightness-[0.82] saturate-[0.9]"
              />
            </div>
          </div>

          {ABANICO.map((c, i) => (
            <div
              key={c.src}
              data-carta
              className="entra-portada absolute left-1/2 top-[46%] w-[40%] max-w-[230px] lg:w-1/2"
              style={{
                zIndex: i === 1 ? 2 : 1,
                // Posición final sin JS; GSAP la toma desde aquí.
                transform: `translate(${c.x}%, ${c.y}%) rotate(${c.giro}deg)`,
              }}
            >
              <div data-abre>
                <CartaInclinable>
                  <Image
                    src={c.src}
                    alt={c.alt}
                    width={512}
                    height={768}
                    loading="eager"
                    sizes="(min-width: 1024px) 230px, 40vw"
                    className="h-auto w-full drop-shadow-[0_18px_24px_rgb(10_8_14/70%)]"
                  />
                </CartaInclinable>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
