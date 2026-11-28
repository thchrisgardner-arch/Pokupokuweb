/**
 * Plantilla de las páginas legales. Son textos base: lo que falta va en <Pendiente>, que se ve SIEMPRE
 * (también en producción) para que nunca se publique un dato inventado sin notarlo.
 */
import type { ReactNode } from "react";

export function Pendiente({ children }: { children: ReactNode }) {
  return <mark className="rounded-[6px] bg-warn-fill px-1.5 py-0.5 font-medium text-fg">[CONFIRMAR: {children}]</mark>;
}

export function PaginaLegal({ titulo, actualizado, children }: { titulo: string; actualizado: ReactNode; children: ReactNode }) {
  return (
    <main>
      <section className="seccion-verde pb-14 pt-[120px] md:pt-[150px]">
        <div className="contenedor">
          <h1 className="titular text-[clamp(44px,8vw,120px)]">{titulo}</h1>
          <p className="mt-5 text-[15px] text-muted">Última actualización: {actualizado}</p>
        </div>
      </section>
      <article className="contenedor max-w-[860px] py-16 md:py-20 [&_h2]:mt-12 [&_h2]:text-[26px] [&_h2]:font-bold [&_h2]:tracking-[-0.02em] [&_li]:mt-2 [&_p]:mt-4 [&_p]:text-[17px] [&_p]:leading-relaxed [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:text-[17px] [&_ul]:leading-relaxed">
        <p className="!mt-0 rounded-[18px] bg-card p-5 !text-[15px]">
          Este es un texto base. Debe revisarlo un profesional del derecho antes de publicarse; lo marcado como <Pendiente>dato</Pendiente> falta por completar.
        </p>
        {children}
      </article>
    </main>
  );
}
