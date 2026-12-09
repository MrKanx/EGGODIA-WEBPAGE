"use client";

import Image from "next/image";
import { useRef } from "react";
import { Grieta } from "@/components/grieta";
import { Telefono, VideoJuego } from "@/components/video-juego";
import { gsap, useGSAP, CONDICIONES } from "@/lib/gsap";

type Momento = {
  titulo: string;
  texto: string;
} & ({ imagen: string; alt: string } | { video: string; etiqueta: string });

// Cuatro momentos de la misma partida grabada (SrGonza contra Guayaco, escenario Medieval).
const MOMENTOS: Momento[] = [
  {
    titulo: "Se abre el telón",
    texto: "Antes de pelear, los dos huevos salen a escena como títeres. Cada mapa trae su propia música.",
    imagen: "/images/juego/intro-titeres.webp",
    alt: "Intro de la partida: un teatrino de títeres con el huevo de sombrero y monóculo junto al huevo morado de corona, frente a un castillo",
  },
  {
    titulo: "¡Invoca ya!",
    texto: "Tres, dos, uno, y a llenar los carriles. Aquí sale el Caballo de la mano rumbo a su círculo.",
    imagen: "/images/juego/invoca-ya.webp",
    alt: "Inicio de la partida con el cartel ¡¡INVOCA YA!! en el centro y la carta del Caballo saliendo de la mano hacia los círculos de invocación",
  },
  {
    titulo: "Milagro, y luego la bomba",
    texto: "Un Milagro levanta a una tropa caída. Segundos después aterriza la bomba nuclear del rival.",
    video: "milagro-bomba",
    etiqueta: "El huevo con alas del Milagro aparece en el centro del campo y luego cae una bomba nuclear con cara de enojo",
  },
  {
    titulo: "¡Victoria!",
    texto: "Daño total, bajas y la tropa más valiosa. Esta vez fue el Tiburón, con 1460 de daño.",
    imagen: "/images/juego/victoria.webp",
    alt: "Pantalla de ¡VICTORIA! con 3420 de daño causado, 9 bajas enemigas, 16 turnos y el Tiburón como tropa destacada",
  },
];

export function Partida() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ ...CONDICIONES, ancha: "(min-width: 1024px)" }, (ctx) => {
        const { reducido, ancha } = ctx.conditions as { reducido: boolean; ancha: boolean };
        const pista = raiz.current?.querySelector<HTMLElement>("[data-pista]");
        const ventana = raiz.current?.querySelector<HTMLElement>("[data-ventana]");
        if (!pista || !ventana) return;

        // Celular o movimiento reducido: la fila se desliza con el dedo; aquí solo aparecen, una vez.
        if (reducido || !ancha) {
          gsap.fromTo(
            "[data-momento]",
            reducido ? { autoAlpha: 0 } : { autoAlpha: 0, y: 32 },
            {
              autoAlpha: 1,
              y: 0,
              duration: reducido ? 0.4 : 0.6,
              ease: "salida",
              stagger: 0.06,
              scrollTrigger: { trigger: pista, start: "top 85%", once: true },
            },
          );
          return;
        }

        // Pantalla grande: la sección se queda fija y la tira corre de lado mientras bajas.
        gsap.set(ventana, { overflow: "visible" });
        const recorrido = () => Math.max(pista.scrollWidth - ventana.clientWidth, 0);
        gsap.to(pista, {
          x: () => -recorrido(),
          ease: "none",
          scrollTrigger: {
            trigger: "[data-fijo]",
            start: "top top",
            end: () => `+=${recorrido()}`,
            pin: true,
            refreshPriority: 1,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: raiz },
  );

  return (
    <section
      ref={raiz}
      id="partida"
      aria-labelledby="titulo-partida"
      data-mundo="corona"
      className="mundo overflow-hidden bg-carbon [--halo-x:70%] [--halo-y:30%]"
    >
      <Grieta />
      <div data-fijo className="flex min-h-0 flex-col justify-center py-24 lg:min-h-[100svh] lg:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <div data-revela className="marca-mundo" aria-hidden="true" />
              <h2 id="titulo-partida" data-revela className="titulo-contorno text-fluid-3xl font-bold leading-none">
                Así se ve una partida
              </h2>
            </div>
            <p data-revela className="max-w-sm text-fluid-base text-muted-foreground">
              Del telón al ¡Victoria!, todo sale de una misma partida real. Sin renders ni retoques.
            </p>
          </div>
        </div>

        <div data-ventana className="sin-barra mt-10 snap-x snap-mandatory overflow-x-auto scroll-px-4 sm:scroll-px-6 lg:mt-12">
          <ol
            data-pista
            className="flex w-max gap-5 px-4 pb-4 sm:gap-6 sm:px-6 lg:gap-10 lg:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]"
          >
            {MOMENTOS.map((m, i) => (
              <li key={m.titulo} data-momento className="w-[min(84vw,30rem)] shrink-0 snap-start lg:w-[min(56vw,46rem)]">
                <figure>
                  <Telefono>
                    {"video" in m ? (
                      <VideoJuego nombre={m.video} etiqueta={m.etiqueta} />
                    ) : (
                      <Image
                        src={m.imagen}
                        alt={m.alt}
                        fill
                        sizes="(min-width: 1024px) 736px, 84vw"
                        className="object-cover"
                      />
                    )}
                  </Telefono>
                  <figcaption className="mt-5 flex gap-4">
                    <span className="cartel-juego h-fit shrink-0 text-sm tabular-nums" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-heading text-fluid-xl font-bold text-cascaron">{m.titulo}</span>
                      <span className="mt-1 block text-fluid-base text-muted-foreground">{m.texto}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
