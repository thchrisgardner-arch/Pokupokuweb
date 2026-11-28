"use client";

/**
 * Pantallas de celular (402 × 874) de los poderes de Brote, Tuerca, Tic, Cima y Antojo, con datos de
 * ejemplo y la maquetación de la App. Cada función mostrada existe hoy en su módulo
 * (ver src/personajes/fichas.ts). Gráficos con la paleta de la App (verde marca, negro y grises).
 */
import { useRef, type ReactNode } from "react";
import { Check, Droplet, Link2, Mic, Pause, Play, Users } from "lucide-react";
import type { AsistenteId, Momento } from "@/lib/asistentes/tipos";
import { cn } from "@/utils/cn";
import { formatCOP } from "@/utils/money";
import { Personaje } from "~/personajes/Personaje";
import { useEnPantalla } from "~/motion/hooks";
import { useMotion } from "~/motion/MotionProvider";
import { useCaptura } from "./captura";
import { AvisoGuardado, CabeceraCelular, HojaCaptura, MarcoEscritorio, NavCelular, Pestanas } from "./piezas";
import { useFormatoPantalla } from "./formato";

/* ═════════ Piezas comunes ═════════ */

export function Marco({
  titulo,
  subtitulo,
  pestanas,
  activa = 0,
  nav = -1,
  navEscritorio,
  children,
}: {
  titulo: string;
  subtitulo?: string;
  pestanas?: string[];
  activa?: number;
  /** Ítem activo de la barra inferior (0 Inicio, 1 Finanzas, 2 Proyectos, 3 Hábitos; -1 ninguno) */
  nav?: number;
  /** Ítem activo del menú lateral en escritorio (0 Inicio … 4 Wishlist, 5 Objetivos, 6 Calendario, 7 Progreso) */
  navEscritorio?: number;
  children: ReactNode;
}) {
  const formato = useFormatoPantalla();
  if (formato === "escritorio") {
    // La misma pantalla en el computador: menú lateral y las tarjetas en dos columnas
    return (
      <MarcoEscritorio activo={navEscritorio ?? nav}>
        <div className="min-h-0 flex-1 overflow-hidden px-8 pt-7">
          <p className="text-[44px] font-bold leading-none tracking-[-0.03em]">{titulo}</p>
          {subtitulo ? <p className="mt-2.5 text-[15px] text-muted">{subtitulo}</p> : null}
          {pestanas ? (
            <div className="mt-5">
              <Pestanas opciones={pestanas} activa={activa} />
            </div>
          ) : null}
          <div className="mt-5 grid max-w-[1120px] grid-cols-2 items-start gap-4 [&>*]:mt-0">{children}</div>
        </div>
      </MarcoEscritorio>
    );
  }
  return (
    <div className="relative h-full overflow-hidden bg-canvas">
      <CabeceraCelular />
      <div className="px-5 pt-6">
        <p className="text-[30px] font-bold leading-none tracking-[-0.03em]">{titulo}</p>
        {subtitulo ? <p className="mt-2 text-[14px] text-muted">{subtitulo}</p> : null}
        {pestanas ? (
          <div className="mt-4">
            <Pestanas opciones={pestanas} activa={activa} />
          </div>
        ) : null}
        <div className="mt-4">{children}</div>
      </div>
      <NavCelular activo={nav} />
    </div>
  );
}

export function Burbuja({ id, nombre, momento, children }: { id: AsistenteId; nombre: string; momento: Momento; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-[20px] bg-bg p-3">
      <Personaje id={id} momento={momento} size={52} interactivo={false} />
      <p className="text-[14px] leading-snug">
        <span className="font-medium">{nombre}:</span> {children}
      </p>
    </div>
  );
}

function Barra({ pct, alerta }: { pct: number; alerta?: boolean }) {
  return (
    <div className="h-2.5 overflow-hidden rounded-full bg-elev">
      <div className={cn("h-full rounded-full", alerta ? "bg-warn-fill" : "bg-brand")} style={{ width: `${Math.min(100, pct)}%` }} />
    </div>
  );
}

const DIAS = ["L", "M", "M", "J", "V", "S", "D"];

/** Una pantalla de fondo con la captura rápida encima (guiada con frases de ejemplo) */
function ConCaptura({ frases, activa, children }: { frases: string[]; activa: boolean; children: ReactNode }) {
  const formato = useFormatoPantalla();
  const caja = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(caja, "0px");
  const { reducido } = useMotion();
  const c = useCaptura({ frases, activo: activa && visible, reducido, libreAlFinal: false });
  return (
    <div ref={caja} className="relative h-full">
      {children}
      <div aria-hidden className={cn("absolute inset-0 z-30 bg-fg/35 transition-opacity duration-500", c.fase !== "guardado" ? "opacity-100" : "opacity-0")} />
      <HojaCaptura c={c} variante={formato === "escritorio" ? "ventana" : "hoja"} />
      <AvisoGuardado c={c} className={formato === "escritorio" ? "bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap" : "left-1/2 top-[64px] -translate-x-1/2 whitespace-nowrap"} />
    </div>
  );
}

/* ═════════ Brote: salud y hábitos ═════════ */

const HABITOS = [
  { nombre: "Entrenar", dias: [0, 2, 4], hechos: [0, 2] },
  { nombre: "Tomar agua", dias: [0, 1, 2, 3, 4, 5, 6], hechos: [0, 1, 2, 3] },
  { nombre: "Leer 20 minutos", dias: [0, 1, 2, 3, 4], hechos: [0, 1, 3] },
  { nombre: "Cocinar en casa", dias: [1, 3, 5], hechos: [1, 3] },
];

export function PantallaHabitos() {
  return (
    <Marco titulo="Salud y hábitos" pestanas={["Hábitos", "Entrenamiento", "Alimentación"]} nav={3}>
      <ul className="flex flex-col gap-2">
        {HABITOS.map((h) => (
          <li key={h.nombre} className="card p-4">
            <div className="flex items-center justify-between">
              <span className="text-[15px] font-medium">{h.nombre}</span>
              <span className="text-[12px] text-muted">{h.dias.length === 7 ? "Todos los días" : `${h.dias.length} días`}</span>
            </div>
            <div className="mt-3 flex justify-between">
              {DIAS.map((d, i) => {
                const toca = h.dias.includes(i);
                const hecho = h.hechos.includes(i);
                return (
                  <span
                    key={i}
                    className={cn(
                      "grid h-8 w-8 place-items-center rounded-full text-[12px] font-medium",
                      hecho ? "bg-brand text-fg" : toca ? "bg-bg text-fg ring-1 ring-line-strong" : "text-dim",
                    )}
                  >
                    {hecho ? <Check size={14} strokeWidth={3} aria-hidden /> : d}
                  </span>
                );
              })}
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-3">
        <Burbuja id="brote" nombre="Brote" momento="feliz">
          Hoy te quedan 2 hábitos. Sin afán, pero constante.
        </Burbuja>
      </div>
    </Marco>
  );
}

export function PantallaRacha() {
  return (
    <Marco titulo="Progreso" nav={0} navEscritorio={7}>
      <div className="card flex flex-col items-center p-6 text-center">
        <Personaje id="brote" momento="en-racha" size={150} interactivo={false} />
        <p className="figure mt-2 text-[64px]">14</p>
        <p className="text-[16px] font-bold">días seguidos</p>
        <div className="mt-5 flex w-full justify-between">
          {DIAS.map((d, i) => (
            <span key={i} className="flex flex-col items-center gap-1.5 text-[12px] text-muted">
              {d}
              <span className={cn("grid h-8 w-8 place-items-center rounded-full", i < 5 ? "bg-brand text-fg" : "bg-elev")}>
                {i < 5 ? <Check size={14} strokeWidth={3} aria-hidden /> : null}
              </span>
            </span>
          ))}
        </div>
        <p className="mt-5 text-[13px] text-muted">Próximo hito: 30 días · faltan 16</p>
      </div>
      <div className="mt-3">
        <Burbuja id="brote" nombre="Brote" momento="orgulloso">
          Dos semanas. ¿Se te pasa un día? La racha se repara con XP.
        </Burbuja>
      </div>
    </Marco>
  );
}

const RUTINA = [
  { dia: "Lunes", que: "Pierna y glúteo", hecho: true },
  { dia: "Miércoles", que: "Espalda y bíceps", hecho: true },
  { dia: "Viernes", que: "Pecho y tríceps", hecho: false, hoy: true },
  { dia: "Domingo", que: "Cardio suave · 30 min", hecho: false },
];

export function PantallaEntreno() {
  return (
    <Marco titulo="Salud y hábitos" pestanas={["Hábitos", "Entrenamiento", "Alimentación"]} activa={1} nav={3}>
      <div className="card p-4">
        <p className="text-[15px] font-bold">Esta semana</p>
        <p className="mt-0.5 text-[12.5px] text-muted">2 de 4 entrenamientos</p>
        <div className="mt-3">
          <Barra pct={50} />
        </div>
      </div>
      <ul className="mt-3 flex flex-col gap-2">
        {RUTINA.map((r) => (
          <li key={r.dia} className={cn("flex items-center gap-3 rounded-[18px] p-4", r.hoy ? "bg-fg text-on-fg" : "card")}>
            <span className={cn("grid h-9 w-9 place-items-center rounded-full", r.hecho ? "bg-brand text-fg" : r.hoy ? "bg-on-fg/15" : "bg-bg")}>
              {r.hecho ? <Check size={16} strokeWidth={3} aria-hidden /> : null}
            </span>
            <span className="flex-1">
              <span className="block text-[15px] font-medium">{r.dia}</span>
              <span className={cn("block text-[12.5px]", r.hoy ? "text-on-fg/70" : "text-muted")}>{r.que}</span>
            </span>
            {r.hoy ? <span className="rounded-full bg-brand px-3 py-1 text-[12px] font-medium text-fg">Hoy</span> : null}
          </li>
        ))}
      </ul>
    </Marco>
  );
}

export function PantallaAlimentacion() {
  const macros = [
    { n: "Proteína", v: 96, meta: 130 },
    { n: "Carbohidratos", v: 180, meta: 240 },
    { n: "Grasas", v: 48, meta: 70 },
  ];
  return (
    <Marco titulo="Salud y hábitos" pestanas={["Hábitos", "Entrenamiento", "Alimentación"]} activa={2} nav={3}>
      <div className="card-inverse card p-5">
        <p className="text-[14px] font-bold">Calorías de hoy</p>
        <p className="figure mt-4 text-[44px]">1.540</p>
        <p className="mt-1 text-[12.5px] text-on-fg/70">de 2.200 según tu perfil</p>
      </div>
      <div className="card mt-3 flex flex-col gap-3 p-4">
        {macros.map((m) => (
          <div key={m.n}>
            <div className="flex justify-between text-[14px]">
              <span className="font-medium">{m.n}</span>
              <span className="num text-muted">
                {m.v} / {m.meta} g
              </span>
            </div>
            <div className="mt-1.5">
              <Barra pct={(m.v / m.meta) * 100} />
            </div>
          </div>
        ))}
      </div>
      <div className="card mt-3 flex items-center gap-3 p-4">
        <Droplet size={20} className="text-muted" aria-hidden />
        <span className="flex-1 text-[14px] font-medium">Agua</span>
        <span className="flex gap-1">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={cn("h-6 w-3 rounded-full", i < 5 ? "bg-brand" : "bg-elev")} />
          ))}
        </span>
      </div>
    </Marco>
  );
}

/* ═════════ Tuerca: proyectos ═════════ */

const TAREAS = [
  { t: "Definir paleta y tipografía", hecha: true },
  { t: "Bocetos del logo", hecha: true },
  { t: "Presentación al cliente", hecha: false, siguiente: true },
  { t: "Ajustes finales", hecha: false },
];

export function PantallaProyecto() {
  return (
    <Marco titulo="Monni" subtitulo="Proyecto · branding" pestanas={["Tareas", "Notas", "Reuniones", "Dinero"]} nav={2}>
      <div className="card p-4">
        <div className="flex items-center justify-between text-[14px]">
          <span className="font-bold">Avance</span>
          <span className="num text-muted">2 de 4 tareas</span>
        </div>
        <div className="mt-2">
          <Barra pct={50} />
        </div>
      </div>
      <ul className="mt-3 flex flex-col gap-2">
        {TAREAS.map((t) => (
          <li key={t.t} className={cn("flex items-center gap-3 rounded-[18px] p-4", t.siguiente ? "bg-fg text-on-fg" : "card")}>
            <span className={cn("grid h-7 w-7 place-items-center rounded-full", t.hecha ? "bg-brand text-fg" : t.siguiente ? "ring-2 ring-on-fg/40" : "ring-2 ring-line-strong")}>
              {t.hecha ? <Check size={14} strokeWidth={3} aria-hidden /> : null}
            </span>
            <span className={cn("flex-1 text-[15px]", t.hecha && "text-muted line-through")}>{t.t}</span>
            {t.siguiente ? <span className="rounded-full bg-brand px-3 py-1 text-[12px] font-medium text-fg">Lo siguiente</span> : null}
          </li>
        ))}
      </ul>
      <div className="mt-3">
        <Burbuja id="tuerca" nombre="Tuerca" momento="senalando">
          Lo siguiente: la presentación. Sin rodeos.
        </Burbuja>
      </div>
    </Marco>
  );
}

export function PantallaEnfoque() {
  return (
    <div className="relative flex h-full flex-col items-center bg-fg px-6 pt-[90px] text-on-fg">
      <p className="text-[14px] text-on-fg/60">Modo enfoque · Monni</p>
      <p className="mt-1 text-[17px] font-bold">Presentación al cliente</p>
      <div className="mt-10">
        <Personaje id="tuerca" momento="trabajando" size={170} interactivo={false} />
      </div>
      <p className="figure mt-6 text-[96px] tabular-nums">18:42</p>
      <p className="text-[14px] text-on-fg/60">Bloque 2 de 4 · descanso de 5 min después</p>
      <div className="mt-8 flex gap-3">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-on-fg text-fg">
          <Pause size={24} aria-hidden />
        </span>
        <span className="flex h-16 items-center rounded-full bg-on-fg/15 px-6 text-[15px] font-medium">Terminar</span>
      </div>
      <p className="mt-auto pb-10 text-[13px] text-on-fg/60">Cada bloque completo suma +10 XP y horas al proyecto</p>
    </div>
  );
}

export function PantallaDineroProyecto() {
  return (
    <Marco titulo="Monni" subtitulo="Proyecto · branding" pestanas={["Tareas", "Notas", "Reuniones", "Dinero"]} activa={3} nav={2}>
      <div className="grid grid-cols-2 gap-3">
        <div className="card-inverse card p-4">
          <p className="text-[13px] font-bold">Ingresos</p>
          <p className="figure mt-3 text-[28px]">$4,5 M</p>
        </div>
        <div className="card p-4">
          <p className="text-[13px] font-bold">Gastado</p>
          <p className="figure mt-3 text-[28px]">$1,7 M</p>
        </div>
      </div>
      <div className="card mt-3 p-4">
        <div className="flex justify-between text-[14px]">
          <span className="font-bold">Presupuesto</span>
          <span className="num text-muted">
            {formatCOP(1_700_000)} / {formatCOP(2_000_000)}
          </span>
        </div>
        <div className="mt-2">
          <Barra pct={85} alerta />
        </div>
        <p className="mt-1.5 text-[12px] font-medium text-warn">Vas en el 85 %</p>
      </div>
      <div className="mt-3">
        <Burbuja id="centavo" nombre="Centavo" momento="pensativo">
          Monni va en el 85 % del presupuesto. Quedan {formatCOP(300_000)}.
        </Burbuja>
      </div>
    </Marco>
  );
}

export function PantallaNotaVoz() {
  const onda = [6, 12, 20, 14, 28, 18, 10, 24, 30, 16, 8, 22, 26, 12, 18, 9, 20, 28, 14, 6, 16, 24, 12, 20, 10, 18];
  return (
    <Marco titulo="Monni" subtitulo="Proyecto · branding" pestanas={["Tareas", "Notas", "Reuniones", "Dinero"]} activa={1} nav={2}>
      <div className="card p-4">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-fg text-on-fg">
            <Play size={18} aria-hidden />
          </span>
          <span className="flex h-10 flex-1 items-center gap-[3px]">
            {onda.map((h, i) => (
              <span key={i} className={cn("w-[4px] rounded-full", i < 11 ? "bg-fg" : "bg-line-strong")} style={{ height: h }} />
            ))}
          </span>
          <span className="num text-[12px] text-muted">0:42</span>
        </div>
        <p className="mt-4 text-[14px] leading-relaxed">
          <span className="text-muted">0:05</span> Hablé con el cliente: quiere ver{" "}
          <mark className="rounded bg-warn-fill px-1">la propuesta el jueves</mark>. El anticipo es de{" "}
          <mark className="rounded bg-warn-fill px-1">$1.500.000</mark> y toca{" "}
          <mark className="rounded bg-brand px-1">enviar la cotización</mark>.
        </p>
      </div>
      <div className="card mt-3 flex items-center gap-3 p-4">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-brand">
          <Check size={16} strokeWidth={3} aria-hidden />
        </span>
        <span className="flex-1 text-[14px]">
          <span className="block font-medium">Enviar la cotización</span>
          <span className="text-[12.5px] text-muted">Tarea creada desde la nota de voz</span>
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-full bg-fg px-4 py-3 text-on-fg">
        <Mic size={18} aria-hidden />
        <span className="text-[14px]">Grabar otra nota</span>
      </div>
    </Marco>
  );
}

/* ═════════ Tic: calendario ═════════ */

const SEMANA = [
  { dia: "Lun 23", items: [{ h: "8:00", t: "Gym", tipo: "entreno" }, { h: "10:00", t: "Reunión Monni", tipo: "reunion" }] },
  { dia: "Mar 24", items: [{ h: "", t: "Pago arriendo", tipo: "pago" }] },
  { dia: "Mié 25", items: [{ h: "8:00", t: "Gym", tipo: "entreno" }, { h: "15:00", t: "Cita odontólogo", tipo: "evento" }] },
  { dia: "Jue 26", items: [{ h: "", t: "Entregar propuesta", tipo: "tarea" }] },
];

function PantallaSemana() {
  return (
    <Marco titulo="Calendario" subtitulo="Eventos, entrenamientos, pagos, vencimientos, tareas y metas." pestanas={["Mes", "Semana", "Día"]} activa={1} navEscritorio={6}>
      <ul className="flex flex-col gap-2">
        {SEMANA.map((d) => (
          <li key={d.dia} className="card p-3">
            <p className="px-1 text-[13px] font-bold">{d.dia}</p>
            <ul className="mt-2 flex flex-col gap-1.5">
              {d.items.map((it) => (
                <li key={it.t} className="flex items-center gap-2.5 rounded-[12px] bg-bg px-3 py-2 text-[13.5px]">
                  <span
                    className={cn(
                      "h-2.5 w-2.5 rounded-full",
                      it.tipo === "pago" ? "bg-warn-fill" : it.tipo === "entreno" ? "bg-brand" : it.tipo === "reunion" ? "bg-fg" : "bg-line-strong",
                    )}
                  />
                  <span className="num w-11 text-muted">{it.h || "Todo"}</span>
                  <span className="font-medium">{it.t}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Marco>
  );
}

export function PantallaCalendario() {
  return <PantallaSemana />;
}

export function PantallaCapturaEvento({ activa }: { activa: boolean }) {
  return (
    <ConCaptura frases={["Reunión con Ana mañana 3pm", "Cita odontólogo el viernes 10am"]} activa={activa}>
      <PantallaSemana />
    </ConCaptura>
  );
}

export function PantallaReunion() {
  return (
    <Marco titulo="Monni" subtitulo="Proyecto · branding" pestanas={["Tareas", "Notas", "Reuniones", "Dinero"]} activa={2} nav={2}>
      <div className="card-inverse card p-5">
        <p className="text-[13px] text-on-fg/70">Próxima reunión · en 25 min</p>
        <p className="mt-2 text-[20px] font-bold">Revisión de propuesta</p>
        <p className="mt-1 flex items-center gap-1.5 text-[13px] text-on-fg/70">
          <Users size={14} aria-hidden /> Ana, Felipe y tú · 10:00
        </p>
        <span className="mt-4 inline-flex h-10 items-center rounded-full bg-brand px-5 text-[14px] font-medium text-fg">Unirse</span>
      </div>
      <div className="card mt-3 p-4">
        <p className="text-[14px] font-bold">Acuerdos</p>
        <ul className="mt-2 flex flex-col gap-2 text-[14px]">
          <li className="flex items-center justify-between gap-2">
            Enviar cotización actualizada <span className="rounded-full bg-bg px-2.5 py-1 text-[12px]">→ Tarea</span>
          </li>
          <li className="flex items-center justify-between gap-2">
            Agendar sesión de fotos <span className="rounded-full bg-bg px-2.5 py-1 text-[12px]">→ Tarea</span>
          </li>
        </ul>
      </div>
      <div className="mt-3">
        <Burbuja id="tic" nombre="Tic" momento="senalando">
          En 25 minutos. Ya va siendo hora.
        </Burbuja>
      </div>
    </Marco>
  );
}

export function PantallaDiaLleno() {
  return (
    <Marco titulo="Calendario" pestanas={["Mes", "Semana", "Día"]} activa={2} navEscritorio={6}>
      <div className="card p-4">
        <p className="text-[15px] font-bold">Viernes 27</p>
        <ul className="mt-3 flex flex-col gap-1.5 text-[13.5px]">
          {["9:00 · Reunión de equipo", "11:00 · Llamada con proveedor", "14:00 · Revisión de propuesta", "16:30 · Clase de inglés"].map((e) => (
            <li key={e} className="rounded-[12px] bg-bg px-3 py-2">
              {e}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[12.5px] text-muted">Y 3 tareas con fecha ese día</p>
      </div>
      <div className="mt-3 flex flex-col gap-2">
        <div className="flex items-end">
          <Personaje id="tuerca" momento="preocupado" size={56} interactivo={false} />
          <span className="-ml-3">
            <Personaje id="tic" momento="senalando" size={56} interactivo={false} />
          </span>
        </div>
        <p className="rounded-[20px] bg-bg p-4 text-[14px] leading-snug">
          <span className="font-medium">Tuerca y Tic:</span> Tienes 3 tareas para el viernes y el viernes ya está lleno de eventos. ¿Movemos alguna?
        </p>
      </div>
    </Marco>
  );
}

/* ═════════ Cima: objetivos ═════════ */

const AREAS = [
  { a: "Finanzas", pct: 62 },
  { a: "Profesional", pct: 45 },
  { a: "Salud", pct: 70 },
  { a: "Personal", pct: 38 },
  { a: "Aprendizaje", pct: 55 },
  { a: "Experiencias", pct: 20 },
];

export function PantallaObjetivos() {
  const objetivos = [
    { o: "Ahorrar el fondo de emergencia", area: "Finanzas", pct: 62 },
    { o: "Correr una 10K", area: "Salud", pct: 70 },
    { o: "Terminar el curso de inglés", area: "Aprendizaje", pct: 55 },
  ];
  return (
    <Marco navEscritorio={5} titulo="Objetivos 2027" subtitulo="Tu planificación anual por áreas de vida.">
      <ul className="flex flex-col gap-2">
        {objetivos.map((o) => (
          <li key={o.o} className="card p-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[15px] font-medium">{o.o}</span>
              <span className="num text-[14px] font-bold">{o.pct} %</span>
            </div>
            <p className="mb-2 mt-0.5 text-[12.5px] text-muted">{o.area}</p>
            <Barra pct={o.pct} />
          </li>
        ))}
      </ul>
      <div className="mt-3">
        <Burbuja id="cima" nombre="Cima" momento="orgulloso">
          Vas bien con la 10K. Paso a paso se llega arriba.
        </Burbuja>
      </div>
    </Marco>
  );
}

export function PantallaObjetivoCompra() {
  return (
    <Marco navEscritorio={5} titulo="Objetivos 2027" subtitulo="Experiencias">
      <div className="card-inverse card p-5">
        <p className="text-[14px] font-bold">Viajar a Cartagena</p>
        <p className="mt-1 text-[12.5px] text-on-fg/70">Objetivo de compra · unido a su meta de ahorro</p>
        <p className="figure mt-5 text-[52px]">40 %</p>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-on-fg/15">
          <div className="h-full w-[40%] rounded-full bg-brand" />
        </div>
      </div>
      <div className="card mt-3 flex items-center gap-3 p-4">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-[16px] font-bold">+</span>
        <span className="flex-1 text-[14px]">
          <span className="block font-medium">Abono de {formatCOP(300_000)}</span>
          <span className="text-[12.5px] text-muted">Registrado en Finanzas · el objetivo avanzó solo</span>
        </span>
      </div>
      <div className="mt-3">
        <Burbuja id="cima" nombre="Cima" momento="celebrando">
          Abonaste y el viaje subió al 40 %. Sin tocar nada más.
        </Burbuja>
      </div>
    </Marco>
  );
}

export function PantallaCumplimiento() {
  const total = Math.round(AREAS.reduce((s, a) => s + a.pct, 0) / AREAS.length);
  return (
    <Marco navEscritorio={5} titulo="Objetivos 2027" subtitulo="Cumplimiento del año">
      <div className="card flex items-center gap-5 p-5">
        <svg viewBox="0 0 120 120" className="h-[110px] w-[110px] shrink-0 -rotate-90" aria-hidden>
          <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-elev)" strokeWidth="14" />
          <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-brand)" strokeWidth="14" strokeLinecap="round" strokeDasharray={`${(total / 100) * 314} 314`} />
        </svg>
        <div>
          <p className="figure text-[44px]">{total} %</p>
          <p className="text-[13px] text-muted">del año, entre todas tus áreas</p>
        </div>
      </div>
      <ul className="card mt-3 flex flex-col gap-3 p-4">
        {AREAS.map((a) => (
          <li key={a.a}>
            <div className="flex justify-between text-[13.5px]">
              <span className="font-medium">{a.a}</span>
              <span className="num text-muted">{a.pct} %</span>
            </div>
            <div className="mt-1">
              <Barra pct={a.pct} />
            </div>
          </li>
        ))}
      </ul>
    </Marco>
  );
}

export function PantallaConexionCima() {
  return (
    <Marco titulo="Inicio" nav={0}>
      <div className="card p-5">
        <div className="flex items-end">
          <Personaje id="cima" momento="pensativo" size={86} interactivo={false} />
          <span className="-ml-4">
            <Personaje id="centavo" momento="aprobando" size={86} interactivo={false} />
          </span>
        </div>
        <p className="mt-4 text-[13px] text-muted">Cima + Centavo</p>
        <p className="mt-1 text-[22px] font-bold leading-snug tracking-[-0.02em]">
          «Al ritmo actual, tu meta de viaje llega en marzo. Con {formatCOP(50_000)} más al mes, en enero.»
        </p>
        <span className="mt-5 inline-flex h-10 items-center rounded-full bg-fg px-5 text-[14px] font-medium text-on-fg">Ver ahorros</span>
      </div>
    </Marco>
  );
}

/* ═════════ Antojo: wishlist ═════════ */

const DESEOS = [
  { n: "Audífonos inalámbricos", precio: 300_000, ahorrado: 210_000, tienda: "Tienda en línea" },
  { n: "Viaje a Cartagena", precio: 3_000_000, ahorrado: 1_200_000, tienda: "Experiencia" },
  { n: "Silla de escritorio", precio: 650_000, ahorrado: 0, tienda: "Almacén" },
];

function PantallaListaDeseos() {
  return (
    <Marco navEscritorio={4} titulo="Wishlist" subtitulo="Tu biblioteca de compras y deseos.">
      <ul className="flex flex-col gap-2">
        {DESEOS.map((d) => {
          const pct = Math.round((d.ahorrado / d.precio) * 100);
          return (
            <li key={d.n} className="card p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[15px] font-medium">{d.n}</span>
                <span className="num text-[14px] font-bold">{formatCOP(d.precio)}</span>
              </div>
              <p className="mb-2 mt-0.5 text-[12.5px] text-muted">
                {d.tienda} · {pct ? `${pct} % ahorrado` : "Sin meta de ahorro"}
              </p>
              <Barra pct={pct} />
            </li>
          );
        })}
      </ul>
    </Marco>
  );
}

export function PantallaCapturaDeseo({ activa }: { activa: boolean }) {
  return (
    <ConCaptura frases={["Quiero unos audífonos de 300 mil", "Quiero una silla de escritorio de 650 mil"]} activa={activa}>
      <PantallaListaDeseos />
    </ConCaptura>
  );
}

export function PantallaEnlace() {
  return (
    <Marco navEscritorio={4} titulo="Wishlist" subtitulo="Nuevo deseo">
      <div className="card p-4">
        <p className="text-[13px] text-muted">Pega el enlace del producto</p>
        <div className="mt-2 flex h-11 items-center gap-2 rounded-[14px] bg-bg px-3 text-[13.5px]">
          <Link2 size={16} className="text-muted" aria-hidden />
          <span className="truncate">https://tienda.example/audifonos-inalambricos</span>
        </div>
        <div className="mt-4 flex gap-3 rounded-[16px] bg-bg p-3">
          <span className="grid h-20 w-20 shrink-0 place-items-center rounded-[12px] bg-elev">
            <Personaje id="antojo" momento="enamorado" size={60} interactivo={false} />
          </span>
          <span className="flex flex-col justify-center">
            <span className="text-[15px] font-medium">Audífonos inalámbricos</span>
            <span className="figure mt-1 text-[22px]">{formatCOP(300_000)}</span>
            <span className="text-[12px] text-muted">Nombre, precio e imagen leídos del enlace</span>
          </span>
        </div>
      </div>
      <div className="mt-3">
        <Burbuja id="antojo" nombre="Antojo" momento="enamorado">
          Lindos. Ya los tengo guardados. Ahora, el plan.
        </Burbuja>
      </div>
    </Marco>
  );
}

export function PantallaDeseoMeta() {
  return (
    <Marco navEscritorio={4} titulo="Wishlist" subtitulo="Audífonos inalámbricos">
      <div className="card-inverse card p-5">
        <p className="text-[14px] font-bold">Meta de ahorro: Tecnología</p>
        <p className="figure mt-4 text-[40px]">{formatCOP(210_000)}</p>
        <p className="mt-1 text-[12.5px] text-on-fg/70">de {formatCOP(300_000)} · 70 %</p>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-on-fg/15">
          <div className="h-full w-[70%] rounded-full bg-brand" />
        </div>
      </div>
      <div className="card mt-3 p-4 text-[14px]">
        <p className="font-bold">La meta se reparte por prioridad</p>
        <ul className="mt-2 flex flex-col gap-1.5">
          <li className="flex justify-between">
            1. Audífonos <span className="num font-medium">{formatCOP(210_000)}</span>
          </li>
          <li className="flex justify-between text-muted">
            2. Teclado <span className="num">{formatCOP(0)}</span>
          </li>
        </ul>
      </div>
    </Marco>
  );
}

export function PantallaCuandoComprar() {
  return (
    <Marco titulo="Inicio" nav={0}>
      <div className="card p-5">
        <div className="flex items-end">
          <Personaje id="antojo" momento="feliz" size={86} interactivo={false} />
          <span className="-ml-4">
            <Personaje id="centavo" momento="aprobando" size={86} interactivo={false} />
          </span>
        </div>
        <p className="mt-4 text-[13px] text-muted">Antojo + Centavo</p>
        <p className="mt-1 text-[24px] font-bold leading-snug tracking-[-0.02em]">«Si esperas al 15, compras los audífonos sin tocar el ahorro.»</p>
        <span className="mt-5 inline-flex h-10 items-center rounded-full bg-fg px-5 text-[14px] font-medium text-on-fg">Ver wishlist</span>
      </div>
    </Marco>
  );
}

/* ═════════ Cómo funciona: bienvenida, asistente principal y progreso ═════════ */

const SEIS: AsistenteId[] = ["centavo", "brote", "tuerca", "tic", "cima", "antojo"];

/** La bienvenida de la App (mismos textos): saludo y nombre */
export function PantallaBienvenida() {
  return (
    <div className="grid h-full place-items-center bg-fg/30 px-6">
      <div className="w-full max-w-[420px] rounded-[28px] bg-bg p-7 text-center">
        <div className="flex justify-center gap-1">
          {SEIS.map((id) => (
            <Personaje key={id} id={id} momento="saludo" size={52} interactivo={false} />
          ))}
        </div>
        <p className="mt-5 text-[24px] font-bold leading-tight tracking-[-0.02em]">Te damos la bienvenida a Poku Poku</p>
        <p className="mt-2 text-[14px] text-muted">Tu centro de control personal para 2027.</p>
        <div className="mt-6 text-left">
          <p className="mb-2 text-[13px] text-muted">¿Cómo te llamas?</p>
          <div className="flex h-12 items-center rounded-[16px] bg-elev px-4 text-[16px]">Alex</div>
          <p className="mt-2 text-[12.5px] text-muted">Por ahora tus datos se guardan solo en este dispositivo.</p>
        </div>
        <span className="mt-6 flex h-12 items-center justify-center rounded-full bg-fg text-[15px] font-medium text-on-fg">Seguir</span>
      </div>
    </div>
  );
}

const NOMBRES: Record<AsistenteId, string> = { centavo: "Centavo", brote: "Brote", tuerca: "Tuerca", tic: "Tic", cima: "Cima", antojo: "Antojo" };

export function PantallaElegirAsistente() {
  return (
    <div className="grid h-full place-items-center bg-fg/30 px-6">
      <div className="w-full max-w-[460px] rounded-[28px] bg-bg p-7">
        <p className="text-[22px] font-bold tracking-[-0.02em]">Elige a tu asistente principal</p>
        <p className="mt-1 text-[13.5px] text-muted">Te saluda en el inicio y te pregunta cómo amaneciste. Lo puedes cambiar cuando quieras.</p>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {SEIS.map((id) => (
            <span
              key={id}
              className={cn("flex flex-col items-center rounded-[18px] pb-3 pt-2", id === "centavo" ? "bg-fg text-on-fg" : "bg-card")}
            >
              <Personaje id={id} momento={id === "centavo" ? "celebrando" : "base"} size={72} interactivo={false} />
              <span className="text-[13px] font-medium">{NOMBRES[id]}</span>
            </span>
          ))}
        </div>
        <span className="mt-5 flex h-12 items-center justify-center rounded-full bg-fg text-[15px] font-medium text-on-fg">Empezar con Centavo</span>
      </div>
    </div>
  );
}

const VINCULOS: { id: AsistenteId; v: number }[] = [
  { id: "centavo", v: 5 },
  { id: "brote", v: 4 },
  { id: "tuerca", v: 3 },
  { id: "tic", v: 2 },
  { id: "cima", v: 2 },
  { id: "antojo", v: 1 },
];

export function PantallaProgreso() {
  return (
    <Marco titulo="Progreso" nav={0} navEscritorio={7}>
      <div className="card-inverse card p-5">
        <p className="text-[14px] font-bold">Nivel</p>
        <p className="figure mt-4 text-[52px]">Nv. 6</p>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-on-fg/15">
          <div className="h-full w-[72%] rounded-full bg-brand" />
        </div>
        <p className="mt-2 text-[12.5px] text-on-fg/70">Faltan 140 XP para el nivel 7</p>
      </div>
      <div className="card mt-3 p-4">
        <p className="text-[14px] font-bold">Vínculos</p>
        <ul className="mt-3 flex flex-col gap-2.5">
          {VINCULOS.map(({ id, v }) => (
            <li key={id} className="flex items-center gap-3">
              <Personaje id={id} momento="feliz" size={40} interactivo={false} />
              <span className="w-[70px] text-[14px] font-medium">{NOMBRES[id]}</span>
              <span className="flex-1">
                <Barra pct={v * 10} />
              </span>
              <span className="num w-5 text-right text-[13px] text-muted">{v}</span>
            </li>
          ))}
        </ul>
      </div>
    </Marco>
  );
}
