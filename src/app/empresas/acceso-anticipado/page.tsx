import type { Metadata } from "next";
import { PersonajeCliente } from "~/sitio/PersonajeCliente";
import { FormularioAcceso } from "~/empresas/acceso/FormularioAcceso";
import { FRASES_FIJAS } from "~/empresas/config";

export const metadata: Metadata = {
  title: "Acceso anticipado",
  description: "Apúntate a la lista de acceso anticipado de Poku Poku Empresas y te avisamos primero.",
};

export default function AccesoAnticipado() {
  return (
    <main className="seccion-verde min-h-dvh pb-24 pt-[140px] md:pt-[170px]">
      <div className="contenedor grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h1 className="titular text-[clamp(44px,7vw,112px)]">
            Quiero
            <br />
            acceso
            <br />
            anticipado.
          </h1>
          <p className="mt-6 max-w-[42ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed">Déjanos tus datos y te escribimos cuando abramos. Cinco preguntas, nada más.</p>
          <ul className="mt-6 flex flex-col gap-1.5 text-[16px] font-medium">
            {FRASES_FIJAS.map((f) => (
              <li key={f}>· {f}</li>
            ))}
          </ul>
          <div className="mt-10 hidden w-[200px] lg:block">
            <PersonajeCliente id="tuerca" momento="saludo" etiqueta="Tuerca, saludando" />
          </div>
        </div>
        <FormularioAcceso />
      </div>
    </main>
  );
}
