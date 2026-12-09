"use client";

/**
 * Barra superior: logo, navegación y el botón píldora negro "Abrir Poku Poku".
 * Se esconde al bajar y vuelve al subir. En celular, un menú a pantalla completa con los seis personajes
 * asomados por el borde inferior.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { cn } from "@/utils/cn";
import { Isotipo } from "@/components/layout/Isotipo";
import { BotonEnlace, urlApp } from "~/ui";
import { ORDEN_PERSONAJES, Personaje } from "~/personajes/Personaje";
import { AYUDA, FUNCIONES, NAV_PRINCIPAL } from "./rutas";
import { FICHAS } from "~/personajes/fichas";
import type { AsistenteId } from "@/lib/asistentes/tipos";
import { EnlaceSitio } from "~/empresas/marco/Barrido";
import { EMPRESAS_LANZADO } from "~/empresas/config";

/** Menú del celular: las cuatro secciones principales como tarjetas con su personaje */
const MENU_TARJETAS: { href: string; label: string; pista: string; personaje: AsistenteId }[] = [
  { href: "/como-funciona", label: "Cómo funciona", pista: "En seis pasos", personaje: "tic" },
  { href: "/funciones", label: "Funciones", pista: "Todas las áreas", personaje: "tuerca" },
  { href: "/personajes", label: "Personajes", pista: "Conoce a los seis", personaje: "antojo" },
  { href: "/instalar", label: "Instalar", pista: "En un minuto", personaje: "centavo" },
];

/** «Mi Poku Empresa»: lleva al subsitio de empresas con el barrido a cobalto; con «Pronto» hasta el lanzamiento */
function MiPokuEmpresa() {
  return (
    <EnlaceSitio
      href="/empresas"
      hacia="empresas"
      // Píldora blanca pegada al CTA «Abrir Poku Poku», de su misma altura
      className="focus-ring flex h-12 items-center gap-2 rounded-full bg-white px-5 text-[16px] text-[#0a0a0a] transition-colors hover:bg-white/85"
    >
      Mi Poku Empresa
      {EMPRESAS_LANZADO ? null : (
        <span className="rounded-full bg-[#0a0a0a] px-2 py-0.5 text-[11px] font-medium text-white">Pronto</span>
      )}
    </EnlaceSitio>
  );
}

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
        <div className="contenedor flex h-[72px] items-center justify-between gap-4 whitespace-nowrap md:h-[80px]">
          <Logo onClick={cerrar} />
          <nav aria-label="Principal" className="hidden items-center gap-1 xl:flex">
            {NAV_PRINCIPAL.map((n) =>
              n.href === "/funciones" ? (
                <MenuDesplegable key={n.href} ruta={ruta} sobreOscuro={sobreOscuro} href="/funciones" label="Funciones" items={FUNCIONES} pie="Ver todas las funciones" />
              ) : (
              <Link
                key={n.href}
                href={n.href}
                aria-current={ruta.startsWith(n.href) ? "page" : undefined}
                className={cn(
                  "focus-ring rounded-full px-3 py-2.5 text-[15px] transition-colors aria-[current=page]:font-medium xl:px-3.5 xl:text-[16px] 2xl:px-5 2xl:text-[17px]",
                  sobreOscuro ? "hover:bg-on-fg/15 aria-[current=page]:bg-on-fg/15" : "hover:bg-card aria-[current=page]:bg-card",
                )}
              >
                {n.label}
              </Link>
              ),
            )}
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden xl:block">
              <MiPokuEmpresa />
            </div>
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
              className="focus-ring relative z-[60] flex h-11 items-center gap-2 rounded-full bg-fg px-4 text-[14px] font-medium text-on-fg transition-colors duration-200 hover:bg-bg hover:text-fg xl:hidden"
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
          "seccion-verde fixed inset-0 z-[55] flex flex-col overflow-hidden transition-[transform,opacity] duration-500 ease-(--ease-os) xl:hidden",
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
          <Link
            href="/poku-care"
            onClick={cerrar}
            aria-current={ruta.startsWith("/poku-care") ? "page" : undefined}
            className={cn(
              "focus-ring group flex items-center gap-3 rounded-[24px] bg-bg px-4 py-3 transition-[transform,opacity,background-color,color] duration-500 ease-(--ease-os) hover:bg-fg hover:text-on-fg aria-[current=page]:bg-fg aria-[current=page]:text-on-fg",
              abierto ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
            )}
            style={{ transitionDelay: abierto ? "340ms" : "0ms" }}
          >
            <span className="block w-[48px] shrink-0">{abierto ? <Personaje id="brote" momento="saludo" fluido interactivo={false} /> : null}</span>
            <span className="flex-1">
              <span className="block text-[20px] font-bold leading-tight tracking-[-0.02em]">Poku Care</span>
              <span className="block text-[13.5px] opacity-70">Ayuda psicológica</span>
            </span>
            <ArrowUpRight size={18} aria-hidden />
          </Link>
          <EnlaceSitio
            href="/empresas"
            hacia="empresas"
            onClick={cerrar}
            className={cn(
              "focus-ring flex items-center justify-between rounded-[24px] bg-bg/60 px-4 py-4 transition-[transform,opacity,background-color,color] duration-500 ease-(--ease-os) hover:bg-fg hover:text-on-fg",
              abierto ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
            )}
            style={{ transitionDelay: abierto ? "340ms" : "0ms" }}
          >
            <span className="text-[20px] font-bold leading-tight tracking-[-0.02em]">Mi Poku Empresa</span>
            {EMPRESAS_LANZADO ? <ArrowUpRight size={18} aria-hidden /> : <span className="rounded-full bg-fg px-3 py-1 text-[12px] font-medium text-on-fg">Pronto</span>}
          </EnlaceSitio>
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

interface ItemDesplegable {
  href: string;
  label: string;
  pista: string;
  personaje: AsistenteId;
}

/**
 * Menú desplegable de escritorio (Funciones; en empresas también «Para quién»): al pasar el cursor o con el
 * foco se despliega un panel con cada elemento, su personaje y una línea.
 */
export function MenuDesplegable({
  ruta,
  sobreOscuro,
  href,
  label,
  items,
  pie,
  activo,
  claseBoton,
}: {
  ruta: string;
  sobreOscuro: boolean;
  /** Página índice del grupo; sin ella el disparador es un botón que solo abre el panel */
  href?: string;
  label: string;
  /** Marca el disparador como página actual (por defecto: la ruta empieza por href) */
  activo?: boolean;
  /** Clases del disparador, si el sitio usa otro tamaño */
  claseBoton?: string;
  items: ItemDesplegable[];
  /** Enlace final del panel («Ver todas las funciones»); sin él, el panel solo lista */
  pie?: string;
}) {
  // Los personajes del panel se montan la primera vez que se abre; Escape o un clic lo cierran
  const [visto, setVisto] = useState(false);
  const [cerrado, setCerrado] = useState(false);
  const abrir = () => {
    setVisto(true);
    setCerrado(false);
  };
  return (
    <div
      className="group/fn relative"
      onMouseEnter={abrir}
      onFocus={abrir}
      onKeyDown={(e) => e.key === "Escape" && setCerrado(true)}
      data-cerrado={cerrado || undefined}
    >
      {(() => {
        const actual = activo ?? (href ? ruta.startsWith(href) : false);
        const clase =
          claseBoton ??
          cn(
            "focus-ring flex items-center gap-1.5 rounded-full px-3 py-2.5 text-[15px] transition-colors aria-[current=page]:font-medium xl:px-3.5 xl:text-[16px] 2xl:px-5 2xl:text-[17px]",
            sobreOscuro ? "hover:bg-on-fg/15 aria-[current=page]:bg-on-fg/15" : "hover:bg-card aria-[current=page]:bg-card",
          );
        const contenido = (
          <>
            {label}
            <ChevronDown size={16} aria-hidden className="transition-transform duration-200 group-hover/fn:rotate-180 group-focus-within/fn:rotate-180" />
          </>
        );
        return href ? (
          <Link href={href} aria-current={actual ? "page" : undefined} aria-haspopup="true" onClick={() => setCerrado(true)} className={clase}>
            {contenido}
          </Link>
        ) : (
          <button type="button" aria-current={actual ? "page" : undefined} aria-haspopup="true" onClick={abrir} className={cn("cursor-pointer", clase)}>
            {contenido}
          </button>
        );
      })()}
      {/* El pt-3 hace de puente: el cursor no pierde el panel al bajar */}
      <div
        className={cn(
          "invisible absolute left-1/2 top-full w-[680px] -translate-x-1/2 whitespace-normal translate-y-1 pt-3 opacity-0 transition-[opacity,transform,visibility] duration-200 ease-(--ease-os)",
          "group-hover/fn:visible group-hover/fn:translate-y-0 group-hover/fn:opacity-100",
          "group-focus-within/fn:visible group-focus-within/fn:translate-y-0 group-focus-within/fn:opacity-100",
          "group-data-[cerrado]/fn:!invisible group-data-[cerrado]/fn:!opacity-0",
        )}
      >
        <div className="rounded-[28px] bg-canvas p-3 text-fg shadow-[0_24px_60px_-20px_rgb(0_0_0/0.35)] ring-1 ring-line">
          <ul className="grid grid-cols-2 gap-1">
            {items.map((f) => (
              <li key={f.href}>
                <Link
                  href={f.href}
                  aria-current={ruta === f.href ? "page" : undefined}
                  onClick={() => setCerrado(true)}
                  className="focus-ring group/item flex items-center gap-3 rounded-[20px] p-2.5 transition-colors duration-200 hover:bg-card aria-[current=page]:bg-card"
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-[16px] bg-card transition-colors duration-200 group-hover/item:bg-brand">
                    {visto ? <Personaje id={f.personaje} momento="feliz" size={52} interactivo={false} /> : null}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[16px] font-bold leading-tight">{f.label}</span>
                    <span className="block text-[13.5px] text-muted">{f.pista}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {pie && href ? (
            <Link
              href={href}
              onClick={() => setCerrado(true)}
              className="focus-ring mt-2 flex items-center justify-between rounded-[20px] bg-fg px-5 py-3.5 text-[15px] font-medium text-on-fg transition-colors duration-200 hover:bg-fg/85"
            >
              {pie} <ArrowUpRight size={17} aria-hidden />
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
