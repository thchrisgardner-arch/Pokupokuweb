"use client";

/**
 * Pantallas de celular (402 × 874) para los poderes de Centavo, con datos de ejemplo y la misma
 * maquetación de la App: presupuestos, Pregúntale a Centavo, ¿En qué se va tu plata? y metas de ahorro.
 * Gráficos con la paleta de la App (--serie-*): verde marca, negro y grises.
 */
import { Send } from "lucide-react";
import { cn } from "@/utils/cn";
import { formatCOP } from "@/utils/money";
import type { Momento } from "@/lib/asistentes/tipos";
import { Burbuja as BurbujaModulo, Marco as MarcoModulo } from "./Modulos";

function Marco({ titulo, pestana, children }: { titulo: string; pestana: number; children: React.ReactNode }) {
  return (
    <MarcoModulo titulo={titulo} pestanas={["Resumen", "Movimientos", "Ahorros"]} activa={pestana} nav="finanzas">
      {children}
    </MarcoModulo>
  );
}

function Burbuja({ momento, children }: { momento: Momento; children: React.ReactNode }) {
  return (
    <BurbujaModulo id="centavo" nombre="Centavo" momento={momento}>
      {children}
    </BurbujaModulo>
  );
}

const PRESUPUESTOS = [
  { cat: "Alimentación", gastado: 656_000, tope: 800_000 },
  { cat: "Transporte", gastado: 118_000, tope: 250_000 },
  { cat: "Ocio", gastado: 96_000, tope: 300_000 },
  { cat: "Domicilios", gastado: 61_000, tope: 150_000 },
];

export function PantallaPresupuestos() {
  return (
    <Marco titulo="Finanzas" pestana={0}>
      <div className="card p-4">
        <p className="text-[15px] font-bold">Presupuestos del mes</p>
        <p className="mt-0.5 text-[12.5px] text-muted">Al 80 % te aviso.</p>
        <ul className="mt-4 flex flex-col gap-4">
          {PRESUPUESTOS.map((p) => {
            const pct = Math.round((p.gastado / p.tope) * 100);
            const alerta = pct >= 80;
            return (
              <li key={p.cat}>
                <div className="flex items-baseline justify-between text-[14px]">
                  <span className="font-medium">{p.cat}</span>
                  <span className="num text-muted">
                    {formatCOP(p.gastado)} / {formatCOP(p.tope)}
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-elev">
                  <div className={cn("h-full rounded-full", alerta ? "bg-warn-fill" : "bg-brand")} style={{ width: `${pct}%` }} />
                </div>
                {alerta ? <p className="mt-1 text-[12px] font-medium text-warn">Vas en el {pct} %</p> : null}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mt-3">
        <Burbuja momento="preocupado">Vas en el 82 % de Alimentación. Te quedan {formatCOP(144_000)}: unos {formatCOP(18_000)} por día.</Burbuja>
      </div>
    </Marco>
  );
}

export function PantallaPregunta() {
  return (
    <Marco titulo="Finanzas" pestana={0}>
      <div className="card p-4">
        <p className="text-[15px] font-bold">Pregúntale a Centavo</p>
        <div className="mt-3 flex h-11 items-center gap-2 rounded-full bg-bg pl-4 pr-1.5 text-[14px]">
          <span className="flex-1">¿Cuánto gasté en Rappi?</span>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-fg text-on-fg">
            <Send size={14} aria-hidden />
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["¿En qué gasté más este mes?", "¿Cuánto llevo ahorrado?", "¿Gasté más que el mes pasado?"].map((s) => (
            <span key={s} className="rounded-full border border-line-strong px-3 py-1.5 text-[12px] text-muted">
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-col gap-2">
        <Burbuja momento="aprobando">
          Este mes en Rappi van {formatCOP(100_000)}, en 4 pedidos. El mes pasado fueron {formatCOP(150_000)}.
        </Burbuja>
        <p className="px-2 text-[12px] text-muted">Respondido con tus cifras, en este dispositivo.</p>
      </div>
    </Marco>
  );
}

const CONCEPTOS = [
  { nombre: "Mercado", monto: 612_000, veces: 5, sube: false },
  { nombre: "Rappi", monto: 100_000, veces: 4, sube: false },
  { nombre: "Taxi", monto: 86_000, veces: 6, sube: true },
  { nombre: "Gimnasio", monto: 95_000, veces: 1, sube: false },
  { nombre: "Cine", monto: 54_000, veces: 2, sube: true },
];

export function PantallaEnQueSeVa() {
  const total = CONCEPTOS.reduce((s, c) => s + c.monto, 0);
  const series = ["var(--serie-1)", "var(--serie-2)", "var(--serie-3)", "var(--serie-4)", "var(--serie-5)"];
  return (
    <Marco titulo="Finanzas" pestana={0}>
      <div className="card p-4">
        <p className="text-[15px] font-bold">¿En qué se va tu plata?</p>
        <p className="mt-0.5 text-[12.5px] text-muted">Noviembre 2026</p>
        {/* Barra apilada con la paleta de la App */}
        <div className="mt-4 flex h-3 overflow-hidden rounded-full">
          {CONCEPTOS.map((c, i) => (
            <span key={c.nombre} style={{ width: `${(c.monto / total) * 100}%`, background: series[i] }} />
          ))}
        </div>
        <ul className="mt-4 flex flex-col gap-3">
          {CONCEPTOS.map((c, i) => (
            <li key={c.nombre} className="flex items-center gap-3 text-[14px]">
              <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: series[i] }} />
              <span className="flex-1">
                <span className="font-medium">{c.nombre}</span>
                <span className="block text-[12px] text-muted">
                  {c.veces} {c.veces === 1 ? "vez" : "veces"} · {Math.round((c.monto / total) * 100)} %{c.sube ? " · sube" : ""}
                </span>
              </span>
              <span className="num font-medium">{formatCOP(c.monto)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-3">
        <Burbuja momento="sorprendido">Lo que más se llevó fue Mercado: {formatCOP(612_000)}. El taxi subió frente a octubre.</Burbuja>
      </div>
    </Marco>
  );
}

export function PantallaMetaAhorro() {
  const actual = 1_200_000;
  const objetivo = 3_000_000;
  const pct = Math.round((actual / objetivo) * 100);
  return (
    <Marco titulo="Finanzas" pestana={2}>
      <div className="card-inverse card p-5">
        <p className="text-[14px] font-bold">Viaje a Cartagena</p>
        <p className="figure mt-5 text-[40px]">{formatCOP(actual)}</p>
        <p className="mt-1 text-[12.5px] text-on-fg/70">de {formatCOP(objetivo)} · {pct} %</p>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-on-fg/15">
          <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <div className="card mt-3 p-4">
        <p className="text-[14px] font-bold">Plan de aporte</p>
        <ul className="mt-3 flex flex-col gap-2 text-[14px]">
          <li className="flex justify-between">
            Aporte <span className="font-medium">{formatCOP(300_000)} cada mes</span>
          </li>
          <li className="flex justify-between">
            Próximo aporte <span className="font-medium">15 de diciembre</span>
          </li>
          <li className="flex justify-between">
            Llegas <span className="font-medium">en junio de 2027</span>
          </li>
        </ul>
      </div>
      <div className="mt-3">
        <Burbuja momento="orgulloso">Con {formatCOP(300_000)} cada mes llegas en junio. Vas al día con los aportes.</Burbuja>
      </div>
    </Marco>
  );
}
