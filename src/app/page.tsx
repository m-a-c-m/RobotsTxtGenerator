import RobotsTxtGenerator from "@/components/RobotsTxtGenerator";
import { MdSmartToy } from "react-icons/md";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/robots-txt-generator";
const EMBED_URL = process.env.NEXT_PUBLIC_EMBED_URL || "https://miguelacm.es/embed/robots-txt-generator";

export const metadata = {
  title: "Generador de robots.txt Gratis Online",
  description:
    "Genera un archivo robots.txt permitiendo o bloqueando rastreadores, con reglas personalizadas por User-agent, bloqueo de bots de IA (GPTBot, ClaudeBot, CCBot), Crawl-delay y Sitemap.",
  alternates: { canonical: SITE_URL },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Generador de robots.txt Gratis Online",
  url: SITE_URL,
  description:
    "Genera un archivo robots.txt permitiendo o bloqueando rastreadores, con reglas personalizadas por User-agent, bloqueo de bots de IA (GPTBot, ClaudeBot, CCBot), Crawl-delay y Sitemap.",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Web",
  inLanguage: "es-ES",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  author: {
    "@type": "Person",
    name: "Miguel Ángel Colorado Marin",
    url: "https://miguelacm.es",
  },
  featureList: [
    "3 modos: permitir todo, bloquear todo, reglas personalizadas",
    "Reglas Allow/Disallow por User-agent",
    "Bloqueo de bots de IA conocidos (GPTBot, ClaudeBot, CCBot...)",
    "Campo libre para cualquier otro bot",
    "Crawl-delay configurable",
    "Campo Sitemap",
    "Copiar y descargar el archivo",
    "Sin registro",
    "Código abierto",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              <MdSmartToy className="text-base" />
              Herramienta gratuita · Código abierto
            </div>
            <h1 className="mb-3 text-4xl font-bold text-white md:text-5xl">
              Generador de robots.txt
            </h1>
            <p className="mb-2 text-lg text-text-muted">
              Genera un robots.txt a medida, con bloqueo de bots de IA y reglas personalizadas por User-agent.
            </p>
            <p className="text-sm text-text-muted/60">
              Hecho por{" "}
              <a
                href="https://miguelacm.es"
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-text font-medium hover:opacity-80 transition-opacity"
              >
                MACM
              </a>{" "}
              · Sin registro · Sin anuncios · 100% en el navegador
            </p>
          </div>

          <div className="glass rounded-2xl border border-border/20 p-6 md:p-8">
            <RobotsTxtGenerator />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                icon: "🚦",
                title: "3 modos de configuración",
                desc: "Permitir todo, bloquear todo, o reglas personalizadas por User-agent con rutas Allow y Disallow específicas.",
              },
              {
                icon: "🤖",
                title: "Bloqueo de bots de IA",
                desc: "Bloquea GPTBot, ClaudeBot, CCBot, Applebot y otros rastreadores de IA conocidos, o añade cualquier otro por nombre.",
              },
              {
                icon: "🗺️",
                title: "Crawl-delay y Sitemap",
                desc: "Añade un retraso de rastreo y la URL de tu sitemap.xml directamente desde el mismo panel.",
              },
            ].map((item) => (
              <div
                key={item.icon}
                className="glass rounded-xl border border-border/15 p-5"
              >
                <span className="mb-3 block text-2xl">{item.icon}</span>
                <h3 className="mb-1 font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-border/20 bg-white/3 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">
              Cómo generar tu robots.txt
            </h2>
            <ol className="space-y-3">
              {[
                { n: 1, text: "Elige el modo: permitir todo, bloquear todo o reglas personalizadas." },
                { n: 2, text: "En modo personalizado, define el User-agent y las rutas Allow/Disallow." },
                { n: 3, text: "Marca los bots de IA que quieras bloquear o añade cualquier otro por nombre." },
                { n: 4, text: "Copia o descarga el archivo robots.txt listo para subir a la raíz de tu dominio." },
              ].map((step) => (
                <li key={step.n} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                    {step.n}
                  </span>
                  <p className="text-sm text-text-muted leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 space-y-4">
            <h2 className="text-lg font-semibold text-white">Preguntas frecuentes</h2>
            {[
              {
                q: "¿Dónde coloco el archivo robots.txt?",
                a: "Debe estar en la raíz de tu dominio, accesible en tusitio.com/robots.txt. Si no está en esa ruta exacta, los rastreadores no lo encontrarán.",
              },
              {
                q: "¿Bloquear GPTBot afecta a mi posicionamiento en Google?",
                a: "No, son rastreadores completamente independientes. Bloquear GPTBot (usado por OpenAI para entrenar modelos) no tiene ningún efecto sobre Googlebot ni sobre tu SEO en el buscador de Google.",
              },
              {
                q: "¿Qué bots de IA puedo bloquear con esta herramienta?",
                a: "Incluye presets para GPTBot, ClaudeBot, CCBot, Applebot, Bingbot, Yandex y Baiduspider, y puedes añadir cualquier otro User-agent específico escribiendo su nombre exacto en el campo libre.",
              },
              {
                q: "¿Un robots.txt garantiza que nadie pueda acceder a esas rutas?",
                a: "No. Es una directriz que solo respetan los rastreadores bien portados; no es una medida de seguridad. Para proteger contenido de verdad, usa autenticación o restricciones a nivel de servidor.",
              },
              {
                q: "¿Es obligatorio incluir el Sitemap en el robots.txt?",
                a: "No es obligatorio, pero es una buena práctica de SEO: ayuda a los motores de búsqueda a descubrir la URL de tu sitemap.xml más rápido, aunque también puedes enviarlo directamente en Google Search Console.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="rounded-xl border border-border/20 bg-white/3 p-5"
              >
                <h3 className="mb-2 font-medium text-white">{item.q}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-border/20 bg-white/3 p-6">
            <h2 className="mb-2 font-semibold text-white">
              Integra el generador de robots.txt en tu web
            </h2>
            <p className="mb-4 text-sm text-text-muted">
              Puedes embeber este generador en cualquier web con un simple iframe.
            </p>
            <div className="mb-3 rounded-lg bg-black/40 p-3">
              <p className="mb-1 text-xs text-text-muted/60">Iframe (integración directa):</p>
              <code className="text-xs text-green-400 break-all">
                {`<iframe src="${EMBED_URL}" width="100%" height="700" style="border:none;border-radius:12px;" title="Generador de robots.txt Gratis Online — miguelacm.es" loading="lazy"></iframe>`}
              </code>
            </div>
            <div className="rounded-lg bg-black/40 p-3">
              <p className="mb-1 text-xs text-text-muted/60">
                Enlace con atribución (recomendado para backlink):
              </p>
              <code className="text-xs text-green-400 break-all">
                {`<a href="${SITE_URL}" target="_blank" rel="noopener">Generador de robots.txt gratis por MACM</a>`}
              </code>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
