"use client";

/**
 * Micro-animaciones por pasos que se repiten mientras están en pantalla (Pendientes, Entrenamiento).
 * `pasos`: cuánto dura cada paso en ms. Fuera de pantalla se pausa. Con movimiento reducido no corre:
 * devuelve el último paso (el estado final), que es también el que se ve sin JavaScript.
 */
import { useEffect, useRef, useState, type RefObject } from "react";
import { useEnPantalla } from "./hooks";
import { useMotion } from "./MotionProvider";

export function useBucle(ref: RefObject<Element | null>, pasos: number[]): { paso: number; vuelta: number; quieto: boolean } {
  const visible = useEnPantalla(ref, "-10% 0px");
  const { reducido } = useMotion();
  const [estado, setEstado] = useState({ paso: pasos.length - 1, vuelta: 0 });
  const arranco = useRef(false);

  useEffect(() => {
    if (reducido || !visible) return;
    // La primera vez que entra en pantalla empieza desde el paso 0
    if (!arranco.current) {
      arranco.current = true;
      setEstado({ paso: 0, vuelta: 0 });
      return;
    }
    const t = setTimeout(
      () => setEstado((e) => (e.paso + 1 >= pasos.length ? { paso: 0, vuelta: e.vuelta + 1 } : { paso: e.paso + 1, vuelta: e.vuelta })),
      pasos[estado.paso],
    );
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducido, visible, estado]);

  return { paso: reducido ? pasos.length - 1 : estado.paso, vuelta: estado.vuelta, quieto: reducido };
}

/** Lleva un elemento volando hasta otro (se encoge y se desvanece al llegar). Devuelve la animación. */
export function volarHacia(desde: HTMLElement, hasta: HTMLElement, duracion = 700): Animation | null {
  if (typeof desde.animate !== "function") return null;
  const a = desde.getBoundingClientRect();
  const b = hasta.getBoundingClientRect();
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  return desde.animate(
    [
      { transform: "none", opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 40}px) scale(0.7) rotate(-6deg)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.2) rotate(6deg)`, opacity: 0 },
    ],
    { duration: duracion, easing: "cubic-bezier(0.45, 0, 0.2, 1)", fill: "forwards" },
  );
}

/** Una nota que cae y se pega (squash al aterrizar) */
export function pegar(el: HTMLElement, duracion = 650): Animation | null {
  if (typeof el.animate !== "function") return null;
  return el.animate(
    [
      { transform: "translateY(-56px) rotate(-6deg) scale(1.08)", opacity: 0 },
      { transform: "translateY(4px) rotate(1deg) scale(1.03, 0.95)", opacity: 1, offset: 0.65 },
      { transform: "none", opacity: 1 },
    ],
    { duration: duracion, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
  );
}
