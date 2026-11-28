"use client";

/**
 * GSAP + ScrollTrigger registrados una sola vez. Importar siempre desde aquí, nunca "gsap" directo,
 * para que los plugins estén listos y los valores por defecto sean los del sistema.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CURVA, DURACION } from "./tokens";

let listo = false;
if (typeof window !== "undefined" && !listo) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ duration: DURACION.medio, ease: CURVA.entrada });
  // Solo transform y opacity: GSAP no fuerza 3D en todo, lo pedimos donde hace falta
  gsap.config({ force3D: "auto", nullTargetWarn: false });
  listo = true;
}

export { gsap, ScrollTrigger };
