"use client";

/**
 * Loader de la primera visita de la sesión (máx. 2,5 s).
 * 1. Los seis personajes aparecen uno por uno (pop-in 0.6 → 1.08 → 1) formando una fila.
 * 2. Un contador sube de 0 a 100 mientras rotan frases en la voz de cada uno.
 * 3. En 100 se agachan y saltan a la vez; la cortina se abre (solo transform) y el sitio entra.
 * Se salta con clic, Enter o Escape. Con movimiento reducido: un fundido de 300 ms.
 * El hero ya está en el HTML debajo: el loader nunca bloquea el contenido.
 */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ORDEN_PERSONAJES, Personaje } from "~/personajes/Personaje";
import { CLAVE_SESION, marcarEntrada } from "~/motion/entrada";
import { CURVA, DURACION, SQUASH } from "~/motion/tokens";

const FRASES = [
  { quien: "Centavo", texto: "Contando las monedas…" },
  { quien: "Brote", texto: "Sin afán, pero ya casi." },
  { quien: "Tuerca", texto: "Ajustando tuercas…" },
  { quien: "Tic", texto: "En punto." },
  { quien: "Cima", texto: "Subiendo…" },
  { quien: "Antojo", texto: "Mirando vitrinas…" },
];

const MAXIMO_MS = 2500;

export function Loader() {
  // En el servidor siempre se dibuja (el CSS lo esconde antes de pintar si no toca); en el cliente, según el script de <head>
  const toca = useSyncExternalStore(
    () => () => {},
    () => document.documentElement.dataset.loader === "si",
    () => true,
  );
  const [terminado, setTerminado] = useState(false);
  const visible = toca && !terminado;
  const [frase, setFrase] = useState(0);
  const raiz = useRef<HTMLDivElement>(null);
  const contador = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.loader !== "si") return;
    try {
      sessionStorage.setItem(CLAVE_SESION, "1");
    } catch {}

    const el = raiz.current!;
    let terminado = false;
    let tl: gsap.core.Timeline | undefined;
    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const fin = () => {
      if (terminado) return;
      terminado = true;
      html.classList.remove("cargando");
      marcarEntrada();
      setTerminado(true);
    };

    if (reducido) {
      el.style.transition = "opacity 300ms ease";
      requestAnimationFrame(() => (el.style.opacity = "0"));
      const t = setTimeout(fin, 320);
      return () => clearTimeout(t);
    }

    let rotar: ReturnType<typeof setInterval> | undefined;
    const tope = setTimeout(() => tl?.progress(1), MAXIMO_MS + 200);

    import("~/motion/gsap").then(({ gsap }) => {
      if (terminado) return;
      const personajes = el.querySelectorAll("[data-personaje]");
      const estado = { n: 0 };
      rotar = setInterval(() => setFrase((f) => (f + 1) % FRASES.length), 300);
      tl = gsap.timeline({ onComplete: fin });
      tl.set(personajes, { transformOrigin: "50% 100%" })
        .fromTo(
          personajes,
          { scale: 0.6, opacity: 0 },
          {
            keyframes: [
              { scale: 1.08, opacity: 1, duration: 0.22, ease: "power2.out" },
              { scale: 1, duration: 0.18, ease: CURVA.rebote },
            ],
            stagger: 0.12,
          },
          0,
        )
        .to(
          estado,
          {
            n: 100,
            duration: 1.55,
            ease: "power1.inOut",
            onUpdate: () => {
              if (contador.current) contador.current.textContent = String(Math.round(estado.n));
            },
          },
          0.1,
        )
        // En 100: anticipación y salto de todos a la vez
        .to(personajes, { ...SQUASH.agachado, duration: DURACION.micro, ease: "power2.out" }, 1.68)
        .to(personajes, { ...SQUASH.estirado, y: -70, duration: DURACION.corto, ease: "power2.out" }, ">")
        .to(personajes, { y: "60vh", opacity: 0, ...SQUASH.normal, duration: 0.4, ease: CURVA.salida }, ">")
        // Cortina: se abre hacia arriba y hacia abajo
        .to(el.querySelector("[data-cortina=arriba]"), { yPercent: -100, duration: 0.5, ease: "power3.inOut" }, 1.95)
        .to(el.querySelector("[data-cortina=abajo]"), { yPercent: 100, duration: 0.5, ease: "power3.inOut" }, 1.95)
        .to(el.querySelector("[data-contenido]"), { opacity: 0, duration: DURACION.micro }, 1.95)
        .call(() => {
          // El hero empieza a entrar mientras la cortina se abre
          marcarEntrada();
        }, [], 2.0);
    });

    // Saltar: clic, Enter o Escape
    const saltar = () => {
      if (!tl) return fin();
      if (tl.time() < 1.95) tl.seek(1.95);
      tl.timeScale(2.5);
    };
    const tecla = (e: KeyboardEvent) => (e.key === "Enter" || e.key === "Escape") && saltar();
    el.addEventListener("click", saltar);
    window.addEventListener("keydown", tecla);

    return () => {
      clearTimeout(tope);
      if (rotar) clearInterval(rotar);
      el.removeEventListener("click", saltar);
      window.removeEventListener("keydown", tecla);
      tl?.kill();
    };
  }, []);

  if (!visible) return null;

  return (
    <div ref={raiz} className="loader fixed inset-0 z-[100] cursor-pointer select-none" aria-hidden>
      <div data-cortina="arriba" className="absolute inset-x-0 top-0 h-1/2 bg-canvas" />
      <div data-cortina="abajo" className="absolute inset-x-0 bottom-0 h-1/2 bg-canvas" />
      <div data-contenido className="relative flex h-full flex-col items-center justify-center gap-6 px-4">
        <div className="flex items-end justify-center gap-[2vw]">
          {ORDEN_PERSONAJES.map((id) => (
            <div key={id} data-personaje className="w-[13vw] max-w-[104px] opacity-0">
              <Personaje id={id} momento="feliz" fluido interactivo={false} />
            </div>
          ))}
        </div>
        <p className="titular num text-[clamp(72px,18vw,180px)] tabular-nums">
          <span ref={contador}>0</span>
        </p>
        <p className="h-6 text-[15px] text-muted">
          <span className="font-medium text-fg">{FRASES[frase].quien}:</span> {FRASES[frase].texto}
        </p>
        <p className="absolute bottom-6 text-[12.5px] text-dim">Toca o presiona Enter para saltar</p>
      </div>
    </div>
  );
}
