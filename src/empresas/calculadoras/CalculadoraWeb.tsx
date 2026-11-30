"use client";

/**
 * Una calculadora de la app, funcionando en la web sin registro. Los valores legales salen de
 * parametros-legales.json (la misma fuente de la app) y se toman los vigentes EN LA FECHA DE HOY (Bogotá).
 * Si falta uno (por ejemplo, el 1 de enero antes de actualizar), lo dice en vez de calcular mal.
 */
import { useMemo } from "react";
import { parametrosEnFecha, type FilaParametro } from "@/lib/calculadoras/parametros";
import { CalcPrecio } from "@/components/calculadoras/CalcPrecio";
import { CalcMargen } from "@/components/calculadoras/CalcMargen";
import { CalcEquilibrio } from "@/components/calculadoras/CalcEquilibrio";
import { CalcIndependiente } from "@/components/calculadoras/CalcIndependiente";
import { CalcFacturacion } from "@/components/calculadoras/CalcFacturacion";
import datos from "@/datos/parametros-legales.json";
import { calculadoraPorSlug, hoyBogota } from "./datos";

interface Fila extends FilaParametro {
  descripcion?: string;
  fuente_nombre?: string;
}

const LISTA = datos.parametros as Fila[];

function Fuentes({ claves, fecha }: { claves: readonly string[]; fecha: string }) {
  const filas = claves
    .map((c) => LISTA.filter((p) => p.clave === c && p.vigente_desde <= fecha && (!p.vigente_hasta || p.vigente_hasta >= fecha))[0])
    .filter((f): f is Fila => !!f);
  // Una línea por fuente (varias claves comparten la misma norma)
  const fuentes = [...new Set(filas.map((f) => f.fuente_nombre).filter(Boolean))];
  if (!fuentes.length) return null;
  return (
    <p>
      Valores legales vigentes al {fecha.split("-").reverse().join("/")} (verificados el {datos.verificado_en.split("-").reverse().join("/")}). Fuentes: {fuentes.join(" · ")}.
    </p>
  );
}

export function CalculadoraWeb({ slug }: { slug: string }) {
  const c = calculadoraPorSlug(slug)!;
  const fecha = useMemo(() => hoyBogota(), []);
  const { P, faltan } = useMemo(() => parametrosEnFecha(LISTA, c.claves, fecha), [c.claves, fecha]);
  const pie = c.claves.length ? <Fuentes claves={c.claves} fecha={fecha} /> : undefined;

  if (faltan.length)
    return (
      <div className="card p-6">
        <p className="text-[17px] font-bold">Estamos actualizando los valores legales de este año.</p>
        <p className="mt-2 text-[15px] text-muted">Vuelve en unos días: esta calculadora usa valores que cambian cada año ({faltan.join(", ")}).</p>
      </div>
    );

  switch (slug) {
    case "precio-de-venta":
      return <CalcPrecio P={P} pie={pie} />;
    case "margen-y-markup":
      return <CalcMargen />;
    case "punto-de-equilibrio":
      return <CalcEquilibrio />;
    case "seguridad-social-independiente":
      return <CalcIndependiente P={P} pie={pie} />;
    case "facturacion-electronica":
      return <CalcFacturacion P={P} pie={pie} />;
    default:
      return null;
  }
}
