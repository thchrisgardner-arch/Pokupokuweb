"use client";

/**
 * Hero de la página de un personaje, en su color: su nombre gigante detrás (letra por letra con rebote),
 * el personaje al centro aterrizando con squash & stretch, animal y área, y una frase en su voz.
 * Si se llega con la transición circular, el aterrizaje continúa el salto; si no, entra igual.
 */
import Link from "next/link";
import { useEffect, useRef } from "react";
import { cn } from "@/utils/cn";
import { Personaje } from "~/personajes/Personaje";
import type { Ficha } from "~/personajes/fichas";
import { EVENTO_PERSONAJE_LISTO } from "~/personajes/Transicion";
import { useMotion } from "~/motion/MotionProvider";
import { CURVA, DURACION, ESCALONADO, SQUASH } from "~/motion/tokens";

export function HeroPersonaje({ ficha }: { ficha: Ficha }) {
  const raiz = useRef<HTMLElement>(null);
  const { reducido } = useMotion();
  const claro = ficha.tinta === "on-fg";

  useEffect(() => {
    const el = raiz.current;
    const avisar = () => {
      window.__pokuTransicion = null;
      window.dispatchEvent(new Event(EVENTO_PERSONAJE_LISTO));
    };
    if (!el || reducido) {
      avisar();
      return;
    }
    const viniendo = window.__pokuTransicion === ficha.id;
    let ctx: gsap.Context | undefined;
    let activo = true;
    import("~/motion/gsap").then(({ gsap }) => {
      if (!activo) return;
      ctx = gsap.context(() => {
        const pj = el.querySelector("[data-hero-pj]");
        const letras = el.querySelectorAll("[data-letra]");
        gsap.set(pj, { transformOrigin: "50% 100%" });
        const tl = gsap.timeline({ delay: viniendo ? 0.05 : 0.15 });
        tl.fromTo(
          pj,
          { y: viniendo ? -90 : -160, opacity: viniendo ? 1 : 0, ...SQUASH.estirado },
          { y: 0, opacity: 1, scaleX: 1, scaleY: 1, duration: DURACION.corto, ease: "power2.in" },
        )
          .to(pj, { ...SQUASH.agachado, duration: DURACION.micro * 0.7, ease: "power1.out" })
          .to(pj, { ...SQUASH.normal, duration: DURACION.medio, ease: CURVA.elastico })
          .fromTo(
            letras,
            { yPercent: 110, rotation: 6 },
            { yPercent: 0, rotation: 0, duration: DURACION.medio, ease: CURVA.rebote, stagger: ESCALONADO.letras },
            viniendo ? 0.1 : 0.2,
          )
          .from(el.querySelectorAll("[data-sube]"), { y: 24, opacity: 0, duration: DURACION.medio, stagger: 0.08 }, 0.45);
      }, el);
      // La capa de la transición se suelta en cuanto el hero quedó listo para pintar
      requestAnimationFrame(avisar);
    });
    return () => {
      activo = false;
      ctx?.revert();
    };
  }, [ficha.id, reducido]);

  return (
    <section
      ref={raiz}
      aria-labelledby="personaje-nombre"
      className={cn("relative overflow-hidden pb-16 pt-[96px] md:pb-24 md:pt-[110px]", claro ? "text-on-fg" : "text-fg")}
      style={{ background: ficha.fondo }}
    >
      <div className="contenedor relative">
        {/* Nombre gigante detrás del personaje */}
        <h1 id="personaje-nombre" aria-label={ficha.nombre} className="titular pointer-events-none select-none text-center leading-[0.8]"
          // El nombre siempre cabe en una línea: el tamaño depende de cuántas letras tiene
          style={{ fontSize: `clamp(64px, ${Math.min(27, 132 / ficha.nombre.length).toFixed(1)}vw, 420px)` }}
        >
          <span aria-hidden className="-mt-[0.15em] inline-flex overflow-hidden pt-[0.15em]">
            {[...ficha.nombre].map((l, i) => (
              <span key={i} data-letra className="inline-block">
                {l}
              </span>
            ))}
          </span>
        </h1>
        <div data-hero-pj className="relative z-10 mx-auto -mt-[7vw] w-[min(72vw,420px)] md:-mt-[12vw] lg:-mt-[180px]">
          <Personaje id={ficha.id} momento={ficha.momentoHero} fluido etiqueta={`${ficha.nombre}, ${ficha.animal.toLowerCase()} de ${ficha.area.toLowerCase()}`} />
        </div>
        <div className="relative z-10 mt-6 flex flex-col items-center text-center">
          <p data-sube className="flex flex-wrap justify-center gap-2 text-[14px] font-medium">
            <span className={cn("rounded-full px-3.5 py-1.5", claro ? "bg-on-fg/15" : "bg-fg/10")}>{ficha.animal}</span>
            <span className={cn("rounded-full px-3.5 py-1.5", claro ? "bg-on-fg text-fg" : "bg-fg text-on-fg")}>{ficha.area}</span>
            {ficha.tambien ? (
              <Link href={ficha.tambien.href} className={cn("focus-ring rounded-full px-3.5 py-1.5 transition-opacity hover:opacity-85", claro ? "bg-on-fg text-fg" : "bg-fg text-on-fg")}>
                {ficha.tambien.area}
              </Link>
            ) : null}
          </p>
          <p data-sube className="mt-6 max-w-[22ch] text-[clamp(26px,3.6vw,48px)] font-bold leading-[1.08] tracking-[-0.03em]">
            «{ficha.frase}»
          </p>
        </div>
      </div>
    </section>
  );
}
