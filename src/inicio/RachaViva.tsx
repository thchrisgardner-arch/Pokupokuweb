"use client";

/**
 * Racha viva: el personaje principal muestra la racha (igual que el pop-up diario de la App, 2027/src/lib/asistentes/nivelRacha.ts).
 * Videos de Centavo copiados de 2027/public/asistentes/racha/video. Solo corren en pantalla; con movimiento reducido
 * queda la imagen fija.
 */
import { useEffect, useRef } from "react";
import { useEnPantalla } from "~/motion/hooks";
import { useMotion } from "~/motion/MotionProvider";

const NIVELES = [
  { id: "brillo", titulo: "Le brillan los ojos", cuando: "Desde 7 días", fondo: "bg-[linear-gradient(160deg,#86f27a,#2fbf4f)]", oscuro: false },
  { id: "ojos-candela", titulo: "Ojos de candela", cuando: "Desde 30 días", fondo: "bg-[linear-gradient(180deg,#e2501f,#f4a62a_70%,#ffd84d)]", oscuro: false },
  { id: "candela", titulo: "En candela", cuando: "Desde 100 días", fondo: "bg-[radial-gradient(circle_at_50%_55%,#ffcf4a,#ff9a1f_55%,#f2780f)]", oscuro: false },
  { id: "congelado", titulo: "Racha congelada", cuando: "Días sin anotar, los protectores la salvan", fondo: "bg-[linear-gradient(180deg,#d6f1ff,#6fb6ec)]", oscuro: true },
  { id: "bravo", titulo: "Bravo", cuando: "Son las 6 p. m. y hoy no has anotado nada", fondo: "bg-[radial-gradient(circle_at_50%_55%,#1e1e1e,#050505)]", oscuro: false },
] as const;

function Clip({ id, titulo }: { id: string; titulo: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useEnPantalla(ref, "0px");
  const { reducido } = useMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (visible && !reducido) v.play().catch(() => {});
    else v.pause();
  }, [visible, reducido]);

  return (
    <video
      ref={ref}
      src={`/asistentes/racha/centavo-${id}.mp4`}
      poster={`/asistentes/racha/centavo-${id}.webp`}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`Centavo: ${titulo}`}
      className="aspect-square w-full object-cover [mask-image:radial-gradient(circle_at_50%_55%,#000_55%,transparent_72%)]"
    />
  );
}

export function RachaViva() {
  return (
    <div className="card mt-4 p-6 md:p-8">
      <p className="text-[14px] font-bold">Tu racha se nota en tu personaje</p>
      <p className="mt-1 max-w-[60ch] text-[14.5px] text-muted">
        Cada día, tu personaje principal te recibe con tu racha. Mientras más días seguidos, más se enciende. Y si lo dejas solo, también se nota.
      </p>
      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {NIVELES.map((n) => (
          <li key={n.id} className={`flex w-[calc(50%-6px)] flex-col overflow-hidden rounded-[22px] sm:w-[calc(33.333%-8px)] lg:w-[calc(20%-9.6px)] ${n.fondo} ${n.oscuro ? "text-[#0b3a5c]" : "text-white"}`}>
            <Clip id={n.id} titulo={n.titulo} />
            <div className="px-4 pb-5 text-center">
              <p className="text-[16px] font-bold">{n.titulo}</p>
              <p className={`mt-1 text-[12.5px] ${n.oscuro ? "text-[#0b3a5c]/75" : "text-white/80"}`}>{n.cuando}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
