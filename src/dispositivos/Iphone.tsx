"use client";

/**
 * Marco propio de un iPhone reciente con isla dinámica (sin imágenes ni logos de Apple).
 * Proporciones de un modelo Pro actual: pantalla de 402 × 874 puntos, bisel de 18, radio exterior 72.
 * Todas las medidas van en "u" (1u = ancho del cuerpo / 438), así el marco escala sin perder forma.
 *
 * - children: la pantalla viva, dibujada a 402 × 874 y escalada (ver <Pantalla>).
 * - adornos: lo que va fuera de la pantalla y sobre el marco (personajes asomados, señales).
 */
import { forwardRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Pantalla } from "./Pantalla";

export const IPHONE = { ancho: 402, alto: 874, bisel: 18, cuerpoAncho: 438, cuerpoAlto: 910 } as const;
const u = (n: number) => `calc(${n} * var(--u))`;

export interface IphoneProps {
  children?: ReactNode;
  adornos?: ReactNode;
  /** Describe lo que se ve en la pantalla (obligatorio: los mockups no son decorativos) */
  etiqueta: string;
  /** La pantalla tiene controles que se usan (pruébalo tú): el marco es un grupo, no una imagen */
  interactivo?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Barra de estado del sistema arriba de la pantalla */
  barraEstado?: boolean;
  fondo?: string;
  /** Celular Android genérico: cámara perforada en vez de isla dinámica, sin botón de acción */
  android?: boolean;
}

export const Iphone = forwardRef<HTMLElement, IphoneProps>(function Iphone(
  { children, adornos, etiqueta, interactivo, className, style, barraEstado = true, fondo, android },
  ref,
) {
  return (
    <figure
      ref={ref}
      role={interactivo ? "group" : "img"}
      aria-label={etiqueta}
      className={cn("relative m-0 [container-type:inline-size]", className)}
      style={{ ...style, ["--u" as string]: `calc(100cqw / ${IPHONE.cuerpoAncho})` }}
    >
      <div
        className="relative w-full"
        style={{
          aspectRatio: `${IPHONE.cuerpoAncho} / ${IPHONE.cuerpoAlto}`,
          borderRadius: u(72),
          background: "var(--color-fg)",
          boxShadow: `inset 0 0 0 ${u(3)} var(--borde-dispositivo), var(--sombra-dispositivo)`,
        }}
      >
        {/* Botones laterales: acción y volumen a la izquierda, encendido a la derecha */}
        {(android
          ? [
              { lado: "right", top: 200, alto: 110 },
              { lado: "right", top: 340, alto: 60 },
            ]
          : [
              { lado: "left", top: 164, alto: 34 },
              { lado: "left", top: 224, alto: 62 },
              { lado: "left", top: 300, alto: 62 },
              { lado: "right", top: 252, alto: 100 },
            ]
        ).map((b, i) => (
          <span
            key={i}
            aria-hidden
            className="absolute"
            style={{
              [b.lado]: u(-3),
              top: u(b.top),
              height: u(b.alto),
              width: u(4),
              borderRadius: u(2),
              background: "var(--borde-dispositivo)",
            }}
          />
        ))}

        {/* Pantalla */}
        <div
          className="absolute overflow-hidden"
          style={{ inset: u(IPHONE.bisel), borderRadius: u(55), background: fondo ?? "var(--color-canvas)" }}
        >
          <Pantalla ancho={IPHONE.ancho} alto={IPHONE.alto} fondo={fondo} interactiva={interactivo}>
            {barraEstado ? <BarraEstado /> : null}
            {children}
          </Pantalla>
          {/* Reflejo sutil del vidrio */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: "linear-gradient(115deg, var(--reflejo) 0%, transparent 32%)" }}
          />
        </div>

        {/* Isla dinámica (iPhone) o cámara perforada (Android) */}
        <span
          aria-hidden
          className="absolute left-1/2 -translate-x-1/2 rounded-full"
          style={
            android
              ? { top: u(IPHONE.bisel + 16), width: u(26), height: u(26), background: "var(--color-fg)" }
              : { top: u(IPHONE.bisel + 11), width: u(126), height: u(37), background: "var(--color-fg)" }
          }
        />
      </div>
      {adornos}
    </figure>
  );
});

/** Barra de estado genérica (hora, señal, wifi y batería) dibujada a tamaño de diseño */
export function BarraEstado({ claro }: { claro?: boolean }) {
  const color = claro ? "var(--color-on-fg)" : "var(--color-fg)";
  return (
    <div aria-hidden className="absolute inset-x-0 top-0 z-30 flex h-[54px] items-center justify-between px-[34px] pt-[6px]" style={{ color }}>
      <span className="w-[80px] text-center text-[17px] font-semibold tracking-[-0.02em]">8:30</span>
      <span className="flex items-center gap-[7px]">
        <svg width="19" height="12" viewBox="0 0 19 12" fill="currentColor">
          <rect x="0" y="8" width="3.2" height="4" rx="1" />
          <rect x="5.2" y="5.5" width="3.2" height="6.5" rx="1" />
          <rect x="10.4" y="3" width="3.2" height="9" rx="1" />
          <rect x="15.6" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
          <path d="M8.5 2.4c2.4 0 4.6.9 6.3 2.5l1.3-1.3A10.6 10.6 0 0 0 8.5.5 10.6 10.6 0 0 0 .9 3.6l1.3 1.3A8.9 8.9 0 0 1 8.5 2.4Z" />
          <path d="M8.5 6c1.4 0 2.7.5 3.7 1.4l1.3-1.3a7.1 7.1 0 0 0-10 0l1.3 1.3c1-.9 2.3-1.4 3.7-1.4Z" />
          <path d="m8.5 11.5 2.3-2.3a3.3 3.3 0 0 0-4.6 0l2.3 2.3Z" />
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.8" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="18" height="9" rx="2.4" fill="currentColor" />
          <path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" fill="currentColor" opacity="0.45" />
        </svg>
      </span>
    </div>
  );
}
