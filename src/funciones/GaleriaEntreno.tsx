"use client";

/**
 * /funciones/habitos · «Brote hace el ejercicio contigo»: los 35 ejercicios animados de la App (catálogo ejerciciosBrote)
 * en un carrusel a la derecha. Solo el del centro se anima; los vecinos asoman quietos. Se desliza con el dedo,
 * con las flechas o con el teclado, y avanza solo mientras nadie lo toca (no con movimiento reducido ni fuera de pantalla).
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ejerciciosBrote } from "@/lib/asistentes/catalogo";
import { cn } from "@/utils/cn";
import { Personaje } from "~/personajes/Personaje";
import { useMotion } from "~/motion/MotionProvider";
import { useEnPantalla } from "~/motion/hooks";

const CADA_MS = 4500;
const TOTAL = ejerciciosBrote.length;

export function GaleriaEntreno() {
  const caja = useRef<HTMLElement>(null);
  const pista = useRef<HTMLUListElement>(null);
  const visible = useEnPantalla(caja, "0px");
  const { reducido } = useMotion();
  const [actual, setActual] = useState(0);
  const [tocado, setTocado] = useState(false);
  // A dónde va el carrusel: varios toques seguidos a la flecha suman aunque el desplazamiento no haya terminado
  const destino = useRef(0);
  const quieto = useRef<ReturnType<typeof setTimeout>>(undefined);
  const ejercicio = ejerciciosBrote[actual];

  // El del centro es el que está más cerca de la mitad de la pista
  const medir = useCallback(() => {
    const el = pista.current;
    if (!el) return 0;
    const centro = el.scrollLeft + el.clientWidth / 2;
    let mejor = 0;
    let menor = Infinity;
    el.querySelectorAll<HTMLElement>("[data-slide]").forEach((li, i) => {
      const d = Math.abs(li.offsetLeft + li.offsetWidth / 2 - centro);
      if (d < menor) {
        menor = d;
        mejor = i;
      }
    });
    setActual(mejor);
    return mejor;
  }, []);

  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    let raf = 0;
    const alScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(medir);
      // Al detenerse (también al deslizar con el dedo), el que quedó al centro pasa a ser el destino
      clearTimeout(quieto.current);
      quieto.current = setTimeout(() => {
        destino.current = medir();
      }, 160);
    };
    medir();
    el.addEventListener("scroll", alScroll, { passive: true });
    window.addEventListener("resize", alScroll);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(quieto.current);
      el.removeEventListener("scroll", alScroll);
      window.removeEventListener("resize", alScroll);
    };
  }, [medir]);

  const ir = useCallback(
    (i: number) => {
      const el = pista.current;
      const n = ((i % TOTAL) + TOTAL) % TOTAL;
      destino.current = n;
      const li = el?.querySelectorAll<HTMLElement>("[data-slide]")[n];
      if (!el || !li) return;
      el.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - el.clientWidth / 2, behavior: reducido ? "auto" : "smooth" });
    },
    [reducido],
  );

  // Pasa solo al siguiente mientras nadie lo haya tocado
  useEffect(() => {
    if (tocado || reducido || !visible) return;
    const t = setInterval(() => ir(destino.current + 1), CADA_MS);
    return () => clearInterval(t);
  }, [tocado, reducido, visible, ir]);

  const mover = (paso: number) => {
    setTocado(true);
    ir(destino.current + paso);
  };

  return (
    <section ref={caja} aria-labelledby="habitos-ejercicios" className="overflow-hidden py-20 md:py-28">
      <div className="contenedor grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-14">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Rutina</p>
          <h2 id="habitos-ejercicios" className="mt-3 max-w-[16ch] text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
            Brote hace el ejercicio contigo.
          </h2>
          <p className="mt-5 max-w-[44ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-muted">
            Cuando un hábito es un ejercicio de tu rutina, Brote te muestra cómo se hace: {TOTAL} ejercicios, del gym o de la casa.
          </p>

          {/* Escritorio: el nombre del ejercicio y las flechas quedan junto al texto */}
          <div className="mt-10 hidden lg:block" aria-live="polite">
            <p className="text-[14px] tabular-nums text-muted">
              {actual + 1} de {TOTAL}
            </p>
            <p className="mt-1 min-h-[2.3em] text-[clamp(24px,2.4vw,34px)] font-bold leading-[1.1] tracking-[-0.02em]">{ejercicio.nombre}</p>
            <Flechas className="mt-6" onMover={mover} />
          </div>
        </div>

        <div className="-mx-4 [container-type:inline-size] lg:mx-0">
          <ul
            ref={pista}
            tabIndex={0}
            role="region"
            aria-roledescription="carrusel"
            aria-label="Ejercicios de Brote: desliza para verlos"
            onPointerDown={() => setTocado(true)}
            onWheel={() => setTocado(true)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                mover(1);
              }
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                mover(-1);
              }
            }}
            className="focus-ring flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-[16cqw] py-2 [scrollbar-width:none] sm:px-[22cqw] lg:px-[16cqw] [&::-webkit-scrollbar]:hidden"
          >
            {ejerciciosBrote.map((e, i) => {
              const centro = actual === i;
              return (
                <li key={e.slug} data-slide aria-current={centro || undefined} className="w-[68cqw] shrink-0 snap-center sm:w-[56cqw] lg:w-[68cqw]">
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-hidden={!centro || undefined}
                    onClick={() => {
                      setTocado(true);
                      ir(i);
                    }}
                    className={cn(
                      "flex w-full cursor-pointer flex-col items-center rounded-[28px] bg-card px-5 pb-6 pt-4 transition-[opacity,transform] duration-300",
                      centro ? "opacity-100" : "scale-[0.9] opacity-45",
                    )}
                  >
                    <span className="block w-full max-w-[320px]">
                      <Personaje
                        id="brote"
                        estado={`ejercicio:${e.slug}`}
                        fluido
                        quieto={!centro}
                        interactivo={false}
                        sinCupo
                        etiqueta={centro ? `Brote, ${e.nombre.toLowerCase()}` : undefined}
                      />
                    </span>
                    <span className="mt-2 text-center text-[17px] font-bold leading-snug lg:hidden">{e.nombre}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Celular y tableta: contador y flechas debajo del carrusel */}
        <div className="flex items-center justify-between lg:hidden">
          <p className="text-[14px] tabular-nums text-muted" aria-live="polite">
            {actual + 1} de {TOTAL}
          </p>
          <Flechas onMover={mover} />
        </div>
      </div>
    </section>
  );
}

function Flechas({ onMover, className }: { onMover: (paso: number) => void; className?: string }) {
  const boton =
    "focus-ring grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-fg text-on-fg transition-colors duration-200 hover:bg-fg/80";
  return (
    <div className={cn("flex gap-2", className)}>
      <button type="button" onClick={() => onMover(-1)} aria-label="Ejercicio anterior" className={boton}>
        <ArrowLeft size={20} aria-hidden />
      </button>
      <button type="button" onClick={() => onMover(1)} aria-label="Ejercicio siguiente" className={boton}>
        <ArrowRight size={20} aria-hidden />
      </button>
    </div>
  );
}
