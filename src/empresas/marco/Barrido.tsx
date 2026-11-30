"use client";

/**
 * Barrido entre los dos sitios: al pasar del personal a /empresas, desde el punto del clic crece un círculo
 * cobalto que cubre la pantalla (verde al volver). Se cambia de página debajo y el círculo se desvanece
 * sobre el hero, que es del mismo color. Solo transform y opacity.
 * Vive en el layout raíz porque sobrevive al cambio de marco (personal → empresas).
 * Con movimiento reducido: navegación directa.
 */
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentProps, type MouseEvent, type ReactNode } from "react";
import { useMotion } from "~/motion/MotionProvider";

type Destino = "empresas" | "personal";
interface Viaje {
  href: string;
  hacia: Destino;
  x: number;
  y: number;
}
type Ir = (href: string, hacia: Destino, origen: { x: number; y: number }) => void;

const Ctx = createContext<Ir | null>(null);

export function TransicionSitios({ children }: { children: ReactNode }) {
  const router = useRouter();
  const ruta = usePathname();
  const { reducido } = useMotion();
  const [viaje, setViaje] = useState<Viaje | null>(null);
  const capa = useRef<HTMLDivElement>(null);
  const rutaAlSalir = useRef<string | null>(null);

  const ir = useCallback<Ir>(
    (href, hacia, origen) => {
      if (reducido) {
        router.push(href);
        return;
      }
      router.prefetch(href);
      setViaje({ href, hacia, ...origen });
    },
    [reducido, router],
  );

  // Cubre la pantalla y cambia de página
  useEffect(() => {
    if (!viaje || !capa.current) return;
    const circulo = capa.current.querySelector<HTMLElement>("[data-circulo]")!;
    let cancelado = false;
    let tl: gsap.core.Timeline | undefined;
    import("~/motion/gsap").then(({ gsap }) => {
      if (cancelado) return;
      const W = window.innerWidth;
      const H = window.innerHeight;
      const R = Math.hypot(Math.max(viaje.x, W - viaje.x), Math.max(viaje.y, H - viaje.y));
      gsap.set(circulo, { width: R * 2, height: R * 2, left: viaje.x - R, top: viaje.y - R, scale: 0 });
      tl = gsap.timeline();
      tl.to(circulo, { scale: 1, duration: 0.6, ease: "power2.inOut" }).call(() => {
        rutaAlSalir.current = window.location.pathname;
        router.push(viaje.href);
      });
    });
    // Tope: si la página no cambia en 5 s, se suelta la capa igual
    const tope = setTimeout(() => setViaje(null), 5000);
    return () => {
      cancelado = true;
      clearTimeout(tope);
      tl?.kill();
    };
  }, [viaje, router]);

  // Cuando la ruta ya cambió, deja ver la página nueva (su hero es del mismo color)
  useEffect(() => {
    if (!viaje || !rutaAlSalir.current || ruta === rutaAlSalir.current || !capa.current) return;
    const el = capa.current;
    rutaAlSalir.current = null;
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        import("~/motion/gsap").then(({ gsap }) => gsap.to(el, { opacity: 0, duration: 0.35, ease: "power1.out", onComplete: () => setViaje(null) }));
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [ruta, viaje]);

  return (
    <Ctx.Provider value={ir}>
      {children}
      {viaje ? (
        <div ref={capa} aria-hidden className="pointer-events-auto fixed inset-0 z-[95] overflow-hidden">
          <div
            data-circulo
            className="absolute rounded-full will-change-transform"
            style={{ background: viaje.hacia === "empresas" ? "var(--char-cobalt)" : "var(--color-brand)" }}
          />
        </div>
      ) : null}
    </Ctx.Provider>
  );
}

/**
 * Enlace entre los dos sitios con el barrido de color. Sigue siendo un enlace normal: clic con
 * modificadores, clic medio o sin JavaScript abren la página como siempre.
 */
export function EnlaceSitio({ hacia, href, onClick, children, ...props }: ComponentProps<typeof Link> & { hacia: Destino; href: string; children: ReactNode }) {
  const ir = useContext(Ctx);
  const manejar = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (!ir || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const r = e.currentTarget.getBoundingClientRect();
    ir(href, hacia, { x: e.clientX || r.left + r.width / 2, y: e.clientY || r.top + r.height / 2 });
  };
  return (
    <Link href={href} onClick={manejar} {...props}>
      {children}
    </Link>
  );
}
