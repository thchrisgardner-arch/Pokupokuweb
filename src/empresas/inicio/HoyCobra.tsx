"use client";

/**
 * «Hoy te toca»: la lista del inicio de la app, ordenada por urgencia, entra ítem por ítem al hacer scroll.
 * «Cobra sin perseguir a nadie»: una conversación de WhatsApp (genérica, sin el logo) con el mensaje de cobro
 * real de la app (mensajeFiado, tono amable, con la llave Bre-B), el cliente responde y el semáforo de
 * cartera pasa de rojo a verde. Centavo celebra cuando llega a verde.
 * Con movimiento reducido: todo en su estado final.
 */
import { useEffect, useRef, useState } from "react";
import { CheckCheck } from "lucide-react";
import { cn } from "@/utils/cn";
import { ProgresoCuotas } from "@/components/graficas";
import { formatoMonto, mensajeCobro } from "@/lib/negocio/cartera";
import { mensajeFiado } from "@/lib/negocio/fiado";
import { Personaje, type PersonajeHandle } from "~/personajes/Personaje";
import { TextoRevelado } from "~/motion/TextoRevelado";
import { useGsap } from "~/motion/useGsap";
import { useEnPantalla } from "~/motion/hooks";
import { useMotion } from "~/motion/MotionProvider";
import { FIADO_DON_CARLOS, NEGOCIOS } from "../demo";
import { FilaHoy } from "../pantallas/Negocio";
import { useVende } from "./Vende";

export function HoyTeToca() {
  const { vende } = useVende();
  const raiz = useRef<HTMLElement>(null);
  const items = NEGOCIOS[vende].hoy;

  useGsap(
    raiz,
    (gsap, _ST, el) => {
      const filas = el.querySelectorAll("[data-fila]");
      gsap.from(filas, { y: 28, opacity: 0, duration: 0.5, ease: "power2.out", stagger: 0.12, scrollTrigger: { trigger: el.querySelector("[data-lista]"), start: "top 75%", once: true } });
      // Lo más urgente late una vez
      gsap.fromTo(filas[0], { scale: 1 }, { scale: 1.03, duration: 0.18, yoyo: true, repeat: 1, ease: "power1.inOut", delay: 0.4, scrollTrigger: { trigger: el.querySelector("[data-lista]"), start: "top 75%", once: true } });
    },
    [vende],
  );

  return (
    <section ref={raiz} aria-labelledby="hoy-te-toca" className="py-24 md:py-36">
      <div className="contenedor grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h2 id="hoy-te-toca" className="sr-only">
            Hoy te toca.
          </h2>
          <TextoRevelado como="p" lineas={["Hoy", "te toca."]} className="titular text-[clamp(48px,7.4vw,120px)]" />
          <p className="mt-6 max-w-[42ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-muted">
            Lo que tienes que hacer hoy, del más urgente al menos urgente: cobrar, pagar, pedir mercancía o preparar los impuestos. Cada cosa una vez, con su botón.
          </p>
          <div className="mt-8 flex items-end gap-3">
            <div className="w-[96px] shrink-0">
              <Personaje id="tic" momento="senalando" fluido etiqueta="Tic, señalando su reloj" />
            </div>
            <p className="mb-4 rounded-[18px] bg-card px-4 py-3 text-[15px]">
              <span className="font-medium">Tic:</span> Esto es lo de hoy. Lo demás puede esperar.
            </p>
          </div>
        </div>
        <div data-lista className="card p-4 md:p-6">
          <div className="mb-3 flex items-baseline justify-between gap-3 px-1">
            <p className="text-[19px] font-bold">Hoy te toca</p>
            <span className="text-[13px] text-muted">{NEGOCIOS[vende].nombre}</span>
          </div>
          <ul className="flex flex-col gap-2" key={vende}>
            {items.map((i) => (
              <FilaHoy key={i.id} item={i} data-fila />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────── Cobra sin perseguir a nadie ───────── */

type Paso = 0 | 1 | 2 | 3 | 4;

export function CobraSinPerseguir() {
  const { vende } = useVende();
  const { reducido } = useMotion();
  const caja = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(caja, "-15% 0px");
  const centavo = useRef<PersonajeHandle>(null);
  const [paso, setPaso] = useState<Paso>(0);
  const [empezo, setEmpezo] = useState(false);
  if (visible && !empezo) setEmpezo(true);
  const final: Paso = 4;
  const p = reducido ? final : paso;

  // 1: llega el mensaje · 2: «escribiendo…» · 3: «listo, ya te pagué» · 4: cartera en verde
  useEffect(() => {
    if (reducido || !empezo || paso >= final) return;
    const espera = [700, 1500, 1300, 1200][paso];
    const t = setTimeout(() => setPaso((x) => (x + 1) as Paso), espera);
    return () => clearTimeout(t);
  }, [empezo, paso, reducido]);
  useEffect(() => {
    if (p === final && !reducido) centavo.current?.saltar(26);
  }, [p, reducido]);

  const tienda = vende === "productos";
  const n = NEGOCIOS[vende];
  const f = FIADO_DON_CARLOS;
  const mensaje = tienda
    ? mensajeFiado("amable", { negocio: n.nombre, cliente: f.cliente, concepto: f.concepto.toLowerCase(), saldo: formatoMonto(f.saldo), cuota: formatoMonto(f.cuota), diasAtraso: f.diasAtraso, llaveBreb: n.llaveBreb })
    : mensajeCobro("recordatorio", { negocio: n.nombre, cliente: "Clínica Sonrisa", concepto: "el rediseño de marca", monto: formatoMonto(240_000_000), vence: null, mora: 12, llaveBreb: n.llaveBreb, tieneQr: false });
  const quien = tienda ? f.cliente : "Clínica Sonrisa";
  const respuesta = tienda ? "Listo, ya te pagué la cuota." : "Listo, ya les transferimos.";
  const verde = p >= 4;

  return (
    <section aria-labelledby="cobra" className="seccion-verde overflow-hidden py-24 md:py-36">
      <div className="contenedor grid items-center gap-14 lg:grid-cols-2">
        <div>
          <h2 id="cobra" className="sr-only">
            Cobra sin perseguir a nadie.
          </h2>
          <TextoRevelado como="p" lineas={["Cobra sin", "perseguir", "a nadie."]} className="titular text-[clamp(44px,6.6vw,108px)]" />
          <p className="mt-6 max-w-[44ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed">
            Poku Poku arma el mensaje con la cuota, lo que falta y tu llave Bre-B. Tú lo mandas por WhatsApp con un toque. La plata llega directo a tu cuenta: Poku Poku no la toca.
          </p>
          {/* Semáforo de cartera */}
          <div className="mt-10 max-w-[460px] rounded-[28px] bg-bg p-5 text-fg">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[15px] font-bold">
                {quien}
                {tienda ? <span className="font-normal text-muted"> · {f.concepto}</span> : null}
              </p>
              <span
                className="rounded-full px-3 py-1 text-[13px] font-bold transition-colors duration-500"
                style={verde ? { background: "var(--status-ok-soft)", color: "var(--status-ok-ink)" } : { background: "var(--status-late-soft)", color: "var(--status-late-ink)" }}
              >
                {verde ? "Al día" : `Vencida hace ${tienda ? f.diasAtraso : 12} días`}
              </span>
            </div>
            {tienda ? (
              <div className="mt-4">
                <ProgresoCuotas espacio="negocio" cuotas={f.cuotas.map((c, k) => ({ ...c, estado: verde && k === 2 ? "pagada" : c.estado }))} formatoLargo={(v) => `$${v.toLocaleString("es-CO")}`} />
              </div>
            ) : null}
            <div className="mt-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-[13px] text-muted">{verde ? "Le queda" : "Te debe"}</p>
                <p className="figure text-[32px] font-bold leading-none">{tienda ? formatoMonto(verde ? f.saldo - f.cuota : f.saldo) : formatoMonto(verde ? 0 : 240_000_000)}</p>
              </div>
              <div className="w-[84px]">
                <Personaje ref={centavo} id="centavo" momento={verde ? "celebrando" : "preocupado"} fluido etiqueta={verde ? "Centavo, celebrando" : "Centavo, preocupado"} />
              </div>
            </div>
          </div>
        </div>

        {/* Chat genérico (sin logos de terceros) */}
        <div ref={caja} className="mx-auto w-full max-w-[420px]" aria-label={`Conversación de cobro con ${quien}`} role="group">
          <div className="overflow-hidden rounded-[32px] bg-[var(--char-cream)] text-fg shadow-[var(--sombra-dispositivo)]">
            <div className="flex items-center gap-3 bg-fg px-5 py-4 text-on-fg">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-on-fg/15 text-[15px] font-bold">{quien[0]}</span>
              <div>
                <p className="text-[15px] font-bold">{quien}</p>
                <p className="text-[12.5px] text-on-fg/70">{p === 2 ? "escribiendo…" : "en línea"}</p>
              </div>
            </div>
            <div className="flex min-h-[420px] flex-col gap-3 p-4">
              <Burbuja visible={p >= 1} propia>
                <span className="whitespace-pre-line">{mensaje}</span>
              </Burbuja>
              {p === 2 ? (
                <Burbuja visible>
                  <span className="sr-only">Escribiendo</span>
                  <span className="inline-flex gap-1" aria-hidden>
                    {[0, 1, 2].map((k) => (
                      <span key={k} className="h-2 w-2 animate-bounce rounded-full bg-fg/50" style={{ animationDelay: `${k * 120}ms` }} />
                    ))}
                  </span>
                </Burbuja>
              ) : null}
              <Burbuja visible={p >= 3}>{respuesta}</Burbuja>
              <Burbuja visible={p >= 4} propia>
                ¡Recibido! Gracias, {tienda ? "Don Carlos" : "quedamos al día"}.
              </Burbuja>
            </div>
          </div>
          <p className="mt-3 text-center text-[13px]">Mensaje de ejemplo con los datos del demo.</p>
        </div>
      </div>
    </section>
  );
}

function Burbuja({ visible, propia, children }: { visible: boolean; propia?: boolean; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "max-w-[86%] rounded-[20px] px-4 py-3 text-[14.5px] leading-snug transition-[opacity,transform] duration-500",
        propia ? "self-end rounded-br-[6px] bg-[var(--char-cobalt-soft)] text-[var(--char-cobalt-ink)]" : "self-start rounded-bl-[6px] bg-bg",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none h-0 translate-y-3 overflow-hidden p-0 opacity-0",
      )}
    >
      {children}
      {propia && visible ? <CheckCheck size={14} aria-hidden className="ml-1 inline-block align-[-2px]" /> : null}
    </div>
  );
}
