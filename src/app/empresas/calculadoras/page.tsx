import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PersonajeCliente } from "~/sitio/PersonajeCliente";
import { CALCULADORAS } from "~/empresas/calculadoras/datos";
import { CierreEmpresas } from "~/empresas/inicio/Secciones";

export const metadata: Metadata = {
  title: "Calculadoras gratis para tu negocio",
  description:
    "Precio de venta, margen y markup, punto de equilibrio, seguridad social del independiente y facturación electrónica. Calculadoras gratis, sin registro, con los valores legales vigentes en Colombia.",
  alternates: { canonical: "/empresas/calculadoras" },
  robots: { index: true, follow: true },
};

export default function Calculadoras() {
  return (
    <main>
      <section aria-labelledby="calculadoras" className="seccion-verde pb-16 pt-[140px] md:pt-[170px]">
        <div className="contenedor grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 id="calculadoras" className="titular text-[clamp(40px,8.6vw,140px)]">
              Calculadoras
              <br />
              gratis.
            </h1>
            <p className="mt-6 max-w-[46ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed">Las mismas de la app, funcionando aquí sin registro. Con los valores legales vigentes en Colombia.</p>
          </div>
          <div className="mx-auto w-[min(72vw,340px)] md:w-full md:max-w-[480px]">
            <PersonajeCliente id="centavo" momento="pensativo" etiqueta="Centavo, pensando" />
          </div>
        </div>
      </section>
      <section aria-label="Las calculadoras" className="contenedor py-16 md:py-24">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CALCULADORAS.map((c) => (
            <li key={c.slug}>
              <Link href={`/empresas/calculadoras/${c.slug}`} className="focus-ring group flex h-full flex-col rounded-[28px] bg-card p-6 transition-colors hover:bg-elev">
                <span className="flex items-start justify-between gap-3">
                  <span className="w-[72px]">
                    <PersonajeCliente id={c.personaje} momento="feliz" />
                  </span>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-bg transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={18} aria-hidden />
                  </span>
                </span>
                <span className="mt-5 text-[24px] font-bold leading-tight tracking-[-0.02em]">{c.titulo}</span>
                <span className="mt-1 text-[16px] text-muted">{c.pregunta}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 rounded-[18px] bg-card px-5 py-4 text-[15px] font-medium">Es una guía para decidir. Confírmalo con tu contador.</p>
      </section>
      <CierreEmpresas />
    </main>
  );
}
