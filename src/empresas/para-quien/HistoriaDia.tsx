"use client";

/**
 * «Para quién»: la historia de un día en un negocio de ejemplo, contada como línea de tiempo.
 * A la izquierda, las horas con un punto que avanza con el scroll; a la derecha (fijo en escritorio) el
 * iPhone con la pantalla de esa hora. Nombres ficticios, marcados como ejemplo.
 */
import { useEffect, useRef, useState } from "react";
import type { AsistenteId, Momento } from "@/lib/asistentes/tipos";
import { cn } from "@/utils/cn";
import { Personaje } from "~/personajes/Personaje";
import { Iphone } from "~/dispositivos/Iphone";
import { TextoRevelado } from "~/motion/TextoRevelado";
import { useMotion } from "~/motion/MotionProvider";
import { BotonDemo } from "../marco/EncabezadoEmpresas";
import type { Vende } from "../demo";
import { ETIQUETA_PANTALLA, PantallaModulo, type IdPantalla } from "../pantallas/Modulos";
import { CierreEmpresas } from "../inicio/Secciones";

export interface MomentoDia {
  hora: string;
  titulo: string;
  texto: string;
  pantalla: IdPantalla;
}

export interface Historia {
  vende: Vende;
  negocio: string;
  quien: string;
  lineas: string[];
  intro: string;
  personaje: AsistenteId;
  momento: Momento;
  dia: MomentoDia[];
  extra?: { titulo: string; texto: string };
}

export const HISTORIAS: Record<"tiendas" | "servicios", Historia> = {
  tiendas: {
    vende: "productos",
    negocio: "Tienda Doña Rosa",
    quien: "Rosa tiene una miscelánea en Barranquilla, con Marta en la administración y Yeison en el mostrador.",
    lineas: ["Un día en", "Tienda Doña Rosa."],
    intro: "Ventas por Nequi y en efectivo, fiados del barrio y el distribuidor que pasa los martes. Así se ve un día con Poku Poku.",
    personaje: "centavo",
    momento: "feliz",
    dia: [
      { hora: "7:00 a. m.", titulo: "Yeison abre la caja.", texto: "La Caja 1 queda abierta a su nombre. Él puede vender, pero no ve la plata del negocio.", pantalla: "vender" },
      { hora: "9:30 a. m.", titulo: "Las ventas, en 2 toques.", texto: "El valor y el medio de pago. O la frase: «vendí 25 mil por nequi».", pantalla: "venta" },
      { hora: "11:00 a. m.", titulo: "Don Carlos se lleva el mercado fiado.", texto: "$180.000 en 4 cuotas semanales. Poku Poku le lleva la cuenta y avisa cuando se atrasa.", pantalla: "fiado" },
      { hora: "2:00 p. m.", titulo: "Pedido al distribuidor.", texto: "El arroz y la panela se están acabando. Rosa le pide a Distribuidora El Prado y le paga con su llave.", pantalla: "inventario" },
      { hora: "7:00 p. m.", titulo: "Cierre del día con Centavo.", texto: "Cuánto se vendió, si la caja cuadró y qué toca pagar mañana. Se comparte por WhatsApp.", pantalla: "cierre" },
    ],
    extra: {
      titulo: "Y en Carnaval, el puesto.",
      texto: "Con «Varios locales», el Puesto del Carnaval tiene su propia caja: Rosa ve cuánto vendió cada punto, por separado y en total.",
    },
  },
  servicios: {
    vende: "servicios",
    negocio: "Estudio Ejemplo",
    quien: "Ana dirige un estudio de diseño con Leo en producción, Sofi en diseño y Camilo como contador externo.",
    lineas: ["Un día en", "Estudio Ejemplo."],
    intro: "Cotizaciones, proyectos, horas y clientes que pagan cuando se acuerdan. Así se ve un día con Poku Poku.",
    personaje: "tuerca",
    momento: "trabajando",
    dia: [
      { hora: "8:00 a. m.", titulo: "«Hoy te toca», con el café.", texto: "Dos cobros vencidos, uno por vencer y el anticipo del Régimen Simple. Del más urgente al menos urgente.", pantalla: "inicio" },
      { hora: "10:00 a. m.", titulo: "Café La Loma aprueba la cotización.", texto: "Con un toque se vuelve proyecto, con sus tareas y sus cobros por etapas.", pantalla: "cotizacion" },
      { hora: "1:00 p. m.", titulo: "Sofi prende el cronómetro.", texto: "Las horas de cada proyecto, contra lo presupuestado. Al final se sabe si salió rentable.", pantalla: "horas" },
      { hora: "4:00 p. m.", titulo: "Cobro por WhatsApp.", texto: "El recordatorio a Clínica Sonrisa sale con el valor y la llave Bre-B del estudio. La plata llega directo a su cuenta.", pantalla: "cobro" },
      { hora: "6:00 p. m.", titulo: "La caja del mes.", texto: "Con la nómina y lo que van a pagar los clientes, Ana ve si el mes alcanza antes de que sea tarde.", pantalla: "caja" },
    ],
  },
};

export function HistoriaDia({ cual }: { cual: "tiendas" | "servicios" }) {
  const h = HISTORIAS[cual];
  const [activo, setActivo] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const { reducido } = useMotion();
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActivo(Number((e.target as HTMLElement).dataset.indice));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main>
      <section aria-labelledby="historia" className="seccion-verde overflow-hidden pb-20 pt-[140px] md:pt-[170px]">
        <div className="contenedor grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="inline-flex rounded-full bg-fg px-3 py-1 text-[13px] font-bold text-on-fg">Negocio de ejemplo · nombres ficticios</p>
            <h1 id="historia" className="sr-only">
              {h.lineas.join(" ")}
            </h1>
            <TextoRevelado como="p" alEntrar={false} lineas={h.lineas} className="titular mt-5 text-[clamp(44px,8vw,132px)]" />
            <p className="mt-6 max-w-[46ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed">{h.quien}</p>
            <p className="mt-3 max-w-[46ch] text-[17px] leading-relaxed text-muted">{h.intro}</p>
          </div>
          <div className="mx-auto w-[min(60vw,300px)]">
            <Personaje id={h.personaje} momento={h.momento} fluido etiqueta={h.personaje === "centavo" ? "Centavo" : "Tuerca"} />
          </div>
        </div>
      </section>

      <div className="contenedor grid gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)] lg:gap-20">
        <ol className="relative flex flex-col gap-20 border-l-2 border-line-strong pl-8 md:pl-12 lg:gap-0">
          {/* Punto que avanza por la línea */}
          {h.dia.map((m, i) => (
            <li
              key={m.hora}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-indice={i}
              className="relative lg:flex lg:min-h-[70vh] lg:items-center"
            >
              <span
                aria-hidden
                className={cn(
                  "absolute -left-[41px] top-2 h-5 w-5 rounded-full border-4 border-canvas md:-left-[57px] lg:top-1/2 lg:-translate-y-1/2",
                  !reducido && "transition-[background-color,transform] duration-300",
                  activo >= i ? "scale-110 bg-[var(--char-cobalt)]" : "bg-line-strong",
                )}
              />
              <div className={cn("transition-opacity duration-500 lg:opacity-50", activo === i && "lg:opacity-100")}>
                <p className="num text-[18px] font-bold text-[var(--char-cobalt-ink)]">{m.hora}</p>
                <h2 className="mt-2 text-[clamp(28px,3.8vw,52px)] font-bold leading-[1.04] tracking-[-0.03em]">{m.titulo}</h2>
                <p className="mt-3 max-w-[44ch] text-[17px] leading-relaxed text-muted">{m.texto}</p>
                <div className="mx-auto mt-8 w-[min(70vw,300px)] lg:hidden">
                  <Iphone etiqueta={`${m.hora}: ${ETIQUETA_PANTALLA[m.pantalla]}`}>
                    <PantallaModulo id={m.pantalla} vende={h.vende} />
                  </Iphone>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="hidden lg:block">
          <div className="sticky top-[calc(50vh-300px)]">
            <Iphone etiqueta={`${h.dia[activo].hora}: ${ETIQUETA_PANTALLA[h.dia[activo].pantalla]}`} className="mx-auto w-[300px] xl:w-[330px]">
              <div className="relative h-full">
                {h.dia.map((m, i) => (
                  <div key={m.hora} className={cn("absolute inset-0", !reducido && "transition-[opacity,transform] duration-500", activo === i ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0")}>
                    <PantallaModulo id={m.pantalla} vende={h.vende} />
                  </div>
                ))}
              </div>
            </Iphone>
            <p className="num mt-5 text-center text-[15px] font-bold">{h.dia[activo].hora}</p>
          </div>
        </div>
      </div>

      {h.extra ? (
        <section aria-labelledby="extra" className="seccion-cobalto-suave py-20 md:py-28">
          <div className="contenedor grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 id="extra" className="titular text-[clamp(36px,5vw,76px)]">
                {h.extra.titulo}
              </h2>
              <p className="mt-5 max-w-[46ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed">{h.extra.texto}</p>
            </div>
            <div className="flex justify-start md:justify-end">
              <BotonDemo tamano="lg" />
            </div>
          </div>
        </section>
      ) : null}
      <CierreEmpresas />
    </main>
  );
}
