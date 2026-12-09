import { Encabezado } from "@/components/encabezado";
import { Portada } from "@/components/portada";
import { ComoSeJuega } from "@/components/como-se-juega";
import { Tropas } from "@/components/tropas";
import { Ardides } from "@/components/ardides";
import { Escenarios } from "@/components/escenarios";
import { TuHuevo } from "@/components/tu-huevo";
import { Partida } from "@/components/partida";
import { Modos } from "@/components/modos";
import { Comunidad } from "@/components/comunidad";
import { Cierre } from "@/components/cierre";
import { Pie } from "@/components/pie";
import { TinteMundos } from "@/components/tinte-mundos";

const datosEstructurados = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  name: "Eggodia",
  description:
    "Juego de cartas de batalla por turnos, 1 contra 1, con tres carriles por lado, tropas de cinco mundos y un huevo que proteger.",
  genre: ["Juego de cartas", "Estrategia"],
  gamePlatform: "Android",
  operatingSystem: "Android",
  applicationCategory: "Game",
  inLanguage: "es",
  playMode: ["SinglePlayer", "MultiPlayer"],
  url: "https://eggodia.com",
  image: "https://eggodia.com/images/fondo.webp",
  sameAs: ["https://www.instagram.com/eggodia_ec/"],
};

export default function Inicio() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados).replace(/</g, "\\u003c") }}
      />
      <a
        href="#contenido"
        className="sr-only z-50 rounded-lg bg-corona px-4 py-2 font-semibold text-[#2a1600] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar al contenido
      </a>
      <Encabezado />
      <main id="contenido">
        <Portada />
        <ComoSeJuega />
        <Tropas />
        <Ardides />
        <Escenarios />
        <TuHuevo />
        <Partida />
        <Modos />
        <Comunidad />
        <Cierre />
      </main>
      <Pie />
      <TinteMundos />
    </>
  );
}
