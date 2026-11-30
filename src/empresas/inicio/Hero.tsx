"use client";

/**
 * Hero del subsitio: fondo cobalto, titular gigante revelado por líneas (como el home), los dos CTA y el
 * MacBook + iPhone con el inicio del negocio. Tuerca sentado en la tapa del MacBook y Centavo asomado por
 * el iPhone. Las pantallas cambian con «¿Qué vendes?».
 */
import { BotonEnlace } from "~/ui";
import { Personaje } from "~/personajes/Personaje";
import { DispositivoDoble } from "~/dispositivos/DispositivoDoble";
import { useEntrada } from "~/motion/entrada";
import { useMotion } from "~/motion/MotionProvider";
import { BotonDemo } from "../marco/EncabezadoEmpresas";
import { RUTA_ACCESO } from "../config";
import { NEGOCIOS } from "../demo";
import { InicioNegocioCelular, InicioNegocioEscritorio } from "../pantallas/Negocio";
import { useVende } from "./Vende";

export function HeroEmpresas() {
  const lista = useEntrada();
  const { reducido } = useMotion();
  const { vende } = useVende();
  const n = NEGOCIOS[vende];

  return (
    <section className="seccion-verde relative overflow-hidden pb-16 pt-[128px] md:pb-24 md:pt-[min(150px,16dvh)]" aria-labelledby="hero-empresas">
      <div className="contenedor text-center">
        <h1 id="hero-empresas" className="titular mx-auto text-[clamp(40px,min(9.6vw,12dvh),156px)]" aria-label="Tu negocio en orden. Poku a poku.">
          <span aria-hidden className="-mt-[0.2em] block overflow-hidden pb-[0.04em] pt-[0.2em]">
            <span className="linea-hero" style={{ ["--i" as string]: 0 }}>
              Tu negocio
            </span>
          </span>
          <span aria-hidden className="-mt-[0.2em] block overflow-hidden pb-[0.04em] pt-[0.2em]">
            <span className="linea-hero" style={{ ["--i" as string]: 1 }}>
              en orden.
            </span>
          </span>
          <span aria-hidden className="-mt-[0.2em] block overflow-hidden pb-[0.04em] pt-[0.2em]">
            <span className="linea-hero" style={{ ["--i" as string]: 2 }}>
              Poku a poku.
            </span>
          </span>
        </h1>
        <p className="subir-hero mx-auto mt-[min(24px,2.5dvh)] max-w-[48ch] text-[clamp(16px,min(1.6vw,2.4dvh),21px)] leading-relaxed text-muted" style={{ ["--d" as string]: "350ms" }}>
          Ventas, fiados, cobros y la plata del negocio en una sola app. Para tiendas, emprendedores y equipos pequeños.
        </p>
        <div className="subir-hero mt-[min(32px,3.5dvh)] flex flex-wrap items-center justify-center gap-3" style={{ ["--d" as string]: "450ms" }}>
          <BotonDemo tamano="lg" />
          <BotonEnlace href={RUTA_ACCESO} tamano="lg" className="bg-bg">
            Quiero acceso anticipado
          </BotonEnlace>
        </div>
      </div>

      <div className="subir-hero contenedor relative mt-14 md:mt-20" style={{ ["--d" as string]: "550ms" }}>
        <div className="relative mx-auto max-w-[1100px] pt-[16%] md:pt-[7%]">
          <DispositivoDoble
            etiquetaCelular={`Inicio de ${n.nombre} en el celular: vendido hoy, lo que te deben y lo que te toca hoy`}
            etiquetaEscritorio={`Inicio de ${n.nombre} en el computador, con la semana y «Hoy te toca»`}
            celular={<InicioNegocioCelular vende={vende} />}
            escritorio={<InicioNegocioEscritorio vende={vende} />}
            adornosCelular={
              <div className="pointer-events-none absolute -top-[15%] left-[10%] w-[46%]">
                {lista ? <Personaje id="centavo" momento="asomado" fluido entrada={reducido ? undefined : "asomarse"} /> : null}
              </div>
            }
            adornosEscritorio={
              <div className="absolute -top-[14%] left-[12%] w-[14%]">
                {lista ? <Personaje id="tuerca" momento="trabajando" fluido entrada={reducido ? undefined : "caer"} etiqueta="Tuerca, trabajando" /> : null}
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
}
