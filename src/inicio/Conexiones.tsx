"use client";

/**
 * "Lo que ninguna otra App conecta": tarjetas de conexión entre módulos, cada una dicha por dos
 * personajes, con los textos de ejemplo del modo demo de la App (src/lib/asistentes/conexiones.ts).
 */
import { useRef } from "react";
import type { AsistenteId } from "@/lib/asistentes/tipos";
import { Personaje } from "~/personajes/Personaje";
import { PERSONAJES } from "~/personajes/Personaje";
import { useGsap } from "~/motion/useGsap";
import { CURVA, DURACION, SQUASH } from "~/motion/tokens";
import { TextoRevelado } from "~/motion/TextoRevelado";

const CONEXIONES: { par: [AsistenteId, AsistenteId]; texto: string }[] = [
  { par: ["antojo", "centavo"], texto: "Si esperas al 15, compras los audífonos sin tocar el ahorro." },
  { par: ["brote", "tuerca"], texto: "Las semanas que cumples el gym terminas un 30 % más de tareas." },
  { par: ["cima", "centavo"], texto: "Al ritmo actual, tu meta de viaje llega en marzo. Con $50.000 más al mes, en enero." },
  { par: ["brote", "centavo"], texto: "Este mes gastaste 40 % menos en domicilios desde que cocinas 3 veces por semana." },
];

export function Conexiones() {
  const raiz = useRef<HTMLElement>(null);

  useGsap(raiz, (gsap, ScrollTrigger, el) => {
    const tarjetas = el.querySelectorAll("[data-tarjeta]");
    gsap.set(tarjetas, { y: 60, opacity: 0 });
    ScrollTrigger.batch(tarjetas, {
      start: "top 85%",
      once: true,
      onEnter: (lote) => {
        gsap.to(lote, { y: 0, opacity: 1, duration: DURACION.largo, ease: CURVA.entrada, stagger: 0.12 });
        // Los dos personajes de cada tarjeta dan un brinco al llegar
        lote.forEach((t, i) => {
          const pjs = t.querySelectorAll("[data-pj]");
          gsap
            .timeline({ delay: 0.3 + i * 0.12 })
            .set(pjs, { transformOrigin: "50% 100%" })
            .to(pjs, { ...SQUASH.agachado, duration: DURACION.micro, stagger: 0.08 })
            .to(pjs, { ...SQUASH.estirado, y: -18, duration: DURACION.corto, ease: "power2.out", stagger: 0.08 })
            .to(pjs, { ...SQUASH.normal, y: 0, duration: DURACION.medio, ease: CURVA.elastico, stagger: 0.08 });
        });
      },
    });
  });

  return (
    <section ref={raiz} aria-labelledby="conexiones-titulo" className="bg-bg py-24 md:py-36">
      <div className="contenedor">
        <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Lo que ninguna otra App conecta</p>
        <h2 id="conexiones-titulo" className="sr-only">
          Tu plata no vive aparte de tu vida. Aquí tampoco.
        </h2>
        <TextoRevelado como="p" lineas={["Tu plata no vive", "aparte de tu vida.", "Aquí tampoco."]} className="titular mt-4 text-[clamp(40px,6.6vw,104px)]" />
        <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-muted">
          Como tus gastos, hábitos, tareas y metas viven juntos, los personajes ven cosas que ninguna App suelta puede ver. Y te las dicen entre dos.
        </p>

        <ul className="mt-14 grid gap-4 md:grid-cols-2">
          {CONEXIONES.map(({ par, texto }) => (
            <li key={texto} data-tarjeta className="card flex flex-col gap-6 p-6 md:p-8">
              <div className="flex items-end">
                <div data-pj>
                  <Personaje id={par[0]} momento="feliz" size={92} />
                </div>
                <div data-pj className="-ml-5">
                  <Personaje id={par[1]} momento="aprobando" size={92} />
                </div>
                <p className="mb-2 ml-3 text-[13px] text-muted">
                  {PERSONAJES[par[0]].nombre} + {PERSONAJES[par[1]].nombre}
                  <br />
                  {PERSONAJES[par[0]].area} y {PERSONAJES[par[1]].area.toLowerCase()}
                </p>
              </div>
              <p className="text-[clamp(20px,2vw,26px)] font-bold leading-snug tracking-[-0.02em]">«{texto}»</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[13px] text-dim">Ejemplos con datos de muestra. En la App salen de tus propios datos.</p>
      </div>
    </section>
  );
}
