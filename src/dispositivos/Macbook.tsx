"use client";

/**
 * Marco propio de un MacBook (sin imágenes ni logos de Apple): tapa con bisel delgado y muesca de cámara,
 * base de aluminio más ancha con la ranura frontal para abrir.
 * Pantalla de diseño 1440 × 936 (proporción de un portátil de 13–14"). Medidas en "u"
 * (1u = ancho de la base / 1700).
 *
 * La tapa lleva data-tapa para poder abrirla o cerrarla con GSAP (rotateX con origen en la bisagra).
 */
import { forwardRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Pantalla } from "./Pantalla";

export const MACBOOK = { ancho: 1440, alto: 936, tapaAncho: 1520, tapaAlto: 1022, baseAncho: 1700, baseAlto: 38 } as const;
const u = (n: number) => `calc(${n} * var(--u))`;

export interface MacbookProps {
  children?: ReactNode;
  adornos?: ReactNode;
  etiqueta: string;
  /** La pantalla tiene controles que se usan (pruébalo tú): el marco es un grupo, no una imagen */
  interactivo?: boolean;
  className?: string;
  style?: CSSProperties;
  fondo?: string;
}

export const Macbook = forwardRef<HTMLElement, MacbookProps>(function Macbook(
  { children, adornos, etiqueta, interactivo, className, style, fondo },
  ref,
) {
  const bisel = { lado: 40, arriba: 42, abajo: 44 };
  return (
    <figure
      ref={ref}
      role={interactivo ? "group" : "img"}
      aria-label={etiqueta}
      className={cn("relative m-0 [container-type:inline-size]", className)}
      style={{ ...style, ["--u" as string]: `calc(100cqw / ${MACBOOK.baseAncho})`, perspective: u(4000) }}
    >
      {/* Tapa */}
      <div
        data-tapa
        className="relative mx-auto"
        style={{
          width: u(MACBOOK.tapaAncho),
          aspectRatio: `${MACBOOK.tapaAncho} / ${MACBOOK.tapaAlto}`,
          borderRadius: `${u(34)} ${u(34)} ${u(6)} ${u(6)}`,
          background: "var(--color-fg)",
          boxShadow: `inset 0 0 0 ${u(4)} var(--color-line-strong), var(--sombra-dispositivo)`,
          transformOrigin: "50% 100%",
        }}
      >
        <div
          className="absolute overflow-hidden"
          style={{
            left: u(bisel.lado),
            right: u(bisel.lado),
            top: u(bisel.arriba),
            bottom: u(bisel.abajo),
            borderRadius: u(10),
            background: fondo ?? "var(--color-canvas)",
          }}
        >
          <Pantalla ancho={MACBOOK.ancho} alto={MACBOOK.alto} fondo={fondo} interactiva={interactivo}>
            {children}
          </Pantalla>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: "linear-gradient(120deg, var(--reflejo) 0%, transparent 28%)" }}
          />
        </div>
        {/* Muesca de la cámara */}
        <span
          aria-hidden
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            top: u(bisel.arriba - 2),
            width: u(190),
            height: u(30),
            borderRadius: `0 0 ${u(14)} ${u(14)}`,
            background: "var(--color-fg)",
          }}
        />
      </div>

      {/* Base */}
      <div
        aria-hidden
        className="relative w-full"
        style={{
          height: u(MACBOOK.baseAlto),
          borderRadius: `${u(4)} ${u(4)} ${u(26)} ${u(26)}`,
          background: "linear-gradient(180deg, var(--color-elev) 0%, var(--color-elev) 45%, var(--color-line-strong) 100%)",
          boxShadow: "var(--sombra-suave)",
        }}
      >
        {/* Ranura frontal para abrir la tapa */}
        <span
          className="absolute left-1/2 top-0 -translate-x-1/2"
          style={{ width: u(270), height: u(14), borderRadius: `0 0 ${u(12)} ${u(12)}`, background: "var(--color-line-strong)" }}
        />
      </div>
      {adornos}
    </figure>
  );
});
