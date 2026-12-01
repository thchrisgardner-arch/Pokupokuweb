"use client";

/**
 * Pendientes en los mockups: las mismas notas del modo demo de la App (src/services/demoAdapter.ts),
 * con su maquetación (src/modules/pendientes/*). Colores y antigüedad salen de la lógica sincronizada
 * (@/lib/pendientes/pendientes y pendientes.css), así que se ven igual que en la App.
 *
 * - <PantallaPendientes>: el tablero (celular o escritorio según el formato), con el aviso de Tuerca.
 *   `menu`: abre el menú «⋮» de una nota (hoja abajo en celular, desplegable en escritorio).
 * - <NotaVista>, <AvisoTuercaVista>, <MenuNotaVista>: piezas sueltas para las animaciones de la página.
 */
import "@/modules/pendientes/pendientes.css";
import type { ReactNode } from "react";
import { Archive, CalendarDays, Check, EllipsisVertical, FolderKanban, Gift, Palette, Pin, Search, Tag, Trash2, X } from "lucide-react";
import { abiertas, antiguedad, COLORES_NOTA, etiquetas, ordenar, type ColorNota, type ItemLista, type Pendiente } from "@/lib/pendientes/pendientes";
import { addDays } from "@/utils/dates";
import { cn } from "@/utils/cn";
import { Personaje } from "~/personajes/Personaje";
import { CabeceraCelular, MarcoEscritorio, NavCelular } from "./piezas";
import { useFormatoPantalla } from "./formato";

/** Día de los mockups (el resto de pantallas también muestra noviembre de 2026) */
export const HOY_PENDIENTES = "2026-11-27";

const hace = (d: number) => `${addDays(HOY_PENDIENTES, -d)}T15:00:00.000Z`;
const lista = (id: string, items: [string, boolean][]): ItemLista[] => items.map(([texto, hecho], k) => ({ id: `${id}-${k}`, texto, hecho }));
const nota = (id: string, texto: string, color: ColorNota, dias: number, extra: Partial<Pendiente> = {}): Pendiente => ({
  id,
  texto,
  color,
  fijado: false,
  hecho: false,
  archivado: false,
  creadoEn: hace(dias),
  actualizadoEn: hace(dias),
  ...extra,
});

/** Las notas del demo de la App: dos fijadas, una mini lista, la llave del baño con 34 días y una hecha hoy */
export const NOTAS_DEMO: Pendiente[] = [
  nota("soat", "Pagar el SOAT de la moto", "verde", 3, { etiqueta: "Moto", fijado: true }),
  nota("mercado", "Mercado del sábado", "verde-suave", 1, {
    etiqueta: "Compras",
    fijado: true,
    checklist: lista("mercado", [
      ["Huevos", true],
      ["Plátanos", false],
      ["Café", false],
      ["Arepas", false],
    ]),
  }),
  nota("nevera", "Llamar al técnico de la nevera", "gris", 5, { etiqueta: "Casa" }),
  nota("andres", "Responderle a Andrés lo del arriendo", "gris-oscuro", 2, { etiqueta: "Casa" }),
  nota("llave", "Arreglar la llave del baño", "verde-suave", 34, { etiqueta: "Casa" }),
  nota("odontologo", "Pedir cita con el odontólogo", "gris", 8, { etiqueta: "Salud" }),
  nota("taladro", "Devolverle el taladro a Carlos", "gris-oscuro", 12),
  nota("mama", "Cumpleaños de mamá", "verde", 6, {
    etiqueta: "Familia",
    checklist: lista("mama", [
      ["Comprar el regalo", false],
      ["Reservar el restaurante", false],
    ]),
  }),
  nota("bombillo", "Cambiar el bombillo del cuarto", "gris", 4, { etiqueta: "Casa", hecho: true, hechoEn: `${HOY_PENDIENTES}T14:00:00.000Z` }),
];

export const NOTA_VIEJA = NOTAS_DEMO.find((n) => n.id === "llave")!;
const DIAS_VIEJA = 34;

/* ═════════ Piezas ═════════ */

/** Círculo de hecho, como en la App (el color sale de la nota) */
export function CirculoNota({ hecho, chico }: { hecho: boolean; chico?: boolean }) {
  return (
    <span className={cn("grid shrink-0 place-items-center rounded-full", chico ? "h-5 w-5" : "h-7 w-7")} aria-hidden>
      <span
        data-circulo
        className={cn("grid place-items-center rounded-full border-[1.5px] transition-colors duration-300", chico ? "h-[18px] w-[18px]" : "h-[22px] w-[22px]")}
        style={{ borderColor: "var(--nota-anillo)", background: hecho ? "var(--nota-anillo)" : "transparent", color: "var(--nota-bg)" }}
      >
        {hecho ? <Check size={chico ? 11 : 14} strokeWidth={3} /> : null}
      </span>
    </span>
  );
}

/** Una nota: pin · etiqueta · círculo · ⋮, el texto, la mini lista y la antigüedad */
export function NotaVista({ nota: n, menu, children, className }: { nota: Pendiente; menu?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <article
      className={cn("nota relative flex min-w-0 flex-col gap-2 rounded-[18px] p-3.5 text-left", n.hecho && "opacity-50", className)}
      data-color={n.color}
      aria-label={`${n.hecho ? "Hecha: " : ""}${n.texto}`}
    >
      <div className="flex items-center gap-1.5">
        {n.fijado ? <Pin size={14} className="shrink-0 fill-current" aria-label="Fijada" role="img" /> : null}
        {n.etiqueta ? (
          <span className="min-w-0 truncate text-[12px] font-medium" style={{ color: "var(--nota-sub)" }}>
            {n.etiqueta}
          </span>
        ) : null}
        <span className="flex-1" />
        <CirculoNota hecho={n.hecho} />
        <span className={cn("-mr-1.5 grid h-8 w-7 shrink-0 place-items-center rounded-full", menu && "bg-black/10")} aria-hidden>
          <EllipsisVertical size={18} />
        </span>
      </div>
      <p className={cn("text-[15.5px] font-semibold leading-snug", n.hecho && "line-through")}>{n.texto}</p>
      {n.checklist?.length ? (
        <ul className="flex flex-col gap-1" aria-label={`Lista de ${n.texto}`}>
          {n.checklist.map((i) => (
            <li key={i.id} data-item className="flex items-start gap-2">
              <CirculoNota chico hecho={i.hecho} />
              <span data-texto-item className={cn("min-w-0 flex-1 pt-px text-[13.5px] leading-snug", i.hecho && "line-through opacity-[0.85]")}>
                {i.texto}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-auto pt-0.5 text-[11.5px]" style={{ color: "var(--nota-sub)" }}>
        {children ?? (n.hecho ? "Hecha hoy" : antiguedad(n.creadoEn, HOY_PENDIENTES))}
      </p>
      {menu}
    </article>
  );
}

const OPCIONES_MENU = [
  { Icono: CalendarDays, texto: "Ponerle fecha" },
  { Icono: FolderKanban, texto: "Pasar a un proyecto" },
  { Icono: Gift, texto: "Mandar a la wishlist" },
  { Icono: Palette, texto: "Cambiar color" },
  { Icono: Tag, texto: "Editar etiqueta" },
  { Icono: Pin, texto: "Fijar" },
  { Icono: Archive, texto: "Archivar" },
  { Icono: Trash2, texto: "Eliminar", peligro: true },
];

/** Las opciones del menú «⋮» de una nota, en el orden de la App. `resaltar`: índice de la opción tocada */
export function MenuNotaVista({ resaltar, className }: { resaltar?: number; className?: string }) {
  return (
    <ul className={cn("flex flex-col", className)} aria-label="Opciones de la nota">
      {OPCIONES_MENU.map(({ Icono, texto, peligro }, i) => (
        <li
          key={texto}
          data-opcion={i}
          className={cn(
            "flex h-11 items-center gap-3 rounded-[16px] px-3 text-[15px] transition-colors duration-300",
            peligro ? "text-danger" : "text-fg",
            i === resaltar && "bg-card",
          )}
        >
          <Icono size={18} aria-hidden className="shrink-0" />
          {texto}
        </li>
      ))}
    </ul>
  );
}

function BotonChico({
  children,
  variante = "secundario",
  className,
}: {
  children: ReactNode;
  variante?: "primario" | "secundario" | "fantasma";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-9 items-center rounded-full px-3.5 text-[13.5px] font-medium",
        variante === "primario" ? "bg-fg text-on-fg" : variante === "secundario" ? "bg-bg text-fg" : "text-fg",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Aviso de Tuerca por la nota más vieja: sin rojo, sin «atrasados», sin reproches */
export function AvisoTuercaVista({
  className,
  dias = DIAS_VIEJA,
  texto = NOTA_VIEJA.texto,
  presionado,
}: {
  className?: string;
  dias?: number;
  texto?: string;
  /** «Ponerle fecha» se ve presionado (animación de las páginas) */
  presionado?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-3 rounded-[20px] bg-card p-3 pr-4", className)} role="status">
      <span className="shrink-0">
        <Personaje id="tuerca" momento="base" size={44} interactivo={false} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-medium text-muted">Tuerca</p>
        <p className="text-[14px] leading-snug">
          La nota «{texto}» lleva {dias} días. ¿Le ponemos fecha?
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <BotonChico variante="primario" className={presionado ? "boton-presionado" : undefined}>
            Ponerle fecha
          </BotonChico>
          <BotonChico>Archivar</BotonChico>
          <BotonChico variante="fantasma">Ahora no</BotonChico>
        </div>
      </div>
    </div>
  );
}

function Etiquetas({ notas }: { notas: Pendiente[] }) {
  return (
    <div className="flex gap-1.5 overflow-hidden">
      {["Todas", ...etiquetas(notas)].map((e, i) => (
        <span
          key={e}
          className={cn("flex h-9 shrink-0 items-center rounded-full px-3.5 text-[13.5px] font-medium", i === 0 ? "bg-fg text-on-fg" : "bg-card text-fg")}
        >
          {e}
        </span>
      ))}
    </div>
  );
}

function Titulo({ grande, n }: { grande?: boolean; n: number }) {
  return (
    <p className={cn("font-bold leading-[1.05] tracking-[-0.03em]", grande ? "text-[44px]" : "text-[32px]")}>
      Pendientes{" "}
      <span className={cn("num align-middle font-medium text-muted", grande ? "text-[22px]" : "text-[18px]")} aria-label={`${n} abiertos`}>
        {n}
      </span>
    </p>
  );
}

function BotonBuscar() {
  return (
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-card" aria-hidden>
      <Search size={19} />
    </span>
  );
}

/* ═════════ Pantallas ═════════ */

export function PendientesCelular({ menu, aviso = true }: { menu?: string; aviso?: boolean }) {
  const visibles = ordenar(NOTAS_DEMO, HOY_PENDIENTES);
  const abierta = menu ? NOTAS_DEMO.find((n) => n.id === menu) : undefined;
  return (
    <div className="relative h-full overflow-hidden bg-canvas">
      <CabeceraCelular />
      <div className="px-5 pt-6">
        <div className="flex items-end justify-between gap-3">
          <Titulo n={abiertas(NOTAS_DEMO).length} />
          <BotonBuscar />
        </div>
        <div className="mt-3">
          <Etiquetas notas={NOTAS_DEMO} />
        </div>
        {aviso ? <AvisoTuercaVista className="mt-3" /> : null}
        <ul className="mt-3 grid grid-cols-2 gap-2.5" aria-label="Notas pendientes">
          {visibles.map((n) => (
            <li key={n.id} className="flex min-w-0 [&>article]:flex-1">
              <NotaVista nota={n} menu={menu === n.id ? <span /> : undefined} />
            </li>
          ))}
        </ul>
      </div>
      <NavCelular activo={null} />
      {/* En celular el menú «⋮» sale como hoja abajo */}
      {abierta ? (
        <>
          <div aria-hidden className="absolute inset-0 z-30 bg-fg/35" />
          <div className="absolute inset-x-0 bottom-0 z-40 rounded-t-[28px] bg-bg px-4 pb-8 pt-5">
            <div className="mb-2 flex items-start justify-between gap-3 px-2">
              <p className="text-[20px] font-bold leading-tight tracking-[-0.02em]">{abierta.texto}</p>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-card" aria-hidden>
                <X size={18} />
              </span>
            </div>
            <MenuNotaVista />
          </div>
        </>
      ) : null}
    </div>
  );
}

function BarraAgregar() {
  return (
    <div className="flex min-w-0 flex-[3] items-center gap-3 rounded-[24px] bg-card p-2 pl-4">
      <span className="h-11 min-w-0 flex-1 truncate text-[15px] leading-[44px] text-dim">Agregar un pendiente…</span>
      <span className="flex items-center gap-1.5" aria-hidden>
        {COLORES_NOTA.map((c, i) => (
          <span
            key={c.id}
            className={cn("nota muestra-nota h-7 w-7 rounded-full", i === 0 && "ring-2 ring-fg ring-offset-2 ring-offset-[var(--color-card)]")}
            data-color={c.id}
          />
        ))}
      </span>
      <span className="flex h-11 items-center rounded-full bg-elev px-5 text-[14px] font-medium text-muted">Pegar nota</span>
    </div>
  );
}

export function PendientesEscritorio({ menu, aviso = true }: { menu?: string; aviso?: boolean }) {
  const visibles = ordenar(NOTAS_DEMO, HOY_PENDIENTES);
  return (
    <MarcoEscritorio activo="pendientes">
      <div className="min-h-0 flex-1 overflow-hidden px-8 pt-7">
        <div className="flex items-end justify-between gap-6">
          <Titulo grande n={abiertas(NOTAS_DEMO).length} />
          <div className="flex min-w-0 items-center gap-2">
            <Etiquetas notas={NOTAS_DEMO} />
            <BotonBuscar />
          </div>
        </div>
        <div className="mt-6 flex items-stretch gap-3">
          <BarraAgregar />
          {aviso ? <AvisoTuercaVista className="flex-[2]" /> : null}
        </div>
        <ul className="mt-4 grid grid-cols-4 gap-3" aria-label="Notas pendientes">
          {visibles.map((n) => (
            <li key={n.id} className="flex min-w-0 [&>article]:flex-1">
              <NotaVista
                nota={n}
                menu={
                  menu === n.id ? (
                    <div className="absolute right-2 top-11 z-[60] w-[230px] rounded-[24px] border border-line bg-bg p-2 text-fg shadow-[var(--sombra-suave)]">
                      <MenuNotaVista />
                    </div>
                  ) : undefined
                }
              />
            </li>
          ))}
        </ul>
      </div>
    </MarcoEscritorio>
  );
}

/** El tablero de Pendientes con el formato de la pantalla (celular o escritorio) */
export function PantallaPendientes(props: { menu?: string; aviso?: boolean }) {
  return useFormatoPantalla() === "escritorio" ? <PendientesEscritorio {...props} /> : <PendientesCelular {...props} />;
}
