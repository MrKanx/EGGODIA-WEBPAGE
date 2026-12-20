import { textoLlmsCompleto } from "@/lib/guia";

// Todo el contexto del juego en texto plano para IAs: reglas, tropas, ardides y preguntas frecuentes.
export function GET() {
  return new Response(textoLlmsCompleto(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
