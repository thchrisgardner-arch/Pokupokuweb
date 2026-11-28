"use client";

/**
 * Selector de personajes: los seis en fila, con nombre, animal y área. Al pasar el cursor (o enfocar con
 * teclado), ese saluda y salta, y los demás lo miran. Al hacer clic se abre su página.
 */
import { createRef, useMemo, useRef, useState } from "react";
import type { Momento } from "@/lib/asistentes/tipos";
import { cn } from "@/utils/cn";
import { ORDEN_PERSONAJES, PERSONAJES, Personaje, type PersonajeHandle } from "~/personajes/Personaje";
import { TextoRevelado } from "~/motion/TextoRevelado";
import { EnlacePersonaje } from "~/personajes/Transicion";

const MOMENTO_REPOSO: Record<string, Momento> = {
  centavo: "feliz",
  brote: "base",
  tuerca: "trabajando",
  tic: "base",
  cima: "orgulloso",
  antojo: "pensativo",
};

export function Selector({ titulo = true }: { titulo?: boolean }) {
  const [activo, setActivo] = useState<string | null>(null);
  const cajas = useMemo(() => Object.fromEntries(ORDEN_PERSONAJES.map((id) => [id, createRef<HTMLAnchorElement>()])), []);
  const encabezado = titulo ? (
    <div className="contenedor">
      <h2 id="selector-titulo" className="sr-only">
        Seis personajes. Seis áreas de tu vida. Elige uno.
      </h2>
      <TextoRevelado como="p" lineas={["Seis personajes.", "Seis áreas de tu vida.", "Elige uno."]} className="titular text-[clamp(40px,6.6vw,104px)]" />
    </div>
  ) : null;
  const pjs = useRef<Record<string, PersonajeHandle | null>>({});

  const elegir = (id: string | null) => {
    setActivo(id);
    if (id) pjs.current[id]?.saltar(26);
  };

  return (
    <section aria-labelledby={titulo ? "selector-titulo" : undefined} aria-label={titulo ? undefined : "Personajes"} className="seccion-verde overflow-hidden py-24 md:py-36">
      {encabezado}

      <ul
        className={cn(
          "contenedor grid snap-x snap-mandatory auto-cols-[46%] grid-flow-col gap-3 overflow-x-auto pb-4 sm:auto-cols-[30%] lg:grid-flow-row lg:grid-cols-6 lg:overflow-visible",
          titulo && "mt-14",
        )}
      >
        {ORDEN_PERSONAJES.map((id) => {
          const p = PERSONAJES[id];
          const esActivo = activo === id;
          return (
            <li key={id} className="snap-start">
              <EnlacePersonaje
                ref={cajas[id]}
                id={id}
                onPointerEnter={() => elegir(id)}
                onPointerLeave={() => setActivo(null)}
                onFocus={() => elegir(id)}
                onBlur={() => setActivo(null)}
                className={cn(
                  "focus-ring group flex h-full flex-col items-center rounded-[28px] px-3 pb-6 pt-8 text-center transition-colors duration-300",
                  esActivo ? "bg-fg text-on-fg" : "bg-card",
                )}
              >
                <span data-ancla-personaje className="inline-block">
                  <Personaje
                    ref={(r) => {
                      pjs.current[id] = r;
                    }}
                    id={id}
                    momento={esActivo ? "saludo" : MOMENTO_REPOSO[id]}
                    size={132}
                    // Los demás miran al que está activo
                    mirarHacia={activo && !esActivo ? cajas[activo] : undefined}
                    forzarMirada={!!activo && !esActivo}
                    interactivo={!activo}
                  />
                </span>
                <span className="mt-4 text-[20px] font-bold tracking-[-0.02em]">{p.nombre}</span>
                <span className={cn("mt-1 text-[13.5px]", esActivo ? "text-on-fg/70" : "text-muted")}>{p.animal}</span>
                <span className={cn("mt-3 rounded-full px-3 py-1 text-[12.5px] font-medium", esActivo ? "bg-brand text-fg" : "bg-elev")}>{p.area}</span>
              </EnlacePersonaje>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
