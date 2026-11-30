"use client";

/**
 * Loader de la primera visita de la sesión (máx. 2,5 s).
 * 1. Los seis personajes aparecen uno por uno (pop-in 0.6 → 1.08 → 1) formando una fila.
 * 2. Un contador sube de 0 a 100 mientras rotan frases en la voz de cada uno.
 * 3. En 100 se agachan y saltan; si su puesto en el hero está a la vista (data-hero-pj), vuelan hasta él
 *    (FLIP: se mide el destino antes de animar) y el hero los recibe sin otra entrada. Los demás caen.
 *    La cortina se abre (solo transform) y el sitio entra.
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
    () => document.documentElement.dataset.loader === "si" && !window.__pokuEntrada,
    () => true,
  );
  const [terminado, setTerminado] = useState(false);
  const visible = toca && !terminado;
  const [frase, setFrase] = useState(0);
  const raiz = useRef<HTMLDivElement>(null);
  const contador = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    // Al volver desde /empresas (navegación interna) el sitio ya entró: no hay loader
    if (html.dataset.loader !== "si" || window.__pokuEntrada) return;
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
      const personajes = el.querySelectorAll<HTMLElement>("[data-personaje]");
      const estado = { n: 0 };
      // FLIP: destino de cada uno en el hero (el hero ya está pintado debajo, sin animar, con el scroll arriba)
      const alto = window.innerHeight;
      const vuelos = [...personajes].map((p) => {
        const destino = document.querySelector<HTMLElement>(`[data-hero-pj="${p.dataset.personaje}"]`);
        const d = destino?.getBoundingClientRect();
        if (!d || !d.width || d.top > alto || d.top + d.width < 0) return null;
        const o = p.getBoundingClientRect();
        // Origen abajo al centro: se alinea el pie del personaje con el pie del destino (cuadrado: alto = ancho)
        return { x: d.left + d.width / 2 - (o.left + o.width / 2), y: d.top + d.width - o.bottom, s: d.width / o.width };
      });
      const vuelan = [...personajes].filter((_, i) => vuelos[i]);
      const caen = [...personajes].filter((_, i) => !vuelos[i]);
      window.__pokuVuelo = vuelan.map((p) => p.dataset.personaje!);
      rotar = setInterval(() => setFrase((f) => (f + 1) % FRASES.length), 300);
      const linea = gsap.timeline({ onComplete: fin });
      tl = linea;
      linea.set(personajes, { transformOrigin: "50% 100%" })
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
        .addLabel("salto", ">");
      if (caen.length)
        linea.to(caen, { ...SQUASH.estirado, y: -70, duration: DURACION.corto, ease: "power2.out" }, "salto").to(
          caen,
          { y: "60vh", opacity: 0, ...SQUASH.normal, duration: 0.4, ease: CURVA.salida },
          ">",
        );
      vuelan.forEach((p) => {
        const v = vuelos[[...personajes].indexOf(p)]!;
        linea.to(p, { x: v.x, duration: 0.62, ease: "power2.inOut" }, "salto")
          .to(p, { scaleX: v.s, scaleY: v.s, duration: 0.62, ease: "power2.inOut" }, "salto")
          // Arco: sube y luego baja a su puesto
          .to(p, { y: Math.min(-60, v.y - 60), duration: 0.24, ease: "power2.out" }, "salto")
          .to(p, { y: v.y, duration: 0.38, ease: "power2.in" }, "salto+=0.24")
          .to(p, { opacity: 0, duration: 0.12 }, "salto+=0.6");
      });
      linea
        // Cortina: se abre hacia arriba y hacia abajo
        .to(el.querySelector("[data-cortina=arriba]"), { yPercent: -100, duration: 0.5, ease: "power3.inOut" }, 1.95)
        .to(el.querySelector("[data-cortina=abajo]"), { yPercent: 100, duration: 0.5, ease: "power3.inOut" }, 1.95)
        .to(el.querySelectorAll("[data-texto]"), { opacity: 0, duration: DURACION.micro }, 1.95)
        // El hero entra mientras la cortina se abre; si hay vuelos, justo cuando aterrizan
        .call(() => marcarEntrada(), [], vuelan.length ? "salto+=0.58" : 2.0);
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
            <div key={id} data-personaje={id} className="relative z-10 w-[13vw] max-w-[104px] opacity-0">
              <Personaje id={id} momento="feliz" fluido interactivo={false} />
            </div>
          ))}
        </div>
        <p data-texto className="titular num text-[clamp(72px,18vw,180px)] tabular-nums">
          <span ref={contador}>0</span>
        </p>
        <p data-texto className="h-6 text-[15px] text-muted">
          <span className="font-medium text-fg">{FRASES[frase].quien}:</span> {FRASES[frase].texto}
        </p>
        <p data-texto className="absolute bottom-6 text-[12.5px] text-dim">Toca o presiona Enter para saltar</p>
      </div>
    </div>
  );
}
