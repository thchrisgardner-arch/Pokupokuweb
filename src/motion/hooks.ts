"use client";

import { useEffect, useLayoutEffect, useState, type RefObject } from "react";

/** useLayoutEffect sin aviso en el servidor */
export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * true mientras el elemento está en pantalla (con margen). Sirve para pausar animaciones fuera del viewport.
 */
export function useEnPantalla(ref: RefObject<Element | null>, margen = "120px"): boolean {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: margen });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margen]);
  return visible;
}
