import type { Metadata } from "next";
import Link from "next/link";
import { GuiaEnlaces, JsonLd } from "@/components/guia-enlaces";
import { PaginaLegal } from "@/components/pagina-legal";
import { ARDIDES, type Ardid } from "@/lib/datos";
import { ENERGIA_POR_TURNO, datosGuia, paginaGuia } from "@/lib/guia";

const RUTA = "/guia/ardides";
const PAGINA = paginaGuia(RUTA);

export const metadata: Metadata = {
  title: { absolute: PAGINA.titulo },
  description: PAGINA.descripcion,
  alternates: { canonical: RUTA },
};

// Qué ardid va contra el rival y cuál ayuda a lo tuyo, según su texto en datos.ts.
const CONTRA_EL_RIVAL = ["nuclear", "terremoto", "veneno", "robo", "bloqueo", "debil", "desprotegido"];
const de = (ids: string[], dentro: boolean) => ARDIDES.filter((a) => ids.includes(a.id) === dentro);

function TablaArdides({ ardides }: { ardides: Ardid[] }) {
  return (
    <div className="tabla-guia">
      <table>
        <thead>
          <tr>
            <th scope="col">Ardid</th>
            <th scope="col">Energía</th>
            <th scope="col">Qué hace</th>
          </tr>
        </thead>
        <tbody>
          {ardides.map((a) => (
            <tr key={a.id} id={a.id}>
              <th scope="row">{a.nombre}</th>
              <td>{a.costo}</td>
              <td>{a.efecto}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Ardides() {
  const caros = ARDIDES.filter((a) => a.costo === 2).map((a) => a.nombre);
  return (
    <PaginaLegal titulo={PAGINA.titulo} fecha={false}>
      <JsonLd datos={datosGuia(RUTA)} />
      <p>
        Los <strong>ardides</strong> son las cartas de hechizo de Eggodia: cartas de apoyo que cuestan energía. En la tienda del juego están como &quot;Ardides y hechizos&quot;. Hay <strong>{ARDIDES.length}</strong>:
        unos castigan a las tropas del rival y otros ayudan a las tuyas.
      </p>

      <h2>Reglas de los ardides</h2>
      <ul>
        <li>
          Tu mazo lleva <strong>hasta 6 ardides</strong>, y como máximo 2 de los que cuestan 2 de energía (
          {caros.join(", ")}).
        </li>
        <li>
          Cada turno tienes {ENERGIA_POR_TURNO} de energía para atacar, defender y usar ardides, y puedes usar{" "}
          <strong>un solo ardid por turno</strong>.
        </li>
        <li>Se consiguen en la tienda con monedas del juego o jugando; los bloqueados se ven en gris al armar el mazo.</li>
      </ul>

      <h2>Ardides contra el rival</h2>
      <TablaArdides ardides={de(CONTRA_EL_RIVAL, true)} />

      <h2>Ardides para tus tropas</h2>
      <TablaArdides ardides={de(CONTRA_EL_RIVAL, false)} />

      <h2>¿Cuáles son los mejores ardides?</h2>
      <ul>
        <li>
          <strong>Para dañar a todo el campo rival:</strong> Nuclear (300 a cada tropa, pero tarda 20 segundos y no pasa
          el muro del Gólem ni la defensa del Calamar) y Terremoto (75 a todas y les tumba la defensa).
        </li>
        <li>
          <strong>Para que no pierdas una tropa clave:</strong> Milagro (vuelve con 100 de vida y 50 de escudo cuando
          cae), Curación (hasta 200 de vida) y Escudo.
        </li>
        <li>
          <strong>Para mejorar una tropa para siempre:</strong> Encebollado (+50 de ataque, +50 de escudo y +100 de
          vida). Fuerza da +100 de ataque, pero solo por 2 turnos.
        </li>
        <li>
          <strong>Para frenar a una tropa rival:</strong> Bloqueo (no actúa en el próximo turno de su dueño), Débil (−100
          de ataque para siempre) y Desprotegido (le quita escudo).
        </li>
        <li>
          Escudo y Desprotegido trabajan con el escudo máximo: Paperex y el Tanque no tienen escudo, así que con ellos no
          sirven.
        </li>
      </ul>
      <p>
        Para elegir las tropas que acompañan a tus ardides, mira <Link href="/guia/mejor-tropa">cuál es la mejor tropa
        de Eggodia</Link> y <Link href="/guia/tropas">la lista de las tropas</Link>.
      </p>

      <GuiaEnlaces actual={RUTA} />
    </PaginaLegal>
  );
}
