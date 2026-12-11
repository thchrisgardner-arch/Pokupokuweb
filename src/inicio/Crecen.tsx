"use client";

/**
 * Crecen contigo: XP y niveles, rachas, logros y vínculos (datos reales de la App: tabla de XP, logros y
 * las 4 etapas de crecimiento por vínculo). Centavo en sus etapas Inicial, Crece y Experto (arte de vínculo, a
 * escala); la cuarta, Leyenda, queda en silueta con candado.
 */
import { useRef } from "react";
import { Flame, Lock } from "lucide-react";
import { CRECIMIENTO_LABEL, RANGO_CRECIMIENTO, type EtapaCrecimiento } from "@/lib/asistentes/crecimiento";
import { Personaje } from "~/personajes/Personaje";
import { etapaVinculo } from "@/lib/asistentes/catalogo";
import { useGsap } from "~/motion/useGsap";
import { CURVA, DURACION } from "~/motion/tokens";
import { TextoRevelado } from "~/motion/TextoRevelado";
import { RachaViva } from "./RachaViva";

const ETAPAS: EtapaCrecimiento[] = ["inicial", "crece", "experto"];
const LOGROS = ["Primer movimiento", "Semana constante", "Mes en verde", "Día perfecto", "Obra terminada", "Primera cumbre", "Compra planificada"];
const XP = [
  { accion: "Registrar un gasto", xp: 5 },
  { accion: "Registrar un ingreso", xp: 10 },
];

export function Crecen() {
  const raiz = useRef<HTMLElement>(null);

  useGsap(raiz, (gsap, ScrollTrigger, el) => {
    const etapas = el.querySelectorAll("[data-etapa]");
    gsap.set(etapas, { transformOrigin: "50% 100%" });
    gsap.from(etapas, {
      scale: 0.6,
      opacity: 0,
      duration: DURACION.medio,
      ease: CURVA.rebote,
      stagger: 0.18,
      scrollTrigger: { trigger: el.querySelector("[data-etapas]"), start: "top 80%", once: true },
    });
    // Contadores que suben
    el.querySelectorAll<HTMLElement>("[data-contar]").forEach((n) => {
      const hasta = Number(n.dataset.contar);
      const estado = { v: 0 };
      gsap.to(estado, {
        v: hasta,
        duration: DURACION.largo,
        ease: "power2.out",
        scrollTrigger: { trigger: n, start: "top 90%", once: true },
        onUpdate: () => (n.textContent = String(Math.round(estado.v))),
      });
    });
    gsap.from(el.querySelectorAll("[data-logro]"), {
      y: 16,
      opacity: 0,
      duration: DURACION.corto,
      stagger: 0.05,
      scrollTrigger: { trigger: el.querySelector("[data-logros]"), start: "top 85%", once: true },
    });
  });

  return (
    <section ref={raiz} aria-labelledby="crecen-titulo" className="seccion-verde py-24 md:py-36">
      <div className="contenedor">
        <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Crecen contigo</p>
        <h2 id="crecen-titulo" className="sr-only">
          Cada cosa que anotas suma. Y ellos lo notan.
        </h2>
        <TextoRevelado como="p" lineas={["Cada cosa que anotas suma.", "Y ellos lo notan."]} className="titular mt-4 text-[clamp(30px,8.8vw,96px)] md:text-[clamp(38px,6vw,96px)]" />

        <div className="mt-14 grid gap-4 lg:grid-cols-[1fr_1.25fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="card-inverse card flex flex-col p-6">
              <p className="text-[14px] font-bold">Niveles</p>
              <p className="figure mt-6 text-[64px]">
                Nv. <span data-contar="6">6</span>
              </p>
              <ul className="mt-4 flex flex-col gap-1 text-[13.5px] text-on-fg/70">
                {XP.map((x) => (
                  <li key={x.accion} className="flex justify-between gap-3">
                    {x.accion} <span className="font-medium text-brand">+{x.xp} XP</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card flex flex-col p-6">
              <p className="text-[14px] font-bold">Rachas</p>
              <p className="figure mt-6 flex items-center gap-2 text-[64px]">
                <Flame size={44} className="text-[var(--char-yellow-shade)]" fill="var(--char-yellow)" aria-hidden />
                <span data-contar="7">7</span>
              </p>
              <p className="mt-4 text-[13.5px] text-muted">días seguidos. ¿Se te pasó uno? La racha se puede reparar con XP, y tus protectores la cuidan si te desapareces.</p>
            </div>
            <div data-logros className="card p-6 sm:col-span-2">
              <p className="text-[14px] font-bold">Logros</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {LOGROS.map((l) => (
                  <li key={l} data-logro className="rounded-full bg-bg px-3.5 py-2 text-[13.5px]">
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="card-warm card p-6 md:p-8">
            <p className="text-[14px] font-bold">Vínculos</p>
            <p className="mt-1 max-w-[46ch] text-[14.5px] text-muted">
              Cada personaje tiene un vínculo contigo, del 1 al 10. Mientras más usas su área, más crece y cambia.
            </p>
            <ol data-etapas className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4">
              {ETAPAS.map((e) => (
                <li key={e} className="flex flex-col items-center text-center">
                  <div data-etapa>
                    <Personaje id="centavo" estado={`vinculo:${etapaVinculo(e)}`} escalaVinculo size={118} etiqueta={`Centavo, nivel ${CRECIMIENTO_LABEL[e]}`} />
                  </div>
                  <p className="mt-3 text-[15px] font-bold">{CRECIMIENTO_LABEL[e]}</p>
                  <p className="text-[12.5px] text-muted">
                    Vínculo {RANGO_CRECIMIENTO[e][0]} a {RANGO_CRECIMIENTO[e][1]}
                  </p>
                </li>
              ))}
              <li className="flex flex-col items-center text-center">
                <div data-etapa className="relative">
                  {/* Silueta: la cuarta etapa es sorpresa */}
                  <Personaje id="centavo" estado="vinculo:leyenda-silueta" size={118} interactivo={false} />
                  <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-bg">
                    <Lock size={18} aria-hidden />
                  </span>
                </div>
                <p className="mt-3 text-[15px] font-bold">???</p>
                <p className="text-[12.5px] text-muted">Llega al vínculo 10 y descúbrelo</p>
              </li>
            </ol>
          </div>
        </div>
        <RachaViva />
      </div>
    </section>
  );
}
