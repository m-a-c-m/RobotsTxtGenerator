import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/robots-txt-generator";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Generador de robots.txt Gratis Online",
    template: "%s | robots.txt Generator",
  },
  description:
    "Genera un archivo robots.txt permitiendo o bloqueando rastreadores, con reglas personalizadas por User-agent, bloqueo de bots de IA (GPTBot, ClaudeBot, CCBot), Crawl-delay y Sitemap.",
  keywords: [
    "generador robots.txt online",
    "robots txt generator gratis",
    "bloquear gptbot robots.txt",
    "bloquear bots ia robots.txt",
    "crear robots.txt gratis",
    "sitemap robots.txt generador",
  ],
  authors: [{ name: "Miguel Ángel Colorado Marin", url: "https://miguelacm.es" }],
  creator: "Miguel Ángel Colorado Marin",
  openGraph: {
    title: "Generador de robots.txt Gratis Online",
    description:
      "Genera tu robots.txt con reglas personalizadas y bloqueo de bots de IA como GPTBot o ClaudeBot. Por MACM.",
    url: SITE_URL,
    siteName: "robots.txt Generator — MACM",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Generador de robots.txt Gratis Online",
    description: "Genera un robots.txt a medida, incluyendo bloqueo de bots de IA. Por MACM · miguelacm.es",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="author" href="https://miguelacm.es" />
        <meta name="author" content="Miguel Ángel Colorado Marin" />
        <meta name="copyright" content="Miguel Ángel Colorado Marin — miguelacm.es" />
      </head>
      <body className="antialiased">
        {children}
        <footer className="pb-8 text-center text-xs text-text-muted/40">
          ⚡ por{" "}
          <a
            href="https://miguelacm.es"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            MACM · miguelacm.es
          </a>
          {" · "}
          <a
            href="https://github.com/m-a-c-m/RobotsTxtGenerator"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            Código abierto
          </a>
        </footer>
      </body>
    </html>
  );
}
