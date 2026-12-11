import type { Metadata } from "next";
import { Selector } from "~/inicio/Selector";
import { FICHAS } from "~/personajes/fichas";
import { Cierre } from "~/inicio/Cierre";

export const metadata: Metadata = {
  title: "Los seis personajes",
  description: "Centavo, Brote, Tuerca, Tic, Cima y Antojo: seis personajes que cuidan las áreas de tu vida. Conoce su personalidad y sus poderes.",
};

export default function Personajes() {
  return (
    <main>
      <section aria-labelledby="personajes-titulo" className="seccion-verde pb-6 pt-[120px] md:pt-[150px]">
        <div className="contenedor text-center">
          <h1 id="personajes-titulo" className="titular text-[clamp(56px,12vw,190px)]">
            Elige a tu
            <br />
            asistente.
          </h1>
          <p className="mx-auto mt-6 max-w-[52ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed text-muted">
            Cada uno cuida su parte de tu vida, tiene su carácter y crece contigo. En la App eliges a uno como principal, pero los seis trabajan en equipo.
          </p>
        </div>
      </section>
      <Selector titulo={false} />
      <section aria-label="Frases de los personajes" className="py-20 md:py-28">
        <ul className="contenedor grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {/* Server component: el orden sale de FICHAS (Personaje.tsx es de cliente) */}
          {Object.values(FICHAS).map((f) => (
            <li key={f.id} className="rounded-[24px] bg-white p-6">
              <p className="text-[13px] text-muted">
                {f.nombre} · {f.area}
              </p>
              <p className="mt-2 text-[22px] font-bold leading-snug tracking-[-0.02em]">«{f.frase}»</p>
            </li>
          ))}
        </ul>
        <div className="contenedor mt-10 grid gap-3 md:grid-cols-2">
          <div className="rounded-[24px] bg-white p-6 md:p-8">
            <p className="text-[22px] font-bold tracking-[-0.02em]">100 frases cada uno</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">Cada personaje te habla con su carácter según lo que pasa en tu día: cuando cumples, cuando te atrasas o cuando llevas días sin aparecer.</p>
          </div>
          <div className="rounded-[24px] bg-white p-6 md:p-8">
            <p className="text-[22px] font-bold tracking-[-0.02em]">Habla costeño</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">Actívalo en cualquier personaje y te habla como en Barranquilla. Se prende y se apaga por personaje, cuando quieras.</p>
          </div>
        </div>
      </section>
      <Cierre />
    </main>
  );
}
