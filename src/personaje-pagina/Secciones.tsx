"use client";

/**
 * Secciones de la página de personaje: celular/computador, galería de momentos, cómo crece,
 * navegación anterior/siguiente y CTA.
 */
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { MOMENTO_LABEL, type AsistenteId, type Momento } from "@/lib/asistentes/tipos";
import { CRECIMIENTO_LABEL, ETAPAS_CRECIMIENTO, crecimientoDeVinculo } from "@/lib/asistentes/crecimiento";
import { Segmented } from "@/components/ui/misc";
import { cn } from "@/utils/cn";
import { Iphone } from "~/dispositivos/Iphone";
import { Macbook } from "~/dispositivos/Macbook";
import { useEnPantalla } from "~/motion/hooks";
import { useMotion } from "~/motion/MotionProvider";
import { Personaje, type PersonajeHandle } from "~/personajes/Personaje";
import { FICHAS, type Ficha } from "~/personajes/fichas";
import { EnlacePersonaje } from "~/personajes/Transicion";
import { useCaptura } from "~/pantallas/captura";
import { FinanzasCelular, FinanzasEscritorio } from "~/pantallas/Finanzas";
import { etiquetaCaptura } from "~/pantallas/DemoCaptura";
import { BotonEnlace, urlApp } from "~/ui";

/* ═════════ Así se ve en tu celular y en tu computador ═════════ */

export function EnTusDispositivos({ ficha }: { ficha: Ficha }) {
  const [disp, setDisp] = useState<"celular" | "escritorio">("celular");
  const caja = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(caja, "0px");
  const { reducido } = useMotion();
  const c = useCaptura({ frases: ["Almuerzo 25 mil nequi", "Me pagaron 3,2 millones"], activo: visible, reducido, libreAlFinal: true });

  return (
    <section aria-labelledby="dispositivos-titulo" className="seccion-verde overflow-hidden py-20 md:py-28">
      <div className="contenedor">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="dispositivos-titulo" className="max-w-[16ch] text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
            Así se ve en tu celular y en tu computador.
          </h2>
          <Segmented
            label="Ver en"
            size="md"
            value={disp}
            onChange={setDisp}
            options={[
              { value: "celular", label: "Celular" },
              { value: "escritorio", label: "Escritorio" },
            ]}
          />
        </div>
        <div ref={caja} className="relative mt-12 grid place-items-center">
          {/* Los dos están montados (mismo estado): cambia cuál se ve, con giro y escala */}
          <div
            aria-hidden={disp !== "celular"}
            inert={disp !== "celular"}
            className={cn(
              "col-start-1 row-start-1 w-full max-w-[340px] transition-[opacity,transform] duration-700 ease-(--ease-os)",
              disp === "celular" ? "scale-100 opacity-100" : "pointer-events-none scale-75 rotate-[-8deg] opacity-0",
            )}
          >
            <Iphone etiqueta={etiquetaCaptura("celular", c)} interactivo={disp === "celular"}>
              <FinanzasCelular c={c} />
            </Iphone>
          </div>
          <div
            aria-hidden={disp !== "escritorio"}
            inert={disp !== "escritorio"}
            className={cn(
              "col-start-1 row-start-1 w-full max-w-[1000px] transition-[opacity,transform] duration-700 ease-(--ease-os)",
              disp === "escritorio" ? "scale-100 opacity-100" : "pointer-events-none scale-50 opacity-0",
            )}
          >
            <Macbook etiqueta={etiquetaCaptura("escritorio", c)} interactivo={disp === "escritorio"}>
              <FinanzasEscritorio c={c} />
            </Macbook>
          </div>
        </div>
        <p className="mt-8 text-center text-[15px] text-muted">
          Es la misma App de {ficha.area.toLowerCase()}: lo que anotas en uno aparece en el otro.
        </p>
      </div>
    </section>
  );
}

/* ═════════ Galería de momentos ═════════ */

const MOMENTOS_GALERIA: Momento[] = [
  "feliz",
  "celebrando",
  "euforico",
  "enamorado",
  "orgulloso",
  "aprobando",
  "sorprendido",
  "pensativo",
  "preocupado",
  "triste",
  "dormido",
  "trabajando",
];

/** Artículo según el sustantivo del animal ("una tortuga", "un castor") */
const articuloAnimal = (animal: string) => (/^(tortuga|cabra)/i.test(animal) ? "Una" : "Un");

/**
 * Galería de momentos en carrusel: un momento grande al centro (animado) y los vecinos más pequeños y
 * tenues a los lados. Flechas, puntos, deslizar con el dedo, teclado (← →) y clic en un vecino.
 * Con movimiento reducido cambia sin transición.
 */
export function Galeria({ ficha }: { ficha: Ficha }) {
  const total = MOMENTOS_GALERIA.length;
  const [actual, setActual] = useState(0);
  const pj = useRef<PersonajeHandle>(null);
  const arrastre = useRef<{ x: number; id: number } | null>(null);
  const { reducido } = useMotion();

  const ir = (i: number) => {
    setActual(((i % total) + total) % total);
    requestAnimationFrame(() => pj.current?.saltar(22));
  };
  // Distancia circular al actual (−6…6): los extremos dan la vuelta
  const offset = (i: number) => {
    let d = i - actual;
    if (d > total / 2) d -= total;
    if (d < -total / 2) d += total;
    return d;
  };

  return (
    <section aria-labelledby="galeria-titulo" className="overflow-hidden bg-bg py-20 md:py-28">
      <div className="contenedor">
        <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Galería de momentos</p>
        <h2 id="galeria-titulo" className="mt-3 text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
          {articuloAnimal(ficha.animal)} {ficha.animal.toLowerCase()} con muchas caras.
        </h2>
        <p className="mt-4 max-w-[52ch] text-[17px] text-muted">En la App cambia de momento según lo que pase en {ficha.area}. Pasa de uno a otro.</p>

        <div
          role="region"
          aria-roledescription="carrusel"
          aria-label={`Momentos de ${ficha.nombre}`}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") ir(actual + 1);
            if (e.key === "ArrowLeft") ir(actual - 1);
          }}
          onPointerDown={(e) => (arrastre.current = { x: e.clientX, id: e.pointerId })}
          onPointerUp={(e) => {
            const a = arrastre.current;
            arrastre.current = null;
            if (!a || a.id !== e.pointerId) return;
            const dx = e.clientX - a.x;
            if (Math.abs(dx) > 40) ir(actual + (dx < 0 ? 1 : -1));
          }}
          className="focus-ring relative mt-10 h-[340px] touch-pan-y select-none rounded-[32px] md:h-[420px]"
        >
          {MOMENTOS_GALERIA.map((m, i) => {
            const d = offset(i);
            const visible = Math.abs(d) <= 2;
            const centro = d === 0;
            return (
              <button
                key={m}
                type="button"
                tabIndex={-1}
                // Los vecinos visibles se pueden tocar para ir a ellos; los demás quedan fuera del árbol accesible
                aria-hidden={!visible || undefined}
                inert={!visible}
                aria-label={centro ? undefined : `Ver momento: ${MOMENTO_LABEL[m]}`}
                onClick={() => !centro && ir(i)}
                className={cn(
                  "absolute left-1/2 top-1/2 flex w-[min(62vw,300px)] flex-col items-center rounded-[32px] pb-6 pt-8",
                  !reducido && "transition-[transform,opacity] duration-500 ease-(--ease-os)",
                  centro ? "z-10 cursor-default bg-card" : "cursor-pointer",
                  !visible && "pointer-events-none",
                )}
                style={{
                  transform: `translate(-50%, -50%) translateX(${d * 78}%) scale(${centro ? 1 : Math.abs(d) === 1 ? 0.62 : 0.42})`,
                  opacity: !visible ? 0 : centro ? 1 : Math.abs(d) === 1 ? 0.55 : 0.25,
                }}
              >
                <Personaje ref={centro ? pj : undefined} id={ficha.id} momento={m} size={210} quieto={!centro} interactivo={centro} />
                <span className={cn("mt-3 text-[20px] font-bold tracking-[-0.02em]", !centro && "invisible")}>{MOMENTO_LABEL[m]}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button type="button" onClick={() => ir(actual - 1)} aria-label="Momento anterior" className="focus-ring grid h-12 w-12 place-items-center rounded-full bg-card hover:bg-elev">
            <ArrowLeft size={20} aria-hidden />
          </button>
          <div className="flex" role="group" aria-label="Elegir momento">
            {MOMENTOS_GALERIA.map((m, i) => (
              <button
                key={m}
                type="button"
                onClick={() => ir(i)}
                aria-label={MOMENTO_LABEL[m]}
                aria-current={i === actual ? "true" : undefined}
                className="focus-ring grid h-6 min-w-6 place-items-center rounded-full"
              >
                <span className={cn("h-2.5 rounded-full transition-[width,background-color] duration-300", i === actual ? "w-7 bg-fg" : "w-2.5 bg-line-strong")} />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => ir(actual + 1)} aria-label="Momento siguiente" className="focus-ring grid h-12 w-12 place-items-center rounded-full bg-card hover:bg-elev">
            <ArrowRight size={20} aria-hidden />
          </button>
        </div>
        <p aria-live="polite" className="sr-only">
          {ficha.nombre}, {MOMENTO_LABEL[MOMENTOS_GALERIA[actual]].toLowerCase()}. {actual + 1} de {total}.
        </p>
      </div>
    </section>
  );
}

/* ═════════ Cómo crece ═════════ */

export function ComoCrece({ ficha }: { ficha: Ficha }) {
  const [vinculo, setVinculo] = useState(1);
  const etapa = crecimientoDeVinculo(vinculo);
  const rey = etapa === "rey";

  return (
    <section aria-labelledby="crece-titulo" className="seccion-verde py-20 md:py-28">
      <div className="contenedor grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Cómo crece</p>
          <h2 id="crece-titulo" className="mt-3 text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
            Mientras más {ficha.id === "cima" ? "la" : "lo"} usas, más crece.
          </h2>
          <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-muted">
            Tu vínculo con {ficha.nombre} va del 1 al 10. Cada etapa le cambia algo. La última es una sorpresa.
          </p>

          <div className="mt-10">
            <label htmlFor="vinculo" className="flex items-baseline justify-between text-[15px] font-bold">
              Vínculo con {ficha.nombre}
              <span className="figure text-[44px]">{vinculo}</span>
            </label>
            <input
              id="vinculo"
              type="range"
              min={1}
              max={10}
              step={1}
              value={vinculo}
              onChange={(e) => setVinculo(Number(e.target.value))}
              aria-valuetext={`Vínculo ${vinculo}: ${rey ? "etapa sorpresa" : `etapa ${CRECIMIENTO_LABEL[etapa]}`}`}
              className="focus-ring mt-3 h-3 w-full cursor-pointer accent-[var(--color-fg)]"
            />
            <ol className="mt-4 grid grid-cols-4 gap-2 text-center text-[13px]">
              {ETAPAS_CRECIMIENTO.map((e) => (
                <li key={e} className={cn("rounded-full px-2 py-1.5 transition-colors", e === etapa ? "bg-fg font-bold text-on-fg" : "bg-fg/10")}>
                  {e === "rey" ? "???" : CRECIMIENTO_LABEL[e]}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[380px]" aria-live="polite">
          {rey ? (
            <div className="relative">
              <div className="opacity-90 [filter:brightness(0)]">
                <Personaje key="rey" id={ficha.id} momento="rey-trono" crecimiento="rey" fluido interactivo={false} entrada="pop" />
              </div>
              <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-bg">
                  <Lock size={22} aria-hidden />
                </span>
                <span className="rounded-full bg-bg px-4 py-2 text-[14px] font-bold">Llega al vínculo 10</span>
              </span>
            </div>
          ) : (
            <Personaje
              key={etapa}
              id={ficha.id}
              momento="feliz"
              crecimiento={etapa}
              fluido
              entrada="pop"
              etiqueta={`${ficha.nombre} en la etapa ${CRECIMIENTO_LABEL[etapa]}`}
            />
          )}
        </div>
      </div>
    </section>
  );
}

/* ═════════ Anterior / siguiente y CTA ═════════ */

const ORDEN: AsistenteId[] = ["centavo", "brote", "tuerca", "tic", "cima", "antojo"];

export function NavPersonajes({ ficha }: { ficha: Ficha }) {
  const i = ORDEN.indexOf(ficha.id);
  const anterior = FICHAS[ORDEN[(i + ORDEN.length - 1) % ORDEN.length]];
  const siguiente = FICHAS[ORDEN[(i + 1) % ORDEN.length]];
  return (
    <nav aria-label="Otros personajes" className="grid md:grid-cols-2">
      {[
        { f: anterior, etiqueta: "Anterior", Icono: ArrowLeft },
        { f: siguiente, etiqueta: "Siguiente", Icono: ArrowRight },
      ].map(({ f, etiqueta, Icono }) => (
        <EnlacePersonaje
          key={etiqueta}
          id={f.id}
          className={cn("group relative flex min-h-[220px] items-end overflow-hidden p-8 md:min-h-[300px]", f.tinta === "on-fg" ? "text-on-fg" : "text-fg")}
          style={{ background: f.fondo }}
        >
          <span className="relative z-10">
            <span className="flex items-center gap-2 text-[14px] font-medium opacity-75">
              {etiqueta === "Anterior" ? <Icono size={16} aria-hidden /> : null}
              {etiqueta}
              {etiqueta === "Siguiente" ? <Icono size={16} aria-hidden /> : null}
            </span>
            <span className="titular mt-2 block text-[clamp(48px,7vw,96px)]">{f.nombre}</span>
            <span className="text-[15px] opacity-75">
              {f.animal} · {f.area}
            </span>
          </span>
          <span
            data-ancla-personaje
            className="absolute bottom-0 right-[6%] w-[34%] max-w-[230px] transition-transform duration-500 ease-(--ease-os) group-hover:-translate-y-3"
          >
            <Personaje id={f.id} momento="asomado" fluido interactivo={false} />
          </span>
        </EnlacePersonaje>
      ))}
    </nav>
  );
}

export function CtaPersonaje({ ficha }: { ficha: Ficha }) {
  return (
    <section aria-labelledby="cta-personaje" className="bg-fg py-20 text-on-fg md:py-28">
      <div className="contenedor flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex flex-col items-center gap-6 md:flex-row">
          <Personaje id={ficha.id} momento="saludo" size={150} />
          <h2 id="cta-personaje" className="titular text-[clamp(40px,5.6vw,84px)]">
            Conoce a {ficha.nombre}
            <br />
            en la App.
          </h2>
        </div>
        <BotonEnlace href={urlApp(ficha.rutaApp)} tamano="lg" className="bg-brand text-fg hover:bg-brand/85">
          Conoce a {ficha.nombre} en la App <ArrowUpRight size={18} aria-hidden />
        </BotonEnlace>
      </div>
    </section>
  );
}
