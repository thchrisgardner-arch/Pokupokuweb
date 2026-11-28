"use client";

/**
 * Preguntas en acordeón animado. Respuestas verificadas contra la App; lo pendiente va en <Confirmar>
 * (visible en desarrollo, no se publica).
 */
import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/utils/cn";
import type { AsistenteId } from "@/lib/asistentes/tipos";
import { Personaje } from "~/personajes/Personaje";
import { Confirmar } from "~/sitio/Confirmar";
import { PREGUNTAS_INICIO, type Pregunta } from "./preguntas-datos";

export type { Pregunta };

function Item({ q, abierta, alternar }: { q: Pregunta; abierta: boolean; alternar: () => void }) {
  const id = useId();
  const item = (
    <li className="border-b border-line-strong">
      <h3>
        <button
          type="button"
          aria-expanded={abierta}
          aria-controls={`${id}-r`}
          id={`${id}-p`}
          onClick={alternar}
          className="focus-ring flex w-full cursor-pointer items-center justify-between gap-6 rounded-[8px] py-6 text-left text-[clamp(18px,1.8vw,24px)] font-bold tracking-[-0.02em]"
        >
          {q.p}
          <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full transition-[transform,background-color] duration-300", abierta ? "rotate-45 bg-fg text-on-fg" : "bg-card")}>
            <Plus size={18} aria-hidden />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-r`}
        role="region"
        aria-labelledby={`${id}-p`}
        className={cn("grid transition-[grid-template-rows] duration-500 ease-(--ease-os)", abierta ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
      >
        <div className="overflow-hidden">
          <p className={cn("max-w-[62ch] pb-6 text-[16.5px] leading-relaxed text-muted transition-opacity duration-500", abierta ? "opacity-100" : "opacity-0")}>{q.r}</p>
        </div>
      </div>
    </li>
  );
  return q.confirmar ? (
    <Confirmar nota={q.confirmar} bloque>
      {item}
    </Confirmar>
  ) : (
    item
  );
}

export function Preguntas({
  preguntas = PREGUNTAS_INICIO,
  titulo = "Lo que seguro te estás preguntando",
  personaje = "antojo",
  nombre = "Antojo",
  frase = "Yo también me lo pregunté.",
  abiertaInicial = 1,
}: {
  preguntas?: Pregunta[];
  titulo?: string;
  personaje?: AsistenteId;
  nombre?: string;
  frase?: string;
  abiertaInicial?: number;
}) {
  const [abierta, setAbierta] = useState<number | null>(abiertaInicial);
  const idTitulo = useId();
  return (
    <section aria-labelledby={idTitulo} className="py-24 md:py-36">
      <div className="contenedor grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={idTitulo} className="titular text-[clamp(40px,5.6vw,88px)]">
            {titulo}
          </h2>
          <div className="mt-8 flex items-end gap-3">
            <Personaje id={personaje} momento="pensativo" size={120} />
            <p className="mb-4 rounded-[18px] bg-card px-4 py-3 text-[15px]">
              <span className="font-medium">{nombre}:</span> {frase}
            </p>
          </div>
        </div>
        <ul>
          {preguntas.map((q, i) => (
            <Item key={q.p} q={q} abierta={abierta === i} alternar={() => setAbierta(abierta === i ? null : i)} />
          ))}
        </ul>
      </div>
    </section>
  );
}
