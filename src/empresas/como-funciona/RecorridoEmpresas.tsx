"use client";

/**
 * Cómo funciona (empresas): scroll guiado en 5 pasos. En escritorio el iPhone queda fijo a la derecha y su
 * pantalla cambia con el paso que está al centro (con un fundido corto); en celular cada paso trae su
 * pantalla. Cada paso: su personaje, una línea de texto y la animación del mockup.
 * Con movimiento reducido: sin fundidos, cambio directo.
 */
import { useEffect, useRef, useState } from "react";
import type { AsistenteId } from "@/lib/asistentes/tipos";
import { cn } from "@/utils/cn";
import { Personaje, type PersonajeHandle } from "~/personajes/Personaje";
import { Iphone } from "~/dispositivos/Iphone";
import { TextoRevelado } from "~/motion/TextoRevelado";
import { useMotion } from "~/motion/MotionProvider";
import { PantallaModulo, type IdPantalla } from "../pantallas/Modulos";

interface Paso {
  titulo: string;
  texto: string;
  personaje: AsistenteId;
  pantalla: IdPantalla;
}

export const PASOS_EMPRESAS: Paso[] = [
  { titulo: "Crea tu negocio.", texto: "Nombre, ciudad y tu llave Bre-B, y listo. Tu Poku Poku personal sigue aparte.", personaje: "tuerca", pantalla: "crear" },
  { titulo: "Dile qué vendes.", texto: "Productos, servicios o las dos. La app se arma según eso: lo que no usas, no estorba.", personaje: "tuerca", pantalla: "que-vendes" },
  { titulo: "Invita a tu equipo.", texto: "Cada quien con su rol: tu vendedor vende, tu administradora maneja el día y tu contador ve los números. Cada uno ve solo lo suyo.", personaje: "tuerca", pantalla: "equipo" },
  { titulo: "Anota como hablas.", texto: "«Vendí 25 mil por Nequi» y ya. Poku Poku entiende ventas, fiados, abonos y pagos, y tú confirmas.", personaje: "centavo", pantalla: "captura" },
  { titulo: "Cobra y mira tu caja.", texto: "Lo que te deben, con el mensaje de cobro listo, y lo que va a pasar con tu caja este mes, en una sola mirada.", personaje: "centavo", pantalla: "caja" },
];

function useActivo(n: number) {
  const [activo, setActivo] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActivo(Number((e.target as HTMLElement).dataset.indice));
      },
      // El paso que cruza la franja del centro de la pantalla
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.slice(0, n).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [n]);
  return { activo, refs };
}

export function RecorridoEmpresas() {
  const { activo, refs } = useActivo(PASOS_EMPRESAS.length);
  const { reducido } = useMotion();
  const pj = useRef<(PersonajeHandle | null)[]>([]);
  // El personaje del paso que llega al centro salta
  useEffect(() => {
    if (!reducido) pj.current[activo]?.saltar(18);
  }, [activo, reducido]);

  return (
    <>
      <section aria-labelledby="como-empresas" className="seccion-verde pb-20 pt-[140px] md:pt-[170px]">
        {/* Texto a la izquierda y los personajes, grandes, a la derecha */}
        <div className="contenedor grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 id="como-empresas" className="sr-only">
              Así funciona Poku Poku Business: en cinco pasos.
            </h1>
            <TextoRevelado como="p" alEntrar={false} lineas={["Así funciona.", "En cinco pasos."]} className="titular text-[clamp(44px,7vw,124px)]" />
            <p className="mt-6 max-w-[48ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed text-muted">
              De crear tu negocio a cobrar sin perseguir a nadie. Sin capacitaciones ni manuales: si sabes escribir un mensaje, sabes usarla.
            </p>
          </div>
          <div aria-hidden className="mx-auto flex w-full max-w-[520px] items-end justify-center gap-2">
            <span className="w-[60%]">
              <Personaje id="tuerca" momento="trabajando" fluido />
            </span>
            <span className="w-[40%]">
              <Personaje id="centavo" momento="saludo" fluido />
            </span>
          </div>
        </div>
      </section>

      <div className="contenedor grid gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:gap-20">
        <ol className="flex flex-col gap-24 lg:gap-0">
          {PASOS_EMPRESAS.map((p, i) => (
            <li
              key={p.titulo}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-indice={i}
              className="grid items-center gap-8 md:grid-cols-[1fr_minmax(0,320px)] lg:min-h-[80vh] lg:grid-cols-1"
            >
              <div>
                <p className="num text-[15px] font-bold text-muted">
                  <span className="text-fg">0{i + 1}</span>/05
                </p>
                <h2 className="mt-3 text-[clamp(32px,4.4vw,64px)] font-bold leading-[1.02] tracking-[-0.035em]">{p.titulo}</h2>
                <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-muted">{p.texto}</p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="w-[120px] shrink-0">
                    <Personaje
                      ref={(r) => {
                        pj.current[i] = r;
                      }}
                      id={p.personaje}
                      momento={p.personaje === "tuerca" ? "trabajando" : "senalando"}
                      fluido
                      etiqueta={p.personaje === "tuerca" ? "Tuerca" : "Centavo"}
                    />
                  </span>
                </div>
              </div>
              {/* Celular y tableta: cada paso con su pantalla */}
              <div className="mx-auto w-[min(72vw,320px)] lg:hidden">
                <Iphone etiqueta={`Paso ${i + 1}: ${p.titulo}`}>
                  <PantallaModulo id={p.pantalla} />
                </Iphone>
              </div>
            </li>
          ))}
        </ol>
        {/* Escritorio: un solo iPhone fijo; la pantalla cambia con el paso */}
        <div className="hidden lg:block">
          <div className="sticky top-[calc(50vh-300px)]">
            <Iphone etiqueta={`Paso ${activo + 1}: ${PASOS_EMPRESAS[activo].titulo}`} className="mx-auto w-[300px] xl:w-[330px]">
              <div className="relative h-full">
                {PASOS_EMPRESAS.map((p, i) => (
                  <div key={p.pantalla} className={cn("absolute inset-0", !reducido && "transition-[opacity,transform] duration-500", activo === i ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0")}>
                    <PantallaModulo id={p.pantalla} />
                  </div>
                ))}
              </div>
            </Iphone>
            <div className="mt-6 flex justify-center gap-2" aria-hidden>
              {PASOS_EMPRESAS.map((p, i) => (
                <span key={p.pantalla} className={cn("h-2 rounded-full transition-all duration-300", activo === i ? "w-8 bg-fg" : "w-2 bg-fg/20")} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
