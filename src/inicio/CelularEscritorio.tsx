"use client";

/**
 * Celular y escritorio, fijada con scroll: el iPhone empieza al centro con la captura rápida; al bajar se
 * hace a un lado, el MacBook entra y abre la tapa mostrando la misma función, y Centavo salta de la
 * pantalla del celular a la tapa del portátil.
 * El estado final (los dos dispositivos lado a lado) es el que trae el HTML: sin JavaScript o con
 * movimiento reducido se ve así, sin animación.
 */
import { useRef, useState } from "react";
import { cn } from "@/utils/cn";
import { Iphone } from "~/dispositivos/Iphone";
import { Macbook } from "~/dispositivos/Macbook";
import { useEnPantalla } from "~/motion/hooks";
import { useMotion } from "~/motion/MotionProvider";
import { useMontado } from "~/motion/hooks";
import { useGsap } from "~/motion/useGsap";
import { CURVA, SQUASH } from "~/motion/tokens";
import { Personaje } from "~/personajes/Personaje";
import { useCaptura } from "~/pantallas/captura";
import { FinanzasCelular, FinanzasEscritorio } from "~/pantallas/Finanzas";
import { etiquetaCaptura } from "~/pantallas/DemoCaptura";

const FRASES = ["Almuerzo 25 mil nequi", "Me pagaron 3,2 millones"];

export function CelularEscritorio() {
  const raiz = useRef<HTMLElement>(null);
  const escenario = useRef<HTMLDivElement>(null);
  const montado = useMontado();
  const [enEscritorio, setEnEscritorio] = useState(true);
  const { reducido } = useMotion();
  const activo = useEnPantalla(escenario, "0px");
  const c = useCaptura({ frases: FRASES, activo, reducido, libreAlFinal: false });
  const conPin = montado && !reducido;

  useGsap(
    raiz,
    (gsap, ScrollTrigger, el) => {
      if (!conPin) return;
      const esc = el.querySelector<HTMLElement>("[data-escenario]")!;
      const cel = el.querySelector<HTMLElement>("[data-cel]")!;
      const mac = el.querySelector<HTMLElement>("[data-mac]")!;
      const tapa = mac.querySelector<HTMLElement>("[data-tapa]")!;
      const pj = el.querySelector<HTMLElement>("[data-salto]")!;

      // Medidas sin transformaciones (offset*), relativas al escenario
      const ESCALA = 1.18;
      const alCentro = () => esc.offsetWidth / 2 - (cel.offsetLeft + cel.offsetWidth / 2);
      // Centavo parado sobre el borde superior del iPhone: al inicio (iPhone al centro y más grande) y en su sitio final
      const pjX = (centrado: boolean) => cel.offsetLeft + cel.offsetWidth / 2 + (centrado ? alCentro() : 0) - (pj.offsetLeft + pj.offsetWidth / 2);
      const pjY = (centrado: boolean) => {
        const escala = centrado ? ESCALA : 1;
        const tope = cel.offsetTop + cel.offsetHeight / 2 - (cel.offsetHeight * escala) / 2;
        return tope + cel.offsetHeight * 0.012 - (pj.offsetTop + pj.offsetHeight * 0.95);
      };

      gsap.set(pj, { transformOrigin: "50% 100%" });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (s) => setEnEscritorio(s.progress > 0.6),
        },
      });
      // 1) El iPhone se hace a un lado y Centavo viaja con él, siempre parado encima
      tl.fromTo(cel, { x: alCentro, scale: ESCALA }, { x: 0, scale: 1, duration: 0.3, ease: "power2.inOut" }, 0.1)
        .fromTo(pj, { x: () => pjX(true), y: () => pjY(true) }, { x: () => pjX(false), y: () => pjY(false), duration: 0.3, ease: "power2.inOut" }, 0.1)
        // 2) Entra el MacBook y abre la tapa
        .fromTo(mac, { xPercent: 35, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.25, ease: "power2.out" }, 0.3)
        .fromTo(tapa, { rotationX: -92 }, { rotationX: 0, duration: 0.2, ease: "power2.out" }, 0.42)
        // 3) Centavo se agacha, salta en arco y aterriza sobre la tapa (su sitio final, x/y = 0)
        .to(pj, { ...SQUASH.agachado, duration: 0.05 }, 0.6)
        .to(pj, { x: 0, duration: 0.24, ease: "power1.inOut" }, 0.65)
        .to(pj, { keyframes: { y: [pjY(false), Math.min(pjY(false), 0) - esc.offsetHeight * 0.28, 0], easeEach: "sine.inOut" }, duration: 0.24 }, 0.65)
        .to(pj, { ...SQUASH.estirado, duration: 0.06 }, 0.65)
        .to(pj, { ...SQUASH.agachado, duration: 0.04 }, 0.89)
        .to(pj, { ...SQUASH.normal, duration: 0.07, ease: CURVA.rebote }, 0.93);

      ScrollTrigger.refresh();
      return () => {
        tl.scrollTrigger?.kill();
        setEnEscritorio(true);
      };
    },
    [conPin],
  );

  return (
    <section ref={raiz} aria-labelledby="ce-titulo" className={cn("relative bg-bg", conPin ? "h-[280vh]" : "py-24")}>
      <div className={cn(conPin && "sticky top-0 flex h-dvh flex-col justify-center overflow-hidden")}>
        <div className="contenedor grid gap-4 pt-[84px] md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h2 id="ce-titulo" className="text-[clamp(32px,min(4.6vw,7dvh),68px)] font-bold leading-[1.02] tracking-[-0.035em]">
              En el bus o en el escritorio.
            </h2>
            <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-muted">Es la misma App, y está instalada en tu celular como cualquier otra.</p>
          </div>
          <div aria-hidden className="flex w-fit gap-1 rounded-full bg-elev p-1 text-[14px]">
            <span className={cn("rounded-full px-4 py-1.5 transition-colors", !enEscritorio ? "bg-bg font-medium" : "text-muted")}>Celular</span>
            <span className={cn("rounded-full px-4 py-1.5 transition-colors", enEscritorio ? "bg-bg font-medium" : "text-muted")}>Escritorio</span>
          </div>
        </div>

        <div className="contenedor mt-8 md:mt-[min(56px,6dvh)]">
          {/* El escenario se mide también con el alto: título y aparatos caben en una sola vista */}
          <div
            ref={escenario}
            data-escenario
            className="relative mx-auto aspect-[4/3] w-[min(100%,calc((100dvh-300px)*1.33))] md:aspect-[16/8] md:w-[min(100%,1180px,calc((100dvh-290px)*2))]"
          >
            <div data-cel className="absolute bottom-0 left-[2%] z-10 w-[30%] md:left-[6%] md:w-[19%]">
              <Iphone etiqueta={etiquetaCaptura("celular", c)}>
                <FinanzasCelular c={c} />
              </Iphone>
            </div>
            <div data-mac className="absolute bottom-0 right-0 w-[74%] md:right-[2%] md:w-[66%]">
              <Macbook etiqueta={etiquetaCaptura("escritorio", c)}>
                <FinanzasEscritorio c={c} />
              </Macbook>
            </div>
            {/* Centavo termina parado sobre la tapa del MacBook (posición calculada sobre el borde de la tapa) */}
            <div data-salto className="pointer-events-none absolute left-[31.9%] top-[24.5%] z-20 w-[11.1%] md:left-[37.3%] md:top-[-1.1%] md:w-[9.9%]">
              <Personaje id="centavo" momento={enEscritorio ? "feliz" : "aprobando"} fluido interactivo={false} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
