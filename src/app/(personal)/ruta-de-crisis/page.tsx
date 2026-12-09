import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Confirmar } from "~/sitio/Confirmar";
import { PersonajeCliente } from "~/sitio/PersonajeCliente";

export const metadata: Metadata = {
  title: "Ruta de crisis: a quién llamar ahora",
  description: "Si tú o alguien cercano está en riesgo, estas son las líneas gratuitas de Colombia para pedir ayuda ya.",
};

const PASOS = [
  {
    t: "Si hay riesgo para tu vida o la de alguien más",
    d: "Llama a la línea de emergencias. Funciona las 24 horas, desde cualquier celular o fijo, sin saldo.",
    linea: "123",
    tel: "123",
  },
  {
    t: "Si necesitas hablar con alguien ahora",
    d: "La línea de salud mental del Ministerio de Salud te escucha y te orienta. Marca 192 y elige la opción 4.",
    linea: "192, opción 4",
    tel: "192",
  },
  {
    t: "Si necesitas que te atiendan",
    d: "Ve al servicio de urgencias más cercano o al de tu EPS. Una crisis de salud mental es una urgencia y tienen que atenderte.",
    linea: null,
    tel: null,
  },
];

export default function RutaDeCrisis() {
  return (
    <main>
      <section aria-labelledby="crisis-titulo" className="seccion-verde overflow-hidden pb-16 pt-[110px] md:pb-24 md:pt-[150px]">
        <div className="contenedor grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h1 id="crisis-titulo" className="titular text-[clamp(48px,8.5vw,140px)]">
              No estás solo.
            </h1>
            <p className="mt-6 max-w-[46ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed text-muted">
              Si tú o alguien cercano está pasando por un momento muy difícil, estas líneas son gratuitas y atienden en toda Colombia.
            </p>
          </div>
          <div className="mx-auto w-[min(56vw,300px)]">
            <PersonajeCliente id="brote" momento="preocupado" etiqueta="Brote acompañándote" />
          </div>
        </div>
      </section>

      <section aria-labelledby="crisis-pasos" className="py-20 md:py-28">
        <div className="contenedor">
          <h2 id="crisis-pasos" className="text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
            Qué hacer, según cómo estés.
          </h2>
          <ol className="mt-12 flex flex-col gap-4">
            {PASOS.map((p, i) => (
              <li key={p.t} className="card flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
                <div className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-[16px] font-bold">{i + 1}</span>
                  <div>
                    <p className="text-[20px] font-bold tracking-[-0.02em]">{p.t}</p>
                    <p className="mt-2 max-w-[60ch] text-[16px] leading-relaxed text-muted">{p.d}</p>
                  </div>
                </div>
                {p.tel ? (
                  <a
                    href={`tel:${p.tel}`}
                    className="focus-ring inline-flex h-14 shrink-0 items-center justify-center gap-2.5 rounded-full bg-fg px-7 text-[17px] font-bold text-on-fg transition-colors hover:bg-fg/85"
                  >
                    <Phone size={18} aria-hidden /> Llamar a la {p.linea}
                  </a>
                ) : null}
              </li>
            ))}
          </ol>

          <Confirmar nota="Verificar en minsalud.gov.co que la Línea 106 de salud mental atiende a nivel nacional antes de publicarla." bloque>
            <p className="mt-6 text-[16px] text-muted">
              También puedes llamar a la <span className="font-bold text-fg">Línea 106</span>, de orientación en salud mental.
            </p>
          </Confirmar>

          <p className="mt-10 rounded-[24px] bg-card p-6 text-[16px] leading-relaxed text-muted">
            Poku Poku y Poku Care no son servicios de urgencias. Si estás en peligro, llama primero.{" "}
            <Link href="/poku-care" className="font-medium text-fg underline underline-offset-4">
              Conoce Poku Care
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
