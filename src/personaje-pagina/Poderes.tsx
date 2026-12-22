"use client";

/**
 * Personalidad y "Sus poderes". Los poderes van en una sección fijada: a la izquierda la lista (el poder
 * activo cambia con el scroll y el personaje reacciona con su momento), a la derecha el iPhone muestra
 * la pantalla real de ese poder. Sin JavaScript o con movimiento reducido: cada poder con su celular,
 * uno debajo del otro.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { useMontado, useEnPantalla } from "~/motion/hooks";
import { useMotion } from "~/motion/MotionProvider";
import { useGsap } from "~/motion/useGsap";
import { Personaje, type PersonajeHandle } from "~/personajes/Personaje";
import type { Ficha, Poder } from "~/personajes/fichas";
import { useCaptura } from "~/pantallas/captura";
import { FinanzasCelular, FinanzasEscritorio } from "~/pantallas/Finanzas";
import { Dispositivo, useFormatoPagina, useFormatoPantalla } from "~/pantallas/formato";
import { PantallaEnQueSeVa, PantallaMetaAhorro, PantallaPregunta, PantallaPresupuestos } from "~/pantallas/Centavo";
import * as M from "~/pantallas/Modulos";
import { PantallaPendientes } from "~/pantallas/Pendientes";
import { PantallaLectura } from "~/pantallas/Lectura";

export function Personalidad({ ficha }: { ficha: Ficha }) {
  return (
    <section aria-labelledby="personalidad-titulo" className="py-20 md:py-28">
      <div className="contenedor grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-start">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Personalidad</p>
          <h2 id="personalidad-titulo" className="mt-3 text-[clamp(30px,4vw,52px)] font-bold leading-[1.05] tracking-[-0.03em]">
            Así es {ficha.nombre}.
          </h2>
        </div>
        <div>
          <p className="text-[clamp(19px,1.8vw,24px)] leading-relaxed">{ficha.personalidad}</p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="card p-5">
              <dt className="text-[13px] text-muted">Rasgos</dt>
              <dd className="mt-3 flex flex-wrap gap-1.5">
                {ficha.rasgos.map((r) => (
                  <span key={r} className="rounded-full bg-bg px-3 py-1.5 text-[14px]">
                    {r}
                  </span>
                ))}
              </dd>
            </div>
            <div className="card p-5">
              <dt className="text-[13px] text-muted">Vigila</dt>
              <dd className="mt-3 flex flex-wrap gap-1.5">
                {ficha.observa?.map((r) => (
                  <span key={r} className="rounded-full bg-bg px-3 py-1.5 text-[14px]">
                    {r}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

function PantallaCaptura({ activa }: { activa: boolean }) {
  const caja = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(caja, "0px");
  const { reducido } = useMotion();
  const formato = useFormatoPantalla();
  const c = useCaptura({ frases: ["Almuerzo 25 mil nequi", "Taxi 18 mil"], activo: activa && visible, reducido, libreAlFinal: false });
  return (
    <div ref={caja} className="h-full">
      {formato === "escritorio" ? <FinanzasEscritorio c={c} /> : <FinanzasCelular c={c} />}
    </div>
  );
}

export function PantallaDe({ poder, activa }: { poder: Poder; activa: boolean }): ReactNode {
  switch (poder.pantalla) {
    case "captura":
      return <PantallaCaptura activa={activa} />;
    case "presupuestos":
      return <PantallaPresupuestos />;
    case "pregunta":
      return <PantallaPregunta />;
    case "en-que-se-va":
      return <PantallaEnQueSeVa />;
    case "meta-ahorro":
      return <PantallaMetaAhorro />;
    case "habitos":
      return <M.PantallaHabitos />;
    case "racha":
      return <M.PantallaRacha />;
    case "entreno":
      return <M.PantallaEntreno />;
    case "alimentacion":
      return <M.PantallaAlimentacion />;
    case "lectura":
      return <PantallaLectura />;
    case "proyecto":
      return <M.PantallaProyecto />;
    case "enfoque":
      return <M.PantallaEnfoque />;
    case "dinero-proyecto":
      return <M.PantallaDineroProyecto />;
    case "nota-voz":
      return <M.PantallaNotaVoz />;
    case "captura-evento":
      return <M.PantallaCapturaEvento activa={activa} />;
    case "calendario":
      return <M.PantallaCalendario />;
    case "reunion":
      return <M.PantallaReunion />;
    case "dia-lleno":
      return <M.PantallaDiaLleno />;
    case "objetivos":
      return <M.PantallaObjetivos />;
    case "objetivo-compra":
      return <M.PantallaObjetivoCompra />;
    case "cumplimiento":
      return <M.PantallaCumplimiento />;
    case "conexion-cima":
      return <M.PantallaConexionCima />;
    case "captura-deseo":
      return <M.PantallaCapturaDeseo activa={activa} />;
    case "enlace":
      return <M.PantallaEnlace />;
    case "precio-al-dia":
      return <M.PantallaPreciosAlDia />;
    case "deseo-meta":
      return <M.PantallaDeseoMeta />;
    case "cuando-comprar":
      return <M.PantallaCuandoComprar />;
    case "bienvenida":
      return <M.PantallaBienvenida />;
    case "elegir-asistente":
      return <M.PantallaElegirAsistente />;
    case "progreso":
      return <M.PantallaProgreso />;
    case "pendientes":
      return <PantallaPendientes aviso={false} />;
    case "nota-menu":
      return <PantallaPendientes menu="nevera" aviso={false} />;
    case "aviso-tuerca":
      return <PantallaPendientes />;
  }
}

/**
 * Sección fijada de pasos con su pantalla. La usan las páginas de personaje ("Sus poderes") y las de
 * funciones ("Así funciona", con el selector Celular / Escritorio de la página).
 */
export function Poderes({
  ficha,
  pasos,
  antetitulo = "Sus poderes",
  titulo: tituloTexto,
}: {
  ficha: Ficha;
  pasos?: Poder[];
  antetitulo?: string;
  titulo?: string;
}) {
  const poderes = pasos ?? ficha.poderes ?? [];
  const escritorio = useFormatoPagina()?.formato === "escritorio";
  const raiz = useRef<HTMLElement>(null);
  const pj = useRef<PersonajeHandle>(null);
  const [activo, setActivo] = useState(0);
  const montado = useMontado();
  const { reducido } = useMotion();
  const conPin = montado && !reducido;

  useGsap(
    raiz,
    (gsap, ScrollTrigger, el) => {
      if (!conPin) return;
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (s) => setActivo(Math.min(poderes.length - 1, Math.floor(s.progress * poderes.length * 0.999))),
      });
      ScrollTrigger.refresh();
      return () => st.kill();
    },
    [conPin, poderes.length],
  );

  // El personaje brinca cada vez que cambia el poder
  useEffect(() => {
    pj.current?.saltar(20);
  }, [activo]);

  const ir = (i: number) => {
    const el = raiz.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const recorrido = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (recorrido * (i + 0.5)) / poderes.length, behavior: reducido ? "auto" : "smooth" });
  };

  const titulo = (
    <div>
      <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">{antetitulo}</p>
      <h2 id="poderes-titulo" className="mt-3 text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
        {tituloTexto ?? `Lo que ${ficha.nombre} hace por ti.`}
      </h2>
    </div>
  );

  if (!conPin) {
    return (
      <section aria-labelledby="poderes-titulo" className="bg-bg py-20 md:py-28">
        <div className="contenedor">
          {titulo}
          <ol className="mt-12 flex flex-col gap-16">
            {poderes.map((p, i) => (
              <li key={p.id} className={cn("grid items-center gap-8", escritorio ? "lg:grid-cols-[1fr_minmax(0,1.4fr)]" : "md:grid-cols-[1fr_minmax(0,320px)]")}>
                <div>
                  <p className="num text-[14px] font-bold text-muted">0{i + 1}</p>
                  <h3 className="mt-2 text-[clamp(24px,2.6vw,34px)] font-bold tracking-[-0.02em]">{p.titulo}</h3>
                  <p className="mt-3 max-w-[46ch] text-[17px] leading-relaxed text-muted">{p.texto}</p>
                </div>
                <Dispositivo etiqueta={`${escritorio ? "En el computador" : "En el celular"}: ${p.titulo}`} className="mx-auto w-full">
                  <PantallaDe poder={p} activa={i === 0} />
                </Dispositivo>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section ref={raiz} aria-labelledby="poderes-titulo" className="relative bg-bg" style={{ height: `${poderes.length * 90 + 40}vh` }}>
      <div className="sticky top-0 flex h-dvh items-center overflow-hidden">
        <div className={cn("contenedor grid w-full items-center gap-6 pt-14 md:gap-12", escritorio ? "lg:grid-cols-[minmax(0,0.75fr)_auto]" : "md:grid-cols-[1fr_auto]")}>
          <div>
            {titulo}
            <p className="num mt-4 text-[13px] font-bold text-muted md:hidden" aria-hidden>
              {activo + 1}/{poderes.length}
            </p>
            <ol className="mt-2 flex flex-col gap-1 md:mt-10">
              {poderes.map((p, i) => (
                // En celular solo se ve el poder activo (no cabe la lista completa junto al iPhone)
                <li key={p.id} className={i === activo ? "" : "hidden md:block"}>
                  <button
                    type="button"
                    onClick={() => ir(i)}
                    aria-current={i === activo ? "step" : undefined}
                    className={cn(
                      "focus-ring w-full rounded-[20px] px-4 py-3 text-left transition-colors duration-300",
                      i === activo ? "bg-card" : "hover:bg-card/60",
                    )}
                  >
                    <span className={cn("block text-[clamp(17px,1.7vw,22px)] font-bold tracking-[-0.02em] transition-colors", i === activo ? "text-fg" : "text-muted")}>
                      {p.titulo}
                    </span>
                    <span
                      className={cn(
                        "grid transition-[grid-template-rows] duration-500 ease-(--ease-os)",
                        i === activo ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}
                    >
                      <span className="overflow-hidden">
                        <span className="block max-w-[46ch] pt-1.5 text-[15px] leading-relaxed text-muted">{p.texto}</span>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div
            className={cn(
              "relative mx-auto",
              escritorio
                ? "w-[min(88vw,calc((100dvh-340px)*1.6))] lg:w-[min(56vw,calc((100dvh-150px)*1.6))]"
                : "w-[min(56vw,calc((100dvh-330px)*0.48))] md:w-[min(30vw,calc((100dvh-140px)*0.48))]",
            )}
          >
            <Dispositivo etiqueta={`${escritorio ? "En el computador" : "En el celular"}: ${poderes[activo]?.titulo}`}>
              {poderes.map((p, i) => (
                <div
                  key={p.id}
                  aria-hidden={i !== activo}
                  inert={i !== activo}
                  className={cn("absolute inset-0 transition-[opacity,transform] duration-500 ease-(--ease-os)", i === activo ? "opacity-100" : "translate-y-6 opacity-0")}
                >
                  <PantallaDe poder={p} activa={i === activo} />
                </div>
              ))}
            </Dispositivo>
            {/* El personaje acompaña desde el borde del celular con el momento de cada poder */}
            <div
              className={cn(
                "pointer-events-none absolute z-10",
                escritorio ? "-left-[8%] bottom-[2%] w-[22%] lg:-left-[16%] lg:w-[30%]" : "-left-[42%] bottom-[2%] w-[58%] md:-left-[66%] md:w-[80%]",
              )}
            >
              <Personaje ref={pj} id={ficha.id} momento={poderes[activo]?.momento ?? "feliz"} fluido interactivo={false} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
