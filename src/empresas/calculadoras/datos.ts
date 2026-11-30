/**
 * Las cinco calculadoras de la web. Son los MISMOS componentes y funciones de la app (sincronizados en
 * src/app-poku/components/calculadoras y src/app-poku/lib/calculadoras, con sus pruebas). Aquí solo van
 * los textos de cada página: título, pregunta, explicación corta y qué parámetros legales usa.
 */
import type { AsistenteId } from "@/lib/asistentes/tipos";
import { CLAVES_FACTURACION } from "@/lib/calculadoras/facturacion";
import { CLAVES_INDEPENDIENTE } from "@/lib/calculadoras/independiente";

export interface CalculadoraWeb {
  slug: string;
  titulo: string;
  pregunta: string;
  descripcion: string;
  personaje: AsistenteId;
  /** Cómo se calcula, en lenguaje simple */
  explicacion: string[];
  /** Parámetros legales que necesita (vacío: no depende de valores legales) */
  claves: readonly string[];
}

export const CALCULADORAS: CalculadoraWeb[] = [
  {
    slug: "precio-de-venta",
    titulo: "Precio de venta",
    pregunta: "¿A cuánto lo vendo?",
    descripcion: "Calcula el precio de venta de un producto a partir de su costo, el margen que quieres ganar, la comisión del medio de pago y el IVA. Gratis y sin registro.",
    personaje: "centavo",
    explicacion: [
      "Precio sin IVA = costo ÷ (1 − margen − comisión). Así el margen queda sobre el precio, no sobre el costo.",
      "Luego se suma el IVA (si lo cobras) y se redondea hacia arriba a los $100 para la vitrina.",
    ],
    claves: ["iva_general_pct"],
  },
  {
    slug: "margen-y-markup",
    titulo: "Margen vs. markup",
    pregunta: "¿Gano sobre el costo o sobre el precio?",
    descripcion: "Convierte entre margen (sobre el precio) y markup (sobre el costo) y mira cuánto ganas por unidad. Gratis y sin registro.",
    personaje: "centavo",
    explicacion: ["Markup = ganancia ÷ costo. Margen = ganancia ÷ precio.", "Comprar a $1.000 y vender a $1.500 es 50 % sobre el costo, pero solo 33,3 % de margen."],
    claves: [],
  },
  {
    slug: "punto-de-equilibrio",
    titulo: "Punto de equilibrio",
    pregunta: "¿Cuánto tengo que vender para no perder?",
    descripcion: "Calcula cuántas unidades y cuánta plata tienes que vender al mes y al día para cubrir tus gastos fijos. Gratis y sin registro.",
    personaje: "cima",
    explicacion: ["Unidades al mes = gastos fijos ÷ (precio − costo de cada unidad).", "Dividido por los días que abres, te da la meta de cada día."],
    claves: [],
  },
  {
    slug: "seguridad-social-independiente",
    titulo: "Seguridad social del independiente",
    pregunta: "¿Cuánto pago de salud y pensión?",
    descripcion: "Calcula tus aportes de salud, pensión, ARL y Fondo de Solidaridad como trabajador independiente en Colombia, con el salario mínimo vigente. Gratis y sin registro.",
    personaje: "tic",
    explicacion: [
      "La base (IBC) es el 40 % de lo que ganas en el mes menos tus costos, sin bajar de 1 salario mínimo ni pasar de 25 (Ley 2277 de 2022, art. 89).",
      "Sobre esa base: salud 12,5 %, pensión 16 %, ARL según tu riesgo (opcional) y Fondo de Solidaridad desde 4 salarios mínimos. Los aportes se redondean a los $100, como en la planilla.",
    ],
    claves: CLAVES_INDEPENDIENTE,
  },
  {
    slug: "facturacion-electronica",
    titulo: "¿Debo facturar electrónicamente?",
    pregunta: "Cinco preguntas y te orientamos.",
    descripcion: "Responde cinco preguntas y mira si estarías obligado a facturar electrónicamente ante la DIAN, con los topes vigentes. Gratis y sin registro.",
    personaje: "tic",
    explicacion: [
      "Los no responsables de IVA que cumplen todos los requisitos del parágrafo 3 del artículo 437 del Estatuto Tributario no están obligados a facturar (Resolución DIAN 000165 de 2023, arts. 7 y 8).",
      "Si eres empresa, estás en el Régimen Simple o cobras IVA, normalmente sí. Es una orientación, no un concepto legal.",
    ],
    claves: CLAVES_FACTURACION,
  },
];

export const calculadoraPorSlug = (slug: string) => CALCULADORAS.find((c) => c.slug === slug);

/** Hoy en Colombia (AAAA-MM-DD): los valores legales se toman vigentes en esta fecha */
export function hoyBogota(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
