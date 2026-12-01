"use client";

/** Índice de funciones: las siete áreas con su personaje, su beneficio y sus poderes en una línea. */
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Personaje, type PersonajeHandle } from "~/personajes/Personaje";
import { FICHAS } from "~/personajes/fichas";
import { TextoRevelado } from "~/motion/TextoRevelado";
import { FUNCIONES_PAGINAS, type Funcion } from "./datos";

function TarjetaFuncion({ f }: { f: Funcion }) {
  const ficha = FICHAS[f.personaje];
  const pj = useRef<PersonajeHandle>(null);
  return (
    <li>
      <Link
        href={`/funciones/${f.slug}`}
        onPointerEnter={() => pj.current?.saltar(20)}
        onFocus={() => pj.current?.saltar(20)}
        className="focus-ring group flex h-full flex-col rounded-[28px] bg-card p-6 transition-colors duration-300 hover:bg-fg hover:text-on-fg md:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <span className="rounded-full bg-bg px-3.5 py-1.5 text-[13px] font-medium text-fg">{f.modulo}</span>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-bg text-fg transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight size={18} aria-hidden />
          </span>
        </div>
        <div className="mt-6 w-[132px]">
          <Personaje ref={pj} id={ficha.id} momento={f.momento ?? ficha.momentoHero} fluido />
        </div>
        <p className="mt-6 text-[clamp(22px,2.2vw,30px)] font-bold leading-[1.08] tracking-[-0.025em]">{f.titulo}</p>
        <p className="mt-3 text-[14.5px] leading-relaxed opacity-70">{(f.pasos ?? ficha.poderes ?? []).map((p) => p.titulo).join(" · ")}</p>
        <p className="mt-auto pt-6 text-[14px] font-medium">Con {ficha.nombre} →</p>
      </Link>
    </li>
  );
}

export function IndiceFunciones() {
  return (
    <section aria-labelledby="funciones-titulo" className="seccion-verde pb-20 pt-[120px] md:pb-28 md:pt-[150px]">
      <div className="contenedor">
        <h1 id="funciones-titulo" className="sr-only">
          Todo lo que hace Poku Poku
        </h1>
        <TextoRevelado como="p" alEntrar={false} lineas={["Siete áreas.", "Una sola App."]} className="titular text-[clamp(52px,11vw,180px)]" />
        <p className="mt-6 max-w-[50ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed text-muted">
          Tus pendientes, tu agenda, tu plata, tus hábitos, tus proyectos, tus metas y tus antojos. Cada área tiene su personaje, y todas se hablan entre sí.
        </p>
        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FUNCIONES_PAGINAS.map((f) => (
            <TarjetaFuncion key={f.slug} f={f} />
          ))}
        </ul>
      </div>
    </section>
  );
}
