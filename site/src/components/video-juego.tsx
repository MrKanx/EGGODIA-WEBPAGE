"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const CONSULTA_REDUCIDO = "(prefers-reduced-motion: reduce)";

function suscribirReducido(avisar: () => void) {
  const mq = window.matchMedia(CONSULTA_REDUCIDO);
  mq.addEventListener("change", avisar);
  return () => mq.removeEventListener("change", avisar);
}
const leerReducido = () => window.matchMedia(CONSULTA_REDUCIDO).matches;

/** Celular acostado con bisel oscuro: la pantalla mide lo mismo que las grabaciones del juego (1650×738). */
export function Telefono({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("telefono", className)}>
      <div className="telefono-pantalla">{children}</div>
    </div>
  );
}

/**
 * Un momento grabado del juego que se ve como un GIF: en bucle, sin sonido, sin controles ni botón de pausa
 * (lo pidió el usuario el 2026-12-20). Archivos: public/videos/<nombre>.webm y .mp4, póster <nombre>.webp.
 * - No baja nada hasta acercarse a la pantalla: antes solo hay el póster con carga diferida.
 * - Corre mientras está a la vista; fuera de ella se detiene solo para no gastar batería, y vuelve al regresar.
 * - Con movimiento reducido no arranca: queda el póster quieto.
 */
export function VideoJuego({ nombre, etiqueta, className }: { nombre: string; etiqueta: string; className?: string }) {
  const caja = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const [cerca, setCerca] = useState(false);
  const reducido = useSyncExternalStore(suscribirReducido, leerReducido, () => false);
  const poster = `/videos/${nombre}.webp`;

  // Monta el <video> solo cuando falta poco para verlo.
  useEffect(() => {
    const el = caja.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          setCerca(true);
          obs.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Corre a la vista, se detiene fuera; también al volver a la pestaña.
  useEffect(() => {
    const el = caja.current;
    if (!el) return;
    const correr = () => {
      const v = video.current;
      if (!v) return;
      if (visible.current && !leerReducido() && !document.hidden) v.play().catch(() => {});
      else v.pause();
    };
    const obs = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
        correr();
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    document.addEventListener("visibilitychange", correr);
    return () => {
      obs.disconnect();
      document.removeEventListener("visibilitychange", correr);
    };
  }, []);

  // Recién montado, o si cambia la preferencia de movimiento.
  useEffect(() => {
    const v = video.current;
    if (!cerca || !v) return;
    if (reducido) v.pause();
    else if (visible.current) v.play().catch(() => {});
  }, [cerca, reducido]);

  return (
    <div ref={caja} className={cn("video-juego absolute inset-0", className)}>
      <Image src={poster} alt="" fill unoptimized sizes="100vw" className="object-cover" />
      {cerca && (
        <video
          ref={video}
          muted
          loop
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nodownload nofullscreen noremoteplayback noplaybackrate"
          preload="none"
          poster={poster}
          tabIndex={-1}
          aria-label={etiqueta}
          className="absolute inset-0 size-full object-cover"
        >
          <source src={`/videos/${nombre}.webm`} type="video/webm" />
          <source src={`/videos/${nombre}.mp4`} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
