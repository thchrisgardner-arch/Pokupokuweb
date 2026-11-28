/**
 * SEO compartido: URL base del sitio y datos estructurados (JSON-LD).
 * La URL sale de NEXT_PUBLIC_SITE_URL (nunca fija en el código).
 */
import type { Pregunta } from "~/inicio/preguntas-datos";

// Sin la variable, en Vercel se usa su propia URL (de producción o del deploy); en local, el servidor de desarrollo
export const URL_SITIO =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
  "http://localhost:5231";

export function JsonLd({ datos }: { datos: Record<string, unknown> }) {
  // Se escapa "<" para que el contenido nunca cierre la etiqueta
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }} />;
}

/** FAQPage solo con preguntas publicadas (las [CONFIRMAR] no salen) y respuestas en texto plano */
export function faqPage(preguntas: Pregunta[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas
      .filter((q) => !q.confirmar)
      .map((q) => ({
        "@type": "Question",
        name: q.p,
        acceptedAnswer: { "@type": "Answer", text: q.rTexto ?? (typeof q.r === "string" ? q.r : "") },
      }))
      .filter((q) => q.acceptedAnswer.text),
  };
}

export const softwareApplication = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Poku Poku",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web, iOS, Android, Windows, macOS",
  inLanguage: "es-CO",
  description:
    "Tu plata, tus hábitos, tus proyectos y tus metas en una sola App, con seis personajes que celebran contigo. Hecha para Colombia, con tus datos en tu dispositivo.",
  url: URL_SITIO,
};
