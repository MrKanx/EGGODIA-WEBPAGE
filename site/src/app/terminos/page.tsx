import type { Metadata } from "next";
import { PaginaLegal } from "@/components/pagina-legal";
import { CORREO } from "@/lib/datos";

export const metadata: Metadata = {
  title: "Términos de uso",
  description: "Las reglas para jugar Eggodia: tu cuenta, las monedas del juego y el juego limpio.",
  alternates: { canonical: "/terminos" },
};

// Texto tomado de las páginas del servidor (Backend/Eggodia/Controllers/WebController.cs), al día con las del
// 10 de diciembre de 2026.
export default function Terminos() {
  return (
    <PaginaLegal titulo="Términos de uso">
      <p>Al jugar Eggodia aceptas estas reglas. Si no estás de acuerdo, no uses el juego.</p>

      <h2>Tu cuenta</h2>
      <ul>
        <li>La cuenta es personal: no la vendas, no la prestes ni la compartas. Cuida tu contraseña.</li>
        <li>Tu nombre de jugador no puede ser ofensivo ni hacerse pasar por otra persona o por el equipo del juego.</li>
      </ul>

      <h2>Monedas y objetos del juego</h2>
      <p>
        Las monedas, cartas, huevos, skins y demás objetos solo existen dentro del juego: no son dinero, no tienen valor fuera de
        él y no se pueden vender, comprar ni cambiar por dinero ni por nada fuera del juego.
      </p>

      <h2>Juego limpio</h2>
      <p>No está permitido:</p>
      <ul>
        <li>usar copias modificadas del juego, programas que cambien el juego o jueguen solos, ni engañar al servidor;</li>
        <li>montar servidores propios del juego ni repartir copias del juego, modificadas o no;</li>
        <li>aprovechar errores para sacar ventaja (si encuentras uno, avísanos);</li>
        <li>molestar, insultar o hacer trampa contra otros jugadores.</li>
      </ul>
      <p>
        El servidor revisa las partidas. Una cuenta que hace trampa puede perder lo que ganó así, quedar fuera del ranking o ser
        suspendida.
      </p>

      <h2>El juego</h2>
      <p>
        Eggodia, su código, su arte, su música y sus nombres son de sus autores. El juego se ofrece tal como está: puede cambiar,
        tener errores o dejar de funcionar por un tiempo. Haremos lo posible por cuidar tu progreso.
      </p>

      <h2>Cambios</h2>
      <p>Si estos términos cambian, lo vas a ver aquí con su fecha.</p>

      <h2>Contacto</h2>
      <p>
        <a href={`mailto:${CORREO}`}>{CORREO}</a>
      </p>
    </PaginaLegal>
  );
}
