import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Encabezado } from "@/components/encabezado";
import { Pie } from "@/components/pie";

/** La misma fecha que las páginas del servidor del juego (FECHA en Backend/Eggodia/Controllers/WebController.cs). */
export const FECHA_LEGAL = "10 de diciembre de 2026";

/** Envoltura de las páginas legales: mismo encabezado y pie que el inicio, texto cómodo de leer. */
export function PaginaLegal({ titulo, fecha = true, children }: { titulo: string; fecha?: boolean; children: ReactNode }) {
  return (
    <>
      <Encabezado />
      <main id="contenido" className="mundo bg-carbon pb-24 pt-28 [--halo-x:80%] [--halo-y:8%] lg:pt-36">
        <article className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-fluid-sm font-medium text-acento underline-offset-4 transition-colors duration-150 hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Volver al inicio
          </Link>
          <h1 className="titulo-contorno mt-4 text-fluid-3xl font-bold leading-tight">{titulo}</h1>
          {fecha && <p className="mt-2 text-fluid-sm text-muted-foreground">Actualizada el {FECHA_LEGAL}.</p>}
          <div className="legal mt-10">{children}</div>
        </article>
      </main>
      <Pie />
    </>
  );
}
