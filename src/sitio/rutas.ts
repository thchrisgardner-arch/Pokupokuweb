import type { AsistenteId } from "@/lib/asistentes/tipos";

export const NAV_PRINCIPAL = [
  { href: "/como-funciona", label: "Cómo funciona" },
  { href: "/funciones", label: "Funciones" },
  { href: "/personajes", label: "Personajes" },
  { href: "/instalar", label: "Instalar" },
  { href: "/poku-care", label: "Poku Care" },
] as const;

/** En el mismo orden del menú de la App */
export const FUNCIONES: { href: string; label: string; personaje: AsistenteId; pista: string }[] = [
  { href: "/funciones/pendientes", label: "Pendientes", personaje: "tuerca", pista: "Notas sin fecha" },
  { href: "/funciones/calendario", label: "Calendario", personaje: "tic", pista: "Mes, semana y día" },
  { href: "/funciones/finanzas", label: "Finanzas", personaje: "centavo", pista: "Gastos, cuentas y ahorro" },
  { href: "/funciones/habitos", label: "Hábitos", personaje: "brote", pista: "Rachas, entreno y comida" },
  { href: "/funciones/proyectos", label: "Proyectos", personaje: "tuerca", pista: "Tareas, notas y dinero" },
  { href: "/funciones/objetivos", label: "Objetivos", personaje: "cima", pista: "Tus metas del año" },
  { href: "/funciones/wishlist", label: "Wishlist", personaje: "antojo", pista: "Deseos con meta de ahorro" },
];

export const AYUDA = [
  { href: "/preguntas", label: "Preguntas" },
  { href: "/privacidad", label: "Privacidad" },
  { href: "/ruta-de-crisis", label: "Ruta de crisis" },
] as const;

export const LEGAL = [
  { href: "/terminos", label: "Términos" },
  { href: "/politica-de-privacidad", label: "Política de privacidad" },
] as const;
