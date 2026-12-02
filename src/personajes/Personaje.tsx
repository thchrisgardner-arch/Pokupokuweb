"use client";

/**
 * Personaje del sitio: el <Asistente> de la App (los GIF animados aprobados: WebP, GIF de respaldo y póster
 * estático con prefers-reduced-motion) envuelto en una capa de motion del sistema. El arte no se toca: el
 * squash & stretch y los saltos se aplican al contenedor, con origen en los pies.
 *
 * - `saltar` / `celebrar`: cambia el número para disparar la animación.
 * - La animación viene en el GIF. Como máximo 3 personajes animados a la vez en pantalla (cupoAnimado.ts);
 *   el resto, y todo lo que está fuera de pantalla, muestra el póster estático.
 * - Se carga solo al acercarse a la pantalla (lazy).
 */
import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type CSSProperties, type RefObject } from "react";
import { Asistente } from "@/components/asistentes/Asistente";
import type { Accesorio, AsistenteId, Momento } from "@/lib/asistentes/tipos";
import type { EtapaCrecimiento } from "@/lib/asistentes/crecimiento";
import type { EstadoAsistente } from "@/lib/asistentes/catalogo";
import { cn } from "@/utils/cn";
import { useMotion } from "~/motion/MotionProvider";
import { useEnPantalla } from "~/motion/hooks";
import { useCupoAnimado } from "./cupoAnimado";

export const PERSONAJES: Record<AsistenteId, { nombre: string; animal: string; area: string }> = {
  centavo: { nombre: "Centavo", animal: "Hámster", area: "Finanzas" },
  brote: { nombre: "Brote", animal: "Tortuga", area: "Salud y hábitos" },
  tuerca: { nombre: "Tuerca", animal: "Castor", area: "Proyectos" },
  tic: { nombre: "Tic", animal: "Pingüino", area: "Calendario" },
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
  /** Estado del catálogo de la App («closet:capa», «vinculo:experto», «vinculo:leyenda-silueta»…); gana sobre «momento» */
  estado?: EstadoAsistente;
  /** Con «vinculo:*», cada etapa a su escala para que se note el crecimiento */
  escalaVinculo?: boolean;
  /** Accesorio del clóset de la App */
  accesorio?: Accesorio;
  /** Mira hacia este elemento (en celular reemplaza seguir el cursor) */
  mirarHacia?: RefObject<HTMLElement | null>;
  /** Mira a `mirarHacia` también con cursor (p. ej. los demás miran al personaje elegido) */
  forzarMirada?: boolean;
  /** Sigue el cursor con la mirada y reacciona al pasar el mouse */
  interactivo?: boolean;
  /** Sin idle ni mirada (p. ej. la galería de momentos: se anima solo al pasar el cursor) */
  quieto?: boolean;
  /** Se anima sin pedir cupo (filas de personajes que van juntos, como la despedida del final) */
  sinCupo?: boolean;
  /** Ocupa el ancho de su contenedor (className define el ancho, p. ej. w-[40%]) en vez de `size` fijo */
  fluido?: boolean;
  className?: string;
  style?: CSSProperties;
}

export const Personaje = forwardRef<PersonajeHandle, PersonajeProps>(function Personaje(
  { id, momento = "base", size = 120, etiqueta, entrada, crecimiento, estado, escalaVinculo, accesorio, mirarHacia, forzarMirada, interactivo = true, fluido, quieto, sinCupo, className, style },
  ref,
) {
  const caja = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(caja);
  // Se monta (y se hidrata) solo al acercarse a la pantalla, y ya no se desmonta: el arte es decorativo y así
  // la carga inicial no paga los ~60 personajes de una página. Mientras tanto queda una caja del mismo tamaño.
  const cerca = useEnPantalla(caja, "400px");
  const [montado, setMontado] = useState(false);
  if (cerca && !montado) setMontado(true);
  const { reducido, tactil, gamaBaja } = useMotion();
  const puede = montado && (fluido || size > 48) && !gamaBaja && !quieto && !reducido;
  const conCupo = useCupoAnimado(caja, puede && !sinCupo);
  const animado = sinCupo ? puede : conCupo;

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
      {!montado ? (
        <span
          role={etiqueta ? "img" : undefined}
          aria-label={etiqueta}
          aria-hidden={etiqueta ? undefined : true}
          className={cn("block", fluido && "aspect-square w-full")}
          style={fluido ? undefined : { width: size, height: size }}
        />
      ) : (
      <Asistente
        id={id}
        size={size}
        momento={momento}
        estado={estado}
        escalaVinculo={escalaVinculo}
        entrada={reducido ? undefined : entrada}
        crecimiento={crecimiento}
        accesorio={accesorio}
        mirarHacia={tactil || forzarMirada ? mirarHacia : undefined}
        animado={animado}
        interactivo={interactivo && !tactil && visible && !quieto}
        nombre={etiqueta}
        decorativo={!etiqueta}
        className={fluido ? "!block !h-auto !w-full aspect-square" : undefined}
      />
      )}
    </div>
  );
});
