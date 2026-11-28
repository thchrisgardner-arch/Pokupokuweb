"use client";

/**
 * Ticker de frases cortas. Corre solo; al hacer scroll acelera según la velocidad y cambia de dirección
 * al subir. Con movimiento reducido queda quieto.
 */
import { useRef } from "react";
import { useGsap } from "~/motion/useGsap";

const FRASES = ["Tu plata", "Tus hábitos", "Tus proyectos", "Tus metas", "Sin culpa", "Hecha para Colombia", "Tus datos en tu dispositivo"];

function Grupo({ oculto }: { oculto?: boolean }) {
  return (
    <ul aria-hidden={oculto || undefined} className="flex shrink-0 items-center">
      {FRASES.map((f) => (
        <li key={f} className="flex items-center">
          <span className="titular whitespace-nowrap px-[0.35em] text-[clamp(34px,6vw,88px)] leading-none">{f}</span>
          <span aria-hidden className="mx-[0.35em] h-[0.4em] w-[0.4em] shrink-0 rounded-full bg-brand text-[clamp(34px,6vw,88px)]" />
        </li>
      ))}
    </ul>
  );
}

export function Ticker() {
  const raiz = useRef<HTMLElement>(null);

  useGsap(raiz, (gsap, ScrollTrigger, el) => {
    const pista = el.querySelector(".ticker-pista");
    const bucle = gsap.to(pista, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
    // Margen para poder correr en reversa (al subir) sin chocar con el inicio
    bucle.totalTime(38 * 500);
    let direccion = 1;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (s) => {
        direccion = s.direction;
        const empuje = Math.min(Math.abs(s.getVelocity()) / 220, 6);
        gsap.to(bucle, { timeScale: direccion * (1 + empuje), duration: 0.2, overwrite: true });
        gsap.to(bucle, { timeScale: direccion, duration: 1.2, delay: 0.2, ease: "power2.out" });
      },
      onToggle: (s) => (s.isActive ? bucle.play() : bucle.pause()),
    });
    return () => st.kill();
  });

  return (
    <section ref={raiz} aria-label="Tu plata, tus hábitos, tus proyectos y tus metas. Sin culpa. Hecha para Colombia. Tus datos en tu dispositivo." className="overflow-hidden bg-fg py-6 text-on-fg md:py-8">
      <div className="ticker-pista">
        <Grupo />
        <Grupo oculto />
      </div>
    </section>
  );
}
