"use client";

/**
 * /funciones/habitos · «Tu personaje crece contigo»: la sección «Tu personaje» de la App (Salud → Entrenamiento).
 * Se elige uno de los 6 animales y su cuerpo sube de nivel con la constancia: cada 4 semanas completas de gym
 * sube un nivel (nunca baja). Mientras está en pantalla, el personaje recorre solo los 5 niveles; tocar un animal
 * lo cambia. Catálogo, nombres y regla de niveles vienen tal cual de la App (lib/entrenamiento/personajes).
 */
import { useRef, useState } from "react";
import { Check } from "lucide-react";
import {
  NIVELES_CORPORALES,
  NOMBRE_ENTRENO,
  NOMBRE_NIVEL,
  PERSONAJES_ENTRENO,
  SEMANAS_POR_NIVEL,
  rutaArte,
  type NivelCorporal,
  type PersonajeEntreno as IdPersonaje,
} from "@/lib/entrenamiento/personajes";
import { cn } from "@/utils/cn";
import { useBucle } from "~/motion/bucle";

function Figura({ id, nivel, size, fluido = false, prioridad = false }: { id: IdPersonaje; nivel: NivelCorporal; size: number; fluido?: boolean; prioridad?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={rutaArte(id, nivel)}
      alt=""
      width={size}
      height={size}
      loading={prioridad ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className="shrink-0 object-contain"
      style={fluido ? { width: "100%", maxWidth: size, aspectRatio: "1", height: "auto" } : { width: size, height: size }}
    />
  );
}

export function PersonajeEntreno() {
  const caja = useRef<HTMLDivElement>(null);
  const [id, setId] = useState<IdPersonaje>("gorilla");
  // Recorre los 5 niveles (el último se queda un poco más); con movimiento reducido se ve el nivel 5
  const { paso } = useBucle(caja, [1600, 1600, 1600, 1600, 3200]);
  const nivel = (paso + 1) as NivelCorporal;
  const semanas = (nivel - 1) * SEMANAS_POR_NIVEL;

  return (
    <section aria-labelledby="habitos-personaje" className="bg-bg py-20 md:py-28">
      <div className="contenedor grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Tu personaje</p>
          <h2 id="habitos-personaje" className="mt-3 max-w-[16ch] text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
            Tu personaje crece contigo.
          </h2>
          <p className="mt-5 max-w-[44ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-muted">
            Elige tu animal y míralo ponerse fuerte. Su cuerpo no depende de cuánto levantas: depende de tu constancia.
          </p>
          <ul className="mt-6 flex max-w-[46ch] flex-col gap-3 text-[16px] leading-relaxed">
            <li className="rounded-[20px] bg-canvas p-4">
              <span className="font-bold">Cada 4 semanas completas,</span> un nivel más. No tienen que ser seguidas.
            </li>
            <li className="rounded-[20px] bg-canvas p-4">
              <span className="font-bold">Nunca baja.</span> De delgado a fisicoculturista, en 5 niveles.
            </li>
          </ul>
        </div>

        <div ref={caja} className="rounded-[28px] bg-canvas p-4 sm:p-5">
          <div className="flex flex-col items-center gap-1 rounded-[22px] bg-bg px-4 pb-4 pt-2">
            <div className="grid h-[220px] w-[220px] place-items-center sm:h-[260px] sm:w-[260px]">
              {/* Las 5 figuras apiladas: cambiar de nivel solo cruza opacidades (sin saltos de layout ni descargas a destiempo) */}
              <div className="relative h-full w-full">
                {NIVELES_CORPORALES.map((n) => (
                  <div key={n} className={cn("absolute inset-0 transition-opacity duration-500", n === nivel ? "opacity-100" : "opacity-0")} aria-hidden={n !== nivel}>
                    <Figura id={id} nivel={n} size={260} fluido prioridad={n === 1} />
                  </div>
                ))}
              </div>
            </div>
            <p className="text-[18px] font-bold" aria-live="polite">
              {NOMBRE_ENTRENO[id]} · {NOMBRE_NIVEL[nivel]}
            </p>
            <p className="num text-[13px] text-muted">
              Nivel {nivel} · {semanas === 0 ? "al empezar" : `${semanas} semanas completas de gym`}
            </p>
          </div>

          <div role="radiogroup" aria-label="Elige tu personaje de entrenamiento" className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {PERSONAJES_ENTRENO.map((p) => {
              const activo = p === id;
              return (
                <button
                  key={p}
                  type="button"
                  role="radio"
                  aria-checked={activo}
                  onClick={() => setId(p)}
                  className={cn(
                    "focus-ring relative flex cursor-pointer flex-col items-center gap-1 rounded-[18px] p-2 transition-colors",
                    activo ? "bg-bg shadow-[0_0_0_2px_var(--color-fg)]" : "hover:bg-bg",
                  )}
                >
                  <Figura id={p} nivel={3} size={60} />
                  <span className="text-[13px] font-medium">{NOMBRE_ENTRENO[p]}</span>
                  {activo ? (
                    <span className="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center rounded-full bg-fg text-bg" aria-hidden>
                      <Check size={12} strokeWidth={3} />
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <ol className="mt-4 grid grid-cols-5 gap-1 sm:gap-2" aria-label={`Evolución de ${NOMBRE_ENTRENO[id]}`}>
            {NIVELES_CORPORALES.map((n) => {
              const actual = n === nivel;
              return (
                <li
                  key={n}
                  aria-current={actual ? "step" : undefined}
                  className={cn("flex min-w-0 flex-col items-center gap-1 rounded-[16px] p-1 transition-shadow sm:p-2", actual && "bg-bg shadow-[0_0_0_2px_var(--color-brand)]")}
                >
                  <span className={cn("flex w-full justify-center transition-opacity duration-500", n > nivel && "opacity-40")}>
                    <Figura id={id} nivel={n} size={88} fluido />
                  </span>
                  <span className="w-full text-center text-[12px] font-bold leading-tight sm:text-[11.5px]">
                    <span className="sm:hidden">{String(n).padStart(2, "0")}</span>
                    <span className="hidden sm:inline">
                      {String(n).padStart(2, "0")}. {NOMBRE_NIVEL[n]}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="mt-3 text-[13px] text-dim">Así se ve en la App, en Salud → Entrenamiento → Tus rangos.</p>
        </div>
      </div>
    </section>
  );
}
