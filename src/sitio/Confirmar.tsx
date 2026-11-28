/**
 * Contenido pendiente de confirmar ([CONFIRMAR]). En desarrollo se ve con un borde punteado y la etiqueta
 * CONFIRMAR para revisarlo; en producción NO se publica. Así nunca sale al aire una promesa sin confirmar.
 */
import type { ReactNode } from "react";

export function Confirmar({ children, nota, bloque }: { children: ReactNode; nota: string; bloque?: boolean }) {
  if (process.env.NODE_ENV === "production") return null;
  const Etiqueta = bloque ? "div" : "span";
  return (
    <Etiqueta
      data-confirmar={nota}
      title={`CONFIRMAR: ${nota}`}
      className="relative rounded-[8px] outline-2 outline-offset-4 outline-dashed outline-warn"
    >
      <span className="absolute -top-3 right-2 z-10 rounded-full bg-warn-fill px-2 text-[10px] font-bold uppercase tracking-wider text-fg">
        Confirmar
      </span>
      {children}
    </Etiqueta>
  );
}
