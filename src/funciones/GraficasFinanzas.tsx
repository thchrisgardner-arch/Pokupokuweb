"use client";

/**
 * /funciones/finanzas · «Gráficas»: la pestaña Gráficas de Finanzas de la App (src/modules/finance/GraficasTab.tsx),
 * que se puede tocar: gastos e ingresos por separado, todas las categorías y, al abrir una, sus movimientos.
 * Datos de muestra: los totales son los mismos de los mockups (RESUMEN_FINANZAS) y cada categoría es la suma de
 * sus movimientos.
 */
import { useRef, useState } from "react";
import { Banknote, CarFront, ChevronDown, HeartPulse, House, Laptop, Popcorn, Repeat, Shapes, ShoppingBag, Utensils, Zap, type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";
import { formatCOP, formatKpiCOP, pct, sum } from "@/utils/money";
import { useGsap } from "~/motion/useGsap";
import { CURVA, DURACION } from "~/motion/tokens";
import { Segmented } from "~/ui";

type Tipo = "gasto" | "ingreso";
interface Categoria {
  nombre: string;
  Icono: LucideIcon;
  movimientos: [nombre: string, dia: string, monto: number][];
}

const DATOS: Record<Tipo, { titulo: string; categorias: Categoria[]; meses: number[] }> = {
  gasto: {
    titulo: "Gastos por categoría",
    meses: [5_200_000, 5_700_000, 6_900_000, 5_500_000, 6_400_000, 6_000_000],
    categorias: [
      { nombre: "Vivienda", Icono: House, movimientos: [["Arriendo", "5 nov", 1_900_000], ["Administración", "8 nov", 300_000]] },
      { nombre: "Alimentación", Icono: Utensils, movimientos: [["Mercado del mes", "7 nov", 780_000], ["Mercado", "18 nov", 410_000], ["Almuerzos", "20 nov", 160_000]] },
      { nombre: "Transporte", Icono: CarFront, movimientos: [["Gasolina", "3 nov", 480_000], ["Taxis", "14 nov", 200_000]] },
      { nombre: "Servicios", Icono: Zap, movimientos: [["Luz", "10 nov", 290_000], ["Internet", "12 nov", 120_000], ["Agua", "15 nov", 110_000]] },
      { nombre: "Compras personales", Icono: ShoppingBag, movimientos: [["Zapatos", "16 nov", 320_000], ["Ropa", "21 nov", 170_000]] },
      { nombre: "Salud", Icono: HeartPulse, movimientos: [["Odontólogo", "19 nov", 260_000], ["Farmacia", "22 nov", 100_000]] },
      { nombre: "Entretenimiento", Icono: Popcorn, movimientos: [["Concierto", "15 nov", 180_000], ["Cine", "22 nov", 60_000]] },
      { nombre: "Suscripciones", Icono: Repeat, movimientos: [["Gimnasio en línea", "2 nov", 90_000], ["Música y series", "4 nov", 70_000]] },
    ],
  },
  ingreso: {
    titulo: "Ingresos por categoría",
    meses: [7_000_000, 7_400_000, 7_000_000, 8_100_000, 7_600_000, 8_500_000],
    categorias: [
      { nombre: "Salario", Icono: Banknote, movimientos: [["Nómina, primera quincena", "15 nov", 3_500_000], ["Nómina, segunda quincena", "30 nov", 3_500_000]] },
      { nombre: "Freelance", Icono: Laptop, movimientos: [["Anticipo de Monni", "9 nov", 800_000], ["Diseño de menú", "20 nov", 400_000]] },
      { nombre: "Otros ingresos", Icono: Shapes, movimientos: [["Intereses de ahorros", "30 nov", 300_000]] },
    ],
  },
};
const MESES = ["Jun", "Jul", "Ago", "Sep", "Oct", "Nov"];

const mezcla = (p: number, con: string) => `color-mix(in srgb, var(--color-brand) ${p}%, ${con})`;
/** Los mismos tonos de la App: las 5 series y después más verdes y grises */
const TONOS = [
  ...[1, 2, 3, 4, 5].map((n) => ({ color: `var(--serie-${n})`, tinta: `var(--tinta-${n})` })),
  { color: mezcla(55, "#000000"), tinta: "#ffffff" },
  { color: mezcla(45, "#ffffff"), tinta: "#0a0a0a" },
  { color: "#4a4a4a", tinta: "#ffffff" },
];

const totalDe = (c: Categoria) => sum(c.movimientos.map((m) => m[2]));

function Dona({ titulo, valores, total, foco }: { titulo: string; valores: number[]; total: number; foco: { nombre: string; i: number } | null }) {
  const C = 2 * Math.PI * 78;
  const largos = valores.map((v) => (v / total) * C);
  return (
    <div className="relative mx-auto w-full max-w-[260px]">
      <svg viewBox="0 0 200 200" className="w-full -rotate-90 overflow-visible" role="img" aria-label={`${titulo}, total ${formatCOP(total)}`}>
        {largos.map((l, i) => (
          <circle
            key={i}
            cx="100"
            cy="100"
            r="78"
            fill="none"
            stroke={TONOS[i].color}
            strokeWidth={foco?.i === i ? 30 : 24}
            strokeDasharray={`${Math.max(0.5, l - 1.8)} ${C}`}
            strokeDashoffset={-sum(largos.slice(0, i))}
            className={cn("transition-[stroke-width,opacity] duration-300", foco && foco.i !== i && "opacity-35")}
          />
        ))}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div className="max-w-[60%]">
          <p className="text-[13px] leading-snug text-muted">{foco ? foco.nombre : "Total"}</p>
          <p className="figure text-[28px] leading-tight">{formatKpiCOP(foco ? valores[foco.i] : total)}</p>
          <p className="num text-[12.5px] text-muted">{foco ? `${Math.round(pct(valores[foco.i], total))} %` : "Noviembre"}</p>
        </div>
      </div>
    </div>
  );
}

export function GraficasFinanzas() {
  const raiz = useRef<HTMLElement>(null);
  const [tipo, setTipo] = useState<Tipo>("gasto");
  const [abierta, setAbierta] = useState<number | null>(null);
  const d = DATOS[tipo];
  const valores = d.categorias.map(totalDe);
  const total = sum(valores);
  const mayor = Math.max(...d.meses);

  useGsap(raiz, (gsap, _ScrollTrigger, el) => {
    gsap.from(el.querySelectorAll("[data-tarjeta]"), {
      y: 50,
      opacity: 0,
      duration: DURACION.largo,
      ease: CURVA.entrada,
      stagger: 0.1,
      scrollTrigger: { trigger: el.querySelector("[data-tarjeta]"), start: "top 85%", once: true },
    });
  });

  return (
    <section ref={raiz} aria-labelledby="graficas-finanzas" className="bg-bg py-20 md:py-28">
      <div className="contenedor">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Gráficas</p>
            <h2 id="graficas-finanzas" className="mt-3 max-w-[18ch] text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
              Lo que entra y lo que sale, por separado.
            </h2>
            <p className="mt-5 max-w-[48ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-muted">
              Todas tus categorías, sin esconder ninguna. Por mes, por año o todo tu historial. Toca una y mira sus movimientos.
            </p>
          </div>
          <Segmented
            size="md"
            label="Qué ver en la gráfica"
            className="shrink-0 self-center md:self-end"
            value={tipo}
            onChange={(v) => {
              setTipo(v);
              setAbierta(null);
            }}
            options={[
              { value: "gasto", label: "Gastos" },
              { value: "ingreso", label: "Ingresos" },
            ]}
          />
        </div>

        <div className="mt-12 grid items-start gap-4 md:grid-cols-2">
          <div data-tarjeta className="card flex flex-col gap-8 p-6 md:p-8">
            <h3 className="text-[18px] font-bold tracking-[-0.02em]">{d.titulo}</h3>
            <Dona titulo={d.titulo} valores={valores} total={total} foco={abierta === null ? null : { nombre: d.categorias[abierta].nombre, i: abierta }} />
            <div>
              <p className="text-[14px] font-bold">Mes a mes</p>
              <ul className="mt-4 grid grid-cols-6 gap-2">
                {d.meses.map((v, i) => (
                  <li key={MESES[i]} className="text-center">
                    <span className="flex h-[110px] items-end" aria-hidden>
                      <span
                        className={cn("mx-auto block w-full max-w-[36px] rounded-full transition-[height] duration-500", i === MESES.length - 1 ? "bg-brand" : "bg-line-strong")}
                        style={{ height: `${pct(v, mayor)}%` }}
                      />
                    </span>
                    <span className="mt-2 block text-[12.5px] text-muted">{MESES[i]}</span>
                    <span className="sr-only">{formatCOP(v)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div data-tarjeta className="card p-4 md:p-6">
            <h3 className="px-2 pt-2 text-[18px] font-bold tracking-[-0.02em]">Todas las categorías ({d.categorias.length})</h3>
            <ul className="mt-3 divide-y divide-line">
              {d.categorias.map(({ nombre, Icono, movimientos }, i) => {
                const activa = abierta === i;
                return (
                  <li key={nombre}>
                    <button
                      type="button"
                      aria-expanded={activa}
                      onClick={() => setAbierta(activa ? null : i)}
                      className="focus-ring flex w-full cursor-pointer items-center gap-3 rounded-[12px] px-2 py-3 text-left"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full" style={{ background: TONOS[i].color, color: TONOS[i].tinta }} aria-hidden>
                        <Icono size={17} strokeWidth={2.25} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-3 text-[15px]">
                          <span className="min-w-0">{nombre}</span>
                          <span className="num shrink-0 font-medium">{formatCOP(valores[i])}</span>
                        </span>
                        <span className="mt-0.5 flex justify-between gap-3 text-[12.5px] text-muted">
                          <span>
                            {movimientos.length} {movimientos.length === 1 ? "movimiento" : "movimientos"}
                          </span>
                          <span className="num">{Math.round(pct(valores[i], total))} %</span>
                        </span>
                      </span>
                      <ChevronDown size={18} className={cn("shrink-0 text-muted transition-transform duration-200", activa && "rotate-180")} aria-hidden />
                    </button>
                    {activa ? (
                      <ul className="mb-3 rounded-[18px] bg-bg px-4 py-2 text-[14px]">
                        {movimientos.map(([n, dia, monto]) => (
                          <li key={n} className="flex items-baseline justify-between gap-3 py-2">
                            <span className="min-w-0">
                              {n} <span className="text-[12.5px] text-muted">· {dia}</span>
                            </span>
                            <span className="num shrink-0">{formatCOP(monto)}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <p className="mt-6 text-[13px] text-dim">Ejemplo con datos de muestra. En la App salen de tus propios movimientos.</p>
      </div>
    </section>
  );
}
