"use client";

/**
 * «¿Qué vendes?»: Productos (Tienda Doña Rosa) o Servicios (Estudio Ejemplo). La elección cambia los
 * mockups y los textos de todo el inicio. Se guarda en la sesión para que no se pierda al volver.
 */
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import type { Vende } from "../demo";

const CLAVE = "poku-empresas-vende";
const Ctx = createContext<{ vende: Vende; elegir: (v: Vende) => void }>({ vende: "productos", elegir: () => {} });

export const useVende = () => useContext(Ctx);

export function VendeProvider({ children }: { children: ReactNode }) {
  const [vende, setVende] = useState<Vende>("productos");
  useEffect(() => {
    try {
      const v = sessionStorage.getItem(CLAVE);
      // Se lee después de hidratar: el HTML del servidor siempre trae «Productos»
      if (v === "servicios") queueMicrotask(() => setVende("servicios"));
    } catch {}
  }, []);
  const elegir = useCallback((v: Vende) => {
    setVende(v);
    try {
      sessionStorage.setItem(CLAVE, v);
    } catch {}
  }, []);
  return <Ctx.Provider value={{ vende, elegir }}>{children}</Ctx.Provider>;
}

export const OPCIONES_VENDE: { valor: Vende; texto: string; ejemplo: string }[] = [
  { valor: "productos", texto: "Productos", ejemplo: "Tienda Doña Rosa" },
  { valor: "servicios", texto: "Servicios", ejemplo: "Estudio Ejemplo" },
];

/** Las dos pastillas. `oscuro`: sobre fondo negro */
export function SelectorVende({ className, oscuro = false }: { className?: string; oscuro?: boolean }) {
  const { vende, elegir } = useVende();
  return (
    <div role="group" aria-label="¿Qué vendes?" className={cn("inline-flex rounded-full p-1.5", oscuro ? "bg-on-fg/12" : "bg-fg/10", className)}>
      {OPCIONES_VENDE.map((o) => {
        const activa = vende === o.valor;
        return (
          <button
            key={o.valor}
            type="button"
            aria-pressed={activa}
            onClick={() => elegir(o.valor)}
            className={cn(
              "focus-ring min-h-12 cursor-pointer rounded-full px-6 text-[16px] font-bold transition-colors duration-200 md:min-h-14 md:px-8 md:text-[18px]",
              activa ? (oscuro ? "bg-[var(--char-cobalt)] text-[var(--char-ink)]" : "bg-fg text-on-fg") : oscuro ? "text-on-fg hover:bg-on-fg/10" : "hover:bg-fg/10",
            )}
          >
            {o.texto}
          </button>
        );
      })}
    </div>
  );
}
