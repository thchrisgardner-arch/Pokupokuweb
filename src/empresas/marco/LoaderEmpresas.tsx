"use client";

/**
 * Loader del subsitio de empresas (máx. 1,5 s, solo la primera visita de la sesión a /empresas):
 * 1. Tuerca aparece con su llave y el logo «Poku Poku» a su lado.
 * 2. Tuerca gira la llave: la píldora «Business» se encaja en el logo con un rebote.
 * 3. Un panel cobalto sube desde abajo (solo transform), el loader se desvanece y queda el hero, también cobalto.
 * Se salta con clic, Enter o Escape. Con movimiento reducido no aparece. Si se llega desde el sitio personal
 * (navegación interna), tampoco: ahí entra el barrido de verde a cobalto.
 */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Isotipo } from "@/components/layout/Isotipo";
import { Personaje } from "~/personajes/Personaje";
import { marcarEntrada } from "~/motion/entrada";
import { CURVA } from "~/motion/tokens";
import { CLAVE_SESION_EMPRESAS } from "./claves";

const MAXIMO_MS = 1500;

/** Llave de Tuerca: accesorio del sitio con la misma línea y tinta de los personajes (no redibuja a Tuerca) */
function Llave({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <path
        d="M44.5 6.5a13 13 0 0 0-12.3 17.2L8.6 47.3a5.6 5.6 0 0 0 7.9 7.9l23.6-23.6A13 13 0 0 0 57.4 19l-8 8-7.6-1.8L40 17.6l8-8a13 13 0 0 0-3.5-3.1z"
        fill="var(--char-gray-light)"
        stroke="var(--char-ink)"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <circle cx="12.6" cy="51.4" r="2.2" fill="var(--char-ink)" />
    </svg>
  );
}

export function LoaderEmpresas() {
  // Solo en la carga de la página (el script de <head> lo decide); nunca en una navegación interna
  const toca = useSyncExternalStore(
    () => () => {},
    () => document.documentElement.dataset.loader === "si" && !window.__pokuEntrada,
    () => true,
  );
  const [terminado, setTerminado] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.loader !== "si" || window.__pokuEntrada) return;
    try {
      sessionStorage.setItem(CLAVE_SESION_EMPRESAS, "1");
    } catch {}
    const el = raiz.current!;
    let hecho = false;
    let tl: gsap.core.Timeline | undefined;
    const fin = () => {
      if (hecho) return;
      hecho = true;
      html.classList.remove("cargando");
      marcarEntrada();
      setTerminado(true);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fin();
      return;
    }
    const tope = setTimeout(() => tl?.progress(1), MAXIMO_MS + 200);
    import("~/motion/gsap").then(({ gsap }) => {
      if (hecho) return;
      const tuerca = el.querySelector("[data-tuerca]");
      const llave = el.querySelector("[data-llave]");
      const logo = el.querySelector("[data-logo]");
      const pieza = el.querySelector("[data-pieza]");
      const panel = el.querySelector("[data-panel]");
      tl = gsap.timeline({ onComplete: fin });
      tl.set([tuerca, logo], { transformOrigin: "50% 100%" })
        .fromTo(tuerca, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: CURVA.rebote }, 0)
        .fromTo(logo, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" }, 0.05)
        // Dos vueltas de llave
        .fromTo(llave, { rotation: -40, transformOrigin: "20% 80%" }, { rotation: 320, duration: 0.6, ease: "power2.inOut" }, 0.25)
        // La pieza «Business» encaja con un rebote
        .fromTo(pieza, { x: 40, scale: 0.6, opacity: 0 }, { x: 0, scale: 1, opacity: 1, duration: 0.32, ease: CURVA.rebote }, 0.62)
        .to(panel, { yPercent: -100, duration: 0.42, ease: "power3.inOut" }, 0.92)
        .call(() => marcarEntrada(), [], 1.2)
        .to(el, { opacity: 0, duration: 0.18, ease: "power1.out" }, 1.3);
    });
    const saltar = () => (tl ? tl.timeScale(3) : fin());
    const tecla = (e: KeyboardEvent) => (e.key === "Enter" || e.key === "Escape") && saltar();
    el.addEventListener("click", saltar);
    window.addEventListener("keydown", tecla);
    return () => {
      clearTimeout(tope);
      el.removeEventListener("click", saltar);
      window.removeEventListener("keydown", tecla);
      tl?.kill();
    };
  }, []);

  if (!toca || terminado) return null;

  return (
    <div ref={raiz} className="loader fixed inset-0 z-[100] cursor-pointer select-none overflow-hidden bg-canvas" aria-hidden>
      <div className="flex h-full flex-col items-center justify-center gap-6 px-4">
        <div className="relative w-[min(44vw,220px)]">
          <div data-tuerca className="opacity-0">
            <Personaje id="tuerca" momento="trabajando" fluido interactivo={false} />
          </div>
          <div data-llave className="absolute -right-[34%] bottom-[30%] w-[34%]">
            <Llave className="block w-full" />
          </div>
        </div>
        <div data-logo className="flex items-center gap-2.5 opacity-0">
          <Isotipo size={48} className="h-auto w-[44px]" />
          <span className="text-[26px] font-bold tracking-[0.01em]">Poku Poku</span>
          <span data-pieza className="rounded-full bg-fg px-3 py-1 text-[16px] font-bold text-[var(--char-cobalt)] opacity-0">
            Business
          </span>
        </div>
        <p className="absolute bottom-6 text-[12.5px] text-dim">Toca o presiona Enter para saltar</p>
      </div>
      {/* Panel cobalto que sube y deja el hero (del mismo color) */}
      <div data-panel className="absolute inset-x-0 top-full h-full bg-[var(--char-cobalt)] will-change-transform" />
    </div>
  );
}
