"use client";

/**
 * Pantalla viva: dibuja su contenido al tamaño real de diseño (p. ej. 402 × 874 del iPhone, 1440 × 935
 * del MacBook) y lo escala con transform para que quepa en el marco. Así las pantallas de la app se ven
 * idénticas en cualquier tamaño de mockup, sin recalcular su maquetación.
 *
 * El contenido está en el HTML desde el servidor; antes de medir se oculta un instante para no mostrarlo
 * a escala equivocada (el marco ya tiene su tamaño, así que no hay salto de maquetación).
 */
import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { useIsoLayoutEffect } from "~/motion/hooks";

export function Pantalla({
  ancho,
  alto,
  children,
  className,
  fondo = "var(--color-canvas)",
}: {
  ancho: number;
  alto: number;
  children: ReactNode;
  className?: string;
  fondo?: string;
}) {
  const caja = useRef<HTMLDivElement>(null);
  const [escala, setEscala] = useState<number | null>(null);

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
        className="absolute left-0 top-0 origin-top-left"
        style={{
          width: ancho,
          height: alto,
          transform: `scale(${escala ?? 0})`,
          visibility: escala ? "visible" : "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
}
