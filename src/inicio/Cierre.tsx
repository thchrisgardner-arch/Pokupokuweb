"use client";

/**
 * Cierre: titular gigante con chiste, CTA y los seis despidiéndose; Tic, el del reloj, señalando la hora.
 */
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { BotonEnlace, urlApp } from "~/ui";
import { ORDEN_PERSONAJES, Personaje } from "~/personajes/Personaje";
import { TextoRevelado } from "~/motion/TextoRevelado";
import { useGsap } from "~/motion/useGsap";
import { CURVA, DURACION } from "~/motion/tokens";

export function Cierre() {
  const raiz = useRef<HTMLElement>(null);

  useGsap(raiz, (gsap, ScrollTrigger, el) => {
    const pjs = el.querySelectorAll("[data-adios]");
    gsap.from(pjs, {
      yPercent: 100,
      duration: DURACION.largo,
      ease: CURVA.rebote,
      stagger: 0.08,
      scrollTrigger: { trigger: el, start: "top 60%", once: true },
    });
  });

  return (
    <section ref={raiz} aria-labelledby="cierre-titulo" className="seccion-verde relative overflow-hidden pt-24 md:pt-36">
      <div className="contenedor text-center">
        <h2 id="cierre-titulo" className="sr-only">
          Bueno, ya fue mucha página.
        </h2>
        <TextoRevelado como="p" lineas={["Bueno, ya fue", "mucha página."]} className="titular mx-auto whitespace-nowrap text-[clamp(30px,9.4vw,168px)] md:text-[clamp(46px,10vw,168px)]" />
        <p className="mx-auto mt-6 max-w-[38ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed">Ábrela y anota tu primer gasto. Centavo te está esperando.</p>
        <div className="mt-8 flex justify-center">
          <BotonEnlace href={urlApp()} variante="primary" tamano="lg">
            Abrir Poku Poku <ArrowUpRight size={18} aria-hidden />
          </BotonEnlace>
        </div>
      </div>
      <div aria-hidden className="mx-auto mt-16 flex max-w-[1100px] items-end justify-center gap-[1%] overflow-hidden px-2">
        {ORDEN_PERSONAJES.map((id) => (
          <div key={id} data-adios className="w-[15.5%] max-w-[170px]">
            <Personaje id={id} momento={id === "tic" ? "senalando" : id === "centavo" ? "saludo" : "despedida"} fluido sinCupo />
          </div>
        ))}
      </div>
    </section>
  );
}
