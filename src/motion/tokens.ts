/**
 * Sistema de motion del sitio. Todas las animaciones salen de aquí: nada de duraciones ni curvas sueltas.
 * GSAP trabaja en segundos; `MS` da lo mismo en milisegundos para CSS y temporizadores.
 */
export const DURACION = {
  micro: 0.15,
  corto: 0.28,
  medio: 0.5,
  largo: 0.9,
  escena: 1.4,
} as const;

export const MS = Object.fromEntries(Object.entries(DURACION).map(([k, v]) => [k, Math.round(v * 1000)])) as Record<
  keyof typeof DURACION,
  number
>;

export const CURVA = {
  entrada: "power3.out",
  salida: "power2.in",
  rebote: "back.out(1.7)",
  elastico: "elastic.out(1, 0.5)",
  lineal: "none",
} as const;

/** Squash & stretch de los personajes: agachado al anticipar o aterrizar, estirado en el aire */
export const SQUASH = {
  agachado: { scaleX: 1.06, scaleY: 0.92 },
  estirado: { scaleX: 0.94, scaleY: 1.06 },
  normal: { scaleX: 1, scaleY: 1 },
} as const;

/** Desfase entre elementos de un grupo (personajes en fila, líneas de un titular) */
export const ESCALONADO = {
  lineas: 0.08,
  personajes: 0.15,
  letras: 0.04,
} as const;
