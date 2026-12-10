"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Hourglass, Zap } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { MUNDOS, type Tropa } from "@/lib/datos";
import { CartaInclinable } from "@/components/carta-inclinable";
import { cn } from "@/lib/utils";
import { Grieta } from "@/components/grieta";
import { Telefono, VideoJuego } from "@/components/video-juego";
import { gsap, useGSAP, CONDICIONES } from "@/lib/gsap";
import { colorMundo, estiloAcento, EVENTO_MUNDO } from "@/lib/mundos";

const MAX = { ataque: 370, escudo: 570, vida: 840 };
const retrato = (t: Tropa) => t.carta.replace("/cartas/", "/retratos/");

function Barra({ icono, etiqueta, valor, max, color }: { icono: string; etiqueta: string; valor: number; max: number; color: string }) {
  return (
    <div className="grid grid-cols-[1.25rem_4.5rem_1fr_3rem] items-center gap-2 text-fluid-sm">
      <Image src={icono} alt="" width={64} height={64} sizes="20px" className="size-5 object-contain" />
      <span className="text-muted-foreground">{etiqueta}</span>
      <span className="h-3.5 overflow-hidden rounded-full border-2 border-sombra bg-[#0d0b10]" aria-hidden="true">
        <span
          className={cn("block h-full origin-left rounded-full transition-transform duration-300 ease-[var(--ease-out)]", color)}
          style={{ transform: `scaleX(${Math.max(valor / max, 0.02)})` }}
        />
      </span>
      <span className="text-right font-semibold tabular-nums text-cascaron">{valor}</span>
    </div>
  );
}

const FLECHA = "boton-flecha absolute flex items-center justify-center top-1/2 z-10 size-11 -translate-y-1/2 sm:hidden";

/** Ficha de la tropa. En el celular se cambia con flechas o deslizando, como un selector de avatar. */
function Ficha({ tropa, total, mover }: { tropa: Tropa; total: number; mover: (paso: number) => void }) {
  const inicio = useRef<number | null>(null);
  const soltar = (e: PointerEvent) => {
    if (inicio.current === null) return;
    const dx = e.clientX - inicio.current;
    inicio.current = null;
    if (Math.abs(dx) > 40) mover(dx < 0 ? 1 : -1);
  };

  return (
    <div className="tarjeta flex h-full flex-col overflow-hidden p-5 sm:p-8">
      {/* Halo del mundo detrás de la tropa */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[60%] bg-[radial-gradient(60%_70%_at_50%_45%,var(--acento-suave),transparent_75%)]" />
      <div
        className="relative touch-pan-y select-none"
        onPointerDown={(e) => (inicio.current = e.clientX)}
        onPointerUp={soltar}
        onPointerCancel={() => (inicio.current = null)}
      >
        {/* key: cada tropa nueva entra con .entra-ficha (CSS, 250ms) */}
        <div key={tropa.id} className="entra-ficha relative mx-auto aspect-[5/4] w-full max-w-[360px]">
          <div aria-hidden="true" className="absolute inset-x-[15%] bottom-[6%] h-[12%] rounded-[50%] bg-black/50 blur-md" />
          <Image
            src={tropa.render}
            alt={`${tropa.nombre}, tropa de Eggodia`}
            fill
            sizes="(min-width: 1024px) 360px, 80vw"
            className="object-contain"
            draggable={false}
          />
        </div>
        {total > 1 && (
          <>
            <button type="button" onClick={() => mover(-1)} aria-label="Tropa anterior" className={cn(FLECHA, "left-0")}>
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => mover(1)} aria-label="Tropa siguiente" className={cn(FLECHA, "right-0")}>
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <div key={`t-${tropa.id}`} className="entra-ficha">
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="titulo-contorno text-fluid-2xl font-bold leading-tight">{tropa.nombre}</h3>
            <p className="text-fluid-sm font-semibold text-acento">
              Tipo: {tropa.tipo}
            </p>
          </div>
          <p className="flex shrink-0 items-center gap-1 rounded-full bg-corona px-3 py-1 font-bold text-[#2a1600]" title="Costo de energía">
            <Zap className="size-4 fill-current" aria-hidden="true" />
            <span className="tabular-nums">{tropa.costo}</span>
            <span className="sr-only">de energía</span>
          </p>
        </div>
        <p className="mt-3 text-fluid-base text-cascaron/90">{tropa.habilidad}</p>
        {/* El tipo ya va debajo del nombre: aquí solo cuándo está lista la habilidad. */}
        {tropa.desbloqueo !== null && (
          <ul className="mt-3 flex flex-wrap gap-2 text-fluid-sm" aria-label="Datos de la carta">
            <li className="flex items-center gap-1.5 rounded-full border border-cascaron/15 px-3 py-0.5 text-cascaron/85">
              <Hourglass className="size-3.5" aria-hidden="true" />
              {tropa.desbloqueo === 0
                ? "Habilidad lista al invocarla"
                : `Habilidad lista en ${tropa.desbloqueo} ${tropa.desbloqueo === 1 ? "turno" : "turnos"}`}
            </li>
          </ul>
        )}
      </div>
      <div className="mt-5 space-y-2">
        <Barra icono="/images/ui/ico-atacar.webp" etiqueta="Ataque" valor={tropa.ataque} max={MAX.ataque} color="bg-fuego" />
        <Barra icono="/images/ui/ico-defensa.webp" etiqueta="Escudo" valor={tropa.escudo} max={MAX.escudo} color="bg-oceano" />
        <Barra icono="/images/ui/ico-vida.webp" etiqueta="Vida" valor={tropa.vida} max={MAX.vida} color="bg-lima" />
      </div>
    </div>
  );
}

export function Tropas() {
  const raiz = useRef<HTMLElement>(null);
  // Pacífico de entrada: la sección es del océano hasta que el usuario elija otro mundo.
  const [mundo, setMundo] = useState("pacifico");
  const [elegidas, setElegidas] = useState<Record<string, string>>(() =>
    Object.fromEntries(MUNDOS.map((m) => [m.id, m.tropas[0].id])),
  );
  const primera = useRef(true);

  // Si la sección está en pantalla, la página entera toma el color del mundo elegido.
  useEffect(() => {
    if (primera.current) {
      primera.current = false;
      return;
    }
    raiz.current?.dispatchEvent(new Event(EVENTO_MUNDO, { bubbles: true }));
  }, [mundo]);

  // Las cartas entran desde abajo, un poco giradas, una tras otra. Una sola vez.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(CONDICIONES, (ctx) => {
        const { reducido } = ctx.conditions as { reducido: boolean };
        const cartas = gsap.utils.toArray<HTMLElement>("[data-carta-tropa]");
        if (!cartas.length) return;
        gsap.fromTo(
          cartas,
          reducido ? { autoAlpha: 0 } : { autoAlpha: 0, y: 56, rotation: (i) => (i % 2 ? 5 : -5) },
          {
            autoAlpha: 1,
            y: 0,
            rotation: 0,
            duration: reducido ? 0.4 : 0.65,
            ease: "salida",
            stagger: 0.06,
            scrollTrigger: { trigger: "[data-panel-tropas]", start: "top 80%", once: true },
          },
        );
      });
    },
    { scope: raiz },
  );

  return (
    <section
      ref={raiz}
      id="tropas"
      aria-labelledby="titulo-tropas"
      data-mundo={mundo}
      style={estiloAcento(mundo) as CSSProperties}
      className="mundo acento-local bg-hondo py-24 [--halo-x:88%] [--halo-y:30%] lg:py-32"
    >
      <Grieta />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div className="max-w-2xl">
          <div data-revela className="marca-mundo" aria-hidden="true" />
          <h2 id="titulo-tropas" data-revela className="titulo-contorno text-fluid-3xl font-bold leading-none">
            18 tropas, cinco mundos
          </h2>
          <p data-revela className="mt-5 text-fluid-lg text-muted-foreground">
            Un peón que asciende, un tiburón que se pone más bravo cada turno, un tanque que dispara dos veces. Elige una tropa
            para ver lo que hace.
          </p>
        </div>

        <figure data-revela>
          <Telefono>
            <VideoJuego
              nombre="catalogo"
              etiqueta="El catálogo de cartas del juego: se eligen el Caballo, el Tanque y el Tiburón y van entrando al cofre del mazo"
            />
          </Telefono>
          <figcaption className="mt-5 text-fluid-sm text-muted-foreground">
            Así se arma el mazo en el juego: tocas una tropa, lees sus datos y la mandas al cofre. Caben ocho.
          </figcaption>
        </figure>
        </div>

        <Tabs value={mundo} onValueChange={setMundo} className="mt-10">
          <TabsList
            aria-label="Mundos"
            className="sin-barra -mx-4 h-auto w-[calc(100%+2rem)] scroll-px-4 flex-nowrap justify-start gap-3 overflow-x-auto bg-transparent px-4 pb-3 pt-1 group-data-horizontal/tabs:h-auto sm:mx-0 sm:w-full sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            {MUNDOS.map((m) => (
              <TabsTrigger
                key={m.id}
                value={m.id}
                style={{ "--pestana": colorMundo(m.id) } as CSSProperties}
                className="pestana-mundo flex-none"
              >
                {m.nombre}
              </TabsTrigger>
            ))}
          </TabsList>

          {MUNDOS.map((m) => {
            const pos = Math.max(
              0,
              m.tropas.findIndex((t) => t.id === elegidas[m.id]),
            );
            const actual = m.tropas[pos];
            const elegir = (id: string) => setElegidas((e) => ({ ...e, [m.id]: id }));
            const mover = (paso: number) => elegir(m.tropas[(pos + paso + m.tropas.length) % m.tropas.length].id);

            return (
              <TabsContent key={m.id} value={m.id} data-panel-tropas className="entra-panel mt-6 sm:mt-8">
                <p className="mb-5 font-heading text-fluid-lg text-acento sm:mb-6 sm:text-fluid-xl">{m.lema}</p>
                <div className="grid gap-5 sm:gap-8 lg:grid-cols-[1fr_1.1fr]">
                  <Ficha tropa={actual} total={m.tropas.length} mover={mover} />

                  <div className="order-first lg:order-none">
                    {/* Celular: retratos, como elegir un avatar */}
                    {m.tropas.length > 1 && (
                      <ul aria-label={`Tropas de ${m.nombre}`} className="flex flex-wrap gap-2 sm:hidden">
                        {m.tropas.map((t) => {
                          const activa = t.id === actual.id;
                          return (
                            <li key={t.id} data-carta-tropa>
                              <button
                                type="button"
                                onClick={() => elegir(t.id)}
                                aria-pressed={activa}
                                aria-label={t.nombre}
                                className={cn(
                                  "block size-14 overflow-hidden rounded-lg border-[3px] transition-[transform,border-color,opacity] duration-150 ease-[var(--ease-out)] active:scale-[0.97]",
                                  activa ? "-translate-y-1 border-acento" : "border-sombra opacity-60",
                                )}
                              >
                                <Image src={retrato(t)} alt="" width={320} height={320} sizes="56px" className="size-full object-cover" />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}

                    {/* Pantallas grandes: las cartas del juego */}
                    <p className="mb-4 hidden text-fluid-sm text-muted-foreground sm:block">
                      {m.tropas.length === 1 ? "Su carta:" : `Elige una de sus ${m.tropas.length} cartas:`}
                    </p>
                    <ul className="hidden grid-cols-3 gap-4 pt-2 sm:grid">
                      {m.tropas.map((t) => {
                        const activa = t.id === actual.id;
                        return (
                          <li key={t.id} data-carta-tropa>
                            <button
                              type="button"
                              onClick={() => elegir(t.id)}
                              aria-pressed={activa}
                              aria-label={`Ver ${t.nombre}`}
                              className={cn(
                                "group block w-full rounded-xl transition-[transform,opacity] duration-200 ease-[var(--ease-out)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-acento active:scale-[0.97]",
                                activa ? "-translate-y-2" : "opacity-60 hover:opacity-100",
                              )}
                            >
                              <CartaInclinable fuerza={14}>
                                <Image
                                  src={t.carta}
                                  alt=""
                                  width={512}
                                  height={768}
                                  sizes="(min-width: 1024px) 180px, 30vw"
                                  className={cn(
                                    "h-auto w-full transition-[filter] duration-200",
                                    activa
                                      ? "drop-shadow-[0_0_18px_var(--acento)]"
                                      : "drop-shadow-[0_12px_14px_rgb(0_0_0/45%)]",
                                  )}
                                />
                              </CartaInclinable>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}
