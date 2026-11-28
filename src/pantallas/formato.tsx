"use client";

/**
 * Formato de las pantallas vivas: "celular" (402 × 874) o "escritorio" (1440 × 936).
 * - <FormatoProvider> + <SelectorFormato>: el selector Celular / Escritorio de una página entera
 *   (Cómo funciona, Funciones). Se recuerda por visitante (localStorage, opcional).
 * - <Dispositivo>: muestra el iPhone o el MacBook según el formato, con la transición del iPhone que
 *   gira y se convierte en MacBook. Las pantallas leen el formato con useFormatoPantalla().
 */
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Segmented } from "@/components/ui/misc";
import { cn } from "@/utils/cn";
import { Iphone } from "~/dispositivos/Iphone";
import { Macbook } from "~/dispositivos/Macbook";

export type Formato = "celular" | "escritorio";

/* Formato elegido en la página (selector) */
const CtxPagina = createContext<{ formato: Formato; setFormato: (f: Formato) => void } | null>(null);
/* Formato con el que se dibuja una pantalla concreta */
const CtxPantalla = createContext<Formato>("celular");

export const useFormatoPagina = () => useContext(CtxPagina);
export const useFormatoPantalla = () => useContext(CtxPantalla);

const CLAVE = "poku-formato";

export function FormatoProvider({ children }: { children: ReactNode }) {
  const [formato, setFormatoInterno] = useState<Formato>("celular");
  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- preferencia guardada del visitante, solo en el cliente
      if (guardado === "celular" || guardado === "escritorio") setFormatoInterno(guardado);
    } catch {}
  }, []);
  const setFormato = (f: Formato) => {
    setFormatoInterno(f);
    try {
      localStorage.setItem(CLAVE, f);
    } catch {}
  };
  return <CtxPagina.Provider value={{ formato, setFormato }}>{children}</CtxPagina.Provider>;
}

/** Selector Celular / Escritorio flotante abajo al centro: no tapa títulos y queda a mano con el pulgar */
export function SelectorFormato({ className }: { className?: string }) {
  const ctx = useFormatoPagina();
  if (!ctx) return null;
  return (
    <div className={cn("pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center", className)}>
      <div className="pointer-events-auto rounded-full bg-bg p-1 shadow-[var(--sombra-suave)]">
        <Segmented
          label="Ver la App en"
          size="md"
          value={ctx.formato}
          onChange={ctx.setFormato}
          options={[
            { value: "celular", label: "Celular" },
            { value: "escritorio", label: "Escritorio" },
          ]}
        />
      </div>
    </div>
  );
}

/**
 * iPhone o MacBook según el formato de la página (o `forzar`). Los dos quedan montados: el que no se ve
 * se encoge y gira, así el cambio se siente como el mismo aparato transformándose.
 */
export function Dispositivo({
  etiqueta,
  children,
  forzar,
  interactivo,
  className,
}: {
  etiqueta: string;
  children: ReactNode;
  forzar?: Formato;
  interactivo?: boolean;
  className?: string;
}) {
  const pagina = useFormatoPagina();
  const formato = forzar ?? pagina?.formato ?? "celular";
  const esCel = formato === "celular";
  return (
    <div className={cn("relative grid place-items-center", className)}>
      <div
        aria-hidden={!esCel}
        inert={!esCel}
        className={cn(
          "col-start-1 row-start-1 w-full max-w-[340px] transition-[opacity,transform] duration-700 ease-(--ease-os)",
          // El que no se ve sale del flujo para no ocupar alto
          esCel ? "scale-100 opacity-100" : "pointer-events-none absolute inset-x-0 top-0 mx-auto rotate-[-90deg] scale-50 opacity-0",
        )}
      >
        <CtxPantalla.Provider value="celular">
          <Iphone etiqueta={etiqueta} interactivo={interactivo && esCel}>
            {esCel ? children : null}
          </Iphone>
        </CtxPantalla.Provider>
      </div>
      <div
        aria-hidden={esCel}
        inert={esCel}
        className={cn(
          "col-start-1 row-start-1 w-full transition-[opacity,transform] duration-700 ease-(--ease-os)",
          esCel ? "pointer-events-none absolute inset-x-0 top-0 scale-[0.4] opacity-0" : "scale-100 opacity-100",
        )}
      >
        <CtxPantalla.Provider value="escritorio">
          <Macbook etiqueta={etiqueta} interactivo={interactivo && !esCel}>
            {!esCel ? children : null}
          </Macbook>
        </CtxPantalla.Provider>
      </div>
    </div>
  );
}
