import { INSTAGRAM_URL } from "@/lib/datos";
import { Grieta } from "@/components/grieta";

// Comentarios reales de Instagram, sin nombre de usuario (así lo pidió el equipo).
const COMENTARIOS = [
  {
    texto:
      "Creo que una buena idea sería añadir una nueva serie, la de demonios o diablo, añadiendo tal vez a Lucifer, Astaroth, Beelzebub etc. Y increíble juego.",
    respuesta: "¡Excelente idea! Háblanos de tu idea al DM, tu opinión nos interesa.",
  },
  {
    texto: "¿El personaje de Aquiles va a tener su Patroclo?",
    respuesta: "Claro. ¿Propones algo…?",
  },
];

export function Comunidad() {
  return (
    <section
      id="comunidad"
      aria-labelledby="titulo-comunidad"
      data-mundo="pacifico"
      className="mundo bg-carbon py-24 [--halo-x:82%] [--halo-y:60%] lg:py-32"
    >
      <Grieta />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div data-revela className="marca-mundo" aria-hidden="true" />
            <h2 id="titulo-comunidad" data-revela className="titulo-contorno text-fluid-3xl font-bold leading-none">
              Ya nos piden personajes nuevos
            </h2>
            <p data-revela className="mt-5 text-fluid-lg text-muted-foreground">
              El juego todavía no sale y en Instagram ya hay gente proponiendo mundos nuevos. Los leemos todos.
            </p>

            <p className="mt-5 text-fluid-lg text-muted-foreground">
              Durante la beta llevamos el juego a una universidad para que lo probaran estudiantes. Lo que más les gustó: la
              temática y el diseño de los personajes.
            </p>
          </div>

          <ul className="space-y-6">
            {COMENTARIOS.map((c, i) => (
              <li key={i} data-revela>
                <figure className={i % 2 === 1 ? "lg:ml-16" : ""}>
                  <blockquote className="rounded-2xl rounded-bl-sm border border-cascaron/12 border-l-4 border-l-acento bg-superficie p-6 shadow-[0_6px_0_var(--sombra)]">
                    <p className="text-fluid-lg text-cascaron">“{c.texto}”</p>
                  </blockquote>
                  <figcaption className="mt-2 pl-2 text-fluid-sm text-muted-foreground">Desde Instagram</figcaption>
                  <div className="ml-8 mt-4 max-w-md rounded-2xl rounded-br-sm border-[3px] border-tinta bg-corona px-5 py-3 text-tinta shadow-[0_4px_0_var(--tinta)] sm:ml-auto">
                    <p className="text-fluid-base font-medium">
                      <span className="sr-only">Respuesta de Eggodia: </span>
                      {c.respuesta}
                    </p>
                  </div>
                </figure>
              </li>
            ))}
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-acento underline decoration-acento/40 decoration-2 underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-acento"
              >
                Dinos qué personaje quieres en @eggodia_ec
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
