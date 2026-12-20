import { textoLlms } from "@/lib/guia";

// Resumen para IAs (https://llmstxt.org). Sale de los mismos datos que la página: no se edita a mano.
export function GET() {
  return new Response(textoLlms(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
