"use client";

/**
 * Intro en 3 pasos (01/03 → 03/03), fijada mientras se hace scroll.
 * Sin JavaScript o con movimiento reducido, los tres pasos se ven uno debajo del otro.
 */
import { useRef, useState } from "react";
import { cn } from "@/utils/cn";
import { useMotion } from "~/motion/MotionProvider";
import { useMontado } from "~/motion/hooks";
import { useGsap } from "~/motion/useGsap";
import { ORDEN_PERSONAJES, Personaje } from "~/personajes/Personaje";

const PASOS = [
  { texto: "Anotar tu vida no debería ser una tarea más.", nota: "Las apps de finanzas, de hábitos y de tareas viven separadas. Y tú, saltando entre ellas." },
  { texto: "Escribe como hablas: «Almuerzo 25 mil nequi». Listo.", nota: "Una frase, y queda en su lugar: con monto, categoría, cuenta y fecha." },
  { texto: "Seis personajes se encargan del resto. ¿Los conoces?", nota: "Cada área tiene el suyo. Celebran tus avances y te avisan a tiempo, sin regañar." },
];

// Etiquetas en los colores de los personajes (tokens --char-*), con texto negro de la App
const COLORES_ETIQUETA = ["var(--char-yellow)", "var(--char-lime-soft)", "var(--char-sand)", "var(--char-cream)", "var(--char-gray-light)"];

function Visual({ paso }: { paso: number }) {
  if (paso === 0)
    return (
      <div className="flex items-end justify-center gap-5">
        <div className="w-[min(46vw,280px)]">
          <Personaje id="tuerca" momento="aburrido" fluido />
        </div>
        <div className="mb-[12%] flex flex-col gap-2.5">
          {["App de gastos", "App de hábitos", "App de tareas", "Calendario", "Notas sueltas"].map((a, i) => (
            <span
              key={a}
              className="w-fit rounded-full px-4 py-2 text-[clamp(14px,1.3vw,17px)] font-medium text-fg"
              style={{ background: COLORES_ETIQUETA[i], transform: `rotate(${(i % 2 ? 1 : -1) * (2 + i)}deg)` }}
            >
              {a}
            </span>
          ))}
        </div>
      </div>
    );
  if (paso === 1)
    return (
      <div className="flex flex-col items-center gap-5">
        <span className="rounded-[18px] bg-bg px-6 py-4 text-[clamp(18px,2vw,26px)] ring-1 ring-line-strong">Almuerzo 25 mil nequi</span>
        <div className="flex items-center gap-4">
          <div className="w-[min(40vw,240px)] shrink-0">
            <Personaje id="centavo" momento="aprobando" fluido />
          </div>
          <p className="rounded-[18px] px-4 py-3 text-[clamp(15px,1.3vw,17px)]" style={{ background: "var(--char-yellow)" }}>
            <span className="font-bold">Centavo:</span> Anotado: $ 25.000 en Alimentación.
          </p>
        </div>
      </div>
    );
  return (
    <div className="grid w-[min(88vw,560px)] grid-cols-3 gap-x-3 gap-y-5">
      {ORDEN_PERSONAJES.map((id) => (
        <Personaje key={id} id={id} momento="saludo" fluido />
      ))}
    </div>
  );
}

export function Intro() {
  const raiz = useRef<HTMLElement>(null);
  const [paso, setPaso] = useState(0);
  const montado = useMontado();
  const { reducido } = useMotion();
  // Fijado solo con JavaScript y movimiento completo; si no, los pasos van uno debajo del otro
  const conPin = montado && !reducido;

  useGsap(
    raiz,
    (gsap, ScrollTrigger, el) => {
      if (!conPin) return;
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (s) => setPaso(Math.min(PASOS.length - 1, Math.floor(s.progress * PASOS.length * 0.999))),
      });
      // La sección cambió de alto: el resto de animaciones de scroll se recalculan
      ScrollTrigger.refresh();
      return () => st.kill();
    },
    [conPin],
  );

  return (
    <section ref={raiz} aria-label="Por qué Poku Poku" className={cn("relative", conPin ? "h-[300vh]" : "py-20")}>
      <div className={cn(conPin && "sticky top-0 flex h-dvh items-center overflow-hidden")}>
        <div className="contenedor">
          {conPin ? (
            <div className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
              <div>
                <p className="num text-[15px] font-bold text-muted" aria-live="polite">
                  <span className="text-fg">0{paso + 1}</span>/03
                </p>
                <div className="relative mt-4 min-h-[3.6em] text-[clamp(34px,5.2vw,76px)] font-bold leading-[1.02] tracking-[-0.035em]">
                  {PASOS.map((p, i) => (
                    <p
                      key={i}
                      aria-hidden={i !== paso}
                      className={cn(
                        "absolute inset-x-0 top-0 transition-[transform,opacity] duration-500 ease-(--ease-os)",
                        i === paso ? "translate-y-0 opacity-100" : i < paso ? "-translate-y-8 opacity-0" : "translate-y-8 opacity-0",
                      )}
                    >
                      {p.texto}
                    </p>
                  ))}
                </div>
                <p className="mt-6 max-w-[44ch] text-[17px] leading-relaxed text-muted">{PASOS[paso].nota}</p>
                <div className="mt-8 flex gap-2" aria-hidden>
                  {PASOS.map((_, i) => (
                    <span key={i} className="h-1.5 w-10 overflow-hidden rounded-full bg-elev">
                      <span className={cn("block h-full origin-left rounded-full bg-fg transition-transform duration-500", i <= paso ? "scale-x-100" : "scale-x-0")} />
                    </span>
                  ))}
                </div>
              </div>
              <div key={paso} className="animar-entrada flex min-h-[380px] items-center justify-center">
                <Visual paso={paso} />
              </div>
            </div>
          ) : (
            <ol className="flex flex-col gap-16">
              {PASOS.map((p, i) => (
                <li key={i} className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr]">
                  <div>
                    <p className="num text-[15px] font-bold text-muted">
                      <span className="text-fg">0{i + 1}</span>/03
                    </p>
                    <p className="mt-3 text-[clamp(30px,4.6vw,64px)] font-bold leading-[1.04] tracking-[-0.035em]">{p.texto}</p>
                    <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-muted">{p.nota}</p>
                  </div>
                  <div className="flex justify-center">
                    <Visual paso={i} />
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
