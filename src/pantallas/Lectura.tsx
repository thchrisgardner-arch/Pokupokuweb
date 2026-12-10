"use client";

/**
 * Lectura en los mockups, con la maquetación de la App (src/modules/salud/LecturaPanel.tsx): el catálogo
 * «Mis libros» y el libro abierto con sus capítulos. En bucle: se toca «Terminé el capítulo», sube la hoja
 * de estrellas desde abajo y el capítulo queda calificado. Portadas dibujadas con títulos inventados (no
 * usamos portadas reales de editoriales).
 */
import { useRef } from "react";
import { BookOpen, Check, Plus, Star } from "lucide-react";
import { cn } from "@/utils/cn";
import { useBucle } from "~/motion/bucle";
import { useFormatoPantalla } from "./formato";
import { Marco } from "./Modulos";

const AMARILLO = "#f5b301";

const LIBROS = [
  { titulo: "El faro del norte", fondo: "#B5D4F4", tinta: "#0C447C", avance: 42, cap: "cap. 9 de 21" },
  { titulo: "Café de las tres", fondo: "#FAC775", tinta: "#633806", avance: 15, cap: "cap. 3 de 18" },
  { titulo: "Mar adentro", fondo: "#cff5cf", tinta: "#126f35", estrellas: 5 },
] as const;

function Estrellas({ valor, tam }: { valor: number; tam: number }) {
  return (
    <span className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={tam}
          strokeWidth={1.8}
          className="transition-colors duration-200"
          style={n <= valor ? { color: AMARILLO, fill: AMARILLO } : { color: "var(--color-line-strong)" }}
        />
      ))}
    </span>
  );
}

function Catalogo() {
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-[17px] font-bold">Mis libros</p>
          <p className="text-[12px] text-muted">2 leyendo · 1 leído</p>
        </div>
        <span className="flex h-9 items-center gap-1 rounded-full bg-fg px-3 text-[13px] font-medium text-on-fg">
          <Plus size={15} /> Agregar
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {LIBROS.map((l) => (
          <div key={l.titulo} className="flex min-w-0 flex-col gap-1 rounded-[14px] bg-bg p-1.5">
            <span className="relative flex aspect-[2/3] items-end overflow-hidden rounded-[10px] p-2" style={{ background: l.fondo, color: l.tinta }}>
              <span className="text-[11.5px] leading-[1.1] font-bold">{l.titulo}</span>
              <span
                className={cn(
                  "absolute top-1 left-1 rounded-full px-1.5 py-px text-[9.5px] font-medium text-[#0a0a0a]",
                  "estrellas" in l ? "bg-[var(--char-lime)]" : "bg-white",
                )}
              >
                {"estrellas" in l ? "Leído" : "Leyendo"}
              </span>
            </span>
            {"estrellas" in l ? (
              <Estrellas valor={l.estrellas} tam={9} />
            ) : (
              <>
                <span className="block h-1 overflow-hidden rounded-full bg-elev">
                  <span className="block h-full rounded-full bg-brand" style={{ width: `${l.avance}%` }} />
                </span>
                <span className="num truncate text-[10px] text-muted">{l.avance}% · {l.cap}</span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Capítulos del libro abierto; el 9 se termina y queda calificado en el último paso */
function Capitulos({ paso }: { paso: number }) {
  const listo = paso === 3;
  return (
    <div className="card p-4">
      <p className="text-[14px] font-bold">El faro del norte · capítulos</p>
      <div className="mt-3 grid gap-2">
        {[7, 8].map((n) => (
          <div key={n} className="flex items-center gap-2.5 rounded-[12px] bg-bg px-3 py-2 text-[13px]">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--char-lime)] text-[#0a0a0a]">
              <Check size={12} strokeWidth={2.5} />
            </span>
            <span className="flex-1">
              Cap. {n} <span className="text-muted">· págs. {n * 20 - 19}–{n * 20}</span>
            </span>
            <Estrellas valor={n === 7 ? 4 : 5} tam={11} />
          </div>
        ))}
        {listo ? (
          <div className="animar-entrada flex items-center gap-2.5 rounded-[12px] bg-bg px-3 py-2 text-[13px]">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--char-lime)] text-[#0a0a0a]">
              <Check size={12} strokeWidth={2.5} />
            </span>
            <span className="flex-1">
              Cap. 9 <span className="text-muted">· págs. 161–180</span>
            </span>
            <Estrellas valor={4} tam={11} />
          </div>
        ) : (
          <div className="rounded-[12px] bg-bg px-3 py-2 ring-2 ring-fg">
            <div className="flex items-center gap-2.5 text-[13px]">
              <BookOpen size={17} />
              <span className="flex-1 font-bold">
                Cap. 9 <span className="font-normal text-muted">· págs. 161–180</span>
              </span>
              <span className="num text-[11.5px] text-muted">14 de 20</span>
            </div>
            <span
              className={cn(
                "mt-2 flex h-8 w-full items-center justify-center gap-1.5 rounded-full bg-fg text-[12.5px] font-medium text-on-fg transition-transform duration-200",
                paso === 1 && "scale-[0.96] opacity-80",
              )}
            >
              <Check size={14} /> Terminé el capítulo
            </span>
          </div>
        )}
        <div className="flex items-center gap-2.5 rounded-[12px] bg-bg px-3 py-2 text-[13px] text-muted">
          <span className="h-5 w-5 rounded-full border-2 border-line-strong" />
          Cap. 10 · págs. 181–200
        </div>
      </div>
    </div>
  );
}

/** La hoja de estrellas (en el celular sube desde abajo; en el computador va en la columna) */
function Hoja({ flotante }: { flotante: boolean }) {
  return (
    <div className={cn("animar-entrada bg-bg p-5", flotante ? "absolute inset-x-0 bottom-0 rounded-t-[26px] pb-8" : "card")}>
      {flotante ? <span className="mx-auto mb-3 block h-1 w-10 rounded-full bg-line-strong" /> : null}
      <p className="text-[18px] font-bold">¡Terminaste el capítulo 9!</p>
      <p className="mt-0.5 text-[12.5px] text-muted">¿Qué te pareció?</p>
      <div className="my-4 flex justify-center">
        <Estrellas valor={4} tam={30} />
      </div>
      <div className="rounded-[12px] bg-card p-2.5 text-[13px] text-dim">Una nota corta (opcional)…</div>
      <div className="mt-3 flex justify-end gap-2">
        <span className="flex h-9 items-center rounded-full bg-card px-3.5 text-[13px] font-medium">Ahora no</span>
        <span className="flex h-9 items-center gap-1 rounded-full bg-fg px-3.5 text-[13px] font-medium text-on-fg">
          <Check size={14} /> Guardar
        </span>
      </div>
    </div>
  );
}

export function PantallaLectura() {
  const celular = useFormatoPantalla() === "celular";
  const caja = useRef<HTMLDivElement>(null);
  // 0 capítulo en curso · 1 se toca «Terminé el capítulo» · 2 la hoja de estrellas · 3 queda calificado
  const { paso, vuelta } = useBucle(caja, [2000, 800, 2800, 2600]);
  return (
    <div ref={caja} className="h-full">
      <Marco titulo="Salud y hábitos" pestanas={["Hábitos", "Entrenamiento", "Alimentación", "Lectura"]} activa={3} nav="habitos">
        <Catalogo />
        {celular ? (
          <div className="mt-3">
            <Capitulos paso={paso} />
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <Capitulos paso={paso} />
            {paso === 2 ? <Hoja key={vuelta} flotante={false} /> : null}
          </div>
        )}
        {celular && paso === 2 ? (
          <div key={vuelta} className="absolute inset-0 z-50">
            <div className="animar-entrada absolute inset-0 bg-black/35" />
            <Hoja flotante />
          </div>
        ) : null}
      </Marco>
    </div>
  );
}
