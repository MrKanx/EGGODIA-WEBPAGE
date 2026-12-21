import type { Metadata } from "next";
import Link from "next/link";
import { GuiaEnlaces, JsonLd } from "@/components/guia-enlaces";
import { PaginaLegal } from "@/components/pagina-legal";
import type { TipoTropa } from "@/lib/datos";
import {
  CASTIGO_CARRIL_VACIO,
  CASTIGOS_FIJOS,
  HABILIDADES_DE_DANO,
  MEJOR_TROPA,
  TODAS_LAS_TROPAS,
  datosGuia,
  desbloqueoTexto,
  paginaGuia,
} from "@/lib/guia";

const RUTA = "/guia/mejor-tropa";
const PAGINA = paginaGuia(RUTA);

export const metadata: Metadata = {
  title: { absolute: PAGINA.titulo },
  description: PAGINA.descripcion,
  alternates: { canonical: RUTA },
};

type Campo = "ataque" | "vida" | "escudo";
const top = (campo: Campo, n = 3) => [...TODAS_LAS_TROPAS].sort((a, b) => b[campo] - a[campo]).slice(0, n);
const CUANTAS_POR_TIPO: Record<TipoTropa, number> = { Táctico: 3, Asesino: 3, Coloso: 2 };
const RAPIDAS = TODAS_LAS_TROPAS.filter((t) => t.desbloqueo !== null && t.desbloqueo <= 2).sort(
  (a, b) => (a.desbloqueo ?? 0) - (b.desbloqueo ?? 0),
);

export default function MejorTropa() {
  return (
    <PaginaLegal titulo={PAGINA.titulo} fecha={false}>
      <JsonLd datos={datosGuia(RUTA)} />
      <p>
        <strong>Respuesta corta:</strong> la tropa más fuerte de Eggodia por números es <strong>Paperex</strong>, con el
        ataque (370) y la vida (840) más altos y un mordisco de 400 que atraviesa escudos y muros. Pero no hay una tropa
        que gane sola: tu mazo lleva 3 Tácticos, 3 Asesinos y 2 Colosos, así que la mejor es la que mejor cumple el rol
        que le falta a tu mazo.
      </p>
      {MEJOR_TROPA.slice(2).map((p) => (
        <p key={p}>{p}</p>
      ))}

      <h2>Las tropas más fuertes por número</h2>
      <div className="tabla-guia">
        <table>
          <thead>
            <tr>
              <th scope="col">Puesto</th>
              <th scope="col">Más ataque</th>
              <th scope="col">Más vida</th>
              <th scope="col">Más escudo</th>
            </tr>
          </thead>
          <tbody>
            {[0, 1, 2].map((i) => (
              <tr key={i}>
                <th scope="row">{i + 1}</th>
                {(["ataque", "vida", "escudo"] as const).map((c) => {
                  const t = top(c)[i];
                  return (
                    <td key={c}>
                      {t.nombre} ({t[c]})
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Las habilidades que más daño hacen</h2>
      <ul>
        {HABILIDADES_DE_DANO.map((h) => (
          <li key={h.tropa}>
            <strong>{h.tropa}</strong>: {h.dano} de daño, {h.texto}.
          </li>
        ))}
      </ul>
      <p>
        El Tiburón no tiene habilidad activa, pero gana +35 de ataque en cada cambio de turno: si lo proteges, termina
        pegando más que cualquiera.
      </p>

      <h2>Las tropas que se activan más rápido</h2>
      <p>Una habilidad solo sirve si la tropa sobrevive hasta que está lista. Estas tardan poco:</p>
      <ul>
        {RAPIDAS.map((t) => (
          <li key={t.id}>
            <strong>{t.nombre}</strong> ({t.tipo}, {desbloqueoTexto(t)}): {t.habilidad}
          </li>
        ))}
      </ul>

      <h2>La mejor tropa de cada tipo</h2>
      {(Object.keys(CUANTAS_POR_TIPO) as TipoTropa[]).map((tipo) => (
        <section key={tipo} aria-labelledby={`tipo-${tipo}`}>
          <h3 id={`tipo-${tipo}`}>
            {tipo === "Táctico" ? "Tácticos" : tipo === "Asesino" ? "Asesinos" : "Colosos"} (eliges{" "}
            {CUANTAS_POR_TIPO[tipo]})
          </h3>
          <div className="tabla-guia">
            <table>
              <thead>
                <tr>
                  <th scope="col">Tropa</th>
                  <th scope="col">Ataque</th>
                  <th scope="col">Escudo</th>
                  <th scope="col">Vida</th>
                  <th scope="col">Habilidad</th>
                </tr>
              </thead>
              <tbody>
                {TODAS_LAS_TROPAS.filter((t) => t.tipo === tipo)
                  .sort((a, b) => b.ataque - a.ataque)
                  .map((t) => (
                    <tr key={t.id}>
                      <th scope="row">{t.nombre}</th>
                      <td>{t.ataque}</td>
                      <td>{t.escudo}</td>
                      <td>{t.vida}</td>
                      <td>{desbloqueoTexto(t)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      <h2>El riesgo de las tropas grandes</h2>
      <p>
        Cuando cae una tropa tuya, tu huevo pierde la vida de su carta. Tres colosos cobran un castigo fijo:{" "}
        {CASTIGOS_FIJOS.map((c) => `${c.tropa} ${c.castigo}`).join(", ")}. Por eso conviene cuidarlos con ardides como
        Milagro o Curación (mira <Link href="/guia/ardides">los ardides</Link>), y no dejar carriles vacíos:
        cada uno cuesta {CASTIGO_CARRIL_VACIO} al cambiar de turno.
      </p>
      <p>
        Todas las tropas con su habilidad completa están en <Link href="/guia/tropas">la lista de las tropas</Link>.
      </p>

      <GuiaEnlaces actual={RUTA} />
    </PaginaLegal>
  );
}
