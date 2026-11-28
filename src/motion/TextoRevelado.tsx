"use client";

/**
 * Texto revelado por líneas con máscara. Las líneas se pasan explícitas (el diseño decide dónde se corta
 * un titular gigante) para que no haya saltos de maquetación. El texto completo está en el HTML desde el
 * servidor: sin JS o con movimiento reducido se ve tal cual.
 */
import { useRef, type ElementType } from "react";
import { cn } from "@/utils/cn";
import { useMotion } from "./MotionProvider";
import { useIsoLayoutEffect } from "./hooks";

export function TextoRevelado({
  lineas,
  como: Etiqueta = "h2",
  className,
  retraso = 0,
  alEntrar = true,
}: {
  lineas: string[];
  como?: ElementType;
  className?: string;
  retraso?: number;
  /** true: se revela al entrar en pantalla; false: apenas carga (hero) */
  alEntrar?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { reducido } = useMotion();

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducido) return;
    let ctx: { revert: () => void } | undefined;
    let activo = true;
    Promise.all([import("./gsap"), import("./animaciones")]).then(([{ gsap }, { revelarLineas }]) => {
      if (!activo) return;
      ctx = gsap.context(() => {
        const partes = el.querySelectorAll("[data-linea]");
        const tl = revelarLineas(partes, { retraso });
        if (alEntrar) {
          tl.pause();
          gsap.set(partes, { yPercent: 110 });
          import("./gsap").then(({ ScrollTrigger }) => {
            ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => tl.play() });
          });
        }
      }, el);
    });
    return () => {
      activo = false;
      ctx?.revert();
    };
  }, [reducido, retraso, alEntrar]);

  return (
    <Etiqueta ref={ref} className={className}>
      <span className="sr-only">{lineas.join(" ")}</span>
      {lineas.map((l, i) => (
        <span key={i} aria-hidden className="-mt-[0.2em] block overflow-hidden pb-[0.06em] pt-[0.2em]">
          <span data-linea className={cn("block will-change-transform")}>
            {l}
          </span>
        </span>
      ))}
    </Etiqueta>
  );
}
