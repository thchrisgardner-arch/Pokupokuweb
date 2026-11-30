"use client";

/**
 * «¿Qué vendes?» y «Escribe como hablas» (versión negocio).
 * La frase se escribe sola en la barra → vista previa de lo entendido («Venta · $25.000 · Nequi») → ✓.
 * Rota entre 4 frases (venta, fiado, abono y pago a proveedor; en servicios: cobro, abono y gastos).
 * La vista previa la da el intérprete REAL del negocio (sincronizado de la app): nunca muestra algo que la
 * app no entienda. Con movimiento reducido: las 4 frases ya resueltas, en lista.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { Check } from "lucide-react";
import { interpretarNegocio, resumenPropuesta } from "@/lib/negocio/captura/interpretar";
import { Iphone } from "~/dispositivos/Iphone";
import { useEnPantalla } from "~/motion/hooks";
import { useMotion } from "~/motion/MotionProvider";
import { TextoRevelado } from "~/motion/TextoRevelado";
import { CONTEXTO_CAPTURA, NEGOCIOS, nombreMedio, type Vende } from "../demo";
import { CabeceraNegocioCelular, BarraCapturaNegocio, HoyTeTocaNegocio, NavNegocioCelular } from "../pantallas/Negocio";
import { SelectorVende, useVende, OPCIONES_VENDE } from "./Vende";

export function vistaPrevia(frase: string): string {
  return resumenPropuesta(interpretarNegocio(frase, CONTEXTO_CAPTURA), nombreMedio);
}

/** Selector «¿Qué vendes?»: el momento «esto es para mí» */
export function QueVendes() {
  const { vende } = useVende();
  const ejemplo = OPCIONES_VENDE.find((o) => o.valor === vende)!.ejemplo;
  return (
    <section aria-labelledby="que-vendes" className="py-20 md:py-28">
      <div className="contenedor flex flex-col items-center text-center">
        <h2 id="que-vendes" className="titular text-[clamp(44px,7vw,112px)]">
          ¿Qué vendes?
        </h2>
        <p className="mt-5 max-w-[44ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed text-muted">
          Poku Poku se arma según tu negocio. Elige y mira cómo cambia toda la página.
        </p>
        <SelectorVende className="mt-8" />
        <p className="mt-5 text-[14px] text-muted" aria-live="polite">
          Así se ve con los datos de un negocio de ejemplo: <span className="font-bold text-fg">{ejemplo}</span>
          {vende === "productos" ? " (una miscelánea en Barranquilla)" : " (un estudio de diseño)"}. Los nombres son ficticios.
        </p>
      </div>
    </section>
  );
}

type Fase = "escribiendo" | "entendido" | "listo";

function useEscritura(frases: string[], activo: boolean) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [fase, setFase] = useState<Fase>("escribiendo");
  const frase = frases[i % frases.length];
  // Al cambiar de negocio se empieza de nuevo
  const clave = frases.join("|");
  const previa = useRef(clave);
  useEffect(() => {
    if (previa.current === clave) return;
    previa.current = clave;
    queueMicrotask(() => {
      setI(0);
      setN(0);
      setFase("escribiendo");
    });
  }, [clave]);
  useEffect(() => {
    if (!activo) return;
    let t: ReturnType<typeof setTimeout>;
    if (fase === "escribiendo") {
      if (n < frase.length) t = setTimeout(() => setN(n + 1), 48);
      else t = setTimeout(() => setFase("entendido"), 450);
    } else if (fase === "entendido") t = setTimeout(() => setFase("listo"), 1300);
    else
      t = setTimeout(() => {
        setI((x) => x + 1);
        setN(0);
        setFase("escribiendo");
      }, 1100);
    return () => clearTimeout(t);
  }, [activo, fase, n, frase]);
  const entendido = useMemo(() => vistaPrevia(frase), [frase]);
  return { texto: frase.slice(0, n), vista: fase === "escribiendo" ? null : entendido, listo: fase === "listo", indice: i % frases.length };
}

function PantallaEscribe({ vende, captura }: { vende: Vende; captura: { texto?: string; vista?: string | null; listo?: boolean } }) {
  return (
    <div className="relative h-full bg-canvas">
      <CabeceraNegocioCelular negocio={NEGOCIOS[vende].nombre} />
      <div className="px-4 pt-6">
        <p className="mb-3 text-[24px] font-bold leading-tight tracking-[-0.02em]">Escribe como hablas</p>
        <BarraCapturaNegocio {...captura} />
        <div className="mt-3">
          <HoyTeTocaNegocio vende={vende} maximo={3} conAccion={false} />
        </div>
      </div>
      <NavNegocioCelular activo={0} />
    </div>
  );
}

export function EscribeNegocio() {
  const { vende } = useVende();
  const { reducido } = useMotion();
  const caja = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(caja, "0px");
  const frases = NEGOCIOS[vende].frases;
  const e = useEscritura(frases, visible && !reducido);
  // Lo entendido de cada frase se calcula una vez por negocio, no en cada letra que se escribe
  const previas = useMemo(() => frases.map(vistaPrevia), [frases]);

  return (
    <section aria-labelledby="escribe-negocio" className="overflow-hidden bg-fg py-24 text-on-fg md:py-36">
      <div className="contenedor grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="text-[14px] font-bold uppercase tracking-[0.08em] text-[var(--char-cobalt)]">Escribe como hablas</p>
          <h2 id="escribe-negocio" className="sr-only">
            Anota como le contarías a un amigo.
          </h2>
          <TextoRevelado como="p" lineas={["Anota como", "le contarías", "a un amigo."]} className="titular mt-4 text-[clamp(40px,6vw,96px)]" />
          <p className="mt-6 max-w-[44ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-on-fg/75">
            Sin formularios. Escribes la frase, Poku Poku entiende si es una venta, un fiado, un abono o un pago, y tú solo confirmas.
          </p>
          <SelectorVende oscuro className="mt-8" />
          {/* Las frases, también en texto: con movimiento reducido es lo único que se ve */}
          <ul className="mt-8 flex flex-col gap-2.5">
            {frases.map((f, k) => (
              <li
                key={f}
                className={`flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[18px] px-4 py-3 text-[15px] transition-colors duration-300 ${!reducido && e.indice === k ? "bg-on-fg/12" : "bg-on-fg/[0.04]"}`}
              >
                <span className="font-medium">«{f}»</span>
                <span className="inline-flex items-center gap-1.5 text-on-fg/75">
                  <Check size={15} aria-hidden className="text-[var(--char-cobalt)]" /> {previas[k]}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div ref={caja} className="mx-auto w-[min(78vw,360px)] text-fg">
          <Iphone etiqueta={`Escribe como hablas en el celular: «${frases[0]}» se anota como ${previas[0]}`}>
            <PantallaEscribe vende={vende} captura={reducido ? { texto: frases[0], vista: previas[0], listo: true } : e} />
          </Iphone>
        </div>
      </div>
    </section>
  );
}
