import type { Metadata } from "next";
import Link from "next/link";
import { PaginaLegal } from "@/components/pagina-legal";
import { ARDIDES, ESCENARIOS, HUEVOS, MUNDOS, TRONOS } from "@/lib/datos";
import {
  CASTIGO_CARRIL_VACIO,
  CASTIGOS_FIJOS,
  ENERGIA_POR_TURNO,
  MEJOR_TROPA,
  MINUTOS_PARTIDA,
  SEGUNDOS_TURNO,
  TODAS_LAS_TROPAS,
  VIDA_HUEVO,
  desbloqueoTexto,
} from "@/lib/guia";
import { QUE_ES, SITIO } from "@/lib/seo";

const ACTUALIZADA = "2026-12-20";
const DESCRIPCION = `Cómo se juega Eggodia: reglas, energía y castigos del huevo, cómo armar el mazo, las ${TODAS_LAS_TROPAS.length} tropas con su ataque, escudo, vida y habilidad, los ${ARDIDES.length} ardides y cuál tropa elegir.`;

export const metadata: Metadata = {
  title: { absolute: "Guía de Eggodia: reglas, tropas y ardides" },
  description: DESCRIPCION,
  alternates: { canonical: "/guia" },
};

const datosEstructurados = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${SITIO}/guia#guia`,
  headline: "Guía de Eggodia: reglas, tropas y ardides",
  description: DESCRIPCION,
  inLanguage: "es",
  url: `${SITIO}/guia`,
  image: `${SITIO}/images/og-eggodia.jpg`,
  dateModified: ACTUALIZADA,
  author: { "@id": `${SITIO}/#organizacion` },
  publisher: { "@id": `${SITIO}/#organizacion` },
  about: { "@id": `${SITIO}/#juego` },
  isPartOf: { "@id": `${SITIO}/#sitio` },
};

export default function Guia() {
  return (
    <PaginaLegal titulo="Guía de Eggodia: reglas, tropas y ardides" fecha={false}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados).replace(/</g, "\\u003c") }}
      />
      <p>{QUE_ES}</p>
      <p>
        Aquí está todo lo que necesitas para tu primera partida y para armar un buen mazo. Los números salen del juego y
        se actualizaron el 20 de diciembre de 2026.
      </p>

      <h2>Lo básico de una partida</h2>
      <ul>
        <li>
          Cada jugador tiene un huevo en su trono con <strong>{VIDA_HUEVO} de vida</strong>. Gana quien rompa el huevo
          del rival.
        </li>
        <li>
          La partida dura <strong>{MINUTOS_PARTIDA} minutos</strong>. Si se acaba el tiempo, gana el huevo con más vida; si
          tienen la misma, es empate.
        </li>
        <li>
          Cada turno dura <strong>{SEGUNDOS_TURNO} segundos</strong> y tienes <strong>{ENERGIA_POR_TURNO} de energía</strong>.
          Poner tropas es gratis; atacar, defender y usar ardides gasta energía.
        </li>
        <li>Cada lado tiene tres carriles. Arrastras una tropa de tu mano a un carril libre.</li>
        <li>
          Toca una tropa para abrir su menú: <strong>ATAQUE</strong> golpea a la tropa que tiene en frente y{" "}
          <strong>DEFENSA</strong> la protege durante el turno rival.
        </li>
        <li>
          Las tropas que sobreviven unos turnos ganan su <strong>HABILIDAD</strong>. Cuántos turnos, depende de la tropa.
        </li>
        <li>
          <strong>BARAJAR</strong> te da cartas nuevas. <strong>SACRIFICAR</strong> saca a una tropa tuya del campo y deja
          su carril libre para otra.
        </li>
      </ul>

      <h2>Lo que le baja vida a tu huevo</h2>
      <ul>
        <li>
          Cuando muere una tropa tuya, tu huevo pierde la vida de su carta. Tres colosos cobran un castigo fijo:{" "}
          {CASTIGOS_FIJOS.map((c) => `${c.tropa} ${c.castigo}`).join(", ")}.
        </li>
        <li>Si la tropa estaba convertida en animal por el Maguín, el castigo es la mitad.</li>
        <li>Mejorar una tropa (con Encebollado o la corona del Peón) no hace que perderla cueste más.</li>
        <li>
          Cada carril vacío al cambiar de turno cuesta {CASTIGO_CARRIL_VACIO}: {CASTIGO_CARRIL_VACIO} con uno,{" "}
          {CASTIGO_CARRIL_VACIO * 2} con dos y {CASTIGO_CARRIL_VACIO * 3} con los tres.
        </li>
      </ul>

      <h2>Cómo armar tu mazo</h2>
      <ul>
        <li>
          <strong>8 tropas</strong>: 3 Tácticos (apoyan), 3 Asesinos (pegan fuerte) y 2 Colosos (aguantan).
        </li>
        <li>
          <strong>Hasta 6 ardides</strong>, y como máximo 2 de los que cuestan 2 de energía.
        </li>
        <li>
          Pon a tus Colosos o tus escudos delante de las tropas que quieres proteger: así llegan vivas al turno de su
          habilidad.
        </li>
        <li>El mazo se guarda solo. Las cartas en gris todavía están bloqueadas: se consiguen en la tienda o jugando.</li>
      </ul>

      <h2>Las {TODAS_LAS_TROPAS.length} tropas</h2>
      <p>
        Ataque, escudo y vida de cada tropa, y en cuántos turnos está lista su habilidad. Las tropas vienen de cinco
        mundos.
      </p>
      {MUNDOS.map((m) => (
        <section key={m.id} aria-labelledby={`mundo-${m.id}`}>
          <h3 id={`mundo-${m.id}`}>{m.nombre}</h3>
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
                  <tr key={t.id}>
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

      <h2>Los {ARDIDES.length} ardides</h2>
      <p>Cartas de apoyo que cuestan energía. Unas ayudan a tus tropas y otras castigan a las del rival.</p>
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
            {ARDIDES.map((a) => (
              <tr key={a.id}>
                <th scope="row">{a.nombre}</th>
                <td>{a.costo}</td>
                <td>{a.efecto}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>¿Cuál es la mejor tropa de Eggodia?</h2>
      {MEJOR_TROPA.map((p) => (
        <p key={p}>{p}</p>
      ))}

      <h2>Modos de juego</h2>
      <ul>
        <li>
          <strong>Práctica</strong>: contra la computadora, para probar tu mazo. Se juega hasta sin internet. Paga pocas
          monedas y no da experiencia; sin cuenta, no da premios.
        </li>
        <li>
          <strong>Batalla</strong>: en línea contra otros jugadores. Cada victoria cuenta para el ranking y da más monedas y
          experiencia para subir de nivel.
        </li>
        <li>
          <strong>Amigos</strong>: busca jugadores por su nombre, agrégalos y rétalos a un duelo. Los duelos no cuentan
          para el ranking.
        </li>
      </ul>

      <h2>Escenarios</h2>
      <ul>
        {ESCENARIOS.map((e) => (
          <li key={e.id}>
            <strong>{e.nombre}</strong>: {e.texto}
          </li>
        ))}
      </ul>

      <h2>Monedas, tienda y tu huevo</h2>
      <ul>
        <li>Todo se gana jugando: no hay compras con dinero. Las monedas salen de las partidas y de la ruleta diaria.</li>
        <li>La ruleta diaria da un giro gratis cada día. Con la llave del menú se canjean códigos promocionales.</li>
        <li>
          En la tienda hay skins de huevo, packs, estilos, accesorios y caras para armar tu propio huevo, tronos, tropas y
          ardides.
        </li>
        <li>Huevos: {HUEVOS.map((h) => h.nombre).join(", ")}.</li>
        <li>Tronos: {TRONOS.map((t) => t.nombre).join(", ")}.</li>
      </ul>

      <p className="mt-10">
        <Link href="/#preguntas">Preguntas frecuentes</Link> · <Link href="/">Volver a la portada</Link>
      </p>
    </PaginaLegal>
  );
}
