"use client";

/**
 * /funciones/habitos · «Brote entrena contigo»: los 35 ejercicios animados de la App (catálogo ejerciciosBrote).
 * Un solo ejercicio animado a la vez, grande; los demás son miniaturas quietas que se tocan para verlo.
 * Mientras nadie elige, cambia solo cada pocos segundos (no con movimiento reducido ni fuera de pantalla).
 */
import { useEffect, useRef, useState } from "react";
import { ejerciciosBrote } from "@/lib/asistentes/catalogo";
import { cn } from "@/utils/cn";
import { Personaje } from "~/personajes/Personaje";
import { useMotion } from "~/motion/MotionProvider";
import { useEnPantalla } from "~/motion/hooks";

const INICIALES = 12;
const CADA_MS = 4500;

export function GaleriaEntreno() {
  const caja = useRef<HTMLElement>(null);
  const visible = useEnPantalla(caja, "0px");
  const { reducido } = useMotion();
  const [elegido, setElegido] = useState(0);
  const [tocado, setTocado] = useState(false);
  const [todos, setTodos] = useState(false);
  const lista = todos ? ejerciciosBrote : ejerciciosBrote.slice(0, INICIALES);
  const actual = ejerciciosBrote[elegido];

  // Pasa solo al siguiente mientras nadie haya elegido uno
  useEffect(() => {
    if (tocado || reducido || !visible) return;
    const t = setInterval(() => setElegido((i) => (i + 1) % INICIALES), CADA_MS);
    return () => clearInterval(t);
  }, [tocado, reducido, visible]);

  return (
    <section ref={caja} aria-labelledby="habitos-ejercicios" className="py-20 md:py-28">
      <div className="contenedor grid items-start gap-10 lg:grid-cols-[minmax(0,460px)_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Rutina</p>
          <h2 id="habitos-ejercicios" className="mt-3 max-w-[16ch] text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
            Brote hace el ejercicio contigo.
          </h2>
          <p className="mt-5 max-w-[44ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-muted">
            Cuando un hábito es un ejercicio de tu rutina, Brote te muestra cómo se hace: {ejerciciosBrote.length} ejercicios, del gym o de la casa.
          </p>
          <div className="mt-8 flex flex-col items-center rounded-[28px] bg-card px-6 pb-6 pt-4" aria-live="polite">
            <div className="w-full max-w-[280px]">
              <Personaje key={actual.slug} id="brote" estado={`ejercicio:${actual.slug}`} fluido entrada="pop" interactivo={false} etiqueta={`Brote, ${actual.nombre.toLowerCase()}`} />
            </div>
            <p className="mt-2 text-center text-[18px] font-bold leading-snug">{actual.nombre}</p>
          </div>
        </div>

        <div>
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 xl:grid-cols-6" aria-label="Ejercicios de Brote">
            {lista.map((e, i) => (
              <li key={e.slug}>
                <button
                  type="button"
                  aria-pressed={elegido === i}
                  onClick={() => {
                    setElegido(i);
                    setTocado(true);
                  }}
                  className={cn(
                    "focus-ring flex h-full w-full cursor-pointer flex-col items-center rounded-[20px] bg-bg px-1.5 pb-2.5 pt-1.5 transition-colors duration-200 hover:bg-elev",
                    elegido === i && "ring-2 ring-fg",
                  )}
                >
                  <Personaje id="brote" estado={`ejercicio:${e.slug}`} size={76} quieto interactivo={false} />
                  <span className="mt-1 line-clamp-2 text-center text-[12.5px] leading-tight">{e.nombre}</span>
                </button>
              </li>
            ))}
          </ul>
          {!todos ? (
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => setTodos(true)}
                className="focus-ring min-h-11 cursor-pointer rounded-full bg-fg px-5 text-[15px] font-medium text-on-fg transition-opacity hover:opacity-90"
              >
                Ver los {ejerciciosBrote.length} ejercicios
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
