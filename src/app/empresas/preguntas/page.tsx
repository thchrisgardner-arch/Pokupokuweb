import type { Metadata } from "next";
import { Preguntas } from "~/inicio/Preguntas";
import { JsonLd, faqPage } from "~/sitio/seo";
import { PREGUNTAS_EMPRESAS } from "~/empresas/preguntas";
import { CierreEmpresas } from "~/empresas/inicio/Secciones";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "¿Poku Poku mueve mi plata? ¿Mis empleados ven cuánto gano? ¿Puedo invitar a mi contador? Las respuestas sobre Poku Poku Empresas.",
};

export default function PreguntasEmpresas() {
  return (
    <main>
      <JsonLd datos={faqPage(PREGUNTAS_EMPRESAS)} />
      <section className="seccion-verde pb-14 pt-[140px] md:pt-[170px]">
        <div className="contenedor">
          <h1 className="titular text-[clamp(48px,9vw,148px)]">
            Preguntas
            <br />
            frecuentes.
          </h1>
          <p className="mt-6 max-w-[44ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed">Lo que más nos preguntan los dueños de negocio. Si te falta alguna, escríbenos.</p>
        </div>
      </section>
      <Preguntas preguntas={PREGUNTAS_EMPRESAS} titulo="Sin letra pequeña" personaje="tuerca" nombre="Tuerca" frase="Pregunta sin pena, que para eso estoy." abiertaInicial={0} />
      <CierreEmpresas />
    </main>
  );
}
