"use client";

/**
 * Entrenamiento en los mockups, con la maquetación de la App (src/modules/salud/SemanaEntreno.tsx y
 * BalanceEntreno.tsx): días con estado (Fui, No fui, Pausa, Sin marcar, Descanso), ícono + color,
 * leyenda, menú del día y «Tu balance» con las últimas 8 semanas. Los textos («4 de 6 · 67 %», el
 * mensaje de Brote) son los que da la lógica de la App para estos datos de ejemplo.
 */
import type { ReactNode } from "react";
import { Check, ChevronLeft, ChevronRight, Circle, Pause, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { Personaje } from "~/personajes/Personaje";

export type EstadoDia = "fui" | "no_fui" | "pausa" | "sin_marcar" | "descanso";

/** Color, ícono y texto de cada estado (ícono + color: nunca solo color), igual que en la App */
export const ASPECTO: Record<EstadoDia, { clase: string; icono: ReactNode | null; texto: string }> = {
  fui: { clase: "bg-[var(--char-lime)] text-[#0a0a0a]", icono: <Check size={16} strokeWidth={2.75} />, texto: "Fui" },
  no_fui: { clase: "bg-danger/12 text-danger", icono: <X size={16} strokeWidth={2.75} />, texto: "No fui" },
  pausa: { clase: "bg-[var(--char-sand)] text-[#0a0a0a]", icono: <Pause size={15} strokeWidth={2.5} />, texto: "Pausa" },
  sin_marcar: { clase: "border-[1.5px] border-dashed border-line-strong bg-bg text-fg", icono: <Circle size={14} />, texto: "Sin marcar" },
  descanso: { clase: "bg-elev/60 text-muted", icono: null, texto: "Descanso" },
};

const LETRAS = ["L", "M", "X", "J", "V", "S", "D"];
const NOMBRES = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

export interface DiaVista {
  /** Día del mes */
  n: number;
  estado: EstadoDia;
  hoy?: boolean;
}

/** Un día de la fila (botón en la App; aquí solo se dibuja) */
function Dia({ dia, i, elegido }: { dia: DiaVista; i: number; elegido?: boolean }) {
  const a = ASPECTO[dia.estado];
  return (
    <span
      data-dia={i}
      className={cn(
        "flex h-[76px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-[16px] text-[11px] transition-all duration-300",
        a.clase,
        dia.hoy && "ring-[1.5px] ring-fg ring-offset-2 ring-offset-[var(--color-card)]",
        elegido && "ring-2 ring-[var(--color-brand)] ring-offset-2 ring-offset-[var(--color-card)]",
      )}
      aria-label={`${NOMBRES[i]} ${dia.n}: ${a.texto.toLowerCase()}`}
      role="img"
    >
      <span aria-hidden>{LETRAS[i]}</span>
      <span aria-hidden className="num text-[15px] font-semibold leading-none">
        {dia.n}
      </span>
      <span className="flex h-4 items-center" aria-hidden>
        {a.icono ?? <span className="text-[9.5px] font-medium">Descanso</span>}
      </span>
    </span>
  );
}

/** Las opciones del día elegido: Fui · No fui · Pausa · Quitar marca, y el motivo opcional */
export function MenuDiaVista({ titulo, elegida, motivo }: { titulo: string; elegida?: Exclude<EstadoDia, "sin_marcar" | "descanso">; motivo?: boolean }) {
  const opciones = [
    { e: "fui" as const, texto: "Fui", icono: ASPECTO.fui.icono, clase: ASPECTO.fui.clase },
    { e: "no_fui" as const, texto: "No fui", icono: ASPECTO.no_fui.icono, clase: ASPECTO.no_fui.clase },
    { e: "pausa" as const, texto: "Pausa", icono: ASPECTO.pausa.icono, clase: ASPECTO.pausa.clase },
    { e: null, texto: "Quitar marca", icono: <Circle size={14} />, clase: "bg-bg text-fg" },
  ];
  return (
    <div className="mt-3 rounded-[20px] bg-bg p-3.5">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <p className="text-[14px] font-bold">{titulo}</p>
        <span className="grid h-9 w-9 place-items-center rounded-full text-muted" aria-hidden>
          <X size={18} />
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {opciones.map((o) => (
          <span
            key={o.texto}
            data-opcion-dia={o.e ?? "quitar"}
            className={cn(
              "inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-3 text-[13.5px] font-medium transition-all duration-300",
              o.clase,
              o.e === null && !elegida && "opacity-40",
              o.e === elegida && "ring-2 ring-fg ring-offset-2 ring-offset-[var(--color-bg)]",
            )}
          >
            {o.icono} {o.texto}
          </span>
        ))}
      </div>
      {motivo ? (
        <div className="mt-3">
          <p className="mb-1.5 text-[12.5px] text-muted">Motivo (opcional)</p>
          <div className="flex flex-wrap gap-1.5">
            {["Enfermo", "Viaje", "Trabajo", "Cansancio", "Otro"].map((m) => (
              <span key={m} className="flex h-9 items-center rounded-full bg-card px-3.5 text-[13px]">
                {m}
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** La semana de entrenamiento: navegador de semanas, resumen, los 7 días y la leyenda */
export function SemanaVista({
  titulo,
  resumen,
  dias,
  actual,
  elegido,
  children,
  className,
}: {
  titulo: string;
  resumen: string;
  dias: DiaVista[];
  actual?: boolean;
  /** Índice del día con las opciones abiertas */
  elegido?: number;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("card p-4", className)}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full" aria-hidden>
            <ChevronLeft size={18} />
          </span>
          <p className="min-w-0 text-center text-[16px] font-bold leading-tight">{titulo}</p>
          <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full", actual && "opacity-40")} aria-hidden>
            <ChevronRight size={18} />
          </span>
        </div>
        <span className={cn("shrink-0 rounded-full px-3 py-1 text-[12.5px] font-medium", actual ? "bg-bg text-muted" : "bg-bg text-fg")}>Esta semana</span>
      </div>
      <p className="num mt-1 px-1 text-[13.5px] text-muted">{resumen}</p>
      <div className="mt-4 grid grid-cols-7 gap-1.5">
        {dias.map((d, i) => (
          <Dia key={i} dia={d} i={i} elegido={elegido === i} />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 px-1 text-[12px] text-muted" aria-label="Qué significa cada día">
        {(["fui", "no_fui", "pausa", "sin_marcar"] as const).map((k) => (
          <li key={k} className="inline-flex items-center gap-1">
            <span className={cn("grid h-4 w-4 place-items-center rounded-full [&_svg]:h-2.5 [&_svg]:w-2.5", ASPECTO[k].clase)} aria-hidden>
              {ASPECTO[k].icono}
            </span>
            {ASPECTO[k].texto}
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}

/* ═════════ Tu balance ═════════ */

/** Las últimas 8 semanas (lunes de cada una y su %) de los datos de ejemplo */
export const SEMANAS_BALANCE = [
  { n: 5, pct: 83 },
  { n: 12, pct: 100 },
  { n: 19, pct: 100 },
  { n: 26, pct: 83 },
  { n: 2, pct: 50 },
  { n: 9, pct: 83 },
  { n: 16, pct: 83 },
  { n: 23, pct: 60 },
];

/** Barras tipo pastilla de la App (pista gris, la semana actual en acento), en versión de mockup */
export function BarrasSemanas({
  datos = SEMANAS_BALANCE,
  alto = 150,
  resaltar = datos.length - 1,
}: {
  datos?: { n: number; pct: number }[];
  alto?: number;
  resaltar?: number;
}) {
  return (
    <div className="flex gap-2" role="img" aria-label={`Últimas 8 semanas: ${datos.map((s) => `${s.pct} %`).join(", ")}`}>
      <div className="flex shrink-0 flex-col justify-between pb-[22px] text-right text-[11px] text-muted" style={{ height: alto }} aria-hidden>
        <span>100 %</span>
        <span>50 %</span>
        <span>0 %</span>
      </div>
      <div className="grid flex-1 grid-cols-8 gap-1.5" aria-hidden>
        {datos.map((s, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5">
            <div className="relative w-full max-w-[26px] overflow-hidden rounded-full bg-elev" style={{ height: alto - 22 }}>
              <div
                data-barra={i}
                className={cn("absolute inset-x-0 bottom-0 rounded-full", i === resaltar ? "bg-brand" : "bg-fg")}
                style={{ height: `${s.pct}%` }}
              />
            </div>
            <span className="num text-[11px] text-muted">{s.n}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BalanceVista({
  mensaje,
  indicadores = [
    { valor: "81 %", texto: "Cumplimiento del mes" },
    { valor: "0", texto: "Semanas completas seguidas" },
    { valor: "2", texto: "Mejor racha (semanas)" },
  ],
  barras,
  className,
}: {
  mensaje: ReactNode;
  indicadores?: { valor: string; texto: string }[];
  /** Otra gráfica en vez de las barras de mockup (en la página va la real de la App) */
  barras?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("card p-4", className)}>
      <p className="text-[18px] font-bold">Tu balance</p>
      <p className="mt-0.5 text-[13px] text-muted">Toca una barra para ver esa semana.</p>
      <div className="mt-3">{barras ?? <BarrasSemanas />}</div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {indicadores.map((x) => (
          <div key={x.texto} className="min-w-0 rounded-[18px] bg-bg px-3 py-3">
            <p className="figure num text-[22px]">{x.valor}</p>
            <p className="mt-1 text-[12px] leading-snug text-muted">{x.texto}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3 rounded-[18px] bg-bg-2 p-3" role="status">
        <span className="shrink-0">
          <Personaje id="brote" momento="feliz" size={52} interactivo={false} />
        </span>
        <p className="min-w-0 flex-1 text-[14px] leading-snug">
          <span className="font-medium">Brote:</span> <span data-mensaje>{mensaje}</span>
        </p>
      </div>
    </div>
  );
}

/** Semana actual de los mockups (lunes 23 a domingo 29 de noviembre, hoy viernes): los 4 estados */
export const SEMANA_ACTUAL: DiaVista[] = [
  { n: 23, estado: "fui" },
  { n: 24, estado: "fui" },
  { n: 25, estado: "no_fui" },
  { n: 26, estado: "fui" },
  { n: 27, estado: "sin_marcar", hoy: true },
  { n: 28, estado: "descanso" },
  { n: 29, estado: "pausa" },
];
