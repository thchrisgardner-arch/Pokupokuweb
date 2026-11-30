import type { Metadata } from "next";
import { HistoriaDia } from "~/empresas/para-quien/HistoriaDia";

export const metadata: Metadata = {
  title: "Para servicios y agencias",
  description: "Un día en un estudio de servicios con Poku Poku Business: «Hoy te toca», cotizaciones que se vuelven proyectos, horas, cobros por WhatsApp y la caja del mes.",
};

export default function ParaServicios() {
  return <HistoriaDia cual="servicios" />;
}
