"use client";

/**
 * Barra superior del subsitio de empresas. Mismo comportamiento que la del sitio personal (se esconde al
 * bajar, vuelve al subir, menú a pantalla completa por debajo de 1440 px) con su propio menú:
 * Cómo funciona, Funciones ▾, Para quién ▾, Calculadoras, Seguridad y Precios (el logo lleva al inicio).
 * A la derecha, tres CTA: «← Poku Poku personal», «Quiero acceso anticipado» y «Probar el demo».
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";
import { Isotipo } from "@/components/layout/Isotipo";
import { BotonEnlace } from "~/ui";
import { Personaje } from "~/personajes/Personaje";
import { MenuDesplegable } from "~/sitio/Encabezado";
import { EnlaceSitio } from "./Barrido";
import { FUNCIONES_EMPRESAS, NAV_EMPRESAS, NOMBRE_EMPRESAS, PARA_QUIEN, RUTA_ACCESO, urlDemo } from "../config";
import type { AsistenteId } from "@/lib/asistentes/tipos";

/** Tarjetas del menú en celular */
const TARJETAS: { href: string; label: string; pista: string; personaje: AsistenteId }[] = [
  { href: NAV_EMPRESAS.comoFunciona.href, label: "Cómo funciona", pista: "En cinco pasos", personaje: "tuerca" },
  { href: NAV_EMPRESAS.calculadoras.href, label: "Calculadoras", pista: "Gratis y sin registro", personaje: "centavo" },
  { href: NAV_EMPRESAS.seguridad.href, label: "Seguridad", pista: "Tu plata no pasa por aquí", personaje: "tic" },
  { href: NAV_EMPRESAS.precios.href, label: "Precios", pista: "Por definir", personaje: "cima" },
];

/** «Poku Poku» + la píldora «Business» (cobalto sobre negro: se lee igual sobre el hero cobalto y sobre crema) */
export function LogoEmpresas({ onClick, grande = false }: { onClick?: () => void; grande?: boolean }) {
  return (
    <Link href="/empresas" onClick={onClick} className="focus-ring flex items-center gap-2.5 whitespace-nowrap rounded-full" aria-label={`${NOMBRE_EMPRESAS}, inicio`}>
      <Isotipo size={grande ? 56 : 48} className={grande ? "h-auto w-[48px] md:w-[52px]" : "h-auto w-[40px] md:w-[48px]"} />
      <span className={cn("font-bold tracking-[0.01em]", grande ? "text-[24px] md:text-[26px]" : "text-[20px] md:text-[24px]")}>Poku Poku</span>
      {/* En el pie (fondo negro) la píldora va en cobalto con tinta; en la barra, negra con letras cobalto */}
      <span className={cn("rounded-full font-bold", grande ? "bg-[var(--char-cobalt)] px-3 py-1 text-[14px] text-[var(--char-ink)] md:text-[15px]" : "bg-fg px-2.5 py-0.5 text-[13px] text-[var(--char-cobalt)] md:text-[14px]")}>
        Business
      </span>
    </Link>
  );
}

/** «Probar el demo»: abre la app en el demo del negocio (en otra pestaña cuando la URL está configurada) */
export function BotonDemo({ className, tamano = "md", magnetico = true }: { className?: string; tamano?: "md" | "lg"; magnetico?: boolean }) {
  const href = urlDemo();
  return (
    <BotonEnlace href={href} externo={href.startsWith("http")} variante="primary" tamano={tamano} magnetico={magnetico} className={className}>
      Probar el demo <ArrowUpRight size={tamano === "lg" ? 18 : 17} aria-hidden />
    </BotonEnlace>
  );
}

export function EncabezadoEmpresas() {
  const [abierto, setAbierto] = useState(false);
  const [oculto, setOculto] = useState(false);
  const [conFondo, setConFondo] = useState(false);
  const ruta = usePathname();
  const botonMenu = useRef<HTMLButtonElement>(null);
  const primerEnlace = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    let ultimo = window.scrollY;
    const alScroll = () => {
      const y = window.scrollY;
      setConFondo(y > 8);
      setOculto(y > 120 && y > ultimo);
      ultimo = y;
    };
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    const raf = requestAnimationFrame(alScroll);
    return () => {
      window.removeEventListener("scroll", alScroll);
      cancelAnimationFrame(raf);
    };
  }, [ruta]);

  useEffect(() => {
    if (!abierto) return;
    const html = document.documentElement;
    html.classList.add("menu-abierto");
    primerEnlace.current?.focus();
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", tecla);
    const boton = botonMenu.current;
    return () => {
      html.classList.remove("menu-abierto");
      window.removeEventListener("keydown", tecla);
      boton?.focus();
    };
  }, [abierto]);

  const cerrar = () => setAbierto(false);
  const claseEnlace =
    "focus-ring whitespace-nowrap rounded-full px-2 py-2.5 text-[14.5px] transition-colors hover:bg-fg/10 aria-[current=page]:bg-fg/10 aria-[current=page]:font-medium";
  const claseDesplegable = cn(claseEnlace, "flex items-center gap-1.5");
  const actual = (href: string) => (href === "/empresas" ? ruta === href : ruta.startsWith(href)) || undefined;

  return (
    <>
      <a href="#contenido" className="focus-ring sr-only z-[70] rounded-full bg-fg px-4 py-2 text-on-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Saltar al contenido
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 text-fg transition-[transform,background-color] duration-300 ease-(--ease-os)",
          abierto ? "z-[60]" : "z-50",
          oculto && !abierto ? "-translate-y-full" : "translate-y-0",
          conFondo && !abierto ? "bg-canvas/90" : "bg-transparent",
        )}
      >
        <div className="contenedor flex h-[72px] items-center justify-between gap-4 whitespace-nowrap md:h-[80px]">
          <LogoEmpresas onClick={cerrar} />
          {/* Menú completo desde 1440 px (con los tres CTA no cabe antes); por debajo, menú a pantalla completa */}
          <nav aria-label="Principal" className="hidden items-center min-[1440px]:flex">
            <MenuDesplegable
              ruta={ruta}
              sobreOscuro={false}
              label="Cómo funciona"
              items={TARJETAS.slice(0, 3)}
              activo={TARJETAS.slice(0, 3).some((t) => actual(t.href))}
              claseBoton={claseDesplegable}
            />
            <MenuDesplegable ruta={ruta} sobreOscuro={false} label="Funciones" items={FUNCIONES_EMPRESAS} activo={ruta.startsWith("/empresas/funciones")} claseBoton={claseDesplegable} />
            <MenuDesplegable ruta={ruta} sobreOscuro={false} label="Para quién" items={PARA_QUIEN} activo={ruta.startsWith("/empresas/para-")} claseBoton={claseDesplegable} />
            {[NAV_EMPRESAS.precios].map((n) => (
              <Link key={n.href} href={n.href} aria-current={actual(n.href) && "page"} className={claseEnlace}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {/* Volver al sitio personal: CTA con borde (tinta sobre cobalto) */}
            <EnlaceSitio
              href="/"
              hacia="personal"
              aria-label="Volver a Poku Poku personal"
              className="focus-ring hidden h-11 items-center gap-1.5 rounded-full border-2 border-fg px-4 text-[14px] font-medium transition-colors hover:bg-fg hover:text-on-fg min-[1440px]:inline-flex"
            >
              <ArrowLeft size={16} aria-hidden />
              {/* Texto corto para que el menú y los tres CTA quepan en una línea (el contenedor llega a 1376 px) */}
              Personal
            </EnlaceSitio>
            <BotonEnlace href={RUTA_ACCESO} variante="secondary" magnetico={false} className="hidden h-11 bg-bg px-4 text-[14px] font-medium min-[1440px]:inline-flex">
              Acceso anticipado
            </BotonEnlace>
            <BotonDemo className="hidden h-11 px-5 text-[14px] sm:inline-flex" />
            <button
              ref={botonMenu}
              type="button"
              aria-expanded={abierto}
              aria-controls="menu-empresas"
              onClick={() => setAbierto((a) => !a)}
              className="focus-ring relative z-[60] flex h-11 items-center gap-2 rounded-full bg-fg px-4 text-[14px] font-medium text-on-fg transition-colors duration-200 hover:bg-bg hover:text-fg min-[1440px]:hidden"
            >
              <span aria-hidden className="relative block h-3 w-4">
                <span className={cn("absolute left-0 top-0 h-[2px] w-4 rounded bg-current transition-transform duration-300", abierto && "translate-y-[5px] rotate-45")} />
                <span className={cn("absolute bottom-0 left-0 h-[2px] w-4 rounded bg-current transition-transform duration-300", abierto && "-translate-y-[5px] -rotate-45")} />
              </span>
              {abierto ? "Cerrar" : "Menú"}
            </button>
          </div>
        </div>
      </header>

      {/* Menú a pantalla completa (celular y tableta), en cobalto, con los CTA abajo */}
      <div
        id="menu-empresas"
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        inert={!abierto}
        className={cn(
          "seccion-verde fixed inset-0 z-[55] flex flex-col overflow-hidden transition-[transform,opacity] duration-500 ease-(--ease-os) min-[1440px]:hidden",
          abierto ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0",
        )}
      >
        <nav aria-label="Menú" className="contenedor flex flex-1 flex-col gap-5 overflow-y-auto pb-6 pt-[96px]">
          <ul className="grid auto-rows-fr grid-cols-2 gap-3">
            {TARJETAS.map((t, i) => (
              <li key={t.href}>
                <Link
                  ref={i === 0 ? primerEnlace : undefined}
                  href={t.href}
                  onClick={cerrar}
                  aria-current={actual(t.href) && "page"}
                  className={cn(
                    "focus-ring group flex h-full flex-col rounded-[24px] bg-bg p-4 transition-[transform,opacity,background-color,color] duration-500 ease-(--ease-os) hover:bg-fg hover:text-on-fg focus-visible:bg-fg focus-visible:text-on-fg aria-[current=page]:bg-fg aria-[current=page]:text-on-fg",
                    abierto ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                  )}
                  style={{ transitionDelay: abierto ? `${100 + i * 60}ms` : "0ms" }}
                >
                  <span className="flex items-start justify-between">
                    <span className="block w-[56px]">{abierto ? <Personaje id={t.personaje} momento="saludo" fluido interactivo={false} /> : null}</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-card text-fg transition-transform duration-300 group-hover:rotate-45 group-hover:bg-brand">
                      <ArrowUpRight size={17} aria-hidden />
                    </span>
                  </span>
                  <span className="mt-3 text-[19px] font-bold leading-tight tracking-[-0.02em]">{t.label}</span>
                  <span className="mt-0.5 text-[13.5px] opacity-75">{t.pista}</span>
                </Link>
              </li>
            ))}
          </ul>
          {[
            { titulo: "Funciones", items: FUNCIONES_EMPRESAS },
            { titulo: "Para quién", items: PARA_QUIEN },
          ].map((g, k) => (
            <div key={g.titulo} className={cn("transition-opacity duration-500", abierto ? "opacity-100" : "opacity-0")} style={{ transitionDelay: abierto ? `${340 + k * 60}ms` : "0ms" }}>
              <p className="text-[13px] font-bold uppercase tracking-[0.08em]">{g.titulo}</p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {g.items.map((f) => (
                  <li key={f.href}>
                    <Link href={f.href} onClick={cerrar} aria-current={actual(f.href) && "page"} className="focus-ring inline-flex rounded-full bg-bg px-4 py-2.5 text-[15px] font-medium aria-[current=page]:bg-fg aria-[current=page]:text-on-fg">
                      {f.label}
                    </Link>
                  </li>
                ))}
                {k === 1 ? (
                  <li>
                    <Link href={NAV_EMPRESAS.preguntas.href} onClick={cerrar} className="focus-ring inline-flex rounded-full bg-bg px-4 py-2.5 text-[15px] font-medium">
                      Preguntas
                    </Link>
                  </li>
                ) : null}
              </ul>
            </div>
          ))}
        </nav>
        {/* CTA abajo, siempre a la vista */}
        <div className="contenedor flex flex-col gap-2.5 pb-[max(20px,env(safe-area-inset-bottom))] pt-3">
          <BotonDemo tamano="lg" magnetico={false} className="w-full" />
          <BotonEnlace href={RUTA_ACCESO} onClick={cerrar} variante="secondary" tamano="lg" magnetico={false} className="w-full bg-bg">
            Quiero acceso anticipado
          </BotonEnlace>
          <EnlaceSitio
            href="/"
            hacia="personal"
            onClick={cerrar}
            className="focus-ring inline-flex h-14 w-full items-center justify-center gap-2 rounded-full border-2 border-fg text-[16px] font-medium transition-colors hover:bg-fg hover:text-on-fg"
          >
            <ArrowLeft size={18} aria-hidden /> Volver a Poku Poku personal
          </EnlaceSitio>
        </div>
      </div>
    </>
  );
}
