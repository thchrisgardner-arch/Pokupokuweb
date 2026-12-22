"use client";

/**
 * Página de una función (módulo): hero con su personaje y el beneficio, el flujo en una sección fijada
 * (celular o escritorio, según el selector), conexiones con otros módulos, mini preguntas y CTA.
 */
import Link from "next/link";
import { Suspense, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Personaje } from "~/personajes/Personaje";
import { FICHAS } from "~/personajes/fichas";
import { cn } from "@/utils/cn";
import { EnlacePersonaje } from "~/personajes/Transicion";
import { Poderes } from "~/personaje-pagina/Poderes";
import { FormatoProvider, SelectorFormato } from "~/pantallas/formato";
import { Preguntas } from "~/inicio/Preguntas";
import { BotonEnlace, urlApp } from "~/ui";
import { TextoRevelado } from "~/motion/TextoRevelado";
import { useGsap } from "~/motion/useGsap";
import { CURVA, DURACION, SQUASH } from "~/motion/tokens";
import { DispositivoDoble } from "~/dispositivos/DispositivoDoble";
import { PendientesCelular, PendientesEscritorio } from "~/pantallas/Pendientes";
import { FUNCION_POR_SLUG, FUNCIONES_PAGINAS, type Funcion } from "./datos";
import { SeccionesPendientes } from "./Pendientes";
import { BloqueEntreno } from "./Entreno";
import { GaleriaEntreno } from "./GaleriaEntreno";
import { PersonajeEntreno } from "./PersonajeEntreno";
import { GraficasFinanzas } from "./GraficasFinanzas";
import { HerramientasFinanzas } from "./HerramientasFinanzas";

const conEspacioFijo = (t: string) => t.replace(/(\d) %/g, "$1 %");

/** Pendientes estrena el hero con el iPhone y el MacBook: su función todavía no tiene personaje propio */
function DispositivosPendientes() {
  return (
    <div className="relative mx-auto w-full max-w-[640px] pt-[10%]">
      <DispositivoDoble
        etiquetaCelular="En el celular: Pendientes, notas sin fecha en 4 colores y el aviso de Tuerca"
        etiquetaEscritorio="En el computador: Pendientes, el tablero de notas con etiquetas y el aviso de Tuerca"
        celular={<PendientesCelular aviso={false} />}
        escritorio={<PendientesEscritorio />}
        adornosEscritorio={
          <div className="pointer-events-none absolute -top-[20%] left-[1%] w-[15%]">
            <Personaje id="tuerca" momento="senalando" fluido entrada="caer" etiqueta="Tuerca, el personaje de los pendientes" />
          </div>
        }
      />
    </div>
  );
}

function HeroFuncion({ f }: { f: Funcion }) {
  const ficha = FICHAS[f.personaje];
  const conDispositivos = f.slug === "pendientes";
  return (
    <section aria-labelledby="funcion-titulo" className="seccion-verde overflow-hidden pb-16 pt-[110px] md:pb-24 md:pt-[140px]">
      <div className={cn("contenedor grid items-center gap-10", conDispositivos ? "md:grid-cols-[1fr_1.15fr]" : "md:grid-cols-[1.3fr_1fr]")}>
        <div>
          <p className="flex flex-wrap items-center gap-2 text-[14px] font-medium">
            <Link href="/funciones" className="rounded-full bg-fg/10 px-3.5 py-1.5 hover:bg-fg/15">
              Funciones
            </Link>
            <span className="rounded-full bg-fg px-3.5 py-1.5 text-on-fg">{f.modulo}</span>
          </p>
          <h1 id="funcion-titulo" className="sr-only">
            {f.titulo}
          </h1>
          <TextoRevelado
            como="p"
            alEntrar={false}
            lineas={[f.titulo]}
            className="mt-6 text-[clamp(40px,6vw,92px)] font-bold leading-[0.98] tracking-[-0.04em] [&_[data-linea]]:whitespace-normal"
          />
          <p className="mt-6 max-w-[46ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed text-muted">{f.subtitulo}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BotonEnlace href={urlApp(ficha.rutaApp)} variante="primary" tamano="lg">
              Abrir {f.modulo} <ArrowUpRight size={18} aria-hidden />
            </BotonEnlace>
            <BotonEnlace href={`/personajes/${ficha.id}`} tamano="lg">
              Conoce a {ficha.nombre}
            </BotonEnlace>
          </div>
        </div>
        {conDispositivos ? (
          <DispositivosPendientes />
        ) : (
          <div className="mx-auto w-[min(70vw,440px)]">
            <Personaje
              id={ficha.id}
              momento={ficha.momentoHero}
              fluido
              entrada="caer"
              etiqueta={`${ficha.nombre}, el personaje de ${f.modulo.toLowerCase()}`}
            />
          </div>
        )}
      </div>
    </section>
  );
}

function ConexionesFuncion({ f }: { f: Funcion }) {
  const raiz = useRef<HTMLElement>(null);
  useGsap(raiz, (gsap, ScrollTrigger, el) => {
    el.querySelectorAll<HTMLElement>("[data-tarjeta]").forEach((t, i) => {
      const pjs = t.querySelectorAll("[data-pj]");
      gsap.set(pjs, { transformOrigin: "50% 100%" });
      gsap
        .timeline({
          scrollTrigger: { trigger: t, start: "top 82%", once: true },
          delay: i * 0.1,
        })
        .from(t, {
          y: 50,
          opacity: 0,
          duration: DURACION.largo,
          ease: CURVA.entrada,
        })
        .to(pjs, { ...SQUASH.agachado, duration: DURACION.micro, stagger: 0.08 }, 0.3)
        .to(pjs, {
          ...SQUASH.estirado,
          y: -16,
          duration: DURACION.corto,
          stagger: 0.08,
        })
        .to(pjs, {
          ...SQUASH.normal,
          y: 0,
          duration: DURACION.medio,
          ease: CURVA.elastico,
          stagger: 0.08,
        });
    });
  });
  return (
    <section ref={raiz} aria-labelledby="conexiones-funcion" className="bg-bg py-20 md:py-28">
      <div className="contenedor">
        <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Conectado con lo demás</p>
        <h2 id="conexiones-funcion" className="mt-3 max-w-[20ch] text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
          {f.modulo} no vive aparte. Aquí se nota.
        </h2>
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {f.conexiones.map(({ par, texto }) => (
            <li key={texto} data-tarjeta className="card flex flex-col gap-6 p-6 md:p-8">
              <div className="flex items-end">
                <span data-pj>
                  <Personaje id={par[0]} momento="feliz" size={92} />
                </span>
                <span data-pj className="-ml-5">
                  <Personaje id={par[1]} momento="aprobando" size={92} />
                </span>
                <span className="mb-2 ml-3 text-[13px] text-muted">
                  {FICHAS[par[0]].nombre} + {FICHAS[par[1]].nombre}
                </span>
              </div>
              <p className="text-[clamp(20px,2vw,26px)] font-bold leading-snug tracking-[-0.02em]">«{conEspacioFijo(texto)}»</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[13px] text-dim">Ejemplos con datos de muestra. En la App salen de tus propios datos.</p>
      </div>
    </section>
  );
}

function OtrasFunciones({ f }: { f: Funcion }) {
  const otras = f.relacionados ? f.relacionados.map((s) => FUNCION_POR_SLUG[s]) : FUNCIONES_PAGINAS.filter((o) => o.slug !== f.slug);
  return (
    <nav aria-label={f.relacionados ? "Funciones relacionadas" : "Otras funciones"} className="py-16">
      <ul className={cn("contenedor grid grid-cols-2 gap-3", otras.length > 3 ? "md:grid-cols-3 lg:grid-cols-6" : "grid-cols-3")}>
        {otras.map((o) => (
          <li key={o.slug}>
            <Link href={`/funciones/${o.slug}`} className="focus-ring card flex h-full flex-col items-center p-4 text-center transition-colors hover:bg-elev">
              <Personaje id={o.personaje} momento="base" size={84} />
              <span className="mt-2 text-[15px] font-bold">{o.modulo}</span>
              <span className="text-[12.5px] text-muted">con {FICHAS[o.personaje].nombre}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function PaginaFuncion({ f }: { f: Funcion }) {
  const ficha = FICHAS[f.personaje];
  return (
    <FormatoProvider>
      <HeroFuncion f={f} />
      <div className="relative">
        <SelectorFormato />
        <Suspense>
          <Poderes ficha={ficha} pasos={f.pasos} antetitulo="Así funciona" titulo="Paso a paso, en tu celular o tu computador." />
        </Suspense>
      </div>
      {/* Cada sección en su propio límite de Suspense: React las hidrata por partes y no en una sola tarea larga */}
      {f.slug === "pendientes" ? (
        <Suspense>
          <SeccionesPendientes />
        </Suspense>
      ) : null}
      {f.slug === "finanzas" ? (
        <Suspense>
          <GraficasFinanzas />
        </Suspense>
      ) : null}
      {f.slug === "finanzas" ? (
        <Suspense>
          <HerramientasFinanzas />
        </Suspense>
      ) : null}
      {f.slug === "habitos" ? (
        <Suspense>
          <BloqueEntreno />
        </Suspense>
      ) : null}
      {f.slug === "habitos" ? (
        <Suspense>
          <PersonajeEntreno />
        </Suspense>
      ) : null}
      {f.slug === "habitos" ? (
        <Suspense>
          <GaleriaEntreno />
        </Suspense>
      ) : null}
      {f.conexiones.length ? (
        <Suspense>
          <ConexionesFuncion f={f} />
        </Suspense>
      ) : null}
      <Suspense>
        <Preguntas
          preguntas={f.preguntas.map((q) => ({
            p: q.p,
            r: q.r,
            confirmar: q.confirmar,
          }))}
          titulo={`Preguntas sobre ${f.modulo.toLowerCase()}`}
          personaje={ficha.id}
          nombre={ficha.nombre}
          frase="Pregunta sin pena."
          abiertaInicial={0}
        />
      </Suspense>
      <section aria-labelledby="cta-funcion" className="bg-fg py-20 text-on-fg md:py-28">
        <div className="contenedor flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex flex-col items-center gap-6 md:flex-row">
            <EnlacePersonaje id={ficha.id} aria-label={`Conoce a ${ficha.nombre}`} className="block w-[150px] shrink-0">
              <span data-ancla-personaje className="block">
                <Personaje id={ficha.id} momento="saludo" fluido />
              </span>
            </EnlacePersonaje>
            <h2 id="cta-funcion" className="titular text-[clamp(40px,5.6vw,84px)]">
              Pruébalo
              <br />
              en la App.
            </h2>
          </div>
          <BotonEnlace href={urlApp(ficha.rutaApp)} tamano="lg" className="bg-brand text-fg hover:bg-brand/85">
            Abrir {f.modulo} <ArrowUpRight size={18} aria-hidden />
          </BotonEnlace>
        </div>
      </section>
      <OtrasFunciones f={f} />
    </FormatoProvider>
  );
}
