"use client";

/**
 * Pantalla viva: dibuja su contenido al tamaño real de diseño (p. ej. 402 × 874 del iPhone, 1440 × 935
 * del MacBook) y lo escala con transform para que quepa en el marco. Así las pantallas de la App se ven
 * idénticas en cualquier tamaño de mockup, sin recalcular su maquetación.
 *
 * El marco tiene su tamaño desde el servidor (no hay saltos de maquetación); la pantalla de la App se monta
 * al acercarse a la vista y, antes de medir, se oculta un instante para no mostrarla a escala equivocada.
 */
import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { useEnPantalla, useIsoLayoutEffect } from "~/motion/hooks";

export function Pantalla({
  ancho,
  alto,
  children,
  className,
  fondo = "var(--color-canvas)",
  interactiva = false,
}: {
  ancho: number;
  alto: number;
  children: ReactNode;
  className?: string;
  fondo?: string;
  /** Solo las pantallas de los mockups interactivos (pruébalo tú) se pueden usar; las demás son ilustración */
  interactiva?: boolean;
}) {
  const caja = useRef<HTMLDivElement>(null);
  const [escala, setEscala] = useState<number | null>(null);
  // La pantalla de la App se monta al acercarse a la vista y ya no se desmonta: así la página no carga ni
  // dibuja de entrada todas las pantallas de los mockups (son ilustración; el marco ya tiene su aria-label)
  const cerca = useEnPantalla(caja, "500px");
  const [montada, setMontada] = useState(false);
  if (cerca && !montada) setMontada(true);

  useIsoLayoutEffect(() => {
    const el = caja.current;
    if (!el) return;
    const medir = () => setEscala(el.clientWidth / ancho);
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ancho]);

  return (
    <div ref={caja} className={cn("relative h-full w-full overflow-hidden", className)} style={{ background: fondo }}>
      <div
        inert={!interactiva || undefined}
        aria-hidden={!interactiva || undefined}
        className="absolute left-0 top-0 origin-top-left"
        style={{
          width: ancho,
          height: alto,
          transform: `scale(${escala ?? 0})`,
          visibility: escala ? "visible" : "hidden",
        }}
      >
        {montada ? children : null}
      </div>
    </div>
  );
}
