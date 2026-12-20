import type { MetadataRoute } from "next";

// Buscadores y bots de IA permitidos de forma explícita: así pueden leer y citar eggodia.com.
const BOTS = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: BOTS, allow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: "https://eggodia.com/sitemap.xml",
  };
}
