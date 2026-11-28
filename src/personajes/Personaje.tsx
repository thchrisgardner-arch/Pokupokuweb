"use client";

/**
 * Personaje del sitio: el <Asistente> de la app (mismo SVG por capas, momentos, ángulos y crecimiento)
 * envuelto en una capa de motion del sistema. El arte no se toca: el squash & stretch y los saltos se
 * aplican al contenedor, con origen en los pies.
 *
 * - `saltar` / `celebrar`: cambia el número para disparar la animación.
 * - Idle (respirar, parpadear con desfase por personaje, cambiar de postura) y mirada que sigue al cursor
 *   los hace el propio Asistente (`animado`, `interactivo`), que ya respeta prefers-reduced-motion.
 * - Fuera de pantalla se apaga el idle para no gastar.
 */
import { forwardRef, useEffect, useImperativeHandle, useRef, type CSSProperties, type RefObject } from "react";
import { Asistente } from "@/components/asistentes/Asistente";
import type { AsistenteId, Momento } from "@/lib/asistentes/tipos";
import type { EtapaCrecimiento } from "@/lib/asistentes/crecimiento";
import { cn } from "@/utils/cn";
import { useMotion } from "~/motion/MotionProvider";
import { useEnPantalla } from "~/motion/hooks";

export const PERSONAJES: Record<AsistenteId, { nombre: string; animal: string; area: string }> = {
  centavo: { nombre: "Centavo", animal: "Hámster", area: "Finanzas" },
  brote: { nombre: "Brote", animal: "Tortuga", area: "Salud y hábitos" },
  tuerca: { nombre: "Tuerca", animal: "Castor", area: "Proyectos" },
  tic: { nombre: "Tic", animal: "Gallo", area: "Calendario" },
  cima: { nombre: "Cima", animal: "Cabra de montaña", area: "Objetivos" },
  antojo: { nombre: "Antojo", animal: "Mapache", area: "Wishlist" },
};
export const ORDEN_PERSONAJES: AsistenteId[] = ["centavo", "brote", "tuerca", "tic", "cima", "antojo"];

export interface PersonajeHandle {
  saltar: (altura?: number) => void;
  celebrar: () => void;
  el: HTMLDivElement | null;
}

export interface PersonajeProps {
  id: AsistenteId;
  momento?: Momento;
  size?: number;
  /** Etiqueta accesible cuando transmite información ("Centavo, celebrando"); sin ella es decorativo */
  etiqueta?: string;
  entrada?: "pop" | "asomarse" | "caer";
  crecimiento?: EtapaCrecimiento;
  /** Mira hacia este elemento (en celular reemplaza seguir el cursor) */
  mirarHacia?: RefObject<HTMLElement | null>;
  /** Sigue el cursor con la mirada y reacciona al pasar el mouse */
  interactivo?: boolean;
  /** Ocupa el ancho de su contenedor (className define el ancho, p. ej. w-[40%]) en vez de `size` fijo */
  fluido?: boolean;
  className?: string;
  style?: CSSProperties;
}

export const Personaje = forwardRef<PersonajeHandle, PersonajeProps>(function Personaje(
  { id, momento = "base", size = 120, etiqueta, entrada, crecimiento, mirarHacia, interactivo = true, fluido, className, style },
  ref,
) {
  const caja = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(caja);
  const { reducido, tactil, gamaBaja } = useMotion();

  useImperativeHandle(ref, () => ({
    el: caja.current,
    saltar: (altura) => {
      if (reducido || !caja.current) return;
      import("~/motion/animaciones").then(({ saltar }) => caja.current && saltar(caja.current, { altura }));
    },
    celebrar: () => {
      if (reducido || !caja.current) return;
      import("~/motion/animaciones").then(({ celebrar }) => caja.current && celebrar(caja.current));
    },
  }));

  // Si sale de pantalla en plena animación, que no quede deformado
  useEffect(() => {
    if (!visible && caja.current) caja.current.style.removeProperty("transform");
  }, [visible]);

  return (
    <div
      ref={caja}
      className={cn(fluido ? "block" : "inline-block", "will-change-transform", className)}
      style={{ transformOrigin: "50% 100%", ...style }}
    >
      <Asistente
        id={id}
        size={size}
        momento={momento}
        entrada={reducido ? undefined : entrada}
        crecimiento={crecimiento}
        mirarHacia={tactil ? mirarHacia : undefined}
        animado={visible && !gamaBaja}
        interactivo={interactivo && !tactil && visible}
        nombre={etiqueta}
        decorativo={!etiqueta}
        className={fluido ? "!block !h-auto !w-full aspect-square [&>svg]:!h-full [&>svg]:!w-full" : undefined}
      />
    </div>
  );
});
