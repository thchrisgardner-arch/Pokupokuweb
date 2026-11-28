"use client";

/**
 * Transición hacia la página de un personaje (1,2–1,6 s):
 * 1. El personaje se agacha (anticipación) y salta hacia el centro de la pantalla.
 * 2. Desde el punto del clic crece una máscara circular en su color hasta cubrir todo (solo transform).
 * 3. Se cambia de página debajo; el hero de la página tiene el mismo color, así que la máscara se
 *    desvanece sin corte y el personaje aterriza con squash & stretch mientras su nombre entra letra a letra.
 * Con movimiento reducido: navegación directa con un fundido corto.
 */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentProps, type MouseEvent, type ReactNode } from "react";
import type { AsistenteId } from "@/lib/asistentes/tipos";
import { useMotion } from "~/motion/MotionProvider";
import { CURVA, SQUASH } from "~/motion/tokens";
import { Personaje } from "./Personaje";
import { FICHAS } from "./fichas";

export const EVENTO_PERSONAJE_LISTO = "poku:personaje-listo";

declare global {
  interface Window {
    __pokuTransicion?: AsistenteId | null;
  }
}

interface Viaje {
  id: AsistenteId;
  x: number;
  y: number;
  rect: { left: number; top: number; width: number; height: number } | null;
}

type Ir = (id: AsistenteId, origen: { x: number; y: number }, rect?: DOMRect | null) => void;
const Ctx = createContext<Ir | null>(null);
export const useIrAPersonaje = () => useContext(Ctx);

export function TransicionPersonajes({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { reducido } = useMotion();
  const [viaje, setViaje] = useState<Viaje | null>(null);
  const capa = useRef<HTMLDivElement>(null);

  const ir = useCallback<Ir>(
    (id, origen, rect) => {
      const destino = `/personajes/${id}`;
      if (reducido) {
        router.push(destino);
        return;
      }
      router.prefetch(destino);
      window.__pokuTransicion = id;
      setViaje({ id, x: origen.x, y: origen.y, rect: rect ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height } : null });
    },
    [reducido, router],
  );

  useEffect(() => {
    if (!viaje || !capa.current) return;
    const el = capa.current;
    let tl: gsap.core.Timeline | undefined;
    let cancelado = false;
    const listo = new Promise<void>((resolver) => {
      const alListo = () => resolver();
      window.addEventListener(EVENTO_PERSONAJE_LISTO, alListo, { once: true });
      // Tope de seguridad por si la página nunca avisa (p. ej. error de red); normalmente avisa el hero
      setTimeout(resolver, 6000);
    });

    import("~/motion/gsap").then(({ gsap }) => {
      if (cancelado) return;
      const circulo = el.querySelector<HTMLElement>("[data-circulo]")!;
      const pj = el.querySelector<HTMLElement>("[data-viajero]")!;
      const W = window.innerWidth;
      const H = window.innerHeight;
      // Radio para cubrir la pantalla desde el punto del clic
      const R = Math.hypot(Math.max(viaje.x, W - viaje.x), Math.max(viaje.y, H - viaje.y));
      gsap.set(circulo, { width: R * 2, height: R * 2, left: viaje.x - R, top: viaje.y - R, scale: 0 });

      const r = viaje.rect ?? { left: viaje.x - 60, top: viaje.y - 60, width: 120, height: 120 };
      const tamano = Math.min(W, H) * 0.42;
      gsap.set(pj, { left: r.left, top: r.top, width: r.width, height: r.width, transformOrigin: "50% 100%" });
      const dx = W / 2 - (r.left + r.width / 2);
      const dy = H / 2 - (r.top + r.width / 2);
      const escala = tamano / r.width;

      tl = gsap.timeline();
      tl.to(circulo, { scale: 1, duration: 0.62, ease: "power2.inOut" }, 0.12)
        .to(pj, { ...SQUASH.agachado, duration: 0.14, ease: "power2.out" }, 0)
        .to(pj, { x: dx, duration: 0.5, ease: "power1.inOut" }, 0.14)
        .to(pj, { keyframes: { y: [0, Math.min(dy, 0) - H * 0.18, dy], easeEach: "sine.inOut" }, duration: 0.5 }, 0.14)
        .to(pj, { scale: escala, scaleX: escala * SQUASH.estirado.scaleX, scaleY: escala * SQUASH.estirado.scaleY, duration: 0.3 }, 0.14)
        .to(pj, { scaleX: escala, scaleY: escala, duration: 0.2, ease: CURVA.rebote }, 0.44)
        .call(() => router.push(`/personajes/${viaje.id}`), [], 0.62)
        // Espera a que el hero esté pintado y suelta la capa: el hero tiene el mismo color
        .add(() => {
          tl?.pause();
          listo.then(() => {
            if (cancelado) return;
            gsap.to(el, { opacity: 0, duration: 0.28, ease: "power1.out", onComplete: () => setViaje(null) });
          });
        }, 0.8);
    });

    return () => {
      cancelado = true;
      tl?.kill();
    };
  }, [viaje, router]);

  const ficha = viaje ? FICHAS[viaje.id] : null;

  return (
    <Ctx.Provider value={ir}>
      {children}
      {viaje && ficha ? (
        <div ref={capa} aria-hidden className="pointer-events-auto fixed inset-0 z-[90] overflow-hidden">
          <div data-circulo className="absolute rounded-full will-change-transform" style={{ background: ficha.fondo }} />
          <div data-viajero className="absolute will-change-transform">
            <Personaje id={viaje.id} momento="saludo" fluido interactivo={false} />
          </div>
        </div>
      ) : null}
    </Ctx.Provider>
  );
}

/**
 * Enlace a la página de un personaje con la transición circular. Sigue siendo un enlace normal:
 * clic con modificadores, clic medio o sin JavaScript abren la página como siempre.
 * Si dentro hay un elemento [data-ancla-personaje], el salto sale de ahí.
 */
export function EnlacePersonaje({ id, children, onClick, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { id: AsistenteId; children: ReactNode }) {
  const ir = useIrAPersonaje();
  const manejar = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (!ir || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const enlace = e.currentTarget.getBoundingClientRect();
    const ancla = e.currentTarget.querySelector("[data-ancla-personaje]")?.getBoundingClientRect() ?? null;
    // Con teclado (Enter) no hay coordenadas del puntero: se usa el centro del enlace
    const x = e.clientX || enlace.left + enlace.width / 2;
    const y = e.clientY || enlace.top + enlace.height / 2;
    ir(id, { x, y }, ancla);
  };
  return (
    <Link href={`/personajes/${id}`} onClick={manejar} {...props}>
      {children}
    </Link>
  );
}
