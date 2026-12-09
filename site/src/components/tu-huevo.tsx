import Image from "next/image";
import { ProbadorHuevo } from "@/components/probador-huevo";
import { HUEVOS, TRONOS } from "@/lib/datos";
import { Grieta } from "@/components/grieta";
import { Telefono, VideoJuego } from "@/components/video-juego";

export function TuHuevo() {
  return (
    <section
      id="tu-huevo"
      aria-labelledby="titulo-huevo"
      data-mundo="papel"
      className="mundo bg-carbon py-24 [--halo-x:78%] [--halo-y:50%] lg:py-32"
    >
      <Grieta />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <div data-revela className="marca-mundo" aria-hidden="true" />
          <h2 id="titulo-huevo" data-revela className="titulo-contorno text-fluid-3xl font-bold leading-none">
            Viste a tu huevo
          </h2>
          <p data-revela className="mt-5 text-fluid-lg text-muted-foreground">
            {HUEVOS.length} huevos y {TRONOS.length} tronos para combinar. Pruébalos aquí: pasa uno por uno con las flechas o
            deslizando el dedo, y cambia entre huevo y trono como en el juego.
          </p>
          <p className="mt-5 text-fluid-lg text-cascaron/90">
            <Image src="/images/ui/moneda.webp" alt="" width={105} height={64} sizes="40px" className="mr-2 inline-block h-6 w-auto align-[-4px]" />
            Todo se compra con monedas del juego, y las monedas se ganan jugando, con la ruleta y con el regalo diario. Aquí no se
            paga con dinero real.
          </p>

          <figure data-revela className="mt-9">
            <Telefono>
              <VideoJuego
                nombre="editor-huevo"
                etiqueta="El editor de huevos del juego: se prueba un gorro pompón en varios colores y después una cara"
              />
            </Telefono>
            <figcaption className="mt-5 text-fluid-sm text-muted-foreground">
              ¿Ninguno te convence? En el juego armas el tuyo pieza por pieza: estilo, color, textura, accesorio, cara, traje y un
              extra. Y la ruleta diaria a veces suelta piezas nuevas.
            </figcaption>
          </figure>
        </div>

        <ProbadorHuevo />
      </div>
    </section>
  );
}
