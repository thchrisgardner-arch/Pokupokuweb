"use client";

/**
 * Pantallas del espacio Negocio para los mockups (iPhone 402 × 874 y MacBook 1440 × 936), dibujadas con las
 * mismas piezas que la app: menú de 5 secciones (Inicio, Vender, Me deben, Mi plata, Más), inicio de
 * 4 bloques («Escribe como hablas», tarjeta protagonista, «Hoy te toca» y la semana) y las gráficas reales.
 * Datos: los del demo (../demo.ts). Son ilustración (inert), no la app.
 */
import type { ReactNode } from "react";
import { ArrowUpRight, Bell, CircleEllipsis, FileText, HandCoins, House, Landmark, NotebookPen, Package, PiggyBank, ReceiptText, ShoppingBag, Sparkle, Truck, Wallet } from "lucide-react";
import { cn } from "@/utils/cn";
import { Isotipo } from "@/components/layout/Isotipo";
import { BarrasPastilla, TarjetaProtagonista, pesosLargos } from "@/components/graficas";
import { formatoKpi, formatoMonto } from "@/lib/negocio/cartera";
import { NEGOCIOS, type ItemHoy, type TipoHoy, type Vende } from "../demo";

export const SECCIONES_NEGOCIO = [
  { label: "Inicio", Icono: House },
  { label: "Vender", Icono: ShoppingBag },
  { label: "Me deben", Icono: HandCoins },
  { label: "Mi plata", Icono: PiggyBank },
  { label: "Más", Icono: CircleEllipsis },
] as const;

const ICONO: Record<TipoHoy, React.ComponentType<{ size?: number }>> = {
  cobro: HandCoins,
  fiado: NotebookPen,
  pago: Wallet,
  proveedor: Truck,
  mercancia: Package,
  tic: Landmark,
  cotizacion: FileText,
};
const ESTADO: Record<ItemHoy["urgencia"], string | null> = { late: "Vencido", warn: "Pronto", ok: null };

/* ═════════ Marcos ═════════ */

function Insignia() {
  return <span className="rounded-full bg-fg px-2 py-0.5 text-[11px] font-bold text-[var(--char-cobalt)]">Empresas</span>;
}

export function CabeceraNegocioCelular({ negocio }: { negocio: string }) {
  return (
    <div className="flex items-center justify-between px-5 pt-[62px]">
      <div className="flex min-w-0 items-center gap-2">
        <Isotipo size={30} />
        <span className="truncate text-[16px] font-bold">{negocio}</span>
      </div>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-card">
        <Bell size={18} aria-hidden />
      </span>
    </div>
  );
}

export function NavNegocioCelular({ activo = 0 }: { activo?: number }) {
  return (
    <div className="absolute inset-x-4 bottom-7 z-30 flex items-center justify-between rounded-full bg-bg px-2 py-2 shadow-[var(--sombra-suave)]">
      {SECCIONES_NEGOCIO.map(({ label, Icono }, i) => (
        <span key={label} className={cn("flex h-11 items-center gap-1.5 rounded-full px-3 text-[13px]", i === activo ? "bg-[var(--char-cobalt)] font-bold text-[var(--char-ink)]" : "text-fg")}>
          <Icono size={19} aria-hidden />
          {i === activo ? label : null}
        </span>
      ))}
    </div>
  );
}

export function MarcoNegocioEscritorio({ children, activo = 0, negocio }: { children: ReactNode; activo?: number; negocio: string }) {
  return (
    <div className="flex h-full bg-canvas">
      <aside className="flex w-[232px] shrink-0 flex-col gap-1 px-4 py-6">
        <div className="mb-6 flex items-center gap-2 whitespace-nowrap px-1">
          <Isotipo size={30} />
          <span className="text-[16px] font-bold">Poku Poku</span>
          <Insignia />
        </div>
        <p className="mb-2 truncate px-3 text-[12.5px] text-muted">{negocio}</p>
        {SECCIONES_NEGOCIO.map(({ label, Icono }, i) => (
          <span key={label} className={cn("flex h-11 items-center gap-3 rounded-full px-4 text-[15px]", i === activo ? "bg-fg font-medium text-on-fg" : "text-fg")}>
            <Icono size={19} aria-hidden />
            {label}
          </span>
        ))}
      </aside>
      <div className="my-3 mr-3 flex min-w-0 flex-1 flex-col overflow-hidden rounded-[28px] bg-bg px-10 pt-8">{children}</div>
    </div>
  );
}

/* ═════════ Bloques del inicio ═════════ */

/** (a) «Escribe como hablas»: la barra, con lo que se esté escribiendo y la vista previa de lo entendido */
export function BarraCapturaNegocio({ texto, vista, listo, className }: { texto?: string; vista?: string | null; listo?: boolean; className?: string }) {
  return (
    <div className={cn("rounded-[22px] bg-card p-2", className)}>
      <div className="flex h-12 items-center gap-2.5 rounded-[16px] bg-bg-2 px-4 text-[15px]">
        <Sparkle size={17} aria-hidden className="shrink-0 text-[var(--char-cobalt-ink)]" />
        {texto ? (
          <span className="min-w-0 truncate">
            {texto}
            {!vista ? <span className="cursor-texto ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-fg" /> : null}
          </span>
        ) : (
          <span className="text-dim">Escribe como hablas: «vendí 25 mil por nequi»</span>
        )}
      </div>
      {vista ? (
        <div className="mt-2 flex items-center justify-between gap-3 rounded-[16px] bg-[var(--char-cobalt-soft)] px-4 py-2.5 text-[14px] text-[var(--char-cobalt-ink)]">
          <span className="min-w-0 font-bold">{vista}</span>
          <span className={cn("shrink-0 rounded-full px-3 py-1 text-[13px] font-bold transition-colors", listo ? "bg-[var(--status-ok)] text-[var(--char-ink)]" : "bg-fg text-on-fg")}>
            {listo ? "✓ Anotado" : "Anotar"}
          </span>
        </div>
      ) : null}
    </div>
  );
}

/** (b) Tarjeta protagonista con «Me deben» y las acciones del día */
export function ProtagonistaNegocio({ vende, compacta }: { vende: Vende; compacta?: boolean }) {
  const n = NEGOCIOS[vende];
  const p = n.protagonista;
  return (
    <TarjetaProtagonista
      espacio="negocio"
      titulo={p.titulo}
      valor={p.valor}
      variacion={p.variacion}
      contra={p.contra}
      ayuda={p.ayuda}
      sparkline={compacta ? undefined : p.sparkline}
      pie={
        <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t pt-4" style={{ borderColor: "color-mix(in srgb, var(--char-ink) 18%, transparent)" }}>
          <div className="min-w-0">
            <p className="flex items-center gap-1 text-[14px] font-bold">
              Me deben <ArrowUpRight size={15} aria-hidden className="opacity-70" />
            </p>
            <p className="figure mt-1 whitespace-nowrap text-[30px] font-bold leading-none">{formatoKpi(n.meDeben.total)}</p>
            <p className="mt-1.5 text-[13px] font-medium">{n.meDeben.vencido ? `${formatoMonto(n.meDeben.vencido)} ya vencido` : "Nada vencido"}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {n.acciones.map((a) => (
              <span
                key={a.texto}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[14.5px] font-bold"
                style={a.principal ? { background: "var(--char-ink)", color: "var(--char-white)" } : { background: "var(--color-card)", color: "var(--color-fg)" }}
              >
                {a.texto === "Vender" ? <ReceiptText size={18} aria-hidden /> : a.texto === "Fiado" ? <NotebookPen size={18} aria-hidden /> : a.texto === "Cotizar" ? <FileText size={18} aria-hidden /> : <HandCoins size={18} aria-hidden />}
                {a.texto}
              </span>
            ))}
          </div>
        </div>
      }
    />
  );
}

/** Una fila de «Hoy te toca» (la misma de la app) */
export function FilaHoy({ item, conAccion = true, className, style, ...resto }: { item: ItemHoy; conAccion?: boolean; className?: string; style?: React.CSSProperties; "data-fila"?: boolean }) {
  const Icono = ICONO[item.tipo];
  const estado = ESTADO[item.urgencia];
  return (
    <li className={cn("flex items-center gap-3 rounded-[16px] bg-bg-2 px-3 py-3", className)} style={style} {...resto}>
      <span
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full"
        style={item.urgencia === "ok" ? { background: "var(--color-card)" } : { background: `var(--status-${item.urgencia}-soft)`, color: `var(--status-${item.urgencia}-ink)` }}
        aria-hidden
      >
        <Icono size={18} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[14.5px] font-medium leading-snug">{item.titulo}</span>
        <span className="block text-[12.5px] text-muted">
          {estado ? (
            <span className="font-medium" style={{ color: `var(--status-${item.urgencia}-ink)` }}>
              {estado} ·{" "}
            </span>
          ) : null}
          {item.detalle}
        </span>
      </span>
      {conAccion ? <span className="shrink-0 rounded-full bg-card px-3 py-1.5 text-[13px] font-medium">{item.accion}</span> : null}
    </li>
  );
}

/** (c) «Hoy te toca» */
export function HoyTeTocaNegocio({ vende, maximo = 5, conAccion = true }: { vende: Vende; maximo?: number; conAccion?: boolean }) {
  const items = NEGOCIOS[vende].hoy.slice(0, maximo);
  return (
    <section className="card p-5">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="text-[17px] font-bold">Hoy te toca</h3>
        <span className="text-[13px] text-muted">{NEGOCIOS[vende].hoy.length} cosas</span>
      </div>
      <ul className="flex flex-col gap-1.5">
        {items.map((i) => (
          <FilaHoy key={i.id} item={i} conAccion={conAccion} />
        ))}
      </ul>
    </section>
  );
}

/** La semana (solo negocios con caja del día) */
export function SemanaNegocio({ vende, alto = 180 }: { vende: Vende; alto?: number }) {
  const semana = NEGOCIOS[vende].semana;
  if (!semana) return null;
  const total = semana.filter((d) => !d.proyectado).reduce((s, d) => s + d.valor, 0);
  const hoy = semana.findIndex((d) => d.proyectado) - 1;
  return (
    <div className="card p-5">
      <BarrasPastilla espacio="negocio" titulo="¿Cómo va la semana?" resumen={`Esta semana llevas ${pesosLargos(total)}.`} datos={semana} seleccionado={hoy} alto={alto} />
      <p className="mt-1 text-[12.5px] text-muted">
        Llevas <span className="font-bold text-fg">{pesosLargos(total)}</span> esta semana · con rayas, lo que sueles vender los días que faltan.
      </p>
    </div>
  );
}

function Saludo({ vende }: { vende: Vende }) {
  const n = NEGOCIOS[vende];
  return (
    <div className="mb-4">
      <p className="text-[14px] text-muted">Hola, {n.persona}</p>
      <p className="text-[30px] font-bold leading-tight tracking-[-0.02em]">{n.nombre}</p>
    </div>
  );
}

/* ═════════ Pantallas completas ═════════ */

export function InicioNegocioCelular({ vende, captura }: { vende: Vende; captura?: { texto?: string; vista?: string | null; listo?: boolean } }) {
  return (
    <div className="relative h-full bg-canvas">
      <CabeceraNegocioCelular negocio={NEGOCIOS[vende].nombre} />
      <div className="px-4 pt-5">
        <Saludo vende={vende} />
        <BarraCapturaNegocio className="mb-3" {...captura} />
        <ProtagonistaNegocio vende={vende} compacta />
        <div className="mt-3">
          <HoyTeTocaNegocio vende={vende} maximo={3} conAccion={false} />
        </div>
      </div>
      <NavNegocioCelular activo={0} />
    </div>
  );
}

export function InicioNegocioEscritorio({ vende, captura }: { vende: Vende; captura?: { texto?: string; vista?: string | null; listo?: boolean } }) {
  const conSemana = !!NEGOCIOS[vende].semana;
  return (
    <MarcoNegocioEscritorio negocio={NEGOCIOS[vende].nombre}>
      <Saludo vende={vende} />
      <BarraCapturaNegocio className="mb-3" {...captura} />
      <div className={cn("mb-3 grid gap-3", conSemana ? "grid-cols-2" : "grid-cols-1")}>
        <ProtagonistaNegocio vende={vende} />
        {conSemana ? <SemanaNegocio vende={vende} alto={150} /> : null}
      </div>
      <HoyTeTocaNegocio vende={vende} maximo={4} />
    </MarcoNegocioEscritorio>
  );
}
