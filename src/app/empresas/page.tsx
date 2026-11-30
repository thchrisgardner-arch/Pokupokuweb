import { Suspense } from "react";
import type { Metadata } from "next";
import { Preguntas } from "~/inicio/Preguntas";
import { JsonLd, faqPage } from "~/sitio/seo";
import { NOMBRE_EMPRESAS } from "~/empresas/config";
import { PREGUNTAS_INICIO_EMPRESAS } from "~/empresas/preguntas";
import { VendeProvider } from "~/empresas/inicio/Vende";
import { HeroEmpresas } from "~/empresas/inicio/Hero";
import { EscribeNegocio, QueVendes } from "~/empresas/inicio/Escribe";
import { CobraSinPerseguir, HoyTeToca } from "~/empresas/inicio/HoyCobra";
import { CierreEmpresas, EquipoRoles, GraficasEnVivo } from "~/empresas/inicio/Secciones";
import { AdelantoCalculadoras, SeguridadFrase } from "~/empresas/inicio/SeccionesServidor";

export const metadata: Metadata = {
  title: { absolute: `${NOMBRE_EMPRESAS} · Tu negocio en orden, poku a poku` },
  description: "Ventas, fiados, cobros y la plata del negocio en una sola app. Para tiendas, emprendedores y equipos pequeños. No mueve ni guarda tu plata.",
};

export default function InicioEmpresas() {
  return (
    <main>
      <JsonLd datos={faqPage(PREGUNTAS_INICIO_EMPRESAS)} />
      {/* «¿Qué vendes?» cambia los mockups y los textos de todo el inicio */}
      <VendeProvider>
        <HeroEmpresas />
        <Suspense>
          <QueVendes />
        </Suspense>
        <Suspense>
          <EscribeNegocio />
        </Suspense>
        <Suspense>
          <HoyTeToca />
        </Suspense>
        <Suspense>
          <CobraSinPerseguir />
        </Suspense>
        <Suspense>
          <GraficasEnVivo />
        </Suspense>
      </VendeProvider>
      <AdelantoCalculadoras />
      <Suspense>
        <EquipoRoles />
      </Suspense>
      <SeguridadFrase />
      <Suspense>
        <Preguntas preguntas={PREGUNTAS_INICIO_EMPRESAS} titulo="Lo que seguro te estás preguntando" personaje="tuerca" nombre="Tuerca" frase="Pregunta sin pena, que para eso estoy." abiertaInicial={0} />
      </Suspense>
      <Suspense>
        <CierreEmpresas />
      </Suspense>
    </main>
  );
}
