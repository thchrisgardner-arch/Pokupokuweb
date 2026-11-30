/**
 * Datos de los mockups del subsitio: los dos negocios del demo de la app (lib/negocio/demo.ts), con sus
 * mismos nombres, clientes, fiados, cobros y proveedores. Son negocios de ejemplo, con nombres ficticios.
 * Las cifras de ventas del día y de la semana son ilustrativas (en la app el demo las genera al abrir).
 * Montos en CENTAVOS, como en la app (formatoMonto los muestra en pesos).
 */
import type { MedioPago } from "@/lib/negocio/tipos";

export type Vende = "productos" | "servicios";

export type Urgencia = "late" | "warn" | "ok";
export type TipoHoy = "cobro" | "fiado" | "pago" | "proveedor" | "mercancia" | "tic" | "cotizacion";

export interface ItemHoy {
  id: string;
  tipo: TipoHoy;
  titulo: string;
  detalle: string;
  urgencia: Urgencia;
  accion: string;
}

export interface NegocioDemo {
  nombre: string;
  /** Quién saluda en el inicio (la dueña o el dueño del demo) */
  persona: string;
  ciudad?: string;
  llaveBreb: string;
  protagonista: { titulo: string; valor: number; variacion: number | null; contra: string; ayuda?: string; sparkline?: number[] };
  meDeben: { total: number; vencido: number };
  acciones: { texto: string; principal: boolean }[];
  /** La semana (solo con caja del día). valor en pesos; proyectado = lo que suele vender ese día */
  semana?: { etiqueta: string; valor: number; proyectado?: boolean }[];
  hoy: ItemHoy[];
  /** Frases de «Escribe como hablas»: el intérprete real del negocio las entiende completas (ver frases.test.ts) */
  frases: string[];
}

/** Clientes y proveedores que el intérprete conoce (los del demo) */
export const CONTEXTO_CAPTURA = {
  clientes: [
    { id: "tc1", nombre: "Don Carlos" },
    { id: "tc2", nombre: "Señora Luz" },
    { id: "tc3", nombre: "Colegio San Roque" },
    { id: "tc4", nombre: "Doña Ana" },
    { id: "c1", nombre: "Café La Loma" },
    { id: "c2", nombre: "Ferretería Norte" },
    { id: "c3", nombre: "Clínica Sonrisa" },
    { id: "c4", nombre: "Tienda Mora" },
  ],
  proveedores: [
    { id: "pv1", nombre: "Distribuidora El Prado" },
    { id: "pv2", nombre: "Huevos La Granja" },
  ],
};

/** Igual que MEDIOS_VENTA de la app (lib/negocio/ventas.ts) */
const MEDIOS: Record<MedioPago, string> = {
  efectivo: "Efectivo",
  nequi: "Nequi",
  breb: "Bre-B",
  tarjeta: "Tarjeta",
  qr: "QR",
  link_pago: "Link de pago",
  otro: "Otro",
};
export const nombreMedio = (m: MedioPago) => MEDIOS[m] ?? m;

export const NEGOCIOS: Record<Vende, NegocioDemo> = {
  productos: {
    nombre: "Tienda Doña Rosa",
    persona: "Rosa",
    ciudad: "Barranquilla",
    llaveBreb: "3011234567",
    protagonista: {
      titulo: "Vendido hoy",
      valor: 486_500,
      variacion: 12,
      contra: "el mismo día de la semana pasada",
      sparkline: [392_000, 455_000, 410_500, 520_000, 610_000, 434_000, 486_500],
    },
    // Cobro al Colegio San Roque ($680.000) + fiados: Don Carlos $90.000, Señora Luz $25.000, Doña Ana $60.000
    meDeben: { total: 85_500_000, vencido: 4_500_000 },
    acciones: [
      { texto: "Vender", principal: true },
      { texto: "Fiado", principal: false },
    ],
    semana: [
      { etiqueta: "Lun", valor: 455_000 },
      { etiqueta: "Mar", valor: 410_500 },
      { etiqueta: "Mié", valor: 520_000 },
      { etiqueta: "Jue", valor: 486_500 },
      { etiqueta: "Vie", valor: 610_000, proyectado: true },
      { etiqueta: "Sáb", valor: 680_000, proyectado: true },
      { etiqueta: "Dom", valor: 300_000, proyectado: true },
    ],
    hoy: [
      { id: "h1", tipo: "fiado", titulo: "Don Carlos: cuota de $45.000", detalle: "Venció hace 5 días · Mercado del mes", urgencia: "late", accion: "Cobrar" },
      { id: "h2", tipo: "proveedor", titulo: "Pagarle $320.000 a Distribuidora El Prado", detalle: "Vence mañana · llave @elprado", urgencia: "warn", accion: "Pagar" },
      { id: "h3", tipo: "tic", titulo: "Anticipo bimestral del Régimen Simple", detalle: "En 4 días · revisa el día exacto con tu NIT", urgencia: "warn", accion: "Ver" },
      { id: "h4", tipo: "mercancia", titulo: "Pedir mercancía: 2 productos", detalle: "Se están acabando el arroz y la panela", urgencia: "ok", accion: "Pedir" },
      { id: "h5", tipo: "cobro", titulo: "Cobrarle $680.000 a Colegio San Roque", detalle: "Vence en 6 días · el pedido de útiles", urgencia: "ok", accion: "Cobrar" },
    ],
    frases: ["vendí 25 mil por nequi", "don carlos se llevó 180 mil fiado en 4 cuotas", "don carlos abonó 45 mil", "pagué 300 mil al distribuidor"],
  },
  servicios: {
    nombre: "Estudio Ejemplo",
    persona: "Ana",
    llaveBreb: "@estudioejemplo",
    protagonista: {
      titulo: "Disponible",
      valor: 8_240_000,
      variacion: null,
      contra: "el mes pasado",
      ayuda: "Sin los $1.150.000 del bolsillo de impuestos",
    },
    // Cobros en pesos: Café La Loma $850.000, Ferretería Norte $1.200.000, Clínica Sonrisa $2.400.000, Tienda Mora $2.100.000
    meDeben: { total: 655_000_000, vencido: 450_000_000 },
    acciones: [
      { texto: "Cotizar", principal: true },
      { texto: "Cobrar", principal: false },
    ],
    hoy: [
      { id: "s1", tipo: "cobro", titulo: "Cobrarle $2.100.000 a Tienda Mora", detalle: "Venció hace 45 días · la tienda en línea", urgencia: "late", accion: "Cobrar" },
      { id: "s2", tipo: "cobro", titulo: "Cobrarle $2.400.000 a Clínica Sonrisa", detalle: "Venció hace 12 días · el rediseño de marca", urgencia: "late", accion: "Cobrar" },
      { id: "s3", tipo: "cobro", titulo: "Cobrarle $1.200.000 a Ferretería Norte", detalle: "Vence en 4 días · el catálogo impreso", urgencia: "warn", accion: "Cobrar" },
      { id: "s4", tipo: "tic", titulo: "Anticipo bimestral del Régimen Simple", detalle: "En 4 días · revisa el día exacto con tu NIT", urgencia: "warn", accion: "Ver" },
      { id: "s5", tipo: "cotizacion", titulo: "Preguntarle a Café La Loma por la cotización", detalle: "La enviaste hace 6 días", urgencia: "ok", accion: "Escribir" },
    ],
    frases: ["cobré 850 mil a café la loma por bre-b", "clínica sonrisa abonó 1 millón 200 mil por bre-b", "pagué 120 mil de internet", "le pagué 400 mil al fotógrafo"],
  },
};

/** Fiado de Don Carlos (demo de la tienda): $180.000 en 4 cuotas semanales de $45.000, 2 pagas y la tercera vencida */
export const FIADO_DON_CARLOS = {
  cliente: "Don Carlos",
  concepto: "Mercado del mes",
  total: 18_000_000,
  cuota: 4_500_000,
  saldo: 9_000_000,
  diasAtraso: 5,
  cuotas: [
    { monto: 45_000, estado: "pagada" as const },
    { monto: 45_000, estado: "pagada" as const },
    { monto: 45_000, estado: "atrasada" as const },
    { monto: 45_000, estado: "pendiente" as const },
  ],
};
