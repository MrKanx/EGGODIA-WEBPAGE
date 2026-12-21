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

// Pensado para "qué es Eggodia": dice qué es en las primeras palabras (máx. ~155 caracteres).
const titulo = "Eggodia: juego de cartas 1 contra 1 para Android";
const descripcion =
  "Eggodia es un juego de cartas gratis para Android: duelos 1 contra 1 en tres carriles con tropas de cinco mundos. Gana quien rompa el huevo del rival.";
const imagen = {
  url: "/images/og-eggodia.jpg",
  width: 1200,
  height: 630,
  alt: "Eggodia: un huevo dorado sobre su trono entre tropas de los mundos del juego",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://eggodia.com"),
  title: {
    default: titulo,
    template: "%s · Eggodia",
  },
  description: descripcion,
  applicationName: "Eggodia",
  authors: [{ name: "Eggodia", url: "https://eggodia.com" }],
  creator: "Eggodia",
  publisher: "Eggodia",
  category: "games",
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_EC",
    siteName: "Eggodia",
    title: titulo,
    description: descripcion,
    images: [imagen],
  },
  twitter: {
    card: "summary_large_image",
    title: titulo,
    description: descripcion,
    images: [imagen],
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
            Va al inicio de <body> y no en <head>: Netlify inyectaba un comentario al principio de <head>, y con un
            <script> ahí React no podía hidratar la página (error #418). En <head> solo quedan metadatos. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <ScrollSuave />
        <ProtegerArte />
        {children}
      </body>
    </html>
  );
}
