"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, CONDICIONES } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const VIDA_INICIAL = 2000;

// Valores de Frontend/reglas/Huevo.cs: una tropa que cae le cuesta al huevo su vida máxima,
// salvo los colosos, que tienen castigo fijo.
const CASTIGOS = [
  { que: "Cae tu Peón", cuanto: 150 },
  { que: "Cae tu Torre", cuanto: 500 },
  { que: "Cae tu Tanque", cuanto: 500 },
  { que: "Cae Paperex", cuanto: 550 },
  { que: "Dejas un carril vacío al pasar el turno", cuanto: 150 },
];

const vidaTras = (n: number) => VIDA_INICIAL - CASTIGOS.slice(0, n).reduce((s, c) => s + c.cuanto, 0);

/**
 * Explicación con scroll: cada castigo que pasa por el centro de la pantalla le baja la vida al huevo.
 * Es movimiento que explica una regla del juego, no decoración.
 */
export function TablaCastigos() {
  const raiz = useRef<HTMLDivElement>(null);
  const numero = useRef<HTMLSpanElement>(null);
  const barra = useRef<HTMLSpanElement>(null);
  const [pasados, setPasados] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(CONDICIONES, (ctx) => {
        const { reducido } = ctx.conditions as { reducido: boolean };
        const vida = { valor: VIDA_INICIAL };

        const irA = (n: number) => {
          if (ctx.isReverted) return;
          setPasados(n);
          const destino = vidaTras(n);
          if (reducido) {
            vida.valor = destino;
            if (numero.current) numero.current.textContent = String(destino);
            if (barra.current) gsap.set(barra.current, { scaleX: destino / VIDA_INICIAL });
            return;
          }
          gsap.to(vida, {
            valor: destino,
            duration: 0.45,
            ease: "salida",
            overwrite: true,
            onUpdate: () => {
              if (numero.current) numero.current.textContent = String(Math.round(vida.valor));
            },
          });
          // La barra solo escala en X (transform): nada de animar el ancho.
          if (barra.current) {
            gsap.to(barra.current, {
              scaleX: destino / VIDA_INICIAL,
              duration: 0.45,
              ease: "salida",
              overwrite: true,
            });
          }
        };

        gsap.utils.toArray<HTMLElement>("[data-castigo]").forEach((fila, i) => {
          ScrollTrigger.create({
            trigger: fila,
            start: "top 62%",
            onEnter: () => ctx.add(() => irA(i + 1)),
            onLeaveBack: () => ctx.add(() => irA(i)),
          });
        });

        return () => {
          if (numero.current) numero.current.textContent = String(VIDA_INICIAL);
        };
      });
    },
    { scope: raiz },
  );

  const vidaActual = vidaTras(pasados);
  const critica = vidaActual <= 300;

  return (
    <div ref={raiz} className="mt-12">
      {/* En celular la barra se queda pegada arriba mientras se recorre la tabla */}
      <div className="sticky top-[calc(4rem+env(safe-area-inset-top))] z-10 -mx-4 flex items-center gap-4 bg-carbon/95 px-4 py-2 backdrop-blur-sm sm:static sm:mx-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
        <Image src="/images/ui/huevo-roto.webp" alt="" width={396} height={279} sizes="112px" className="h-auto w-20 shrink-0 sm:w-28" />
        <div className="min-w-0 flex-1">
          <h3 className="font-heading text-fluid-xl font-bold text-cascaron">Lo que le duele a tu huevo</h3>
          {/* Barra de vida del huevo, como la del juego */}
          <div className="mt-2 flex items-center gap-3">
            <span
              className="barra-vida h-7 flex-1"
              role="meter"
              aria-label="Vida del huevo"
              aria-valuemin={0}
              aria-valuemax={VIDA_INICIAL}
              aria-valuenow={vidaActual}
            >
              <span className="barra-vida-pista">
                <span ref={barra} data-critica={critica} className="barra-vida-relleno" />
              </span>
            </span>
            <span className="w-14 text-right font-heading text-fluid-lg font-bold tabular-nums text-cascaron">
              <span ref={numero}>{VIDA_INICIAL}</span>
            </span>
          </div>
        </div>
      </div>

      <dl className="mt-4 divide-y-2 divide-dashed divide-cascaron/15 border-y-2 border-dashed border-cascaron/15">
        {CASTIGOS.map((c, i) => (
          <div
            key={c.que}
            data-castigo
            className={cn(
              "flex items-baseline justify-between gap-4 py-2.5 transition-opacity duration-200",
              i < pasados ? "opacity-100" : "opacity-75",
            )}
          >
            <dt className="text-fluid-base text-cascaron/90">{c.que}</dt>
            <dd className="font-heading text-fluid-lg font-bold tabular-nums text-acento">−{c.cuanto}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-fluid-sm text-muted-foreground">
        Si te pasa todo eso en una partida, a tu huevo le quedan 150. Un golpe más y se rompe.
      </p>
    </div>
  );
}
