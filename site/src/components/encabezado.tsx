"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { DESCARGA_URL } from "@/lib/datos";
import { pausarScroll } from "@/lib/scroll";

const ENLACES = [
  { href: "/#como-se-juega", texto: "Cómo se juega" },
  { href: "/#tropas", texto: "Tropas" },
  { href: "/#ardides", texto: "Ardides" },
  { href: "/#escenarios", texto: "Escenarios" },
  { href: "/#tu-huevo", texto: "Tu huevo" },
  { href: "/#comunidad", texto: "Comunidad" },
];

export function Encabezado() {
  const [conFondo, setConFondo] = useState(false);
  // En el inicio la portada ya muestra el logo grande; el chico aparece al bajar.
  const enInicio = usePathname() === "/";

  useEffect(() => {
    const revisar = () => setConFondo(window.scrollY > 24);
    revisar();
    window.addEventListener("scroll", revisar, { passive: true });
    return () => window.removeEventListener("scroll", revisar);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow,border-color] duration-200 ease-[var(--ease-out)]",
        conFondo
          ? "border-acento/30 bg-hondo shadow-[0_6px_24px_rgb(0_0_0/45%)]"
          : "border-transparent bg-transparent",
      )}
    >
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20">
        <Link
          href="/"
          className={cn(
            "rounded-lg transition-opacity duration-200 ease-[var(--ease-out)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-acento",
            !conFondo && enInicio && "opacity-0 focus-visible:opacity-100",
          )}
        >
          <Image src="/images/logo.webp" alt="Eggodia, ir al inicio" width={960} height={434} loading="eager" sizes="106px" className="h-10 w-auto lg:h-12" />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {ENLACES.map((e) => (
            <li key={e.href}>
              <a
                href={e.href}
                className="rounded-lg px-3 py-2 text-fluid-sm font-medium text-cascaron/85 transition-colors duration-150 hover:text-acento focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-acento"
              >
                {e.texto}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a href={DESCARGA_URL} className="boton-juego !min-h-11 !px-4 !py-2 text-fluid-sm">
            Descargar
          </a>
        </div>

        {/* Con el menú abierto, la página de atrás no se desplaza */}
        <Sheet onOpenChange={pausarScroll}>
          <SheetTrigger
            aria-label="Abrir menú"
            className="inline-flex size-11 items-center justify-center rounded-xl border-2 border-cascaron/25 text-cascaron transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97] lg:hidden"
          >
            <Menu className="size-6" aria-hidden="true" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[82%] border-l-acento/40 bg-hondo px-6 pt-16 duration-300 ease-[var(--ease-drawer)]">
            <SheetTitle className="sr-only">Menú</SheetTitle>
            <ul className="flex flex-col gap-1">
              {ENLACES.map((e) => (
                <li key={e.href}>
                  <SheetClose asChild>
                    <a href={e.href} className="block rounded-xl px-3 py-3 font-heading text-fluid-xl text-cascaron transition-[transform,background-color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] active:bg-acento-suave">
                      {e.texto}
                    </a>
                  </SheetClose>
                </li>
              ))}
            </ul>
            <SheetClose asChild>
              <a href={DESCARGA_URL} className="boton-juego mt-6 text-fluid-base">
                Próximamente en Google&nbsp;Play
              </a>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
