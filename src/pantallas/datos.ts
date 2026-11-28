/**
 * Datos de ejemplo para las pantallas vivas (inventados, como los del modo demo de la App).
 * Persona ficticia, cifras en pesos colombianos.
 */
import type { ContextoCaptura } from "@/lib/captura/interpretar";
import { todayISO } from "@/utils/dates";

export const USUARIO = { nombre: "Alex", iniciales: "AD", racha: 3, nivel: 6 };

export const CUENTAS = [
  { id: "nequi", name: "Nequi", type: "billetera" },
  { id: "bancolombia", name: "Bancolombia", type: "banco" },
  { id: "efectivo", name: "Efectivo", type: "efectivo" },
];

export const contextoCaptura = (): ContextoCaptura => ({
  hoy: todayISO(),
  cuentas: CUENTAS,
  proyectos: [{ id: "monni", name: "Monni" }],
  cuentaPorDefecto: "efectivo",
});

export const RESUMEN_FINANZAS = {
  disponible: 21_900_000,
  ingresosMes: 8_500_000,
  gastosMes: 6_000_000,
  balance: 2_600_000,
  ahorro: 5_500_000,
  deudaTarjetas: 1_300_000,
};

export interface MovimientoEjemplo {
  id: string;
  descripcion: string;
  categoria: string;
  cuenta: string;
  monto: number;
  tipo: "gasto" | "ingreso";
  cuando: string;
}

export const MOVIMIENTOS: MovimientoEjemplo[] = [
  { id: "m1", descripcion: "Mercado", categoria: "Alimentación", cuenta: "Bancolombia", monto: 186_400, tipo: "gasto", cuando: "Ayer" },
  { id: "m2", descripcion: "Taxi", categoria: "Transporte", cuenta: "Nequi", monto: 18_000, tipo: "gasto", cuando: "Ayer" },
  { id: "m3", descripcion: "Quincena", categoria: "Salario", cuenta: "Bancolombia", monto: 4_250_000, tipo: "ingreso", cuando: "Lunes" },
  { id: "m4", descripcion: "Gimnasio", categoria: "Salud", cuenta: "Bancolombia", monto: 95_000, tipo: "gasto", cuando: "Lunes" },
];

/** Frases de ejemplo del modo guiado (las mismas que sugiere la App en la captura rápida) */
export const FRASES_GUIADAS = ["Almuerzo 25 mil nequi", "Reunión con Ana mañana 3pm", "Gym lunes miércoles viernes"];
