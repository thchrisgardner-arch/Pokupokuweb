"use client";

/**
 * Barra superior: logo, navegación y el botón píldora negro "Abrir Poku Poku".
 * Se esconde al bajar y vuelve al subir. En celular, un menú a pantalla completa con los seis personajes
 * asomados por el borde inferior.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";
import { Isotipo } from "@/components/layout/Isotipo";
import { BotonEnlace, urlApp } from "~/ui";
import { ORDEN_PERSONAJES, Personaje } from "~/personajes/Personaje";
import { AYUDA, NAV_PRINCIPAL } from "./rutas";
import { FICHAS } from "~/personajes/fichas";
import type { AsistenteId } from "@/lib/asistentes/tipos";

/** Menú del celular: las cuatro secciones principales como tarjetas con su personaje */
const MENU_TARJETAS: { href: string; label: string; pista: string; personaje: AsistenteId }[] = [
  { href: "/como-funciona", label: "Cómo funciona", pista: "En seis pasos", personaje: "tic" },
  { href: "/funciones", label: "Funciones", pista: "Las seis áreas", personaje: "tuerca" },
  { href: "/personajes", label: "Personajes", pista: "Conoce a los seis", personaje: "antojo" },
  { href: "/instalar", label: "Instalar", pista: "En un minuto", personaje: "centavo" },
];

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="focus-ring flex items-center gap-2.5 rounded-full" aria-label="Poku Poku, inicio">
      <Isotipo size={48} className="h-auto w-[40px] md:w-[48px]" />
      <span className="text-[20px] font-bold tracking-[0.01em] md:text-[24px]">Poku Poku</span>
    </Link>
  );
}

export function Encabezado() {
  const [abierto, setAbierto] = useState(false);
  const [oculto, setOculto] = useState(false);
  const [conFondo, setConFondo] = useState(false);
  const ruta = usePathname();
  const botonMenu = useRef<HTMLButtonElement>(null);
  const primerEnlace = useRef<HTMLAnchorElement>(null);

  // Esconder al bajar, mostrar al subir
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
    // Al cambiar de página se vuelve arriba sin evento de scroll: se recalcula en el siguiente cuadro
    const raf = requestAnimationFrame(alScroll);
    return () => {
      window.removeEventListener("scroll", alScroll);
      cancelAnimationFrame(raf);
    };
  }, [ruta]);

  // Menú móvil: bloquea el scroll, Escape cierra y el foco vuelve al botón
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
  // Sobre un hero oscuro (Tic) la barra va en texto claro mientras está transparente
  const idPagina = ruta.startsWith("/personajes/") ? (ruta.split("/")[2] as AsistenteId) : null;
  const sobreOscuro = !!idPagina && FICHAS[idPagina]?.tinta === "on-fg" && !conFondo && !abierto;

  return (
    <>
      <a href="#contenido" className="focus-ring sr-only z-[70] rounded-full bg-fg px-4 py-2 text-on-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Saltar al contenido
      </a>
      <header
        className={cn(
          // Con el menú abierto la barra queda encima de él: se ven el logo y el botón Cerrar
          "fixed inset-x-0 top-0 transition-[transform,background-color] duration-300 ease-(--ease-os)",
          abierto ? "z-[60]" : "z-50",
          oculto && !abierto ? "-translate-y-full" : "translate-y-0",
          conFondo && !abierto ? "bg-canvas/90" : "bg-transparent",
          sobreOscuro ? "text-on-fg" : "text-fg",
        )}
      >
        <div className="contenedor flex h-[72px] items-center justify-between gap-4 md:h-[80px]">
          <Logo onClick={cerrar} />
          <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
            {NAV_PRINCIPAL.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={ruta.startsWith(n.href) ? "page" : undefined}
                className={cn(
                  "focus-ring rounded-full px-4 py-2.5 text-[16px] transition-colors aria-[current=page]:font-medium xl:px-5 xl:text-[17px]",
                  sobreOscuro ? "hover:bg-on-fg/15 aria-[current=page]:bg-on-fg/15" : "hover:bg-card aria-[current=page]:bg-card",
                )}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <BotonEnlace href={urlApp()} variante="primary" className="hidden h-12 px-6 text-[16px] sm:inline-flex">
              Abrir Poku Poku <ArrowUpRight size={17} aria-hidden />
            </BotonEnlace>
            <button
              ref={botonMenu}
              type="button"
              aria-expanded={abierto}
              aria-controls="menu-movil"
              onClick={() => setAbierto((a) => !a)}
              // Menú / Cerrar: píldora negra; al pasar el cursor, blanca
              className="focus-ring relative z-[60] flex h-11 items-center gap-2 rounded-full bg-fg px-4 text-[14px] font-medium text-on-fg transition-colors duration-200 hover:bg-bg hover:text-fg lg:hidden"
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

      {/* Menú a pantalla completa (celular y tableta) */}
      <div
        id="menu-movil"
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        inert={!abierto}
        className={cn(
          "seccion-verde fixed inset-0 z-[55] flex flex-col overflow-hidden transition-[transform,opacity] duration-500 ease-(--ease-os) lg:hidden",
          abierto ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0",
        )}
      >
        <nav aria-label="Menú" className="contenedor flex flex-1 flex-col gap-3 overflow-y-auto pb-36 pt-[92px]">
          {/* Cuatro tarjetas: cada sección con su personaje y una pista de qué hay adentro */}
          {/* auto-rows-fr: las dos filas miden lo mismo, así todas las tarjetas quedan del mismo tamaño */}
          <ul className="grid auto-rows-fr grid-cols-2 gap-3">
            {MENU_TARJETAS.map((t, i) => (
              <li key={t.href}>
                <Link
                  ref={i === 0 ? primerEnlace : undefined}
                  href={t.href}
                  onClick={cerrar}
                  aria-current={ruta.startsWith(t.href) ? "page" : undefined}
                  className={cn(
                    "focus-ring group flex h-full flex-col rounded-[24px] bg-bg p-4 transition-[transform,opacity,background-color,color] duration-500 ease-(--ease-os) hover:bg-fg hover:text-on-fg focus-visible:bg-fg focus-visible:text-on-fg aria-[current=page]:bg-fg aria-[current=page]:text-on-fg",
                    abierto ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                  )}
                  style={{ transitionDelay: abierto ? `${100 + i * 60}ms` : "0ms" }}
                >
                  <span className="flex items-start justify-between">
                    <span className="block w-[64px]">{abierto ? <Personaje id={t.personaje} momento="saludo" fluido interactivo={false} /> : null}</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-card text-fg transition-transform duration-300 group-hover:rotate-45 group-hover:bg-brand">
                      <ArrowUpRight size={17} aria-hidden />
                    </span>
                  </span>
                  <span className="mt-3 text-[20px] font-bold leading-tight tracking-[-0.02em]">{t.label}</span>
                  <span className="mt-0.5 text-[13.5px] opacity-70">{t.pista}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div
            className={cn("flex flex-wrap gap-2 transition-opacity duration-500", abierto ? "opacity-100" : "opacity-0")}
            style={{ transitionDelay: abierto ? "360ms" : "0ms" }}
          >
            {AYUDA.map((n) => (
              <Link key={n.href} href={n.href} onClick={cerrar} className="focus-ring rounded-full bg-fg/10 px-4 py-2.5 text-[15px] font-medium">
                {n.label}
              </Link>
            ))}
          </div>
          <BotonEnlace href={urlApp()} variante="primary" tamano="lg" magnetico={false} className="mt-2 w-full">
            Abrir Poku Poku <ArrowUpRight size={18} aria-hidden />
          </BotonEnlace>
        </nav>
        {/* Los seis, asomados por el borde */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center gap-[1%] px-2">
          {ORDEN_PERSONAJES.map((id, i) => (
            <div
              key={id}
              className={cn("w-[14%] max-w-[96px] transition-transform duration-500 ease-(--ease-os)", abierto ? "translate-y-[22%]" : "translate-y-full")}
              style={{ transitionDelay: abierto ? `${260 + i * 60}ms` : "0ms" }}
            >
              {abierto ? <Personaje id={id} momento="asomado" fluido interactivo={false} /> : null}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
