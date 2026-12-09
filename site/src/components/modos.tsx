import Image from "next/image";
import { Grieta } from "@/components/grieta";

// Los botones del menú del juego (MenuNuevo/BotonPRACTICA1, BotonBATALLA1, BotonAmigos). Las losas vienen sin
// texto: el nombre se escribe encima como texto de verdad.
const MODOS = [
  {
    losa: "/images/ui/boton-practica.webp",
    nombre: "Práctica",
    texto: "Contra la computadora, para probar tu mazo. Se juega hasta sin internet, aunque paga poco.",
  },
  {
    losa: "/images/ui/boton-batalla.webp",
    nombre: "Batalla",
    texto: "En línea, contra alguien de verdad. Cada victoria cuenta para el ranking y da más monedas y experiencia.",
  },
  {
    losa: null,
    nombre: "Amigos",
    texto: "Búscalos por su nombre, agrégalos y rétalos a un duelo. Para cerrar discusiones de una vez.",
  },
];

export function Modos() {
  return (
    <section
      aria-labelledby="titulo-modos"
      data-mundo="medieval"
      className="mundo bg-hondo py-24 [--halo-x:30%] [--halo-y:45%] lg:py-32"
    >
      <Grieta />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div data-revela className="marca-mundo" aria-hidden="true" />
          <h2 id="titulo-modos" data-revela className="titulo-contorno text-fluid-3xl font-bold leading-none">
            Tres formas de jugar
          </h2>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <figure>
              <div className="overflow-hidden rounded-[1.25rem] border-[6px] border-sombra shadow-[0_14px_0_var(--sombra),0_40px_80px_-30px_var(--acento-suave)]">
                <Image
                  src="/images/capturas/partida.webp"
                  alt="Una partida de Eggodia en el escenario de ajedrez, con tropas en los carriles y el huevo de cada jugador en su trono"
                  width={1280}
                  height={554}
                  sizes="(min-width: 1024px) 760px, 100vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-4 text-fluid-sm text-muted-foreground">
                Una partida real en el escenario de ajedrez. El rival acaba de robar una carta de la mano.
              </figcaption>
            </figure>
          </div>

          <ul className="divide-y divide-cascaron/10">
            {MODOS.map((m) => (
              <li key={m.nombre} data-revela className="flex flex-col items-start gap-3 py-6 first:pt-0 sm:flex-row sm:items-center sm:gap-5">
                <h3 className={m.losa ? "losa-juego -my-5 -ml-3 w-44 shrink-0 sm:my-0 sm:ml-0 sm:w-52" : "flex w-44 shrink-0 flex-row items-center gap-3 sm:w-52 sm:flex-col sm:gap-0"}>
                  {m.losa ? (
                    <Image src={m.losa} alt="" width={399} height={271} sizes="208px" className="h-auto w-full" />
                  ) : (
                    <Image src="/images/ui/boton-amigos.webp" alt="" width={204} height={215} sizes="80px" className="h-auto w-16 sm:w-20" />
                  )}
                  {m.losa ? (
                    <span className="texto-losa">{m.nombre}</span>
                  ) : (
                    <span className="texto-losa text-fluid-lg sm:mt-2">{m.nombre}</span>
                  )}
                </h3>
                <p className="text-fluid-base text-muted-foreground">{m.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
