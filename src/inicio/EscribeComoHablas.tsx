"use client";

/**
 * "Escribe como hablas": iPhone grande con la captura rápida. Se escriben solas cuatro frases (gasto,
 * evento, hábito, pendiente), aprueba el personaje que corresponde (Centavo, Tic, Brote, Tuerca) y al final "Ahora tú":
 * quien visita escribe la suya. Los chips de ejemplo también la escriben en el celular.
 */
import { useEffect, useRef } from "react";
import { cn } from "@/utils/cn";
import { Iphone } from "~/dispositivos/Iphone";
import { useEnPantalla } from "~/motion/hooks";
import { useMotion } from "~/motion/MotionProvider";
import { Personaje, type PersonajeHandle } from "~/personajes/Personaje";
import { nombreAsistente, useCaptura } from "~/pantallas/captura";
import { FinanzasCelular } from "~/pantallas/Finanzas";
import { etiquetaCaptura } from "~/pantallas/DemoCaptura";
import { TextoRevelado } from "~/motion/TextoRevelado";

const FRASES = ["Almuerzo 25 mil nequi", "Reunión con Ana mañana 3pm", "Gym lunes miércoles viernes", "Comprar bombillos para la sala"];
const EJEMPLOS = [...FRASES, "Me pagaron 3,2 millones", "Arriendo 1.200.000 el 5 de cada mes", "Quiero unos audífonos de 300 mil"];

export function EscribeComoHablas() {
  const caja = useRef<HTMLDivElement>(null);
  const grande = useRef<PersonajeHandle>(null);
  const activo = useEnPantalla(caja, "-15% 0px");
  const { reducido } = useMotion();
  const c = useCaptura({ frases: FRASES, activo, reducido, libreAlFinal: true });

  useEffect(() => {
    if (c.guardados) grande.current?.celebrar();
  }, [c.guardados]);

  // Toda la sección en una vista: el titular y el celular se ajustan también a la altura
  return (
    <section aria-labelledby="escribe-titulo" className="flex min-h-dvh items-center bg-fg py-20 text-on-fg lg:py-10">
      <div className="contenedor grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-brand">Captura rápida</p>
          <TextoRevelado
            como="h2"
            lineas={["Escribe", "como hablas."]}
            className="titular mt-4 text-[clamp(44px,min(7.4vw,12dvh),124px)]"
          />
          <p className="mt-6 max-w-[40ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-on-fg/70">
            <span id="escribe-titulo" className="sr-only">
              Escribe como hablas.
            </span>
            Gasto, evento, hábito, tarea o pendiente: lo entiende en una frase. En menos de 5 segundos.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Frases de ejemplo para probar en el celular">
            {EJEMPLOS.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => c.setTexto(e)}
                className={cn(
                  "focus-ring min-h-10 cursor-pointer rounded-full border px-4 py-2 text-[14px] transition-colors",
                  c.texto === e ? "border-brand bg-brand text-fg" : "border-on-fg/25 text-on-fg hover:bg-on-fg/10",
                )}
              >
                {e}
              </button>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-4" aria-live="polite">
            <Personaje ref={grande} key={c.asistente} id={c.asistente} momento={c.fase === "guardado" ? "celebrando" : "aprobando"} size={96} entrada="pop" />
            <p className="max-w-[34ch] text-[15px] leading-snug text-on-fg/70">
              {c.modo === "libre" ? (
                <>
                  <span className="font-bold text-on-fg">Ahora tú.</span> Escribe tu propia frase en el celular y mira qué entiende {nombreAsistente(c.asistente)}.
                </>
              ) : (
                <>
                  Gastos e ingresos los aprueba <span className="font-medium text-on-fg">Centavo</span>, los eventos <span className="font-medium text-on-fg">Tic</span>, los hábitos{" "}
                  <span className="font-medium text-on-fg">Brote</span> y lo que no tiene fecha <span className="font-medium text-on-fg">Tuerca</span>, a Pendientes.
                </>
              )}
            </p>
          </div>
        </div>

        <div ref={caja} className="mx-auto w-[min(400px,calc((100dvh-96px)*0.48),calc(100vw-32px))] text-fg">
          <Iphone etiqueta={etiquetaCaptura("celular", c)} interactivo>
            <FinanzasCelular c={c} />
          </Iphone>
        </div>
      </div>
    </section>
  );
}
