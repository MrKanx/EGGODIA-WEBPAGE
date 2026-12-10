import type { Metadata } from "next";
import Link from "next/link";
import { PaginaLegal } from "@/components/pagina-legal";
import { CORREO } from "@/lib/datos";

export const metadata: Metadata = {
  title: "Borrar tu cuenta",
  description: "Cómo borrar tu cuenta de Eggodia y todos sus datos, desde el juego o por correo.",
  alternates: { canonical: "/borrar-cuenta" },
};

const asunto = encodeURIComponent("Borrar mi cuenta de Eggodia");
const cuerpo = encodeURIComponent("Hola, quiero borrar mi cuenta de Eggodia.\n\nMi nombre de jugador es: ");

// Al día con las páginas del servidor del 10 de diciembre de 2026 (Backend/Eggodia/Controllers/WebController.cs:
// /borrar-cuenta y /recuperar, el código por correo de "¿Olvidaste tu contraseña?").
export default function BorrarCuenta() {
  return (
    <PaginaLegal titulo="Borrar tu cuenta de Eggodia" fecha={false}>
      <p>
        Puedes borrar tu cuenta cuando quieras. Se borra con todo lo suyo: compras, skins, amigos, monedas, partidas y registros.{" "}
        <strong>No se puede deshacer.</strong> Lo que queda está explicado en la{" "}
        <Link href="/privacidad">política de privacidad</Link>.
      </p>

      <h2>Desde el juego</h2>
      <ul>
        <li>Abre Eggodia y entra con tu cuenta.</li>
        <li>
          Ve a <strong>Ajustes</strong> y toca <strong>Mi cuenta</strong>.
        </li>
        <li>
          Abajo está <strong>Borrar mi cuenta</strong>. Te va a pedir tu contraseña para confirmar que eres tú.
        </li>
      </ul>

      <h2>Sin el juego, por correo</h2>
      <p>
        Escríbenos a <a href={`mailto:${CORREO}?subject=${asunto}&body=${cuerpo}`}>{CORREO}</a>{" "}
        <strong>desde el correo de tu cuenta</strong>, con tu nombre de jugador. Borramos la cuenta y te avisamos cuando esté
        hecho.
      </p>
      <p>Por tu seguridad, nunca te vamos a pedir tu contraseña.</p>

      <h2>¿Olvidaste tu contraseña?</h2>
      <p>
        En el juego, en <strong>Iniciar sesión</strong>, toca <strong>¿Olvidaste tu contraseña?</strong> y escribe el correo de tu
        cuenta: te llega un código de 6 números para ponerle una contraseña nueva. El código vence en 15 minutos. Si no lo ves,
        revisa la carpeta de spam. Con la contraseña nueva ya puedes borrar tu cuenta desde el juego.
      </p>
      <p>
        ¿No tienes acceso a ese correo? Escríbenos a <a href={`mailto:${CORREO}`}>{CORREO}</a>, con el nombre de tu jugador.
      </p>
    </PaginaLegal>
  );
}
