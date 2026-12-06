"use client";

/**
 * /funciones/finanzas · «Herramientas para tu plata»: las 4 herramientas de Finanzas de la App
 * (docs/finanzas/plan-herramientas.md en el repo de la App): plan para salir de deudas, fondo de emergencia,
 * detector de fugas y fuentes de ingreso con la ayuda para negociar el salario. Solo dice lo que la App hace
 * hoy; las cifras son ejemplos con datos de muestra.
 */
import { useRef } from "react";
import { Personaje } from "~/personajes/Personaje";
import { useGsap } from "~/motion/useGsap";
import { CURVA, DURACION } from "~/motion/tokens";

interface Herramienta {
  titulo: string;
  texto: string;
  puntos: string[];
  /** Cifra de ejemplo en grande */
  cifra: string;
  cifraTexto: string;
  frase: string;
}

const HERRAMIENTAS: Herramienta[] = [
  {
    titulo: "Plan para salir de deudas",
    texto: "Pones cuánto puedes pagar al mes y Centavo compara tres caminos, mes a mes, hasta que todo queda en cero.",
    puntos: ["Bola de nieve: la más pequeña primero", "Avalancha: la de mayor interés primero", "Híbrida: las que cierras rápido y luego por interés"],
    cifra: "14 meses",
    cifraTexto: "para quedar sin deudas",
    frase: "Con $100.000 más al mes, terminas 4 meses antes.",
  },
  {
    titulo: "Fondo de emergencia",
    texto: "La meta sale de tus gastos esenciales de verdad: 3, 4 o 6 meses de colchón, con el ritmo que te alcanza.",
    puntos: ["Ritmos de 5, 10 o 20 % de tu ingreso", "El orden: colchón, deudas caras, fondo y metas", "Aviso el día de sueldo para apartar el ahorro"],
    cifra: "$7,2 M",
    cifraTexto: "meta para 4 meses",
    frase: "Hoy es día de sueldo. ¿Apartamos los $250.000 del fondo?",
  },
  {
    titulo: "Detector de fugas",
    texto: "Revisa tus gastos de los últimos 30 días y te muestra por dónde se va la plata sin que lo notes.",
    puntos: ["Domicilios y gastos hormiga", "Comisiones del banco y 4x1000", "Suscripciones que se repiten", "Reto de 30 días para recortarlas"],
    cifra: "$186.000",
    cifraTexto: "al mes que podrías ahorrar",
    frase: "Pagas dos apps de música. Con una te ahorras $16.900 al mes.",
  },
  {
    titulo: "Fuentes de ingreso",
    texto: "Cuánto pesa cada ingreso, qué tanto dependes del principal y cuántos meses aguantarías si se va.",
    puntos: ["Comparación con los 6 meses anteriores", "Meses que aguantas con tus ahorros", "Ayuda con IA para preparar la conversación del aumento"],
    cifra: "82 %",
    cifraTexto: "viene de tu salario",
    frase: "Dependes mucho de una sola fuente. ¿Miramos cómo sumar otra?",
  },
];

export function HerramientasFinanzas() {
  const raiz = useRef<HTMLElement>(null);
  useGsap(raiz, (gsap, _ScrollTrigger, el) => {
    el.querySelectorAll<HTMLElement>("[data-tarjeta]").forEach((t, i) => {
      gsap.from(t, {
        y: 50,
        opacity: 0,
        duration: DURACION.largo,
        ease: CURVA.entrada,
        delay: (i % 2) * 0.1,
        scrollTrigger: { trigger: t, start: "top 85%", once: true },
      });
    });
  });

  return (
    <section ref={raiz} aria-labelledby="herramientas-finanzas" className="bg-canvas py-20 md:py-28">
      <div className="contenedor">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Herramientas</p>
            <h2 id="herramientas-finanzas" className="mt-3 max-w-[18ch] text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
              Para salir de deudas y ahorrar en serio.
            </h2>
            <p className="mt-5 max-w-[48ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-muted">
              Cuatro herramientas que trabajan con tus propios movimientos. Todo se calcula en tu dispositivo.
            </p>
          </div>
          <div className="w-[130px] shrink-0 self-center md:self-end">
            <Personaje id="centavo" momento="aprobando" fluido etiqueta="Centavo, el personaje de las finanzas" />
          </div>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {HERRAMIENTAS.map((h) => (
            <li key={h.titulo} data-tarjeta className="card flex flex-col gap-5 p-6 md:p-8">
              <div>
                <h3 className="text-[clamp(22px,2.2vw,28px)] font-bold leading-tight tracking-[-0.02em]">{h.titulo}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-muted">{h.texto}</p>
              </div>
              <ul className="flex flex-col gap-2 text-[15px] leading-snug">
                {h.puntos.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-fg" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto rounded-[20px] bg-bg p-4">
                <p className="flex items-baseline gap-2">
                  <span className="text-[clamp(28px,3vw,38px)] font-bold leading-none tracking-[-0.03em]">{h.cifra}</span>
                  <span className="text-[14px] text-muted">{h.cifraTexto}</span>
                </p>
                <p className="mt-3 text-[15px] leading-snug">
                  <span className="font-medium">Centavo:</span> «{h.frase}»
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[13px] text-dim">
          Ejemplos con datos de muestra. Los cálculos son aproximados y Centavo no recomienda inversiones ni productos financieros.
        </p>
      </div>
    </section>
  );
}
