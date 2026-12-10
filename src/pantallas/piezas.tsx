"use client";

/**
 * Piezas de la interfaz de la App, en versión ligera para los mockups: mismas clases, tokens y
 * medidas que la App (a tamaño de diseño), sin el store ni los formularios reales.
 */
import { useEffect, useId, useRef, type ReactNode } from "react";
import {
  Bell,
  CalendarDays,
  Flame,
  FolderKanban,
  Gift,
  HeartPulse,
  LayoutDashboard,
  Plus,
  Search,
  StickyNote,
  Settings,
  Target,
  Trophy,
  Wallet,
  Menu,
  ChevronDown,
  CalendarIcon,
  Check,
  X,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { formatCOP, formatKpiCOP } from "@/utils/money";
import { Isotipo } from "@/components/layout/Isotipo";
import { Personaje, type PersonajeHandle } from "~/personajes/Personaje";
import { USUARIO, type MovimientoEjemplo } from "./datos";
import { nombreAsistente, TIPO_LABEL, type EstadoCaptura } from "./captura";

/** Menú lateral de la App, en su orden (src/components/layout/nav.ts de la App). Línea sutil antes de Proyectos. */
export const NAV = [
  { id: "inicio", label: "Inicio", Icono: LayoutDashboard },
  { id: "pendientes", label: "Pendientes", Icono: StickyNote },
  { id: "calendario", label: "Calendario", Icono: CalendarDays },
  { id: "finanzas", label: "Finanzas", Icono: Wallet },
  { id: "habitos", label: "Hábitos", Icono: HeartPulse },
  { id: "proyectos", label: "Proyectos", Icono: FolderKanban, separadorAntes: true },
  { id: "objetivos", label: "Objetivos", Icono: Target },
  { id: "wishlist", label: "Wishlist", Icono: Gift },
  { id: "progreso", label: "Progreso", Icono: Trophy },
] as const;

export type IdNav = (typeof NAV)[number]["id"];

/** Barra inferior del celular: no cambia con el orden del menú (Inicio, Finanzas, Proyectos, Hábitos) */
const BARRA: IdNav[] = ["inicio", "finanzas", "proyectos", "habitos"];

export function PildoraRacha() {
  return (
    <span className="flex h-10 items-center gap-2 rounded-full bg-card px-3.5 text-[14px] font-medium">
      <Flame size={16} className="text-[var(--char-yellow-shade)]" fill="var(--char-yellow)" aria-hidden />
      {USUARIO.racha}
      <span className="h-4 w-px bg-line-strong" />
      Nv. {USUARIO.nivel}
    </span>
  );
}

export function Avatar() {
  return (
    <span className="grid h-10 w-10 place-items-center rounded-full bg-bg text-[13px] font-bold ring-2 ring-elev">{USUARIO.iniciales}</span>
  );
}

export function TarjetaKpi({ titulo, valor, nota, inversa }: { titulo: string; valor: number; nota: string; inversa?: boolean }) {
  return (
    <div className={cn("card flex flex-col p-5", inversa && "card-inverse")}>
      <p className="text-[14px] font-bold">{titulo}</p>
      <p className="figure mt-auto pt-6 text-[40px]">{formatKpiCOP(valor)}</p>
      <p className={cn("mt-1.5 text-[12.5px] leading-snug", inversa ? "text-on-fg/70" : "text-muted")}>{nota}</p>
    </div>
  );
}

export function ListaMovimientos({ movimientos, compacta }: { movimientos: MovimientoEjemplo[]; compacta?: boolean }) {
  return (
    <ul className="flex flex-col gap-1">
      {movimientos.map((m, i) => (
        <li
          key={m.id}
          className={cn(
            "flex items-center gap-3 rounded-[16px] px-3 py-2.5",
            i === 0 && m.id.startsWith("n") ? "animar-entrada bg-bg" : "",
          )}
        >
          <span className={cn("grid shrink-0 place-items-center rounded-full bg-bg", compacta ? "h-9 w-9" : "h-10 w-10")}>
            <Wallet size={17} className="text-muted" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[14.5px] font-medium leading-tight">{m.descripcion}</span>
            <span className="block text-[12.5px] text-muted">
              {m.categoria} · {m.cuenta} · {m.cuando}
            </span>
          </span>
          <span className={cn("num shrink-0 text-[15px] font-medium", m.tipo === "ingreso" && "text-brand-soft")}>
            {m.tipo === "ingreso" ? "+" : "−"}
            {formatCOP(m.monto)}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Fila de Centavo bajo el título del módulo, como en la App */
export function FilaAsistente({ mensaje, salud }: { mensaje: string; salud: number }) {
  return (
    <div className="flex items-center gap-3">
      <Personaje id="centavo" momento="feliz" size={62} interactivo={false} />
      <div className="min-w-0 flex-1">
        <p className="rounded-full bg-card px-4 py-2 text-[14px] leading-snug">{mensaje}</p>
        <div className="mt-2 flex items-center gap-2 px-1 text-[12px] text-muted">
          Salud de tus finanzas · {salud}
          <span className="h-1.5 w-16 overflow-hidden rounded-full bg-elev">
            <span className="block h-full rounded-full bg-warn-fill" style={{ width: `${salud}%` }} />
          </span>
        </div>
      </div>
    </div>
  );
}

export function Pestanas({ opciones, activa = 0 }: { opciones: string[]; activa?: number }) {
  // Como en la App, la fila se desliza: si la activa es la última, se ve el final de la fila (lo que no cabe se corta a la izquierda)
  const alFinal = activa === opciones.length - 1 && opciones.length > 3;
  return (
    <div className={cn("flex max-w-full overflow-hidden", alFinal && "justify-end")}>
      <PestanasFila opciones={opciones} activa={activa} />
    </div>
  );
}

function PestanasFila({ opciones, activa }: { opciones: string[]; activa: number }) {
  return (
    <div className="inline-flex shrink-0 gap-0.5 rounded-[22px] bg-elev p-1">
      {opciones.map((o, i) => (
        <span
          key={o}
          className={cn("whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13.5px]", i === activa ? "bg-bg font-medium text-fg" : "text-muted")}
        >
          {o}
        </span>
      ))}
    </div>
  );
}

/* ═════════ Captura rápida ═════════ */

function Campo({ etiqueta, valor, icono }: { etiqueta: string; valor: ReactNode; icono?: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="mb-1.5 text-[13px] text-muted">{etiqueta}</p>
      <div className="flex h-11 items-center gap-2 rounded-[14px] bg-elev px-3.5 text-[14.5px]">
        <span className="min-w-0 flex-1 truncate">{valor}</span>
        {icono}
      </div>
    </div>
  );
}

/**
 * Hoja de captura rápida (celular: hoja inferior; escritorio: ventana centrada).
 * En modo libre el campo es un input real: quien visita escribe y el parser de la App responde.
 */
export function HojaCaptura({ c, variante }: { c: EstadoCaptura; variante: "hoja" | "ventana" }) {
  const personaje = useRef<PersonajeHandle>(null);
  const input = useRef<HTMLInputElement>(null);
  const p = c.modo === "guiado" && c.fase === "escribiendo" ? null : c.propuesta;
  const libre = c.modo === "libre";
  const id = useId();

  useEffect(() => {
    if (c.guardados) personaje.current?.celebrar();
  }, [c.guardados]);

  const esMov = p && (p.tipo === "gasto" || p.tipo === "ingreso" || p.tipo === "pago-fijo");
  const campos: { e: string; v: ReactNode; i?: ReactNode }[] = !p
    ? []
    : [
        { e: "Tipo", v: TIPO_LABEL[p.tipo], i: <ChevronDown size={16} aria-hidden /> },
        { e: p.tipo === "evento" ? "Título" : esMov ? "Descripción" : "Nombre", v: p.descripcion || "—" },
        ...(esMov
          ? [
              { e: "Monto", v: p.monto ? formatCOP(p.monto) : "—" },
              { e: "Categoría", v: p.categoria ?? "Otros", i: <ChevronDown size={16} aria-hidden /> },
              { e: "Cuenta", v: p.cuentaMencionada ?? (p.cuentaId ? p.cuentaId[0].toUpperCase() + p.cuentaId.slice(1) : "Efectivo"), i: <ChevronDown size={16} aria-hidden /> },
            ]
          : []),
        ...(p.fecha ? [{ e: "Fecha", v: p.fecha.split("-").reverse().join("/"), i: <CalendarIcon size={16} aria-hidden /> }] : []),
        ...(p.hora ? [{ e: "Hora", v: p.hora }] : []),
      ];

  return (
    <div
      className={cn(
        "absolute z-40 flex flex-col gap-4 bg-bg transition-[transform,opacity] duration-500 ease-(--ease-os)",
        variante === "hoja"
          ? "inset-x-0 bottom-0 rounded-t-[28px] px-6 pb-8 pt-6"
          : "left-1/2 top-[110px] w-[600px] -translate-x-1/2 rounded-[28px] p-7",
        c.fase === "guardado" && (variante === "hoja" ? "translate-y-full opacity-0" : "-translate-x-1/2 translate-y-8 opacity-0"),
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[24px] font-bold tracking-[-0.02em]">Captura rápida</p>
          <p className="mt-1 text-[13.5px] leading-snug text-muted">Escríbelo como se lo contarías a alguien. Enter para guardar.</p>
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-card" aria-hidden>
          <X size={18} />
        </span>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          c.guardar();
        }}
      >
        <label htmlFor={id} className="mb-2 block text-[13px] text-muted">
          {libre ? "Ahora tú: ¿qué pasó?" : "¿Qué pasó?"}
        </label>
        <div className={cn("flex h-12 items-center rounded-[16px] bg-elev px-4 ring-1 focus-within:ring-2 focus-within:ring-fg", libre ? "ring-fg" : "ring-line-strong")}>
          <input
            id={id}
            ref={input}
            value={c.texto}
            onChange={(e) => c.setTexto(e.target.value)}
            onFocus={() => c.modo === "guiado" && c.probarYo()}
            placeholder={libre ? "Por ejemplo: Taxi 18 mil" : ""}
            autoComplete="off"
            className="h-full min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-dim"
            aria-describedby={`${id}-r`}
          />
          {!libre && c.fase === "escribiendo" ? <span className="cursor-texto h-5 w-[2px] bg-fg" aria-hidden /> : null}
        </div>
      </form>

      <section aria-label="Vista previa" className={cn("rounded-[20px] bg-card p-4 transition-opacity duration-300", !p && "opacity-0")}>
        <div className="flex items-center gap-3">
          <Personaje ref={personaje} key={c.asistente} id={c.asistente} momento="aprobando" size={56} interactivo={false} entrada="pop" />
          <p id={`${id}-r`} aria-live="polite" className="min-w-0 flex-1 text-[14.5px] leading-snug">
            {p ? (
              <>
                <span className="font-medium">{nombreAsistente(c.asistente)}:</span> {c.frase}
              </>
            ) : null}
          </p>
        </div>
        {campos.length ? (
          <div className="mt-4 grid grid-cols-2 gap-3">
            {campos.map((f) => (
              <Campo key={f.e} etiqueta={f.e} valor={f.v} icono={f.i} />
            ))}
          </div>
        ) : null}
      </section>

      <div className="flex items-center justify-end gap-2">
        <span className="px-4 py-2.5 text-[14px]">Cancelar</span>
        <button
          type="button"
          onClick={c.guardar}
          disabled={!p}
          className={cn(
            "focus-ring h-11 rounded-full bg-fg px-5 text-[14px] font-medium text-on-fg transition-transform duration-150 disabled:opacity-40",
            !libre && c.fase === "vista" && "boton-presionado",
          )}
        >
          Guardar
        </button>
      </div>
    </div>
  );
}

/** Aviso que aparece al guardar: el asistente celebra */
export function AvisoGuardado({ c, className }: { c: EstadoCaptura; className?: string }) {
  return (
    <div
      aria-live="polite"
      className={cn(
        "absolute z-40 flex items-center gap-3 rounded-full bg-fg py-2 pl-2 pr-5 text-[14px] text-on-fg transition-[transform,opacity] duration-300 ease-(--ease-os)",
        c.fase === "guardado" ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        className,
      )}
    >
      <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-fg">
        <Check size={18} strokeWidth={2.5} aria-hidden />
      </span>
      {c.fase === "guardado" ? `${nombreAsistente(c.asistente)} lo guardó.` : ""}
    </div>
  );
}

/* ═════════ Marcos de la App ═════════ */

export function CabeceraCelular() {
  return (
    <div className="flex items-center justify-between px-5 pt-[62px]">
      <div className="flex items-center gap-2">
        <Isotipo size={30} />
        <span className="text-[17px] font-bold tracking-[0.02em]">Poku Poku</span>
      </div>
      <div className="flex items-center gap-2">
        <PildoraRacha />
        <span className="grid h-10 w-10 place-items-center rounded-full bg-card">
          <Bell size={18} aria-hidden />
        </span>
        <Avatar />
      </div>
    </div>
  );
}

export function NavCelular({ activo = "finanzas" }: { activo?: IdNav | null }) {
  const items = BARRA.map((id) => NAV.find((n) => n.id === id)!);
  return (
    <div className="absolute inset-x-5 bottom-7 z-30 flex items-center gap-3">
      <div className="flex flex-1 items-center justify-between rounded-full bg-bg px-2 py-2 shadow-[var(--sombra-suave)]">
        {items.map(({ id, label, Icono }) => (
          <span
            key={id}
            className={cn("flex h-11 items-center gap-1.5 rounded-full px-3 text-[13.5px]", id === activo ? "bg-card font-medium" : "text-fg")}
          >
            <Icono size={19} aria-hidden />
            {id === activo ? label : null}
          </span>
        ))}
        <span className="grid h-11 w-11 place-items-center">
          <Menu size={19} aria-hidden />
        </span>
      </div>
      <span className="grid h-[58px] w-[58px] place-items-center rounded-full bg-fg text-on-fg">
        <Plus size={24} aria-hidden />
      </span>
    </div>
  );
}

export function MarcoEscritorio({ children, activo = "finanzas" }: { children: ReactNode; activo?: IdNav | null }) {
  return (
    <div className="flex h-full bg-canvas">
      <aside className="flex w-[84px] shrink-0 flex-col items-center gap-2 py-5">
        <Isotipo size={36} />
        <div className="mt-6 flex flex-col gap-2">
          {NAV.map((n) => (
            <span key={n.id} className="contents">
              {"separadorAntes" in n ? <span className="mx-auto my-0.5 h-px w-6 bg-line-strong" /> : null}
              <span className={cn("grid h-11 w-11 place-items-center rounded-full", n.id === activo ? "bg-fg text-on-fg" : "text-fg")}>
                <n.Icono size={20} aria-hidden />
              </span>
            </span>
          ))}
        </div>
        <span className="mt-auto grid h-11 w-11 place-items-center">
          <Settings size={20} aria-hidden />
        </span>
      </aside>
      <div className="my-3 mr-3 flex min-w-0 flex-1 flex-col overflow-hidden rounded-[28px] bg-bg">
        <div className="flex items-center gap-3 px-8 pt-6">
          <span className="flex h-11 w-[380px] items-center gap-2.5 rounded-full bg-card px-4 text-[14px] text-dim">
            <Search size={17} aria-hidden />
            Buscar en tu vida…
          </span>
          <span className="ml-auto" />
          <PildoraRacha />
          <span className="flex h-10 items-center gap-2 rounded-full bg-card px-4 text-[14px]">
            <Bell size={17} aria-hidden /> Notificaciones
          </span>
          <Avatar />
        </div>
        {children}
      </div>
    </div>
  );
}
