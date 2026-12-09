"use client";

import { useRef, type ReactNode, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

/**
 * Inclina su contenido hacia el puntero, como una carta en la mano.
 * Solo con mouse (en táctil no hay hover que seguir). Escribe el transform
 * directo en el elemento para no volver a renderizar React en cada movimiento.
 */
export function CartaInclinable({ children, className, fuerza = 10 }: { children: ReactNode; className?: string; fuerza?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const mover = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--ry", `${px * fuerza}deg`);
    ref.current.style.setProperty("--rx", `${-py * fuerza}deg`);
  };

  const soltar = () => {
    ref.current?.style.setProperty("--ry", "0deg");
    ref.current?.style.setProperty("--rx", "0deg");
  };

  return (
    <div ref={ref} onPointerMove={mover} onPointerLeave={soltar} onPointerCancel={soltar} className={cn("carta-3d", className)}>
      {children}
    </div>
  );
}
