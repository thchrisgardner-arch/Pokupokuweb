"use client";

/**
 * Pantallas de celular (402 × 874) de los poderes de Brote, Tuerca, Tic, Cima y Antojo, con datos de
 * ejemplo y la maquetación de la App. Cada función mostrada existe hoy en su módulo
 * (ver src/personajes/fichas.ts). Gráficos con la paleta de la App (verde marca, negro y grises).
 */
import { useRef, type ReactNode } from "react";
import { Check, Droplet, Link2, Mic, Pause, Play, TrendingDown, TrendingUp, Users } from "lucide-react";
import type { AsistenteId, Momento } from "@/lib/asistentes/tipos";
import { cn } from "@/utils/cn";
import { formatCOP } from "@/utils/money";
import { Personaje } from "~/personajes/Personaje";
import { useEnPantalla } from "~/motion/hooks";
import { useMotion } from "~/motion/MotionProvider";
import { useCaptura } from "./captura";
import { AvisoGuardado, CabeceraCelular, HojaCaptura, MarcoEscritorio, NavCelular, Pestanas, type IdNav } from "./piezas";
import { useFormatoPantalla } from "./formato";
import { BalanceVista, SEMANA_ACTUAL, SemanaVista } from "./Entreno";

/* ═════════ Piezas comunes ═════════ */

export function Marco({
  titulo,
  subtitulo,
  pestanas,
  activa = 0,
  nav = null,
  navEscritorio,
  children,
}: {
  titulo: string;
  subtitulo?: string;
  pestanas?: string[];
  activa?: number;
  /** Ítem activo del menú (la barra inferior del celular solo marca Inicio, Finanzas, Proyectos y Hábitos) */
  nav?: IdNav | null;
  /** Ítem activo del menú lateral en escritorio, si es otro */
  navEscritorio?: IdNav;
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
export function ConCaptura({ frases, activa, children }: { frases: string[]; activa: boolean; children: ReactNode }) {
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
  if (useFormatoPantalla() === "escritorio") return <HabitosEscritorio />;
  return (
    <Marco titulo="Salud y hábitos" pestanas={["Hábitos", "Entrenamiento", "Alimentación", "Lectura"]} nav="habitos">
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
    <Marco titulo="Progreso" nav="inicio" navEscritorio="progreso">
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

/** Entrenamiento con sus estados (Fui, No fui, Pausa, Sin marcar) y «Tu balance» de las últimas 8 semanas */
export function PantallaEntreno() {
  const celular = useFormatoPantalla() === "celular";
  return (
    <Marco titulo="Salud y hábitos" pestanas={["Hábitos", "Entrenamiento", "Alimentación", "Lectura"]} activa={1} nav="habitos">
      <SemanaVista titulo={celular ? "Semana del 23 al 29" : "Semana del 23 al 29 de noviembre"} resumen="3 de 5 · 60 % · te falta el viernes" dias={SEMANA_ACTUAL} actual />
      <BalanceVista className={celular ? "mt-3" : undefined} mensaje="El miércoles no se pudo. Esta semana vamos por 5." />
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
    <Marco titulo="Salud y hábitos" pestanas={["Hábitos", "Entrenamiento", "Alimentación", "Lectura"]} activa={2} nav="habitos">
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
  if (useFormatoPantalla() === "escritorio") return <ProyectoEscritorio />;
  return (
    <Marco titulo="Monni" subtitulo="Proyecto · branding" pestanas={["Tareas", "Notas", "Reuniones", "Dinero"]} nav="proyectos">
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
    <Marco titulo="Monni" subtitulo="Proyecto · branding" pestanas={["Tareas", "Notas", "Reuniones", "Dinero"]} activa={3} nav="proyectos">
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
    <Marco titulo="Monni" subtitulo="Proyecto · branding" pestanas={["Tareas", "Notas", "Reuniones", "Dinero"]} activa={1} nav="proyectos">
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
  if (useFormatoPantalla() === "escritorio") return <CalendarioEscritorio />;
  return (
    <Marco titulo="Calendario" subtitulo="Eventos, entrenamientos, pagos, vencimientos, tareas y metas." pestanas={["Mes", "Semana", "Día"]} activa={1} navEscritorio="calendario">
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
    <Marco titulo="Monni" subtitulo="Proyecto · branding" pestanas={["Tareas", "Notas", "Reuniones", "Dinero"]} activa={2} nav="proyectos">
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
    <Marco titulo="Calendario" pestanas={["Mes", "Semana", "Día"]} activa={2} navEscritorio="calendario">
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
  if (useFormatoPantalla() === "escritorio") return <ObjetivosEscritorio />;
  const objetivos = [
    { o: "Ahorrar el fondo de emergencia", area: "Finanzas", pct: 62 },
    { o: "Correr una 10K", area: "Salud", pct: 70 },
    { o: "Terminar el curso de inglés", area: "Aprendizaje", pct: 55 },
  ];
  return (
    <Marco navEscritorio="objetivos" titulo="Objetivos 2027" subtitulo="Tu planificación anual por áreas de vida.">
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
    <Marco navEscritorio="objetivos" titulo="Objetivos 2027" subtitulo="Experiencias">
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
    <Marco navEscritorio="objetivos" titulo="Objetivos 2027" subtitulo="Cumplimiento del año">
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
    <Marco titulo="Inicio" nav="inicio">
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
  if (useFormatoPantalla() === "escritorio") return <WishlistEscritorio />;
  return (
    <Marco navEscritorio="wishlist" titulo="Wishlist" subtitulo="Tu biblioteca de compras y deseos.">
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
    <Marco navEscritorio="wishlist" titulo="Wishlist" subtitulo="Nuevo deseo">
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

/** Deseos con enlace cuyo precio cambió en la tienda (chip «Bajó» / «Subió» de la App) */
const PRECIOS = [
  { n: "Audífonos inalámbricos", antes: 300_000, ahora: 260_000 },
  { n: "Silla de escritorio", antes: 650_000, ahora: 680_000 },
  { n: "Teclado", antes: 220_000, ahora: 220_000 },
];

export function PantallaPreciosAlDia() {
  return (
    <Marco navEscritorio="wishlist" titulo="Wishlist" subtitulo="Tu biblioteca de compras y deseos.">
      <ul className="flex flex-col gap-2">
        {PRECIOS.map((d) => {
          const bajo = d.ahora < d.antes;
          return (
            <li key={d.n} className="card p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[15px] font-medium">{d.n}</span>
                <span className="num text-[14px] font-bold">{formatCOP(d.ahora)}</span>
              </div>
              {d.ahora === d.antes ? (
                <p className="mt-1 text-[12.5px] text-muted">Mismo precio</p>
              ) : (
                <p className={cn("mt-1 inline-flex items-center gap-1 text-[13px] font-medium", bajo ? "text-brand-soft" : "text-muted")}>
                  {bajo ? <TrendingDown size={15} aria-hidden /> : <TrendingUp size={15} aria-hidden />}
                  {bajo ? "Bajó" : "Subió"} {formatCOP(Math.abs(d.antes - d.ahora))}
                </p>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-3">
        <Burbuja id="antojo" nombre="Antojo" momento="celebrando">
          ¡Los audífonos bajaron {formatCOP(40_000)}! Valió la pena esperar.
        </Burbuja>
      </div>
    </Marco>
  );
}

export function PantallaDeseoMeta() {
  return (
    <Marco navEscritorio="wishlist" titulo="Wishlist" subtitulo="Audífonos inalámbricos">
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
    <Marco titulo="Inicio" nav="inicio">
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
    <Marco titulo="Progreso" nav="inicio" navEscritorio="progreso">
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

/* ═════════ Vistas propias de escritorio ═════════ */

/** Marco de escritorio con encabezado de módulo y contenido libre (sin la cuadrícula de dos columnas) */
function MarcoLibre({ titulo, subtitulo, pestanas, activa = 0, nav, children }: { titulo: string; subtitulo?: string; pestanas?: string[]; activa?: number; nav: IdNav; children: ReactNode }) {
  return (
    <MarcoEscritorio activo={nav}>
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-8 pt-7">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[44px] font-bold leading-none tracking-[-0.03em]">{titulo}</p>
            {subtitulo ? <p className="mt-2.5 text-[15px] text-muted">{subtitulo}</p> : null}
          </div>
          {pestanas ? <Pestanas opciones={pestanas} activa={activa} /> : null}
        </div>
        <div className="mt-6 min-h-0 flex-1">{children}</div>
      </div>
    </MarcoEscritorio>
  );
}

function HabitosEscritorio() {
  return (
    <MarcoLibre titulo="Salud y hábitos" subtitulo="Hábitos, rutina de entrenamiento y alimentación." pestanas={["Hábitos", "Entrenamiento", "Alimentación", "Lectura"]} nav="habitos">
      <div className="grid grid-cols-[1fr_340px] items-start gap-5">
        <div className="card p-6">
          <div className="grid grid-cols-[1.6fr_repeat(7,52px)_90px] items-center gap-y-4 text-[15px]">
            <span className="text-[13px] text-muted">Hábito</span>
            {DIAS.map((d, i) => (
              <span key={i} className="text-center text-[13px] text-muted">
                {d}
              </span>
            ))}
            <span className="text-right text-[13px] text-muted">Racha</span>
            {HABITOS.map((h, n) => (
              <div key={h.nombre} className="contents">
                <span className="font-medium">{h.nombre}</span>
                {DIAS.map((_, i) => {
                  const toca = h.dias.includes(i);
                  const hecho = h.hechos.includes(i);
                  return (
                    <span key={i} className="grid place-items-center">
                      <span className={cn("grid h-10 w-10 place-items-center rounded-full", hecho ? "bg-brand" : toca ? "bg-bg ring-1 ring-line-strong" : "")}>
                        {hecho ? <Check size={16} strokeWidth={3} aria-hidden /> : null}
                      </span>
                    </span>
                  );
                })}
                <span className="num text-right font-bold">{[14, 9, 5, 3][n]} días</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card card-inverse p-5">
            <p className="text-[14px] font-bold">Hoy</p>
            <p className="figure mt-4 text-[52px]">2 / 4</p>
            <p className="mt-1 text-[13px] opacity-70">hábitos cumplidos</p>
          </div>
          <Burbuja id="brote" nombre="Brote" momento="feliz">
            Te quedan 2 hábitos. Sin afán, pero constante.
          </Burbuja>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-5">
        <div className="card p-5">
          <p className="text-[14px] font-bold">Rutina de la semana</p>
          <ul className="mt-3 flex flex-col gap-2 text-[14px]">
            {RUTINA.map((r) => (
              <li key={r.dia} className={cn("flex items-center justify-between rounded-[12px] px-3 py-2.5", r.hoy ? "bg-fg text-on-fg" : "bg-bg")}>
                <span>
                  <span className="font-medium">{r.dia}</span> · {r.que}
                </span>
                {r.hecho ? <Check size={15} strokeWidth={3} aria-hidden /> : r.hoy ? <span className="text-[12px] text-brand">Hoy</span> : null}
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-5">
          <p className="text-[14px] font-bold">Agua de hoy</p>
          <p className="figure mt-3 text-[40px]">6 / 8</p>
          <div className="mt-4 flex gap-2">
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} className={cn("grid h-11 flex-1 place-items-center rounded-[12px]", i < 6 ? "bg-brand" : "bg-bg")}>
                <Droplet size={16} aria-hidden />
              </span>
            ))}
          </div>
        </div>
        <div className="card p-5">
          <p className="text-[14px] font-bold">Racha</p>
          <p className="figure mt-3 text-[40px]">14 días</p>
          <div className="mt-4 flex h-[60px] items-end gap-2">
            {[3, 4, 2, 4, 3, 4, 2].map((v, i) => (
              <span key={i} className="flex-1 rounded-[6px] bg-fg" style={{ height: `${v * 25}%` }} />
            ))}
          </div>
        </div>
      </div>
    </MarcoLibre>
  );
}

const COLUMNAS_TABLERO = [
  { t: "Por hacer", tareas: ["Ajustes finales", "Manual de marca"] },
  { t: "En curso", tareas: ["Presentación al cliente"] },
  { t: "Hecho", tareas: ["Definir paleta y tipografía", "Bocetos del logo"] },
];

function ProyectoEscritorio() {
  return (
    <MarcoLibre titulo="Monni" subtitulo="Proyecto · branding" pestanas={["Tareas", "Notas", "Reuniones", "Dinero"]} nav="proyectos">
      <div className="grid grid-cols-[1fr_1fr_1fr_300px] items-start gap-4">
        {COLUMNAS_TABLERO.map((c) => (
          <div key={c.t} className="card p-3">
            <p className="flex items-center justify-between px-2 pb-2.5 pt-1 text-[14px] font-bold">
              {c.t} <span className="rounded-full bg-bg px-2.5 text-[12px] font-medium text-muted">{c.tareas.length}</span>
            </p>
            <ul className="flex flex-col gap-2">
              {c.tareas.map((t) => (
                <li key={t} className={cn("rounded-[16px] p-4 text-[14px]", c.t === "En curso" ? "bg-fg text-on-fg" : "bg-bg", c.t === "Hecho" && "text-muted line-through")}>
                  {t}
                  {c.t === "En curso" ? <span className="mt-2.5 block w-fit rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-medium text-fg">Lo siguiente</span> : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="flex flex-col gap-3">
          <div className="card p-4">
            <p className="text-[14px] font-bold">Dinero del proyecto</p>
            <p className="figure mt-3 text-[32px]">{formatCOP(4_500_000)}</p>
            <p className="text-[12.5px] text-muted">Presupuesto · gastado {formatCOP(3_825_000)}</p>
            <div className="mt-3">
              <Barra pct={85} alerta />
            </div>
            <p className="mt-1.5 text-[12px] font-medium text-warn">85 % del presupuesto</p>
          </div>
          <Burbuja id="tuerca" nombre="Tuerca" momento="senalando">
            Lo siguiente: la presentación al cliente.
          </Burbuja>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-[1fr_1fr_1fr_300px] gap-4">
        <div className="card col-span-2 p-5">
          <p className="text-[14px] font-bold">Notas</p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-[13.5px] leading-snug">
            <p className="rounded-[14px] bg-bg p-3.5">
              <span className="font-medium">Referencias de color.</span> El cliente prefiere tonos cálidos y una tipografía redonda.
            </p>
            <p className="flex gap-2.5 rounded-[14px] bg-bg p-3.5">
              <Mic size={16} aria-hidden className="mt-0.5 shrink-0" />
              <span>
                <span className="font-medium">Nota de voz · 0:42.</span> Mandar la propuesta antes del jueves.
              </span>
            </p>
          </div>
        </div>
        <div className="card p-5">
          <p className="text-[14px] font-bold">Próxima reunión</p>
          <p className="mt-3 text-[18px] font-bold leading-tight">Lunes 30 · 10:00</p>
          <p className="mt-1 flex items-center gap-1.5 text-[13px] text-muted">
            <Users size={14} aria-hidden /> Revisión con el cliente
          </p>
        </div>
        <div className="card p-5">
          <p className="text-[14px] font-bold">Enfoque</p>
          <p className="figure mt-3 text-[34px]">6,5 h</p>
          <p className="text-[12.5px] text-muted">en bloques de 25 minutos</p>
        </div>
      </div>
    </MarcoLibre>
  );
}

type TipoEvento = "evento" | "pago" | "entreno" | "tarea" | "reunion";
const EVENTOS_MES: Record<number, { t: string; tipo: TipoEvento }[]> = {
  2: [{ t: "Gym", tipo: "entreno" }],
  4: [{ t: "Gym", tipo: "entreno" }],
  5: [{ t: "Arriendo", tipo: "pago" }],
  11: [{ t: "Gym", tipo: "entreno" }],
  12: [{ t: "Cita médica", tipo: "evento" }],
  15: [{ t: "Aporte viaje", tipo: "pago" }],
  18: [{ t: "Reunión Monni", tipo: "reunion" }],
  23: [{ t: "Gym", tipo: "entreno" }, { t: "Reunión Monni", tipo: "reunion" }],
  24: [{ t: "Pago arriendo", tipo: "pago" }],
  25: [{ t: "Gym", tipo: "entreno" }, { t: "Odontólogo", tipo: "evento" }],
  26: [{ t: "Entregar propuesta", tipo: "tarea" }],
  27: [{ t: "4 pendientes", tipo: "tarea" }],
};
const COLOR_EVENTO: Record<TipoEvento, string> = {
  evento: "bg-elev",
  pago: "bg-warn-fill",
  entreno: "bg-brand",
  tarea: "bg-line-strong",
  reunion: "bg-fg text-on-fg",
};

function CalendarioEscritorio() {
  // Noviembre de 2026 empieza en domingo: seis casillas vacías antes del 1 (semana de lunes a domingo)
  const casillas = [...Array.from({ length: 6 }, () => 0), ...Array.from({ length: 30 }, (_, i) => i + 1)];
  return (
    <MarcoLibre titulo="Calendario" subtitulo="Noviembre de 2026" pestanas={["Mes", "Semana", "Día"]} nav="calendario">
      <div className="grid grid-cols-[1fr_290px] items-start gap-5">
        <div className="card p-4">
          <div className="grid grid-cols-7 gap-1.5">
            {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((d) => (
              <span key={d} className="px-2 pb-1 text-[12.5px] text-muted">
                {d}
              </span>
            ))}
            {casillas.map((d, i) => (
              <div key={i} className={cn("h-[86px] rounded-[12px] p-2", d && "bg-bg", d === 28 && "ring-2 ring-fg")}>
                {d ? <span className={cn("text-[13px]", d === 28 ? "font-bold" : "font-medium")}>{d}</span> : null}
                <div className="mt-1 flex flex-col gap-1">
                  {(EVENTOS_MES[d] ?? []).map((e) => (
                    <span key={e.t} className={cn("truncate rounded-[6px] px-1.5 py-0.5 text-[11px] font-medium", COLOR_EVENTO[e.tipo])}>
                      {e.t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="card p-4">
            <p className="text-[14px] font-bold">Hoy · sábado 28</p>
            <ul className="mt-3 flex flex-col gap-2 text-[13.5px]">
              <li className="rounded-[12px] bg-bg px-3 py-2.5">8:00 · Gym</li>
              <li className="rounded-[12px] bg-bg px-3 py-2.5">15:00 · Cumpleaños de Ana</li>
            </ul>
          </div>
          <Burbuja id="tic" nombre="Tic" momento="senalando">
            El viernes 27 está lleno. ¿Movemos una tarea al lunes?
          </Burbuja>
        </div>
      </div>
    </MarcoLibre>
  );
}

const DESEOS_ESCRITORIO = [
  ...DESEOS,
  { n: "Clases de cerámica", precio: 420_000, ahorrado: 420_000, tienda: "Experiencia" },
  { n: "Bicicleta", precio: 1_800_000, ahorrado: 540_000, tienda: "Almacén" },
  { n: "Libro de diseño", precio: 120_000, ahorrado: 0, tienda: "Librería" },
];

function WishlistEscritorio() {
  return (
    <MarcoLibre titulo="Wishlist" subtitulo="Tu biblioteca de compras y deseos." pestanas={["Todos", "Con meta", "Comprados"]} nav="wishlist">
      <div className="grid grid-cols-[1fr_290px] items-start gap-5">
        <ul className="grid grid-cols-3 gap-3">
          {DESEOS_ESCRITORIO.map((d) => {
            const pct = Math.round((d.ahorrado / d.precio) * 100);
            return (
              <li key={d.n} className="card p-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-bg text-[20px] font-bold">{d.n.charAt(0)}</span>
                  <span className="rounded-full bg-bg px-2.5 py-1 text-[11.5px] text-muted">{d.tienda}</span>
                </div>
                <p className="mt-4 text-[15px] font-medium leading-snug">{d.n}</p>
                <p className="num mt-0.5 text-[15px] font-bold">{formatCOP(d.precio)}</p>
                <div className="mt-3">
                  <Barra pct={pct} />
                </div>
                <p className="mt-1.5 text-[12px] text-muted">{pct >= 100 ? "Lista para comprar" : pct ? `${pct} % ahorrado` : "Sin meta de ahorro"}</p>
              </li>
            );
          })}
        </ul>
        <div className="flex flex-col gap-3">
          <div className="card card-inverse p-5">
            <p className="text-[14px] font-bold">Ahorrado para deseos</p>
            <p className="figure mt-4 text-[36px]">{formatCOP(DESEOS_ESCRITORIO.reduce((s, d) => s + d.ahorrado, 0))}</p>
          </div>
          <Burbuja id="antojo" nombre="Antojo" momento="enamorado">
            Si esperas al 15, compras los audífonos sin tocar el ahorro.
          </Burbuja>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-[1fr_1fr_290px] gap-5">
        <div className="card col-span-2 p-5">
          <p className="text-[14px] font-bold">Cuándo comprar</p>
          <div className="mt-3 grid grid-cols-3 gap-3 text-[13.5px]">
            {[
              { n: "Clases de cerámica", c: "Ya puedes", on: true },
              { n: "Audífonos inalámbricos", c: "Después del 15" },
              { n: "Bicicleta", c: "En 4 meses" },
            ].map((x) => (
              <div key={x.n} className={cn("rounded-[14px] p-3.5", x.on ? "bg-brand" : "bg-bg")}>
                <p className="font-medium leading-snug">{x.n}</p>
                <p className={cn("mt-1", !x.on && "text-muted")}>{x.c}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-5">
          <p className="text-[14px] font-bold">Comprados este año</p>
          <p className="figure mt-3 text-[40px]">4</p>
          <p className="text-[12.5px] text-muted">sin tocar el ahorro</p>
        </div>
      </div>
    </MarcoLibre>
  );
}

const OBJETIVO_AREA: Record<string, string> = {
  Finanzas: "Ahorrar el fondo de emergencia",
  Profesional: "Lanzar mi portafolio",
  Salud: "Correr una 10K",
  Personal: "Leer 12 libros",
  Aprendizaje: "Terminar el curso de inglés",
  Experiencias: "Viajar a Cartagena",
};

function ObjetivosEscritorio() {
  const total = Math.round(AREAS.reduce((s, x) => s + x.pct, 0) / AREAS.length);
  return (
    <MarcoLibre titulo="Objetivos 2027" subtitulo="Tu planificación anual por áreas de vida." nav="objetivos">
      <div className="grid grid-cols-[1fr_290px] items-start gap-5">
        <ul className="grid grid-cols-3 gap-3">
          {AREAS.map((a) => (
            <li key={a.a} className="card p-5">
              <p className="text-[13px] text-muted">{a.a}</p>
              <p className="mt-1 min-h-[44px] text-[16px] font-bold leading-snug">{OBJETIVO_AREA[a.a]}</p>
              <p className="figure mt-4 text-[40px]">{a.pct} %</p>
              <div className="mt-2">
                <Barra pct={a.pct} />
              </div>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3">
          <div className="card card-inverse p-5">
            <p className="text-[14px] font-bold">Cumplimiento del año</p>
            <p className="figure mt-4 text-[52px]">{total} %</p>
          </div>
          <Burbuja id="cima" nombre="Cima" momento="orgulloso">
            Experiencias va quedando atrás. Paso a paso.
          </Burbuja>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-[1fr_1fr_290px] gap-5">
        <div className="card p-5">
          <p className="text-[14px] font-bold">Próximos pasos</p>
          <ul className="mt-3 flex flex-col gap-2 text-[14px]">
            {["Correr 5 km el domingo", "Terminar la unidad 6 de inglés", "Subir 3 proyectos al portafolio"].map((t) => (
              <li key={t} className="flex items-center gap-2.5 rounded-[12px] bg-bg px-3 py-2.5">
                <span className="h-4 w-4 shrink-0 rounded-full ring-2 ring-line-strong" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="card col-span-2 flex items-center gap-5 p-5">
          <Personaje id="centavo" momento="aprobando" size={84} interactivo={false} />
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-bold">Viajar a Cartagena · con Centavo</p>
            <p className="mt-1 text-[13px] text-muted">El ahorro del viaje sale de tus finanzas: cada aporte mueve la meta.</p>
            <div className="mt-3">
              <Barra pct={40} />
            </div>
            <p className="num mt-1.5 text-[12.5px] text-muted">
              {formatCOP(1_200_000)} de {formatCOP(3_000_000)}
            </p>
          </div>
        </div>
      </div>
    </MarcoLibre>
  );
}
