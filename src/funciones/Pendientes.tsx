"use client";

/**
 * Secciones propias de /funciones/pendientes (entre «Así funciona» y las preguntas):
 * - Tres problemas con su solución, cada uno con su micro-animación (la nota que se pega, la mini lista
 *   que se tacha, el aviso de Tuerca y la nota que vuela al calendario).
 * - «Cuando crece, se mueve»: una nota pasa a Calendario, a un proyecto o a la wishlist.
 * - «Escríbelo como hablas»: la captura rápida con el parser real de la App (sin fecha → Pendiente).
 * Todo con los colores y piezas de la App. Sin JavaScript o con movimiento reducido se ve el estado final.
 */
import { useEffect, useRef } from "react";
import { CalendarDays, FolderKanban, Gift } from "lucide-react";
import type { AsistenteId } from "@/lib/asistentes/tipos";
import type { ColorNota, Pendiente } from "@/lib/pendientes/pendientes";
import { cn } from "@/utils/cn";
import { useBucle, pegar, volarHacia } from "~/motion/bucle";
import { useEnPantalla } from "~/motion/hooks";
import { TextoRevelado } from "~/motion/TextoRevelado";
import { Personaje, type PersonajeHandle } from "~/personajes/Personaje";
import { Dispositivo, useFormatoPagina } from "~/pantallas/formato";
import { ConCaptura } from "~/pantallas/Modulos";
import { AvisoTuercaVista, HOY_PENDIENTES, MenuNotaVista, NotaVista, NOTAS_DEMO, PantallaPendientes } from "~/pantallas/Pendientes";

const de = (id: string) => NOTAS_DEMO.find((n) => n.id === id)!;
const nueva = (id: string, texto: string, color: ColorNota, extra: Partial<Pendiente> = {}): Pendiente => ({
  id,
  texto,
  color,
  fijado: false,
  hecho: false,
  archivado: false,
  creadoEn: `${HOY_PENDIENTES}T15:00:00.000Z`,
  actualizadoEn: `${HOY_PENDIENTES}T15:00:00.000Z`,
  ...extra,
});

/** Escenario de cada micro-animación: el fondo de la App con las notas encima */
function Escenario({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("relative overflow-hidden rounded-[28px] bg-canvas p-5 ring-1 ring-line md:p-7", className)}>{children}</div>;
}

/* ═════════ 1. La nota que se pega ═════════ */

const FRASE_1 = "Llamar al técnico de la nevera";

function EscenaPegar() {
  const caja = useRef<HTMLDivElement>(null);
  const notaRef = useRef<HTMLDivElement>(null);
  // 0 espera · 1 escribe · 2 pega · 3 queda pegada
  const { paso, vuelta } = useBucle(caja, [700, 2300, 450, 3000]);
  const escribiendo = paso === 1;
  const pegada = paso === 3;
  const letras = useRef<HTMLSpanElement>(null);

  // Escribe letra por letra durante el paso 1 (directo al DOM: sin un render por letra)
  useEffect(() => {
    const el = letras.current;
    if (!el) return;
    if (paso === 2) el.textContent = FRASE_1;
    if (paso !== 1) return;
    let n = 0;
    el.textContent = "";
    const t = setInterval(() => {
      n++;
      el.textContent = FRASE_1.slice(0, n);
      if (n >= FRASE_1.length) clearInterval(t);
    }, 2000 / FRASE_1.length);
    return () => clearInterval(t);
  }, [paso, vuelta]);

  useEffect(() => {
    if (pegada && notaRef.current) pegar(notaRef.current);
  }, [pegada, vuelta]);

  return (
    <Escenario>
      <div ref={caja} aria-hidden>
        <div className="flex items-center gap-3 rounded-[24px] bg-bg p-2 pl-4">
          <span className="min-w-0 flex-1 truncate text-[15px] leading-[44px]">
            {escribiendo || paso === 2 ? (
              <>
                <span ref={letras} />
                <span className="cursor-texto ml-px inline-block h-4 w-[2px] translate-y-[2px] bg-fg" />
              </>
            ) : (
              <span className="text-dim">Agregar un pendiente…</span>
            )}
          </span>
          <span
            className={cn(
              "flex h-11 items-center rounded-full px-5 text-[14px] font-medium transition-colors",
              escribiendo || paso === 2 ? "bg-fg text-on-fg" : "bg-elev text-muted",
              paso === 2 && "boton-presionado",
            )}
          >
            Pegar nota
          </span>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-3">
          <li className="flex min-w-0 [&>*]:flex-1">
            {pegada ? (
              <div ref={notaRef} className="flex min-w-0 [&>article]:flex-1">
                <NotaVista nota={nueva("nueva-nevera", FRASE_1, "gris", { etiqueta: "Casa" })} />
              </div>
            ) : (
              <div className="min-h-[124px] rounded-[18px] border-[1.5px] border-dashed border-line-strong" />
            )}
          </li>
          <li className="flex min-w-0 [&>article]:flex-1">
            <NotaVista nota={de("soat")} />
          </li>
          <li className="hidden min-w-0 md:flex [&>article]:flex-1">
            <NotaVista nota={de("andres")} />
          </li>
        </ul>
      </div>
      <p className="sr-only">Escribes «{FRASE_1}», tocas «Pegar nota» y la nota queda pegada en el tablero.</p>
    </Escenario>
  );
}

/* ═════════ 2. La mini lista que se tacha ═════════ */

const MERCADO = ["Huevos", "Plátanos", "Café", "Arepas", "Queso"];

function EscenaLista() {
  const caja = useRef<HTMLDivElement>(null);
  // 0 nada tachado · 1–5 se tacha uno más · 6 queda todo tachado
  const { paso } = useBucle(caja, [1400, 850, 850, 850, 850, 850, 2600]);
  const tachados = Math.min(paso, MERCADO.length);
  const nota = { ...de("mercado"), checklist: MERCADO.map((texto, i) => ({ id: `m${i}`, texto, hecho: i < tachados })) };
  return (
    <Escenario className="grid place-items-center">
      <div ref={caja} aria-hidden className="w-full max-w-[300px]">
        <NotaVista nota={nota} className="[&_[data-texto-item]]:transition-opacity [&_[data-texto-item]]:duration-300" />
      </div>
      <p className="sr-only">La nota «Mercado del sábado» con su mini lista: huevos, plátanos, café, arepas y queso se tachan uno a uno.</p>
    </Escenario>
  );
}

/* ═════════ 3. El aviso de Tuerca y la nota al calendario ═════════ */

const SEMANA_CAL = [
  { l: "L", n: 30 },
  { l: "M", n: 1 },
  { l: "X", n: 2 },
  { l: "J", n: 3 },
  { l: "V", n: 4 },
  { l: "S", n: 5 },
  { l: "D", n: 6 },
];
const DIA_DESTINO = 5;

function EscenaAviso() {
  const caja = useRef<HTMLDivElement>(null);
  const notaRef = useRef<HTMLDivElement>(null);
  const destino = useRef<HTMLSpanElement>(null);
  // 0 la nota sola · 1 aparece el aviso · 2 «Ponerle fecha» · 3 vuela · 4 queda en el calendario
  const { paso, vuelta, quieto } = useBucle(caja, [1300, 2200, 900, 750, 3000]);

  useEffect(() => {
    const el = notaRef.current;
    if (!el) return;
    el.getAnimations().forEach((a) => a.cancel());
    if (paso === 3 && destino.current) volarHacia(el, destino.current, 700);
  }, [paso, vuelta]);

  const llego = paso === 4;
  return (
    <Escenario>
      <div ref={caja} aria-hidden className="grid gap-4">
        <div className="grid items-start gap-3 sm:grid-cols-[minmax(0,200px)_1fr]">
          <div ref={notaRef} className={cn("flex min-w-0 [&>article]:flex-1", llego && !quieto && "invisible")}>
            <NotaVista nota={de("llave")} />
          </div>
          <div
            className={cn(
              "transition-[opacity,transform] duration-500 ease-(--ease-os)",
              quieto || (paso >= 1 && paso <= 2) ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
            )}
          >
            <AvisoTuercaVista presionado={paso === 2} className="bg-bg" />
          </div>
        </div>
        <div className="rounded-[20px] bg-bg p-3">
          <p className="flex items-center gap-2 px-1 text-[13px] font-bold">
            <CalendarDays size={15} aria-hidden /> Calendario · semana del 30 de noviembre
          </p>
          <div className="mt-2 grid grid-cols-7 gap-1.5">
            {SEMANA_CAL.map((d) => {
              const aqui = d.n === DIA_DESTINO;
              return (
                <span
                  key={d.n}
                  ref={aqui ? destino : undefined}
                  className={cn(
                    "flex min-h-[64px] flex-col items-center gap-1 rounded-[14px] bg-card py-2 text-[11px] transition-colors duration-500",
                    aqui && llego && "bg-fg text-on-fg",
                  )}
                >
                  <span className={aqui && llego ? "text-on-fg/70" : "text-muted"}>{d.l}</span>
                  <span className="num text-[15px] font-semibold leading-none">{d.n}</span>
                  {aqui && llego ? <span className="animar-entrada mt-0.5 h-1.5 w-1.5 rounded-full bg-brand" /> : null}
                </span>
              );
            })}
          </div>
          <p className={cn("mt-2 px-1 text-[13px] transition-opacity duration-500", llego ? "opacity-100" : "opacity-0")}>
            <span className="font-medium">Sábado 5:</span> Arreglar la llave del baño
          </p>
        </div>
      </div>
      <p className="sr-only">
        La nota «Arreglar la llave del baño» lleva 34 días. Tuerca pregunta: ¿le ponemos fecha? Al tocar «Ponerle fecha», la nota pasa al calendario, el sábado
        5.
      </p>
    </Escenario>
  );
}

const PROBLEMAS = [
  {
    problema: "Se te olvida lo que no tiene fecha",
    solucion: "Lo escribes y queda pegado en el tablero, a la vista. Sin elegir día ni hora.",
    Escena: EscenaPegar,
  },
  {
    problema: "Una lista que crece y nadie revisa",
    solucion: "Cada nota puede tener su mini lista. Tachas un ítem, sigues con el otro y ves cuánto falta.",
    Escena: EscenaLista,
  },
  {
    problema: "Eso que lleva un mes ahí",
    solucion: "Cuando una nota lleva más de 30 días, Tuerca te avisa sin regañar. Le pones fecha en un toque y pasa al calendario.",
    Escena: EscenaAviso,
  },
];

function Problemas() {
  return (
    <section aria-labelledby="pendientes-problemas" className="bg-bg py-20 md:py-28">
      <div className="contenedor">
        <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Sin culpa</p>
        <h2 id="pendientes-problemas" className="mt-3 max-w-[22ch] text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
          Lo que no tiene fecha también tiene su lugar.
        </h2>
        <ol className="mt-14 flex flex-col gap-16 md:gap-24">
          {PROBLEMAS.map(({ problema, solucion, Escena }, i) => (
            <li key={problema} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
              <div className={cn(i % 2 && "md:order-2")}>
                <p className="num text-[14px] font-bold text-muted">0{i + 1}</p>
                <h3 className="mt-2 text-[clamp(24px,2.6vw,36px)] font-bold leading-[1.1] tracking-[-0.02em]">«{problema}»</h3>
                <p className="mt-4 max-w-[44ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-muted">{solucion}</p>
              </div>
              <Escena />
            </li>
          ))}
        </ol>
        <p className="mt-10 text-[13px] text-dim">Ejemplos con datos de muestra. En la App son tus propias notas.</p>
      </div>
    </section>
  );
}

/* ═════════ Cuando crece, se mueve ═════════ */

const DESTINOS: {
  personaje: AsistenteId;
  titulo: string;
  texto: string;
  Icono: typeof CalendarDays;
  opcion: number;
  nota: Pendiente;
  llega: string;
}[] = [
  {
    personaje: "tic",
    titulo: "Calendario",
    texto: "Le pones fecha y queda en tu agenda.",
    Icono: CalendarDays,
    opcion: 0,
    nota: de("odontologo"),
    llega: "Viernes 4 · Pedir cita con el odontólogo",
  },
  {
    personaje: "tuerca",
    titulo: "Proyecto",
    texto: "Queda como tarea, con la mini lista como subtareas.",
    Icono: FolderKanban,
    opcion: 1,
    nota: nueva("propuesta", "Preparar la propuesta de Monni", "verde", {
      etiqueta: "Trabajo",
      checklist: [
        { id: "p1", texto: "Revisar referencias", hecho: false },
        { id: "p2", texto: "Armar el presupuesto", hecho: false },
      ],
    }),
    llega: "Monni · tarea con 2 subtareas",
  },
  {
    personaje: "antojo",
    titulo: "Wishlist",
    texto: "Pasa a tus deseos, para ponerle precio y meta.",
    Icono: Gift,
    opcion: 2,
    nota: nueva("audifonos", "Unos audífonos inalámbricos", "gris-oscuro"),
    llega: "Audífonos inalámbricos · en tu wishlist",
  },
];

function SeMueve() {
  const caja = useRef<HTMLDivElement>(null);
  const notaRef = useRef<HTMLDivElement>(null);
  const tarjetas = useRef<(HTMLLIElement | null)[]>([]);
  const pjs = useRef<(PersonajeHandle | null)[]>([]);
  // Por cada destino: 0 la nota · 1 el menú «⋮» con la opción · 2 vuela · 3 llegó
  const { paso, vuelta, quieto } = useBucle(caja, [900, 1500, 700, 1800, 900, 1500, 700, 1800, 900, 1500, 700, 2200]);
  const destino = Math.floor(paso / 4);
  const fase = paso % 4;
  const d = DESTINOS[destino];

  useEffect(() => {
    const el = notaRef.current;
    if (!el) return;
    el.getAnimations().forEach((a) => a.cancel());
    const t = tarjetas.current[destino];
    if (fase === 2 && t) volarHacia(el, t, 650);
    if (fase === 3) pjs.current[destino]?.saltar(18);
  }, [fase, destino, vuelta]);

  return (
    <section aria-labelledby="pendientes-se-mueve" className="seccion-verde py-20 md:py-28">
      <div className="contenedor">
        <TextoRevelado como="h2" lineas={["Cuando crece,", "se mueve."]} className="titular mx-auto text-center text-[clamp(44px,7vw,112px)]" />
        <p id="pendientes-se-mueve" className="mx-auto mt-6 max-w-[48ch] text-center text-[clamp(17px,1.6vw,21px)] leading-relaxed text-muted">
          Un pendiente no tiene que quedarse en pendiente. Desde el «⋮» lo pasas a donde le toca, y la nota se archiva sola.
        </p>
        <div ref={caja} className="mt-12 grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-10">
          <Escenario className="min-h-[420px] bg-bg ring-0">
            <div aria-hidden className="relative mx-auto max-w-[320px]">
              <div ref={notaRef} key={destino} className={cn("flex min-w-0 [&>article]:flex-1", fase === 3 && !quieto && "invisible")}>
                <NotaVista nota={d.nota} menu={fase === 1 ? <span /> : undefined} />
              </div>
              <div
                className={cn(
                  "absolute right-0 top-11 z-10 w-[230px] rounded-[24px] border border-line bg-bg p-2 shadow-[var(--sombra-suave)] transition-[opacity,transform] duration-300 ease-(--ease-os)",
                  fase === 1 ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
                )}
              >
                <MenuNotaVista resaltar={d.opcion} />
              </div>
            </div>
            {fase >= 2 && !quieto ? (
              <p aria-hidden className="animar-entrada absolute inset-x-0 top-1/2 text-center text-[15px] text-muted">
                La nota se archivó sola.
              </p>
            ) : null}
            <p className="sr-only">Las notas se pasan desde el menú «⋮»: al calendario, a un proyecto o a la wishlist.</p>
          </Escenario>
          <ul className="grid gap-3">
            {DESTINOS.map((x, i) => {
              const llego = quieto || i < destino || (i === destino && fase === 3);
              return (
                <li
                  key={x.titulo}
                  ref={(r) => {
                    tarjetas.current[i] = r;
                  }}
                  className={cn(
                    "card flex items-center gap-4 p-4 transition-colors duration-500 md:p-5",
                    i === destino && fase >= 2 && !quieto && "bg-fg text-on-fg",
                  )}
                >
                  <span className="shrink-0">
                    <Personaje
                      ref={(r) => {
                        pjs.current[i] = r;
                      }}
                      id={x.personaje}
                      momento={i === destino && fase === 3 ? "celebrando" : "feliz"}
                      size={68}
                      interactivo={false}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-[18px] font-bold">
                      <x.Icono size={18} aria-hidden /> {x.titulo}
                    </span>
                    <span className="mt-0.5 block text-[14.5px] leading-snug opacity-75">{x.texto}</span>
                    <span
                      className={cn(
                        "mt-2 inline-flex rounded-full px-3 py-1 text-[13px] font-medium transition-[opacity,transform] duration-500 ease-(--ease-os)",
                        i === destino && fase >= 2 && !quieto ? "bg-brand text-fg" : "bg-bg text-fg",
                        llego ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                      )}
                    >
                      {x.llega}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ═════════ Escríbelo como hablas ═════════ */

const FRASES = ["llamar al técnico de la nevera", "llamar al técnico el jueves"];

function EscribeComoHablas() {
  const caja = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(caja, "0px");
  const escritorio = useFormatoPagina()?.formato === "escritorio";
  return (
    <section aria-labelledby="pendientes-escribe" className="bg-fg py-20 text-on-fg md:py-28">
      <div className={cn("contenedor grid items-center gap-12 lg:gap-16", !escritorio && "lg:grid-cols-[1fr_auto]")}>
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-brand">Captura rápida</p>
          <TextoRevelado como="h2" lineas={["Escríbelo", "como hablas."]} className="titular mt-4 text-[clamp(44px,7vw,112px)]" />
          <p id="pendientes-escribe" className="mt-6 max-w-[42ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-on-fg/70">
            No tienes que decidir dónde va. La App lee la frase: si no tiene fecha, es un pendiente; si la tiene, va al calendario.
          </p>
          <dl className="mt-8 grid max-w-[520px] gap-3">
            <div className="rounded-[24px] bg-on-fg/10 p-5">
              <dt className="text-[17px] font-medium">«llamar al técnico de la nevera»</dt>
              <dd className="mt-2 flex flex-wrap items-center gap-2 text-[14px] text-on-fg/70">
                Sin fecha <span aria-hidden>→</span>
                <span className="rounded-full bg-brand px-3 py-1 font-medium text-fg">Pendiente</span>
              </dd>
            </div>
            <div className="rounded-[24px] bg-on-fg/10 p-5">
              <dt className="text-[17px] font-medium">«llamar al técnico el jueves»</dt>
              <dd className="mt-2 flex flex-wrap items-center gap-2 text-[14px] text-on-fg/70">
                El jueves <span aria-hidden>→</span>
                <span className="rounded-full bg-on-fg px-3 py-1 font-medium text-fg">Tarea en el calendario</span>
              </dd>
            </div>
          </dl>
        </div>
        <div
          ref={caja}
          className={cn(
            "mx-auto w-full text-fg",
            escritorio ? "max-w-[1000px]" : "max-w-[min(400px,calc((100dvh-96px)*0.48))] lg:w-[min(400px,calc((100dvh-96px)*0.48))] lg:max-w-none",
          )}
        >
          <Dispositivo etiqueta="La captura rápida interpreta «llamar al técnico de la nevera» como un pendiente y «llamar al técnico el jueves» como una tarea con fecha">
            <ConCaptura frases={FRASES} activa={visible}>
              <PantallaPendientes aviso={false} />
            </ConCaptura>
          </Dispositivo>
        </div>
      </div>
    </section>
  );
}

export function SeccionesPendientes() {
  return (
    <>
      <Problemas />
      <SeMueve />
      <EscribeComoHablas />
    </>
  );
}
