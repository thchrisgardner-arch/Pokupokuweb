"use client";

/**
 * Preferencias de movimiento para todo el sitio:
 * - `reducido`: el sistema pide menos movimiento (prefers-reduced-motion). Sin scroll suave, sin parallax,
 *   los personajes quedan en su momento final.
 * - `gamaBaja`: equipo con pocos núcleos o poca memoria. Sin scroll suave ni parallax y menos personajes
 *   animados a la vez.
 * - `tactil`: puntero grueso (celular). Sin magnetismo; la mirada sigue al elemento activo, no al cursor.
 * Además monta Lenis (scroll suave) conectado a ScrollTrigger cuando corresponde.
 */
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    __lenis?: { scrollTo: (destino: number, opciones?: { immediate?: boolean }) => void };
  }
}

export interface PreferenciasMotion {
  reducido: boolean;
  gamaBaja: boolean;
  tactil: boolean;
  /** Atajo: se pueden hacer animaciones decorativas pesadas (parallax, muchos personajes) */
  completo: boolean;
}

const INICIAL: PreferenciasMotion = { reducido: false, gamaBaja: false, tactil: false, completo: true };
const Ctx = createContext<PreferenciasMotion>(INICIAL);
export const useMotion = () => useContext(Ctx);

function detectarGamaBaja(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) return true;
  return false;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [pref, setPref] = useState<PreferenciasMotion>(INICIAL);

  useEffect(() => {
    const mqReducido = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqTactil = window.matchMedia("(pointer: coarse)");
    const gamaBaja = detectarGamaBaja();
    const calcular = () => {
      const reducido = mqReducido.matches;
      setPref({ reducido, gamaBaja, tactil: mqTactil.matches, completo: !reducido && !gamaBaja });
      document.documentElement.dataset.motion = reducido ? "reducido" : gamaBaja ? "basico" : "completo";
    };
    calcular();
    mqReducido.addEventListener("change", calcular);
    mqTactil.addEventListener("change", calcular);
    return () => {
      mqReducido.removeEventListener("change", calcular);
      mqTactil.removeEventListener("change", calcular);
    };
  }, []);

  // Lenis solo con movimiento completo; se carga aparte para no pesar en el JS inicial
  useEffect(() => {
    if (!pref.completo) return;
    let cancelado = false;
    let limpiar = () => {};
    (async () => {
      const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([import("lenis"), import("./gsap")]);
      if (cancelado) return;
      const lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      limpiar = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        window.__lenis = undefined;
      };
    })();
    return () => {
      cancelado = true;
      limpiar();
    };
  }, [pref.completo]);

  // Al cambiar de página: arriba de una vez (Lenis guarda su propia posición) y recalcular los ScrollTrigger
  const ruta = usePathname();
  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true });
    import("./gsap").then(({ ScrollTrigger }) => requestAnimationFrame(() => ScrollTrigger.refresh()));
  }, [ruta]);

  return <Ctx.Provider value={pref}>{children}</Ctx.Provider>;
}
