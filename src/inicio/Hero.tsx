"use client";

/**
 * Hero: titular gigante revelado por líneas, subtítulo, CTA y el iPhone y el MacBook con la App en vivo.
 * Los seis personajes alrededor: Centavo asomado por el borde del iPhone, Antojo sobre la tapa del MacBook
 * y los demás alrededor. Caen a su sitio cuando el loader termina y siguen el cursor.
 */
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import type { AsistenteId, Momento } from "@/lib/asistentes/tipos";
import { BotonEnlace, urlApp } from "~/ui";
import { Personaje } from "~/personajes/Personaje";
import { DispositivoDoble } from "~/dispositivos/DispositivoDoble";
import { useEntrada } from "~/motion/entrada";
import { useEnPantalla } from "~/motion/hooks";
import { useMotion } from "~/motion/MotionProvider";
import { useCaptura } from "~/pantallas/captura";
import { FinanzasCelular, FinanzasEscritorio } from "~/pantallas/Finanzas";
import { FRASES_GUIADAS } from "~/pantallas/datos";
import { etiquetaCaptura } from "~/pantallas/DemoCaptura";

/** Personajes alrededor de los dispositivos (posiciones en % del contenedor) */
const ALREDEDOR: { id: AsistenteId; momento: Momento; clase: string; soloAncho?: boolean }[] = [
  { id: "tuerca", momento: "trabajando", clase: "left-[-2%] top-[2%] w-[13%]", soloAncho: true },
  { id: "brote", momento: "feliz", clase: "left-[-4%] bottom-[2%] w-[14%]" },
  { id: "tic", momento: "senalando", clase: "right-[24%] bottom-[-4%] w-[11%]", soloAncho: true },
  { id: "cima", momento: "orgulloso", clase: "right-[-3%] top-[0%] w-[12%]", soloAncho: true },
];

export function Hero() {
  const lista = useEntrada();
  const caja = useRef<HTMLDivElement>(null);
  const activo = useEnPantalla(caja, "0px");
  const { reducido, gamaBaja } = useMotion();
  const c = useCaptura({ frases: FRASES_GUIADAS, activo: activo && lista, reducido, libreAlFinal: false });
  const entrada = reducido ? undefined : "caer";
  // Los que el loader trajo volando ya están en su puesto: aparecen sin otra animación
  const volo = (id: AsistenteId) => lista && !!window.__pokuVuelo?.includes(id);

  return (
    <section className="seccion-verde relative overflow-hidden pb-16 pt-[96px] md:pb-24 md:pt-[min(120px,13dvh)]" aria-labelledby="hero-titulo">
      <div className="contenedor text-center">
        {/* El titular se mide con el ancho y con el alto: título, subtítulo y botones caben en la primera vista */}
        <h1 id="hero-titulo" className="titular mx-auto text-[clamp(44px,min(11vw,13.5dvh),170px)]" aria-label="Tu vida en orden. Poku a poku.">
          <span aria-hidden className="-mt-[0.2em] block overflow-hidden pb-[0.04em] pt-[0.2em]">
            <span className="linea-hero" style={{ ["--i" as string]: 0 }}>
              Tu vida
            </span>
          </span>
          <span aria-hidden className="-mt-[0.2em] block overflow-hidden pb-[0.04em] pt-[0.2em]">
            <span className="linea-hero" style={{ ["--i" as string]: 1 }}>
              en orden.
            </span>
          </span>
          <span aria-hidden className="-mt-[0.2em] block overflow-hidden pb-[0.04em] pt-[0.2em]">
            <span className="linea-hero text-fg" style={{ ["--i" as string]: 2 }}>
              Poku a <span className="relative inline-block">poku.</span>
            </span>
          </span>
        </h1>
        <p className="subir-hero mx-auto mt-[min(24px,2.5dvh)] max-w-[46ch] text-[clamp(16px,min(1.6vw,2.4dvh),21px)] leading-relaxed text-muted" style={{ ["--d" as string]: "350ms" }}>
          Tu plata, tus hábitos, tus proyectos y tus metas en una sola App. Con seis personajes que celebran contigo y te avisan sin regañar.
        </p>
        <div className="subir-hero mt-[min(32px,3.5dvh)] flex flex-wrap items-center justify-center gap-3" style={{ ["--d" as string]: "450ms" }}>
          <BotonEnlace href={urlApp()} variante="primary" tamano="lg">
            Abrir Poku Poku <ArrowUpRight size={18} aria-hidden />
          </BotonEnlace>
          <BotonEnlace href="/como-funciona" tamano="lg">
            Ver cómo funciona
          </BotonEnlace>
        </div>
      </div>

      <div ref={caja} className="subir-hero contenedor relative mt-14 md:mt-20" style={{ ["--d" as string]: "550ms" }}>
        <div className="relative mx-auto max-w-[1100px] pt-[16%] md:pt-[7%]">
          <DispositivoDoble
            interactivo
            etiquetaCelular={etiquetaCaptura("celular", c)}
            etiquetaEscritorio={etiquetaCaptura("escritorio", c)}
            celular={<FinanzasCelular c={c} />}
            escritorio={<FinanzasEscritorio c={c} />}
            adornosCelular={
              <div data-hero-pj="centavo" className="pointer-events-none absolute -top-[15%] left-[10%] w-[46%]">
                {lista ? <Personaje id="centavo" momento="asomado" fluido entrada={reducido || volo("centavo") ? undefined : "asomarse"} /> : null}
              </div>
            }
            adornosEscritorio={
              <div data-hero-pj="antojo" className="absolute -top-[13.5%] left-[14%] w-[13%]">
                {lista ? <Personaje id="antojo" momento="saludo" fluido entrada={volo("antojo") ? undefined : entrada} /> : null}
              </div>
            }
          />
          {ALREDEDOR.filter((p) => !(gamaBaja && p.soloAncho)).map((p) => (
            <div key={p.id} data-hero-pj={p.id} className={`absolute hidden md:block ${p.clase}`}>
              {lista ? <Personaje id={p.id} momento={p.momento} fluido entrada={volo(p.id) ? undefined : entrada} /> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
