import Image from "next/image";
import { BotonPlay } from "@/components/boton-play";
import { Grieta } from "@/components/grieta";

export function Cierre() {
  return (
    <section
      id="descargar"
      aria-labelledby="titulo-descargar"
      data-mundo="corona"
      className="mundo overflow-hidden bg-hondo py-24 [--halo-x:50%] [--halo-y:40%] lg:py-32"
    >
      <Grieta />
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/fondo.webp" alt="" fill sizes="100vw" className="object-cover opacity-35" />
        <div className="absolute inset-0 bg-[radial-gradient(55%_65%_at_50%_50%,rgb(16_13_22/90%),rgb(16_13_22/55%)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(30%_34%_at_50%_30%,var(--acento-suave),transparent_75%)]" />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
        <Image
          src="/images/huevos/rey-grande.webp"
          alt=""
          width={361}
          height={661}
          className="respira h-auto w-20 drop-shadow-[0_10px_0_rgb(10_8_14/70%)]"
        />
        <h2 id="titulo-descargar" data-revela className="titulo-contorno mt-6 text-fluid-3xl font-bold leading-none">
          Tu trono te está esperando.
        </h2>
        <p data-revela className="mt-5 max-w-xl text-fluid-lg text-cascaron/90">
          Arma tu primer mazo, entra a tu primera partida y ve por el trono del rival.
        </p>
        <div data-revela className="mt-9">
          <BotonPlay grande />
        </div>
      </div>
    </section>
  );
}
