import type { Metadata } from "next";
import Link from "next/link";
import { GuiaEnlaces, JsonLd } from "@/components/guia-enlaces";
import { PaginaLegal } from "@/components/pagina-legal";
import { MUNDOS, type TipoTropa } from "@/lib/datos";
import { CASTIGOS_FIJOS, TODAS_LAS_TROPAS, datosGuia, desbloqueoTexto, paginaGuia } from "@/lib/guia";

const RUTA = "/guia/tropas";
const PAGINA = paginaGuia(RUTA);

export const metadata: Metadata = {
  title: { absolute: PAGINA.titulo },
  description: PAGINA.descripcion,
  alternates: { canonical: RUTA },
};

const TIPOS: { tipo: TipoTropa; rol: string }[] = [
  { tipo: "Táctico", rol: "apoyan y sorprenden: curan, convierten al rival, saltan a otro carril o atacan dos a la vez" },
  { tipo: "Asesino", rol: "hacen el daño: golpes fuertes, a distancia o que crecen con el tiempo" },
  { tipo: "Coloso", rol: "aguantan: mucha vida o mucho escudo, y algunos protegen a sus aliados" },
];

export default function Tropas() {
  return (
    <PaginaLegal titulo={PAGINA.titulo} fecha={false}>
      <JsonLd datos={datosGuia(RUTA)} />
      <p>
        Eggodia tiene <strong>{TODAS_LAS_TROPAS.length} tropas</strong> de cinco mundos:{" "}
        {MUNDOS.map((m) => `${m.nombre} (${m.tropas.length})`).join(", ")}. Cada tropa tiene ataque, escudo y vida, y una
        habilidad que se activa cuando sobrevive unos turnos en el campo. Poner una tropa es gratis: lo que gasta energía
        es atacar, defender y usar ardides.
      </p>
      <p>
        Tu mazo lleva 8 tropas: 3 Tácticos, 3 Asesinos y 2 Colosos. Si quieres saber cuál elegir, mira{" "}
        <Link href="/guia/mejor-tropa">cuál es la mejor tropa de Eggodia</Link>.
      </p>

      <h2>Las tropas por tipo</h2>
      <ul>
        {TIPOS.map(({ tipo, rol }) => (
          <li key={tipo}>
            <strong>{tipo}</strong> ({rol}):{" "}
            {TODAS_LAS_TROPAS.filter((t) => t.tipo === tipo)
              .map((t) => t.nombre)
              .join(", ")}
            .
          </li>
        ))}
      </ul>

      <h2>Las {TODAS_LAS_TROPAS.length} tropas, mundo por mundo</h2>
      <p>
        La columna Habilidad dice qué hace y en cuántos turnos está lista. &quot;Pasiva&quot; es que funciona sola, sin
        activarla.
      </p>
      {MUNDOS.map((m) => (
        <section key={m.id} aria-labelledby={`mundo-${m.id}`}>
          <h3 id={`mundo-${m.id}`}>Tropas del mundo {m.nombre}</h3>
          <p>{m.lema}</p>
          <div className="tabla-guia">
            <table>
              <thead>
                <tr>
                  <th scope="col">Tropa</th>
                  <th scope="col">Tipo</th>
                  <th scope="col">Ataque</th>
                  <th scope="col">Escudo</th>
                  <th scope="col">Vida</th>
                  <th scope="col">Habilidad</th>
                </tr>
              </thead>
              <tbody>
                {m.tropas.map((t) => (
                  <tr key={t.id} id={t.id}>
                    <th scope="row">{t.nombre}</th>
                    <td>{t.tipo}</td>
                    <td>{t.ataque}</td>
                    <td>{t.escudo}</td>
                    <td>{t.vida}</td>
                    <td>
                      {t.habilidad} <span className="text-muted-foreground">({desbloqueoTexto(t)})</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      <h2>Lo que cuesta perder una tropa</h2>
      <p>
        Cuando muere una tropa tuya, tu huevo pierde la vida de su carta. Tres colosos cobran un castigo fijo:{" "}
        {CASTIGOS_FIJOS.map((c) => `${c.tropa} ${c.castigo}`).join(", ")}. Si la tropa estaba convertida en animal por el
        Maguín, el castigo es la mitad.
      </p>

      <GuiaEnlaces actual={RUTA} />
    </PaginaLegal>
  );
}
