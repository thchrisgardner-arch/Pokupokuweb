import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PersonajeCliente } from "~/sitio/PersonajeCliente";
import { BotonDemo } from "../marco/EncabezadoEmpresas";
import { NAV_EMPRESAS } from "../config";
import { CALCULADORAS, calculadoraPorSlug } from "./datos";
import { CalculadoraWeb } from "./CalculadoraWeb";

/** Página de una calculadora: título, la calculadora real, cómo se calcula, aviso y «Guarda este cálculo» */
export function PaginaCalculadora({ slug }: { slug: string }) {
  const c = calculadoraPorSlug(slug)!;
  const otras = CALCULADORAS.filter((x) => x.slug !== slug);
  return (
    <main>
      <section aria-labelledby="calc-titulo" className="seccion-verde pb-14 pt-[140px] md:pt-[170px]">
        <div className="contenedor grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
          <div>
            <Link href={NAV_EMPRESAS.calculadoras.href} className="focus-ring inline-flex rounded-full bg-bg px-3 py-1 text-[13px] font-bold">
              Calculadoras gratis
            </Link>
            <h1 id="calc-titulo" className="titular mt-5 text-[clamp(28px,6.4vw,104px)] break-words !leading-[0.98]">
              {c.titulo}
            </h1>
            <p className="mt-5 max-w-[44ch] text-[clamp(18px,1.8vw,24px)] font-medium">{c.pregunta}</p>
          </div>
          <div className="mx-auto w-[min(72vw,340px)] md:w-full md:max-w-[480px]">
            <PersonajeCliente id={c.personaje} momento="pensativo" />
          </div>
        </div>
      </section>

      <section aria-label="Calculadora" className="contenedor py-12 md:py-16">
        <CalculadoraWeb slug={slug} />
      </section>

      <section aria-labelledby="como-se-calcula" className="contenedor grid gap-10 pb-16 md:grid-cols-2 md:pb-24">
        <div>
          <h2 id="como-se-calcula" className="text-[clamp(26px,3vw,40px)] font-bold tracking-[-0.03em]">
            Cómo se calcula
          </h2>
          <ul className="mt-5 flex flex-col gap-3 text-[16px] leading-relaxed text-muted">
            {c.explicacion.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
          <p className="mt-5 rounded-[18px] bg-card px-4 py-3 text-[15px] font-medium">Es una guía para decidir. Confírmalo con tu contador.</p>
        </div>
        <div className="seccion-cobalto-suave flex flex-col justify-between gap-6 rounded-[28px] p-7">
          <div>
            <p className="text-[clamp(24px,2.6vw,34px)] font-bold leading-tight tracking-[-0.02em]">Guarda este cálculo en tu negocio.</p>
            <p className="mt-3 text-[16px] leading-relaxed">En la app, cada cálculo se guarda con su fecha y sus valores legales. Pruébalo con el negocio de ejemplo.</p>
          </div>
          <BotonDemo tamano="lg" />
        </div>
      </section>

      <section aria-labelledby="otras" className="contenedor pb-24">
        <h2 id="otras" className="text-[clamp(22px,2.4vw,32px)] font-bold tracking-[-0.02em]">
          Otras calculadoras
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {otras.map((o) => (
            <li key={o.slug}>
              <Link href={`/empresas/calculadoras/${o.slug}`} className="focus-ring group flex h-full items-start justify-between gap-3 rounded-[22px] bg-card p-5 transition-colors hover:bg-elev">
                <span>
                  <span className="block text-[17px] font-bold leading-tight">{o.titulo}</span>
                  <span className="mt-1 block text-[14px] text-muted">{o.pregunta}</span>
                </span>
                <ArrowUpRight size={18} aria-hidden className="shrink-0 transition-transform group-hover:rotate-45" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
