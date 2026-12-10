import type { Metadata } from "next";
import Link from "next/link";
import { PaginaLegal } from "@/components/pagina-legal";
import { CORREO } from "@/lib/datos";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Qué datos guarda Eggodia, para qué los usa y cómo puedes borrarlos.",
  alternates: { canonical: "/privacidad" },
};

const Correo = () => <a href={`mailto:${CORREO}`}>{CORREO}</a>;

// Texto tomado de las páginas del servidor (Backend/Eggodia/Controllers/WebController.cs), al día con las del
// 10 de diciembre de 2026. Si cambia lo que se guarda o se borra, actualizar los dos lugares y la fecha (FECHA_LEGAL).
export default function Privacidad() {
  return (
    <PaginaLegal titulo="Política de privacidad">
      <p>
        Esta política explica qué datos guarda Eggodia, para qué y cómo puedes borrarlos. El responsable es el equipo de Eggodia
        (contacto:{" "}
        <Correo />
        ).
      </p>

      <h2>Qué datos guardamos</h2>
      <ul>
        <li>
          <strong>Tu cuenta:</strong> tu nombre de jugador, tu correo y tu contraseña, guardada de forma que nadie la puede leer
          (bcrypt); cuándo creaste la cuenta, la última vez que entraste y la versión del juego que usas.
        </li>
        <li>
          <strong>Tu progreso:</strong> las monedas del juego, lo que compraste con ellas, tus huevos, skins y tronos, tu mazo, tus
          estadísticas y tu lugar en el ranking, tus amigos, los jugadores que bloqueaste, las denuncias que hiciste, la ruleta
          diaria y los anuncios que elegiste ver (cuándo y para qué premio). En Eggodia no se paga con dinero real.
        </li>
        <li>
          <strong>Tus partidas:</strong> el resultado y el premio de cada una. En línea, las jugadas que pasan por el servidor para
          llegar a tu rival. De cada partida, un registro (la semilla, el tablero a lo largo de la partida y los golpes) para
          comprobar que nadie hizo trampa.
        </li>
        <li>
          <strong>Errores:</strong> si el juego falla, manda un reporte con la versión, el tipo de aparato y el mensaje del error,
          unido a tu cuenta si tienes una, para poder arreglarlo.
        </li>
      </ul>
      <p>
        Tu dirección IP la usa el servidor en el momento para frenar abusos (por ejemplo, demasiados intentos de entrar), pero no
        se guarda en tu cuenta. En tu celular quedan tus ajustes, las guías que ya viste y una copia de lo de tu cuenta.
      </p>
      <p>
        <strong>Sin cuenta</strong> (como invitado o sin internet) solo se juega contra el bot, sin premios, y no se guarda nada a tu
        nombre: lo único que puede llegar al servidor es el reporte de un error si el juego falla (sin ninguna cuenta).
      </p>

      <h2>Para qué los usamos</h2>
      <ul>
        <li>
          Para que funcionen el juego, tu cuenta, las partidas en línea, los amigos y el ranking. Los demás jugadores ven tu nombre,
          tus estadísticas, tus favoritos y lo que tienes equipado; nunca tu correo.
        </li>
        <li>Para evitar trampas y abusos: revisar las partidas, avisar de cosas raras y suspender cuentas que hacen trampa.</li>
        <li>Para arreglar errores.</li>
        <li>
          Para mandarte a tu correo el código que pides con <strong>¿Olvidaste tu contraseña?</strong>. Solo ese correo, y solo
          cuando lo pides.
        </li>
      </ul>
      <p>
        No vendemos tus datos. Tus datos se guardan en el servidor del juego y no se comparten con nadie más, salvo que la ley lo
        exija (los anuncios se explican abajo). Para mandar el correo con el código, tu correo y ese código pasan por el servicio
        de envío de correos que usamos, que no los usa para nada más.
      </p>

      <h2>Anuncios</h2>
      <p>
        Eggodia solo muestra un anuncio cuando tú lo eliges a cambio de un premio del juego (un giro de la ruleta, duplicar las
        monedas de una partida o el regalo diario). Nunca aparecen solos ni en medio de una partida, y no hace falta verlos para
        jugar.
      </p>
      <p>
        Los anuncios los sirve <strong>Google AdMob</strong>, junto con otras redes de anuncios que trabajan con AdMob. Para
        mostrarlos y medirlos, ellos reciben de tu celular el <strong>ID de publicidad</strong> de Android, tu dirección IP y datos
        del aparato (modelo, sistema, idioma), según la{" "}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
          política de Google
        </a>
        . Nosotros no les damos tu nombre ni tu correo: solo el número de tu cuenta, para que Google nos confirme que el anuncio
        se vio y te demos el premio.
      </p>
      <p>
        Puedes reiniciar o borrar tu ID de publicidad, o pedir que no te muestren anuncios personalizados, en los ajustes de
        Android (Google → Anuncios). Si estás en el Espacio Económico Europeo, el Reino Unido o Suiza, el juego te pregunta antes
        si aceptas anuncios personalizados.
      </p>

      <h2>Cuánto tiempo</h2>
      <p>
        Lo de tu cuenta, mientras la tengas. Los registros de las partidas se borran solos a los 30 días. Los códigos para cambiar
        la contraseña vencen a los 15 minutos y se borran al día siguiente.
      </p>

      <h2>Cómo borrar tu cuenta</h2>
      <p>
        Desde el juego, o siguiendo <Link href="/borrar-cuenta">estos pasos</Link>. Se borra tu cuenta con todo lo suyo: compras,
        skins, amigos, bloqueos y denuncias, monedas y su historial, partidas, registros, anuncios vistos, reportes de errores,
        avisos, sesiones y códigos para cambiar la contraseña. Solo quedan, sin tu nombre ni tu correo: las partidas en línea que ya terminaron (también son de tu
        rival) y el uso de un código promocional que canjeaste (para que no se pueda volver a usar).
      </p>

      <h2>Seguridad</h2>
      <p>
        El juego habla con el servidor por una conexión cifrada (https). Las contraseñas y las sesiones se guardan de forma que no
        se pueden leer.
      </p>

      <h2>Menores de edad</h2>
      <p>
        Eggodia no está dirigido a menores de 13 años. Si eres menor de edad, crea tu cuenta y juega con permiso de tu madre, padre
        o tutor. Si crees que un menor de 13 años nos dio sus datos sin ese permiso, escríbenos y borramos su cuenta.
      </p>

      <h2>Cambios</h2>
      <p>Si esta política cambia, lo vas a ver aquí con su fecha y, si el cambio es importante, también en el juego.</p>

      <h2>Contacto</h2>
      <p>
        Por cualquier duda sobre tus datos: <Correo />.
      </p>
    </PaginaLegal>
  );
}
