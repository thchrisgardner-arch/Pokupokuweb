"use client";

/**
 * /funciones/habitos · «¿Fuiste al gym? Fui, no fui o pausa.»
 * La fila de días de la semana pasada (rutina de 6 días) con el domingo sin marcar: se toca el domingo,
 * se elige «No fui» y el balance se actualiza con el mensaje de Brote que da la App para esos datos.
 * Debajo, «Tu balance» con la gráfica real de la App (BarrasPastilla) de las últimas 8 semanas.
 */
import { useRef } from "react";
import { BarrasPastilla } from "@/components/graficas";
import { cn } from "@/utils/cn";
import { useBucle } from "~/motion/bucle";
import { BalanceVista, MenuDiaVista, SemanaVista, type DiaVista } from "~/pantallas/Entreno";

const MESES = ["oct", "oct", "oct", "oct", "nov", "nov", "nov", "nov"];
const SEMANAS = [
  { n: 5, pct: 83 },
  { n: 12, pct: 100 },
  { n: 19, pct: 100 },
  { n: 26, pct: 83 },
  { n: 2, pct: 50 },
  { n: 9, pct: 83 },
  { n: 16, pct: 83 },
  { n: 23, pct: 67 },
];

const semanaPasada = (domingo: DiaVista["estado"]): DiaVista[] => [
  { n: 16, estado: "fui" },
  { n: 17, estado: "fui" },
  { n: 18, estado: "fui" },
  { n: 19, estado: "fui" },
  { n: 20, estado: "fui" },
  { n: 21, estado: "descanso" },
  { n: 22, estado: domingo },
];

export function BloqueEntreno() {
  const caja = useRef<HTMLDivElement>(null);
  // 0 semana con el domingo sin marcar · 1 se toca el domingo · 2 «No fui» · 3 el balance se actualiza
  const { paso } = useBucle(caja, [2200, 1500, 1900, 3600]);
  const marcado = paso >= 2;
  const mensaje = marcado ? "El domingo no se pudo. Esta semana vamos por 6." : "Vas 4 de 6. A tu ritmo, que vas bien.";

  return (
    <section aria-labelledby="habitos-gym" className="bg-canvas py-20 md:py-28">
      <div className="contenedor grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Entrenamiento</p>
          <h2 id="habitos-gym" className="mt-3 max-w-[16ch] text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
            ¿Fuiste al gym? Fui, no fui o pausa.
          </h2>
          <p className="mt-5 max-w-[44ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-muted">
            Cada día queda claro, también los de semanas anteriores: si se te pasó marcar uno, lo corriges cuando quieras.
          </p>
          <ul className="mt-6 flex max-w-[46ch] flex-col gap-3 text-[16px] leading-relaxed">
            <li className="rounded-[20px] bg-bg p-4">
              <span className="font-bold">Pausa.</span> Si estás enfermo o de viaje, pausa: tu racha no se rompe.
            </li>
            <li className="rounded-[20px] bg-bg p-4">
              <span className="font-bold">Sin culpa.</span> «El domingo no se pudo. Esta semana vamos por 6.» Así habla Brote.
            </li>
          </ul>
        </div>

        <div ref={caja} className="flex flex-col gap-3">
          <div aria-hidden>
            <SemanaVista
              titulo="Semana del 16 al 22 de noviembre"
              resumen="5 de 6 · 83 %"
              dias={semanaPasada(marcado ? "no_fui" : "sin_marcar")}
              elegido={paso === 1 || paso === 2 ? 6 : undefined}
            >
              {paso === 1 || paso === 2 ? (
                <MenuDiaVista titulo="Domingo 22" elegida={paso === 2 ? "no_fui" : undefined} motivo={paso === 2} />
              ) : (
                <div
                  className={cn(
                    "mt-3 flex flex-wrap items-center gap-2 rounded-[16px] bg-bg px-3.5 py-2.5 text-[13px] transition-opacity duration-300",
                    marcado && "opacity-0",
                  )}
                >
                  <span className="min-w-0 flex-1">Te quedó 1 día sin marcar. ¿Los completamos?</span>
                  <span className="flex h-9 items-center rounded-full bg-card px-3.5 text-[13.5px] font-medium">Completar</span>
                </div>
              )}
            </SemanaVista>
          </div>
          <p className="sr-only">
            Semana del 16 al 22 de noviembre: lunes a viernes, fui; sábado, descanso; domingo sin marcar. Al tocar el domingo y elegir «No fui», Brote dice: «El
            domingo no se pudo. Esta semana vamos por 6.»
          </p>
          <BalanceVista
            mensaje={
              <span key={String(marcado)} className={cn(paso === 3 && "animar-entrada inline-block")}>
                {mensaje}
              </span>
            }
            indicadores={[
              { valor: "79 %", texto: "Cumplimiento del mes" },
              { valor: "0", texto: "Semanas completas seguidas" },
              { valor: "2", texto: "Mejor racha (semanas)" },
            ]}
            barras={
              <BarrasPastilla
                espacio="personal"
                resumen={`Últimas 8 semanas: ${SEMANAS.map((s, i) => `${s.n} de ${MESES[i]}: ${s.pct} %`).join(", ")}`}
                datos={SEMANAS.map((s, i) => ({ etiqueta: String(s.n), valor: s.pct, detalle: `Semana del ${s.n} de ${MESES[i]}` }))}
                seleccionado={SEMANAS.length - 1}
                formato={(v) => `${Math.round(v)} %`}
                formatoLargo={(v) => `${Math.round(v)} %`}
                alto={170}
              />
            }
          />
          <p className="text-[13px] text-dim">Ejemplo con datos de muestra. En la App sale de tus propios entrenamientos.</p>
        </div>
      </div>
    </section>
  );
}
