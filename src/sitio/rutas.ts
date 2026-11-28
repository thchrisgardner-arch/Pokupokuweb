import type { AsistenteId } from "@/lib/asistentes/tipos";

export const NAV_PRINCIPAL = [
  { href: "/como-funciona", label: "Cómo funciona" },
  { href: "/funciones", label: "Funciones" },
  { href: "/personajes", label: "Personajes" },
  { href: "/instalar", label: "Instalar" },
] as const;

export const FUNCIONES: { href: string; label: string; personaje: AsistenteId }[] = [
  { href: "/funciones/finanzas", label: "Finanzas", personaje: "centavo" },
  { href: "/funciones/habitos", label: "Hábitos", personaje: "brote" },
  { href: "/funciones/proyectos", label: "Proyectos", personaje: "tuerca" },
  { href: "/funciones/calendario", label: "Calendario", personaje: "tic" },
  { href: "/funciones/objetivos", label: "Objetivos", personaje: "cima" },
  { href: "/funciones/wishlist", label: "Wishlist", personaje: "antojo" },
];

export const AYUDA = [
  { href: "/preguntas", label: "Preguntas" },
  { href: "/privacidad", label: "Privacidad" },
] as const;

export const LEGAL = [
  { href: "/terminos", label: "Términos" },
  { href: "/politica-de-privacidad", label: "Política de privacidad" },
] as const;
