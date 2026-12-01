"use client";

/**
 * Selector de personajes: uno en grande al centro y los demás asomados a los lados, con scroll horizontal
 * nativo (scroll-snap). Se pasa con el dedo, con las flechas, con los nombres de arriba o con el teclado.
 * Los vecinos se encogen y se desvanecen según su distancia al centro (se escribe directo al DOM en cada
 * cuadro de scroll, sin re-render). Sin tarjeta de fondo: el personaje va sobre el verde.
 */
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Momento } from "@/lib/asistentes/tipos";
import { cn } from "@/utils/cn";
import { ORDEN_PERSONAJES, PERSONAJES, Personaje, type PersonajeHandle } from "~/personajes/Personaje";
import { FICHAS } from "~/personajes/fichas";
import { TextoRevelado } from "~/motion/TextoRevelado";
import { EnlacePersonaje } from "~/personajes/Transicion";
import { useMotion } from "~/motion/MotionProvider";

const MOMENTO_REPOSO: Record<string, Momento> = {
  centavo: "feliz",
  brote: "base",
  tuerca: "trabajando",
  tic: "base",
  cima: "orgulloso",
  antojo: "pensativo",
};

export function Selector({ titulo = true }: { titulo?: boolean }) {
  const [actual, setActual] = useState(0);
  const pista = useRef<HTMLUListElement>(null);
  const pjs = useRef<(PersonajeHandle | null)[]>([]);
  const previo = useRef(0);
  const cta = useRef<HTMLAnchorElement>(null);
  // A dónde va el scroll (con clics seguidos en las flechas, cada uno avanza uno más)
  const destino = useRef(0);
  const programado = useRef(false);
  const { reducido } = useMotion();

  // Escala y opacidad de cada uno según su distancia al centro; el más cercano es el actual
  const medir = useCallback(() => {
    const el = pista.current;
    if (!el) return;
    const centro = el.scrollLeft + el.clientWidth / 2;
    let mejor = 0;
    let menor = Infinity;
    el.querySelectorAll<HTMLElement>("[data-slide]").forEach((li, i) => {
      const d = (li.offsetLeft + li.offsetWidth / 2 - centro) / li.offsetWidth;
      const a = Math.min(Math.abs(d), 1.6);
      if (Math.abs(d) < menor) {
        menor = Math.abs(d);
        mejor = i;
      }
      const figura = li.querySelector<HTMLElement>("[data-figura]");
      if (figura) {
        figura.style.transform = `scale(${1 - Math.min(a, 1) * 0.42})`;
        figura.style.opacity = String(1 - Math.min(a, 1.3) * 0.5);
      }
    });
    // Quieto en uno: ese pasa a ser el destino (también cuando se desliza con el dedo)
    if (menor < 0.04 && (!programado.current || mejor === destino.current)) {
      destino.current = mejor;
      programado.current = false;
    }
    setActual(mejor);
  }, []);

  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    let raf = 0;
    const alScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(medir);
    };
    medir();
    el.addEventListener("scroll", alScroll, { passive: true });
    window.addEventListener("resize", alScroll);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", alScroll);
      window.removeEventListener("resize", alScroll);
    };
  }, [medir]);

  // Al llegar uno nuevo al centro, salta
  useEffect(() => {
    if (previo.current === actual) return;
    previo.current = actual;
    pjs.current[actual]?.saltar(22);
  }, [actual]);

  const ir = (i: number) => {
    const el = pista.current;
    const n = Math.max(0, Math.min(ORDEN_PERSONAJES.length - 1, i));
    destino.current = n;
    programado.current = true;
    const li = el?.querySelectorAll<HTMLElement>("[data-slide]")[n];
    if (!el || !li) return;
    el.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - el.clientWidth / 2, behavior: reducido ? "auto" : "smooth" });
  };

  const idActual = ORDEN_PERSONAJES[actual];

  return (
    <section
      aria-labelledby={titulo ? "selector-titulo" : undefined}
      aria-label={titulo ? undefined : "Personajes"}
      className={cn("seccion-verde overflow-hidden", titulo ? "py-24 md:py-36" : "pb-20 pt-6 md:pb-28")}
    >
      {titulo ? (
        <div className="contenedor">
          <h2 id="selector-titulo" className="sr-only">
            Seis personajes. Todas las áreas de tu vida. Elige uno.
          </h2>
          <TextoRevelado como="p" lineas={["Seis personajes.", "Todas las áreas de tu vida.", "Elige uno."]} className="titular text-[clamp(40px,6.6vw,104px)]" />
        </div>
      ) : null}

      {/* Nombres: saltan directo a cada uno */}
      <div className={cn("contenedor relative z-10 flex flex-wrap justify-center gap-2", titulo ? "mt-12" : "mt-4")} role="group" aria-label="Ir a un personaje">
        {ORDEN_PERSONAJES.map((id, i) => (
          <button
            key={id}
            type="button"
            aria-pressed={actual === i}
            onClick={() => ir(i)}
            className={cn(
              "focus-ring min-h-10 cursor-pointer rounded-full px-4 text-[14px] font-medium transition-colors duration-200",
              actual === i ? "bg-fg text-on-fg" : "bg-fg/10 hover:bg-fg/20",
            )}
          >
            {PERSONAJES[id].nombre}
          </button>
        ))}
      </div>

      {/* El dibujo trae aire arriba: se sube para acercarlo a los nombres */}
      <div className="relative -mt-4 md:-mt-10">
        <ul
          ref={pista}
          tabIndex={0}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Personajes: desliza para ver los seis"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              ir(destino.current + 1);
            }
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              ir(destino.current - 1);
            }
          }}
          className="focus-ring flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain px-[calc(50%-min(24vw,230px))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {ORDEN_PERSONAJES.map((id, i) => {
            const centro = actual === i;
            return (
              <li key={id} data-slide className="w-[min(48vw,460px)] shrink-0 snap-center" aria-current={centro || undefined}>
                <button
                  type="button"
                  tabIndex={-1}
                  aria-hidden={!centro || undefined}
                  onClick={() => (centro ? cta.current?.click() : ir(i))}
                  className="block w-full cursor-pointer"
                >
                  <span data-figura className="mx-auto block w-[min(62vw,380px)] origin-bottom will-change-transform">
                    <Personaje
                      ref={(r) => {
                        pjs.current[i] = r;
                      }}
                      id={id}
                      momento={centro ? "saludo" : MOMENTO_REPOSO[id]}
                      fluido
                      quieto={!centro}
                      interactivo={centro}
                      etiqueta={centro ? `${PERSONAJES[id].nombre}, ${PERSONAJES[id].animal.toLowerCase()}` : undefined}
                    />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Flechas (escritorio) */}
        <button
          type="button"
          onClick={() => ir(destino.current - 1)}
          disabled={actual === 0}
          aria-label="Personaje anterior"
          className="focus-ring absolute left-[max(16px,calc(50%-560px))] top-1/2 hidden h-14 w-14 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-fg text-on-fg transition-[background-color,color,opacity] duration-200 hover:bg-bg hover:text-fg disabled:pointer-events-none disabled:opacity-30 md:grid"
        >
          <ArrowLeft size={22} aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => ir(destino.current + 1)}
          disabled={actual === ORDEN_PERSONAJES.length - 1}
          aria-label="Personaje siguiente"
          className="focus-ring absolute right-[max(16px,calc(50%-560px))] top-1/2 hidden h-14 w-14 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-fg text-on-fg transition-[background-color,color,opacity] duration-200 hover:bg-bg hover:text-fg disabled:pointer-events-none disabled:opacity-30 md:grid"
        >
          <ArrowRight size={22} aria-hidden />
        </button>
      </div>

      {/* Datos del que está al centro */}
      <div className="contenedor mt-6 text-center" aria-live="polite">
        <p className="flex flex-wrap items-center justify-center gap-2 text-[16px]">
          <span className="text-muted">{PERSONAJES[idActual].animal}</span>
          <span className="rounded-full bg-fg/10 px-3 py-1 text-[14px] font-medium">{PERSONAJES[idActual].area}</span>
          {FICHAS[idActual].tambien ? (
            <Link href={FICHAS[idActual].tambien.href} className="focus-ring rounded-full bg-fg/10 px-3 py-1 text-[14px] font-medium transition-colors hover:bg-fg hover:text-on-fg">
              {FICHAS[idActual].tambien.area}
            </Link>
          ) : null}
        </p>
        <p className="titular mt-2 text-[clamp(52px,8vw,120px)]">{PERSONAJES[idActual].nombre}</p>
        <p className="mx-auto mt-4 max-w-[36ch] text-[clamp(18px,1.8vw,22px)] font-medium leading-snug">«{FICHAS[idActual].frase}»</p>
        <EnlacePersonaje
          ref={cta}
          id={idActual}
          className="focus-ring mt-7 inline-flex h-14 items-center gap-2.5 rounded-full bg-fg px-7 text-[16px] font-medium text-on-fg transition-colors duration-200 hover:bg-bg hover:text-fg"
        >
          Conocer a {PERSONAJES[idActual].nombre} <ArrowUpRight size={18} aria-hidden />
        </EnlacePersonaje>
        <p className="mt-5 text-[13.5px] text-muted md:hidden">Desliza para ver a los seis</p>
      </div>
    </section>
  );
}
