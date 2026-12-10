import type { Metadata, Viewport } from "next";
import { Almendra, Fredoka } from "next/font/google";
import "./globals.css";
import { ProtegerArte } from "@/components/proteger-arte";
import { ScrollSuave } from "@/components/scroll-suave";

const almendra = Almendra({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-text",
});

const descripcion =
  "Eggodia es un juego de cartas para Android: batallas 1 contra 1 en tres carriles, tropas de cinco mundos y un huevo en su trono que tienes que proteger.";

export const metadata: Metadata = {
  metadataBase: new URL("https://eggodia.com"),
  title: {
    default: "Eggodia · Rompe huevos y mantén el trono",
    template: "%s · Eggodia",
  },
  description: descripcion,
  applicationName: "Eggodia",
  keywords: ["Eggodia", "juego de cartas", "Android", "1 contra 1", "estrategia", "juego móvil"],
  openGraph: {
    type: "website",
    locale: "es_EC",
    siteName: "Eggodia",
    title: "Eggodia · Rompe huevos y mantén el trono",
    description: descripcion,
    images: [{ url: "/images/fondo.webp", width: 1600, height: 712, alt: "Tropas de Eggodia alrededor de un huevo dorado" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eggodia · Rompe huevos y mantén el trono",
    description: descripcion,
    images: ["/images/fondo.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#17131F",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`dark ${almendra.variable} ${fredoka.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-dvh bg-background">
        {/* Marca que hay JS antes de pintar: la portada espera oculta a su animación (ver .entra-portada).
            Va al inicio de <body> y no en <head>: Netlify inyecta un comentario al principio de <head>, y con un
            <script> ahí React no podía hidratar la página (error #418). En <head> solo quedan metadatos. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <ScrollSuave />
        <ProtegerArte />
        {children}
      </body>
    </html>
  );
}
