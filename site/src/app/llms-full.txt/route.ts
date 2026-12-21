import { textoLlmsCompleto } from "@/lib/guia";

// Todo el contexto del juego en texto plano para IAs: reglas, tropas, ardides y preguntas frecuentes.
// Se genera al compilar: la página se publica como archivos estáticos.
export const dynamic = "force-static";

export function GET() {
  return new Response(textoLlmsCompleto(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
