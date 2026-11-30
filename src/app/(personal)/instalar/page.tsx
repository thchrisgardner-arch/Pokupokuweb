import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { AccesosDirectos, GuiaInstalar } from "~/instalar/GuiaInstalar";
import { BannerTiendas } from "~/instalar/BannerTiendas";
import { Preguntas } from "~/inicio/Preguntas";
import { PersonajeCliente } from "~/sitio/PersonajeCliente";
import { BotonEnlace, urlApp } from "~/ui";

export const metadata: Metadata = {
  title: "Instálala en tu celular",
  description: "Cómo instalar Poku Poku en iPhone (Safari), Android (Chrome) y en el computador: se abre desde el inicio, a pantalla completa y sin conexión.",
};

const PREGUNTAS = [
  { p: "¿Tengo que descargarla de una tienda de apps?", r: "No. Se instala desde el navegador, en un minuto, sin pasar por ninguna tienda." },
  { p: "¿Funciona sin internet?", r: "Sí. Una vez instalada abre sin conexión, porque tus datos ya están en tu dispositivo." },
  { p: "¿Se actualiza sola?", r: "Sí. Cuando la abres con internet trae la versión más reciente, sin que tengas que hacer nada." },
];

export default function Instalar() {
  return (
    <main>
      <section aria-labelledby="instalar-titulo" className="seccion-verde overflow-hidden pb-16 pt-[110px] md:pb-24 md:pt-[150px]">
        <div className="contenedor grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 id="instalar-titulo" className="titular text-[clamp(52px,10vw,160px)]">
              Instálala
              <br />
              en un minuto.
            </h1>
            <p className="mt-6 max-w-[44ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed text-muted">
              Instálala para abrirla desde el inicio, a pantalla completa y sin conexión. En tu celular y en tu computador.
            </p>
            <div className="mt-8">
              <BotonEnlace href={urlApp()} variante="primary" tamano="lg">
                Abrir Poku Poku <ArrowUpRight size={18} aria-hidden />
              </BotonEnlace>
            </div>
          </div>
          <div className="flex flex-col items-center gap-4">
            <p className="relative z-10 max-w-[30ch] rounded-[22px] bg-bg px-5 py-4 text-[16px] leading-snug">
              <span className="font-medium">Centavo:</span> ¿Me instalas? Abro más rápido y funciono sin internet.
            </p>
            <div className="-mt-12 w-[min(84vw,500px)] md:-mb-6 md:-mt-20">
              <PersonajeCliente id="centavo" momento="saludo" />
            </div>
          </div>
        </div>
      </section>
      <GuiaInstalar />
      <AccesosDirectos />
      <BannerTiendas />
      <Preguntas preguntas={PREGUNTAS} titulo="Antes de instalar" personaje="tic" nombre="Tic" frase="Un minuto. Lo cronometré." abiertaInicial={0} />
    </main>
  );
}
