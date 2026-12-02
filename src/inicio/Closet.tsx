"use client";

/**
 * El clóset y el chequeo de ánimo, con los datos reales de la App:
 *  - Clóset: el catálogo de 2027/src/lib/asistentes/closet.ts (accesorios que se ganan por racha, logro,
 *    temporada y vínculo). Al tocar uno, Centavo se lo pone.
 *  - "¿Cómo amaneciste?": las 5 opciones y las respuestas de 2027/src/modules/asistentes/ChequeoAnimo.tsx.
 */
import { useRef, useState } from "react";
import { ACCESORIO_LABEL, type Accesorio, type Momento } from "@/lib/asistentes/tipos";
import { accesorioArte } from "@/lib/asistentes/catalogo";
import { cn } from "@/utils/cn";
import { Personaje, type PersonajeHandle } from "~/personajes/Personaje";
import { useGsap } from "~/motion/useGsap";
import { CURVA, DURACION } from "~/motion/tokens";
import { TextoRevelado } from "~/motion/TextoRevelado";

const CLOSET: { acc: Accesorio; como: string }[] = [
  { acc: "gafas-sol", como: "Racha de 7 días" },
  { acc: "helado", como: "Racha de 15 días" },
  { acc: "bufanda", como: "Racha de 30 días" },
  { acc: "audifonos", como: "Racha de 60 días" },
  { acc: "capa", como: "Racha de 100 días" },
  { acc: "dedo-espuma", como: "Logro «Obra terminada»" },
  { acc: "gorro-navidad", como: "Usa la App en diciembre" },
  { acc: "chef", como: "Vínculo 3" },
  { acc: "patines", como: "Vínculo 5" },
  { acc: "fedora", como: "Vínculo 7" },
  { acc: "corona", como: "Vínculo 10 (Leyenda)" },
];

const ANIMO: { label: string; momento: Momento; respuesta: string }[] = [
  { label: "Mal", momento: "triste", respuesta: "Gracias por decirlo. Hoy vamos suave: dos misiones y nada de regaños." },
  { label: "Bajo", momento: "preocupado", respuesta: "Entendido. Hoy vamos con calma, sin presión." },
  { label: "Normal", momento: "base", respuesta: "Bien. Un día normal también suma." },
  { label: "Bien", momento: "feliz", respuesta: "¡Eso! Aprovechemos el día." },
  { label: "Muy bien", momento: "celebrando", respuesta: "¡Qué bueno! Vamos con toda." },
];

export function Closet() {
  const raiz = useRef<HTMLElement>(null);
  const centavo = useRef<PersonajeHandle>(null);
  const [acc, setAcc] = useState<Accesorio>("gafas-sol");
  const [animo, setAnimo] = useState<number | null>(null);
  const arte = accesorioArte(acc);

  useGsap(raiz, (gsap, ScrollTrigger, el) => {
    gsap.from(el.querySelectorAll("[data-pieza]"), {
      y: 18,
      opacity: 0,
      duration: DURACION.corto,
      ease: CURVA.rebote,
      stagger: 0.04,
      scrollTrigger: { trigger: el.querySelector("[data-piezas]"), start: "top 85%", once: true },
    });
  });

  const ponerse = (a: Accesorio) => {
    setAcc(a);
    centavo.current?.saltar(14);
  };

  return (
    <section ref={raiz} aria-labelledby="closet-titulo" className="py-24 md:py-36">
      <div className="contenedor">
        <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Su clóset y tu ánimo</p>
        <h2 id="closet-titulo" className="sr-only">
          Se visten con lo que logras. Y te preguntan cómo estás.
        </h2>
        <TextoRevelado como="p" lineas={["Se visten con lo que logras.", "Y te preguntan cómo estás."]} className="titular mt-4 text-[clamp(38px,6vw,96px)]" />

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          {/* Clóset */}
          <div className="card p-6 md:p-8">
            <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
              <div className="flex w-full max-w-[260px] shrink-0 flex-col items-center rounded-[28px] bg-bg py-6">
                <Personaje
                  ref={centavo}
                  id="centavo"
                  momento="feliz"
                  estado={arte ? `closet:${arte}` : undefined}
                  size={200}
                  etiqueta={`Centavo con ${ACCESORIO_LABEL[acc].toLowerCase()}`}
                />
                <p className="mt-2 text-[15px] font-bold">{ACCESORIO_LABEL[acc]}</p>
                <p className="text-[13px] text-muted">{CLOSET.find((p) => p.acc === acc)?.como}</p>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[20px] font-bold leading-snug">El clóset</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  Once accesorios que se ganan usando la App: con tu racha, con logros, en diciembre y con el vínculo de cada personaje. Toca uno
                  y Centavo se lo pone.
                </p>
                <ul data-piezas className="mt-5 flex flex-wrap gap-2" aria-label="Accesorios del clóset">
                  {CLOSET.map((p) => (
                    <li key={p.acc} data-pieza>
                      <button
                        type="button"
                        aria-pressed={acc === p.acc}
                        onClick={() => ponerse(p.acc)}
                        className={cn(
                          "focus-ring min-h-10 cursor-pointer rounded-full px-4 text-[14px] font-medium transition-colors duration-200",
                          acc === p.acc ? "bg-fg text-on-fg" : "bg-bg hover:bg-elev",
                        )}
                      >
                        {ACCESORIO_LABEL[p.acc]}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* ¿Cómo amaneciste? */}
          <div className="card card-inverse flex flex-col p-6 md:p-8">
            <p className="text-[20px] font-bold leading-snug">¿Cómo amaneciste?</p>
            <p className="mt-2 text-[15px] leading-relaxed opacity-70">
              La primera vez que abres la App en el día, tu personaje te pregunta. Toma tres segundos, se puede saltar y solo lo ves tú.
            </p>
            <div className="mt-6 grid grid-cols-5 gap-1.5" role="group" aria-label="Tu ánimo de hoy">
              {ANIMO.map((o, i) => (
                <button
                  key={o.label}
                  type="button"
                  aria-pressed={animo === i}
                  onClick={() => setAnimo(i)}
                  className={cn(
                    "focus-ring flex cursor-pointer flex-col items-center gap-1 rounded-[16px] px-1 py-2.5 text-[12.5px] font-medium transition-colors duration-200",
                    animo === i ? "bg-brand text-fg" : "bg-on-fg/10 hover:bg-on-fg/20",
                  )}
                >
                  <Personaje id="brote" momento={o.momento} size={52} interactivo={false} />
                  {o.label}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="mt-auto min-h-[72px] pt-6 text-[16px] leading-snug">
              {animo === null ? (
                <span className="opacity-70">Elige una para ver qué te responde Brote.</span>
              ) : (
                <>
                  <span className="font-bold">Brote:</span> {ANIMO[animo].respuesta}
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
