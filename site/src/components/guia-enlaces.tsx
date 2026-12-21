import Link from "next/link";
import { GUIA_PAGINAS, type RutaGuia } from "@/lib/guia";

/** Enlaces a las otras páginas de la guía, al final de cada una: así Google y las IAs encuentran todas. */
export function GuiaEnlaces({ actual }: { actual: RutaGuia }) {
  return (
    <nav aria-label="Más de la guía" className="mt-12">
      <h2>Más de la guía</h2>
      <ul>
        {GUIA_PAGINAS.filter((p) => p.ruta !== actual).map((p) => (
          <li key={p.ruta}>
            <Link href={p.ruta}>{p.titulo}</Link>
          </li>
        ))}
        <li>
          <Link href="/#preguntas">Preguntas frecuentes sobre Eggodia</Link>
        </li>
      </ul>
    </nav>
  );
}

/** El JSON-LD de una página, con "<" escapado para que no cierre el script. */
export function JsonLd({ datos }: { datos: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }} />
  );
}
