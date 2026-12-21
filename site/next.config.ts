import type { NextConfig } from "next";

// La página se publica como archivos estáticos (`out/`) en Cloudflare Pages.
// Las cabeceras de seguridad (CSP incluida) y la caché están en public/_headers, que Pages lee al servir.
// En desarrollo, `next dev` no lee ese archivo: la CSP solo se aplica en eggodia.com.
const nextConfig: NextConfig = {
  output: "export",
  // Sin servidor no hay optimización de imágenes: se sirven los .webp tal cual.
  images: { unoptimized: true },
  // Oculta el botón "N" de Next.js que solo sale en desarrollo (los errores se siguen mostrando).
  devIndicators: false,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
