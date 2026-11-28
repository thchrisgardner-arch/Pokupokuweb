"use client";

/**
 * Corre animaciones de GSAP dentro de un contexto limitado al elemento, cargando GSAP solo cuando hace
 * falta (no pesa en el JS inicial). Al desmontar se revierte todo (tweens, ScrollTriggers, estilos).
 *
 * `cuando`: "completo" (por defecto) no corre con movimiento reducido; "siempre" corre igual (para cosas
 * que deben funcionar sin movimiento, p. ej. cambiar de paso según el scroll).
 */
import { useEffect, type DependencyList, type RefObject } from "react";
import type { gsap as Gsap } from "gsap";
import type { ScrollTrigger as ST } from "gsap/ScrollTrigger";
import { useMotion } from "./MotionProvider";

export type Animador = (gsap: typeof Gsap, ScrollTrigger: typeof ST, raiz: HTMLElement) => void | (() => void);

export function useGsap(ref: RefObject<HTMLElement | null>, animar: Animador, deps: DependencyList = [], cuando: "completo" | "siempre" = "completo") {
  const { reducido } = useMotion();
  useEffect(() => {
    const raiz = ref.current;
    if (!raiz || (cuando === "completo" && reducido)) return;
    let ctx: gsap.Context | undefined;
    let activo = true;
    let extra: void | (() => void);
    import("./gsap").then(({ gsap, ScrollTrigger }) => {
      if (!activo) return;
      ctx = gsap.context(() => {
        extra = animar(gsap, ScrollTrigger, raiz);
      }, raiz);
    });
    return () => {
      activo = false;
      if (typeof extra === "function") extra();
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducido, cuando, ...deps]);
}
