import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { CORREO, INSTAGRAM_URL } from "@/lib/datos";

function IconoInstagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" />
    </svg>
  );
}

export function Pie() {
  return (
    <footer className="border-t border-cascaron/10 bg-hondo">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Image src="/images/logo.webp" alt="Eggodia" width={960} height={434} sizes="106px" className="h-12 w-auto" />
          <p className="mt-4 max-w-xs text-fluid-sm text-muted-foreground">
            Cada turno tienes 3 de energía para jugar tropas y ardides. Defiende tu huevo y rompe el del rival.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-fluid-lg font-bold text-cascaron">Síguenos y escríbenos</h2>
          <ul className="mt-4 space-y-1">
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-cascaron/85 transition-colors duration-150 ease-[var(--ease-out)] hover:text-acento"
              >
                <IconoInstagram className="size-5" />
                @eggodia_ec
              </a>
            </li>
            <li>
              <a href={`mailto:${CORREO}`} className="inline-flex min-h-11 items-center gap-2 text-cascaron/85 transition-colors duration-150 ease-[var(--ease-out)] hover:text-acento">
                <Mail className="size-5" aria-hidden="true" />
                {CORREO}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-fluid-lg font-bold text-cascaron">Legal</h2>
          <ul className="mt-4 space-y-1">
            {[
              { href: "/privacidad", texto: "Política de privacidad" },
              { href: "/terminos", texto: "Términos de uso" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center text-cascaron/85 transition-colors duration-150 ease-[var(--ease-out)] hover:text-acento">
                  {l.texto}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-cascaron/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-fluid-sm text-muted-foreground sm:px-6">
          © 2026 Eggodia. El juego, su arte y sus personajes son del equipo de Eggodia.
        </p>
      </div>
    </footer>
  );
}
