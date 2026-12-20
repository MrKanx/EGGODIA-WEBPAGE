import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Grieta } from "@/components/grieta";
import { PREGUNTAS } from "@/lib/seo";

// Mismas preguntas que el FAQPage del JSON-LD (src/lib/seo.ts): Google exige que se vean en la página.
// <details> deja las respuestas en el HTML aunque estén cerradas, así las leen buscadores e IAs.
export function Preguntas() {
  return (
    <section
      id="preguntas"
      aria-labelledby="titulo-preguntas"
      data-mundo="papel"
      className="mundo bg-hondo py-24 [--halo-x:75%] [--halo-y:30%] lg:py-32"
    >
      <Grieta />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <div data-revela className="marca-mundo" aria-hidden="true" />
          <h2 id="titulo-preguntas" data-revela className="titulo-contorno text-fluid-3xl font-bold leading-none">
            Preguntas sobre Eggodia
          </h2>
          <p data-revela className="mt-5 max-w-md text-fluid-lg text-muted-foreground">
            Lo que más nos preguntan antes de la primera partida.
          </p>
          <Link
            href="/guia"
            data-revela
            className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-acento underline-offset-4 transition-colors duration-150 ease-[var(--ease-out)] hover:underline"
          >
            Guía completa: reglas, tropas y ardides
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="divide-y divide-cascaron/10 border-y border-cascaron/10">
          {PREGUNTAS.map((p, i) => (
            <details key={p.pregunta} className="group" open={i === 0}>
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-fluid-lg font-bold text-cascaron">{p.pregunta}</h3>
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-acento transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-180"
                />
              </summary>
              <p className="max-w-2xl pb-6 text-fluid-base text-muted-foreground">{p.respuesta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
