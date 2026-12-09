"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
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
 * Un momento grabado del juego, en bucle y sin sonido (public/videos/<nombre>.webm y .mp4, póster <nombre>.webp).
 * - No baja nada hasta acercarse a la pantalla: antes solo hay el póster con carga diferida.
 * - Se reproduce cuando está a la vista y se pausa al salir.
 * - Con movimiento reducido no arranca solo: queda el póster y un botón grande para reproducir.
 * - Siempre hay un botón para pausarlo (es movimiento que dura más de 5 segundos).
 */
export function VideoJuego({ nombre, etiqueta, className }: { nombre: string; etiqueta: string; className?: string }) {
  const caja = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const pausadoAMano = useRef(false);
  const [cerca, setCerca] = useState(false);
  const [andando, setAndando] = useState(false);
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

  // Play al entrar en vista, pausa al salir.
  useEffect(() => {
    const el = caja.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
        const v = video.current;
        if (!v) return;
        if (!e.isIntersecting) v.pause();
        else if (!leerReducido() && !pausadoAMano.current) v.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Recién montado: si ya está a la vista, arranca.
  useEffect(() => {
    const v = video.current;
    if (!cerca || !v || reducido || pausadoAMano.current || !visible.current) return;
    v.play().catch(() => {});
  }, [cerca, reducido]);

  // Si el usuario activa movimiento reducido con el video andando, se detiene.
  useEffect(() => {
    if (reducido) video.current?.pause();
  }, [reducido]);

  const alternar = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      pausadoAMano.current = false;
      v.play().catch(() => {});
    } else {
      pausadoAMano.current = true;
      v.pause();
    }
  };

  const grande = reducido && !andando;

  return (
    <div ref={caja} className={cn("video-juego absolute inset-0", className)}>
      <Image src={poster} alt="" fill unoptimized sizes="100vw" className="object-cover" />
      {cerca && (
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          poster={poster}
          aria-label={etiqueta}
          onPlay={() => setAndando(true)}
          onPause={() => setAndando(false)}
          className="absolute inset-0 size-full object-cover"
        >
          <source src={`/videos/${nombre}.webm`} type="video/webm" />
          <source src={`/videos/${nombre}.mp4`} type="video/mp4" />
        </video>
      )}
      <button
        type="button"
        onClick={alternar}
        disabled={!cerca}
        data-grande={grande}
        aria-label={`${andando ? "Pausar" : "Reproducir"} video: ${etiqueta}`}
        className="boton-video"
      >
        {andando ? (
          <Pause className="size-5 fill-current" aria-hidden="true" />
        ) : (
          <Play className={cn("translate-x-[2px] fill-current", grande ? "size-8" : "size-5")} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
