import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { BotonEnlace } from "~/ui";
import { Confirmar } from "~/sitio/Confirmar";
import { PersonajeCliente } from "~/sitio/PersonajeCliente";
import { Preguntas } from "~/inicio/Preguntas";
import type { Pregunta } from "~/inicio/preguntas-datos";
import { JsonLd, faqPage } from "~/sitio/seo";

export const metadata: Metadata = {
  title: "Poku Care: nunca estarás solo",
  description:
    "Poku Care será el programa de Poku Poku que financiará atención psicológica para quien la necesita y no puede pagarla. Todavía no recibe solicitudes.",
};

const FORMAS = [
  { t: "Atención profesional", d: "Financiará consultas y procesos de psicoterapia con psicólogos habilitados, en persona o virtual." },
  { t: "Orientación", d: "Una primera conversación para saber qué necesitas y a dónde puedes acudir." },
  { t: "Prevención", d: "Talleres, charlas y contenidos sobre salud mental y manejo de las emociones." },
];

const CONDICIONES = [
  { t: "Ingresos estables", d: "Poku Poku necesita ingresos recurrentes antes de comprometerse." },
  { t: "Una reserva propia", d: "El aporte se acumula en una cuenta separada, solo para Poku Care." },
  { t: "Profesionales verificados", d: "Psicólogos aliados con su tarjeta profesional al día." },
];

const PREGUNTAS: Pregunta[] = [
  {
    p: "¿Tengo que usar Poku Poku para pedir ayuda?",
    r: "No. Poku Care estará abierto a cualquier persona, use o no la App.",
  },
  {
    p: "¿Cuándo puedo pedir ayuda?",
    r: "Todavía no. Las solicitudes se abrirán cuando se cumplan las tres condiciones de esta página, y la primera convocatoria se anunciará aquí.",
  },
  {
    p: "¿Y si estoy en crisis ahora mismo?",
    r: (
      <>
        No esperes a Poku Care. Si tu vida o la de alguien más está en riesgo, llama a la Línea 123. Para hablar con alguien, llama a la 192, opción 4. Aquí está la{" "}
        <Link href="/ruta-de-crisis" className="font-medium text-fg underline underline-offset-4">
          ruta de crisis
        </Link>{" "}
        completa.
      </>
    ),
    rTexto:
      "No esperes a Poku Care. Si tu vida o la de alguien más está en riesgo, llama a la Línea 123. Para hablar con alguien, llama a la 192, opción 4.",
  },
  {
    p: "¿De dónde sale el dinero?",
    r: "De una parte de lo que gane Poku Poku. Ese aporte se guarda en una cuenta separada que solo se usa para Poku Care.",
    confirmar: "Definir si se publica el porcentaje o el monto del aporte.",
  },
  {
    p: "¿Quién decide a quién se ayuda?",
    r: "Los criterios quedarán escritos en el reglamento de Poku Care, que se publicará antes de abrir las solicitudes.",
  },
];

export default function PokuCare() {
  return (
    <main>
      <JsonLd datos={faqPage(PREGUNTAS)} />

      {/* Hero: aviso de crisis arriba (siempre visible) y la promesa */}
      <section aria-labelledby="care-titulo" className="seccion-verde overflow-hidden pt-[72px] md:pt-[80px]">
        <p className="bg-fg px-4 py-3 text-center text-[14px] text-on-fg md:text-[15px]">
          <span aria-hidden className="mr-2 inline-block h-2 w-2 rounded-full bg-brand align-middle" />
          ¿Estás en riesgo ahora? No esperes: llama a la{" "}
          <a href="tel:123" className="font-bold text-brand underline-offset-4 hover:underline">
            Línea 123
          </a>{" "}
          o a la{" "}
          <a href="tel:192" className="font-bold text-brand underline-offset-4 hover:underline">
            192, opción 4
          </a>
          .
        </p>
        <div className="contenedor grid items-center gap-10 pb-16 pt-12 md:grid-cols-[1.4fr_1fr] md:pb-24 md:pt-16">
          <div>
            <h1 id="care-titulo" className="titular text-[clamp(48px,8.5vw,140px)]">
              Nunca estarás solo.
            </h1>
            <p className="mt-6 max-w-[46ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed text-muted">
              Poku Care será el programa de Poku Poku que financiará atención psicológica para quien la necesita y no puede pagarla.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 max-md:justify-center">
              <span aria-disabled="true" className="inline-flex h-14 items-center gap-2.5 rounded-full bg-fg/85 px-7 text-[16px] font-medium text-on-fg">
                Reglamento: próximamente
              </span>
              <BotonEnlace href="/ruta-de-crisis" tamano="lg" className="bg-bg">
                Ver la ruta de crisis <ArrowUpRight size={18} aria-hidden />
              </BotonEnlace>
            </div>
          </div>
          <div className="mx-auto grid aspect-square w-[min(72vw,420px)] place-items-center rounded-full bg-bg">
            <div className="w-[74%]">
              <PersonajeCliente id="brote" momento="saludo" etiqueta="Brote saludando" />
            </div>
          </div>
        </div>
      </section>

      {/* Por qué existe */}
      <section aria-labelledby="care-decision" className="bg-bg py-20 md:py-28">
        <div className="contenedor grid items-center gap-12 md:grid-cols-[1fr_1.3fr]">
          <div className="mx-auto grid aspect-square w-[min(64vw,360px)] place-items-center rounded-full bg-card">
            <div className="w-[72%]">
              <PersonajeCliente id="brote" momento="pensativo" etiqueta="Brote pensando" />
            </div>
          </div>
          <div>
            <h2 id="care-decision" className="titular text-[clamp(40px,5.6vw,88px)]">
              Nace de una decisión.
            </h2>
            <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-muted">
              Quien funda Poku Poku decidió que una parte de lo que gane la empresa vaya a personas con dificultades emocionales o de salud mental que no pueden pagar un psicólogo. Si la empresa crece, el aporte crece.
            </p>
            <p className="mt-8 border-l-4 border-brand pl-4 text-[18px] font-bold tracking-[-0.02em] max-md:mx-auto max-md:w-fit">
              Un compromiso que se cumple, no una causa que se vende.
            </p>
          </div>
        </div>
      </section>

      {/* Lo que hará */}
      <section aria-labelledby="care-formas" className="py-20 md:py-28">
        <div className="contenedor">
          <h2 id="care-formas" className="titular text-[clamp(40px,5.6vw,88px)]">
            Tres formas de ayudar.
          </h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {FORMAS.map((f, i) => (
              <li key={f.t} className="rounded-[24px] bg-white p-7">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-[16px] font-bold">{i + 1}</span>
                <p className="mt-5 text-[20px] font-bold tracking-[-0.02em]">{f.t}</p>
                <p className="mt-2 text-[16px] leading-relaxed text-muted">{f.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Cuándo abre */}
      <section aria-labelledby="care-cuando" className="bg-fg py-20 text-on-fg md:py-28">
        <div className="contenedor grid items-center gap-12 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 id="care-cuando" className="titular text-[clamp(40px,5.6vw,88px)]">
              ¿Cuándo abre?
            </h2>
            <p className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-on-fg/75">
              Poku Care no arranca el mismo día que la App. Abrirá cuando se cumplan estas tres condiciones, y la primera convocatoria se anunciará en esta página.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -top-[88px] right-4 w-[96px] md:w-[110px]">
              <PersonajeCliente id="brote" momento="trabajando" etiqueta="Brote trabajando" />
            </div>
            <ol className="flex flex-col gap-3">
              {CONDICIONES.map((c, i) => (
                <li key={c.t} className="flex items-start gap-4 rounded-[24px] bg-brand p-5 text-fg md:p-6">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-fg text-[16px] font-bold text-on-fg">{i + 1}</span>
                  <span>
                    <span className="block text-[19px] font-bold tracking-[-0.02em]">{c.t}</span>
                    <span className="mt-1 block text-[16px] leading-relaxed text-fg/80">{c.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Lo que no se negocia */}
      <section aria-labelledby="care-principios" className="bg-bg py-20 md:py-28">
        <div className="contenedor">
          <h2 id="care-principios" className="titular text-[clamp(40px,5.6vw,88px)]">
            Sin requisitos.
            <br />
            Sin exposición.
          </h2>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <li className="border-t-4 border-brand pt-5">
              <p className="text-[19px] font-bold tracking-[-0.02em]">Sin requisitos de la App</p>
              <p className="mt-2 text-[16px] leading-relaxed text-muted">No necesitas descargar ni pagar Poku Poku.</p>
            </li>
            <li className="border-t-4 border-brand pt-5">
              <p className="text-[19px] font-bold tracking-[-0.02em]">Sin exposición</p>
              <p className="mt-2 text-[16px] leading-relaxed text-muted">Sin fotos, testimonios ni nombres.</p>
            </li>
            <li className="border-t-4 border-brand pt-5">
              <p className="text-[19px] font-bold tracking-[-0.02em]">Datos protegidos</p>
              <p className="mt-2 text-[16px] leading-relaxed text-muted">
                Lo que cuentes nunca se usa para vender nada. Lee la{" "}
                <Link href="/politica-de-privacidad" className="font-medium text-fg underline underline-offset-4">
                  política de privacidad
                </Link>
                .
              </p>
            </li>
            <Confirmar nota="Confirmar que se publicará un informe cada trimestre desde la apertura." bloque>
              <li className="list-none border-t-4 border-brand pt-5">
                <p className="text-[19px] font-bold tracking-[-0.02em]">Cuentas claras</p>
                <p className="mt-2 text-[16px] leading-relaxed text-muted">Un informe público cada trimestre.</p>
              </li>
            </Confirmar>
          </ul>
        </div>
      </section>

      <Preguntas
        preguntas={PREGUNTAS}
        titulo="Preguntas sobre Poku Care"
        personaje="brote"
        nombre="Brote"
        frase="Yo también me lo pregunté."
        abiertaInicial={0}
      />

      {/* Recordatorio final: no es un servicio de urgencias */}
      <section className="pb-20 md:pb-28">
        <div className="contenedor">
          {/* Banner verde con Brote asomado por el borde inferior */}
          <div className="relative flex flex-col items-center gap-8 overflow-hidden rounded-[40px] bg-brand px-6 pt-12 text-center text-fg md:flex-row md:items-end md:justify-between md:px-14 md:pt-14 md:text-left">
            <div className="max-w-[620px] md:pb-14">
              <p className="text-[clamp(26px,3.2vw,44px)] font-bold leading-[1.08] tracking-[-0.03em]">
                Poku Care no reemplaza la atención de urgencias ni la de tu EPS.
              </p>
              <a
                href="tel:123"
                className="focus-ring mt-7 inline-flex h-14 items-center gap-2.5 rounded-full bg-fg px-7 text-[16px] font-medium text-on-fg transition-colors hover:bg-fg/85"
              >
                <Phone size={18} aria-hidden /> Si estás en riesgo, llama a la 123
              </a>
            </div>
            <div className="-mt-4 w-[min(80vw,340px)] shrink-0 translate-y-[8%] md:-my-6 md:w-[400px] md:mr-6">
              <PersonajeCliente id="brote" momento="saludo" etiqueta="Brote saludando" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
