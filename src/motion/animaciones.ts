"use client";

/**
 * Animaciones reutilizables del sistema. Solo transform y opacity.
 * Cada función devuelve una línea de tiempo de GSAP para poder encadenarla o cancelarla.
 */
import { gsap } from "./gsap";
import { CURVA, DURACION, ESCALONADO, SQUASH } from "./tokens";

type Objetivo = gsap.TweenTarget;

/**
 * Salto de personaje con los principios de animación:
 * anticipación (se agacha) → despegue estirado → aterrizaje aplastado → vuelve a su forma.
 * El elemento debe tener transform-origin abajo al centro (lo pone la función).
 */
export function saltar(el: Objetivo, { altura = 36, repetir = 0 }: { altura?: number; repetir?: number } = {}) {
  gsap.set(el, { transformOrigin: "50% 100%" });
  return gsap
    .timeline({ repeat: repetir })
    .to(el, { ...SQUASH.agachado, duration: DURACION.micro, ease: "power2.out" })
    .to(el, { ...SQUASH.estirado, y: -altura, duration: DURACION.corto, ease: "power2.out" })
    .to(el, { ...SQUASH.normal, duration: DURACION.micro }, "<+0.1")
    .to(el, { y: 0, duration: DURACION.corto * 0.8, ease: "power2.in" }, ">-0.05")
    .to(el, { ...SQUASH.agachado, duration: DURACION.micro * 0.6, ease: "power1.out" })
    .to(el, { ...SQUASH.normal, duration: DURACION.medio, ease: CURVA.elastico });
}

/** Pop-in con rebote (loader, chips): escala 0.6 → 1.08 → 1 */
export function aparecer(el: Objetivo, { retraso = 0, escalonado = ESCALONADO.personajes } = {}) {
  gsap.set(el, { transformOrigin: "50% 100%" });
  return gsap
    .timeline({ delay: retraso })
    .fromTo(
      el,
      { scale: 0.6, opacity: 0 },
      { scale: 1, opacity: 1, duration: DURACION.medio, ease: CURVA.rebote, stagger: escalonado },
    );
}

/** Entrada desde un borde (personajes que llegan a escena) */
export function entrarDesde(el: Objetivo, lado: "izquierda" | "derecha" | "abajo" | "arriba", distancia = 120) {
  const desde =
    lado === "izquierda" ? { x: -distancia } : lado === "derecha" ? { x: distancia } : lado === "abajo" ? { y: distancia } : { y: -distancia };
  return gsap.timeline().from(el, { ...desde, opacity: 0, duration: DURACION.largo, ease: CURVA.rebote });
}

/**
 * Revela líneas de texto con máscara: cada línea va envuelta en un contenedor con overflow:hidden
 * (componente <TextoRevelado>) y el texto sube desde abajo.
 */
export function revelarLineas(lineas: Objetivo, { retraso = 0 } = {}) {
  return gsap.timeline({ delay: retraso }).fromTo(
    lineas,
    { yPercent: 110 },
    { yPercent: 0, duration: DURACION.largo, ease: CURVA.entrada, stagger: ESCALONADO.lineas },
  );
}

/** Contador numérico que sube (para cifras de la App). Escribe en textContent con el formato dado. */
export function contar(el: HTMLElement, hasta: number, formato: (n: number) => string, duracion = DURACION.largo) {
  const estado = { n: 0 };
  return gsap.to(estado, {
    n: hasta,
    duration: duracion,
    ease: "power2.out",
    onUpdate: () => {
      el.textContent = formato(Math.round(estado.n));
    },
  });
}

/** Celebración: salto + pequeño giro elástico */
export function celebrar(el: Objetivo) {
  return saltar(el, { altura: 28 }).fromTo(
    el,
    { rotation: -6 },
    { rotation: 0, duration: DURACION.largo, ease: CURVA.elastico },
    DURACION.corto,
  );
}
