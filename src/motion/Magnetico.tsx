"use client";

/**
 * Leve magnetismo: el hijo se desplaza unos píxeles hacia el cursor mientras está encima.
 * Sin efecto en pantallas táctiles ni con movimiento reducido.
 */
import { useEffect, useRef, type ReactNode } from "react";
import { useMotion } from "./MotionProvider";
import { CURVA, DURACION } from "./tokens";

export function Magnetico({ children, fuerza = 0.25, max = 8 }: { children: ReactNode; fuerza?: number; max?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { reducido, tactil } = useMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducido || tactil) return;
    let quitar = () => {};
    let activo = true;
    import("./gsap").then(({ gsap }) => {
      if (!activo) return;
      const x = gsap.quickTo(el, "x", { duration: DURACION.corto, ease: CURVA.entrada });
      const y = gsap.quickTo(el, "y", { duration: DURACION.corto, ease: CURVA.entrada });
      const mover = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * fuerza;
        const dy = (e.clientY - (r.top + r.height / 2)) * fuerza;
        x(Math.max(-max, Math.min(max, dx)));
        y(Math.max(-max, Math.min(max, dy)));
      };
      const soltar = () => {
        gsap.to(el, { x: 0, y: 0, duration: DURACION.medio, ease: CURVA.elastico });
      };
      el.addEventListener("pointermove", mover);
      el.addEventListener("pointerleave", soltar);
      quitar = () => {
        el.removeEventListener("pointermove", mover);
        el.removeEventListener("pointerleave", soltar);
      };
    });
    return () => {
      activo = false;
      quitar();
    };
  }, [reducido, tactil, fuerza, max]);

  return (
    <span ref={ref} className="inline-flex will-change-transform">
      {children}
    </span>
  );
}
