import { Download } from "lucide-react";
import { DESCARGA_URL } from "@/lib/datos";
import { cn } from "@/lib/utils";

/** Botón principal de descarga: lleva a la página de descargas del juego (no a la tienda: el juego todavía no está en
 *  producción en Google Play, por eso dice "Próximamente"). */
export function BotonPlay({ className, grande = false }: { className?: string; grande?: boolean }) {
  return (
    <a href={DESCARGA_URL} className={cn("boton-juego", grande ? "text-fluid-lg" : "text-fluid-base", className)}>
      <Download className="size-5 shrink-0" aria-hidden="true" />
      <span className="flex flex-col items-start leading-tight">
        {/* "Google Play" no se separa en dos líneas en el celular */}
        <span>Próximamente en Google&nbsp;Play</span>
        <span className="text-xs font-medium opacity-80">Android 7 o superior</span>
      </span>
    </a>
  );
}
