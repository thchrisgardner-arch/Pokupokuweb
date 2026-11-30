import type { Metadata } from "next";
import { HistoriaDia } from "~/empresas/para-quien/HistoriaDia";

export const metadata: Metadata = {
  title: "Para tiendas y comercios",
  description: "Un día en una tienda de barrio con Poku Poku Empresas: caja del día, ventas por Nequi, fiados con cuotas, pedidos al distribuidor y el cierre con Centavo.",
};

export default function ParaTiendas() {
  return <HistoriaDia cual="tiendas" />;
}
