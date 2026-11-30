import { Suspense } from "react";
import type { Metadata } from "next";
import { Hero } from "~/inicio/Hero";
import { Ticker } from "~/inicio/Ticker";
import { Intro } from "~/inicio/Intro";
import { EscribeComoHablas } from "~/inicio/EscribeComoHablas";
import { Conexiones } from "~/inicio/Conexiones";
import { Selector } from "~/inicio/Selector";
import { CelularEscritorio } from "~/inicio/CelularEscritorio";
import { Crecen } from "~/inicio/Crecen";
import { Closet } from "~/inicio/Closet";
import { Privacidad } from "~/inicio/Privacidad";
import { Preguntas } from "~/inicio/Preguntas";
import { Cierre } from "~/inicio/Cierre";
import { JsonLd, faqPage, softwareApplication } from "~/sitio/seo";
import { PREGUNTAS_INICIO } from "~/inicio/preguntas-datos";

export const metadata: Metadata = {
  title: { absolute: "Poku Poku · Tu vida en orden, poco a poco" },
  description:
    "Tu plata, tus hábitos, tus proyectos y tus metas en una sola App. Escribe como hablas y seis personajes se encargan del resto. Hecha para Colombia.",
};

export default function Inicio() {
  return (
    <main>
      <JsonLd datos={softwareApplication} />
      <JsonLd datos={faqPage(PREGUNTAS_INICIO)} />
      <Hero />
      {/* Cada sección en su propio límite de Suspense: React las hidrata por partes y no en una sola tarea larga */}
      <Suspense>
        <Ticker />
      </Suspense>
      <Suspense>
        <Intro />
      </Suspense>
      <Suspense>
        <EscribeComoHablas />
      </Suspense>
      <Suspense>
        <Conexiones />
      </Suspense>
      <Suspense>
        <Selector />
      </Suspense>
      <Suspense>
        <CelularEscritorio />
      </Suspense>
      <Suspense>
        <Crecen />
      </Suspense>
      <Suspense>
        <Closet />
      </Suspense>
      <Suspense>
        <Privacidad />
      </Suspense>
      <Suspense>
        <Preguntas />
      </Suspense>
      <Suspense>
        <Cierre />
      </Suspense>
    </main>
  );
}
