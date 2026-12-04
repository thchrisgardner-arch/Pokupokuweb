import type { Metadata } from "next";
import { Preguntas } from "~/inicio/Preguntas";
import { PREGUNTAS_INICIO, type Pregunta } from "~/inicio/preguntas-datos";
import { FUNCIONES_PAGINAS } from "~/funciones/datos";
import { FICHAS } from "~/personajes/fichas";
import { Cierre } from "~/inicio/Cierre";
import { JsonLd, faqPage } from "~/sitio/seo";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Lo que seguro te estás preguntando sobre Poku Poku: datos, bancos, instalación, funciones y personajes.",
};

const INSTALACION: Pregunta[] = [
  { p: "¿Dónde la descargo?", r: "En iPhone, en el App Store. En Android, en Google Play. Búscala como «Poku Poku». En el computador se instala desde el navegador." },
  { p: "¿Se actualiza sola?", r: "Sí. Las actualizaciones llegan por la tienda, como en cualquier otra App." },
];

const GRUPOS = [
  { titulo: "Lo básico", personaje: "antojo" as const, preguntas: [...PREGUNTAS_INICIO, ...INSTALACION] },
  ...FUNCIONES_PAGINAS.map((f) => ({ titulo: f.modulo, personaje: f.personaje, preguntas: f.preguntas as Pregunta[] })),
];

export default function PaginaPreguntas() {
  const todas = GRUPOS.flatMap((g) => g.preguntas);
  return (
    <main>
      <JsonLd datos={faqPage(todas)} />
      <section aria-labelledby="preguntas-pagina" className="seccion-verde pb-16 pt-[120px] md:pb-24 md:pt-[150px]">
        <div className="contenedor">
          <h1 id="preguntas-pagina" className="titular text-[clamp(52px,10vw,170px)]">
            Pregunta
            <br />
            sin pena.
          </h1>
          <p className="mt-6 max-w-[46ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed text-muted">
            Lo básico primero, y después lo de cada área, respondido por su personaje.
          </p>
          <nav aria-label="Temas" className="mt-8 flex flex-wrap gap-2">
            {GRUPOS.map((g, i) => (
              <a key={g.titulo} href={`#tema-${i}`} className="rounded-full bg-bg px-4 py-2 text-[14px] font-medium transition-colors hover:bg-fg hover:text-on-fg">
                {g.titulo}
              </a>
            ))}
          </nav>
        </div>
      </section>
      {GRUPOS.map((g, i) => (
        <div key={g.titulo} id={`tema-${i}`} className={i % 2 ? "bg-bg" : undefined}>
          <Preguntas
            preguntas={g.preguntas}
            titulo={g.titulo}
            personaje={g.personaje}
            nombre={FICHAS[g.personaje].nombre}
            frase={i === 0 ? "Yo también me lo pregunté." : "Esto lo sé yo."}
            abiertaInicial={i === 0 ? 1 : 0}
          />
        </div>
      ))}
      <Cierre />
    </main>
  );
}
