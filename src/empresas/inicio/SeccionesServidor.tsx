/**
 * Secciones del inicio de empresas que no necesitan JavaScript en el navegador (se pintan en el servidor):
 * adelanto de calculadoras (con ejemplos calculados con las funciones reales) y seguridad en una frase.
 */
import Link from "next/link";
import { ArrowUpRight, Calculator, Receipt, Scale } from "lucide-react";
import { calcularPrecio } from "@/lib/calculadoras/precio";
import { calcularEquilibrio } from "@/lib/calculadoras/equilibrio";
import { NAV_EMPRESAS } from "../config";

/* ───────── 8. Calculadoras (adelanto) ───────── */

const EJ_PRECIO = calcularPrecio({ costo: 2_000, margenPct: 30, comisionPct: 0, ivaPct: 0 });
const EJ_EQUILIBRIO = calcularEquilibrio({ gastosFijos: 3_000_000, precio: 2_900, costoVariable: 2_000, diasAlMes: 26 });
const pesos = (n: number) => `$${Math.round(n).toLocaleString("es-CO")}`;

const TARJETAS_CALC = [
  {
    href: "/empresas/calculadoras/precio-de-venta",
    titulo: "Precio de venta",
    pregunta: "¿A cuánto lo vendo?",
    ejemplo: `Si te cuesta $2.000 y quieres ganar el 30 %: véndelo a ${pesos(EJ_PRECIO.precioSugerido)}.`,
    Icono: Receipt,
  },
  {
    href: "/empresas/calculadoras/punto-de-equilibrio",
    titulo: "Punto de equilibrio",
    pregunta: "¿Cuánto tengo que vender para no perder?",
    ejemplo: `Con $3.000.000 de gastos fijos y $900 de ganancia por unidad: ${Math.ceil(EJ_EQUILIBRIO.unidadesDia).toLocaleString("es-CO")} unidades al día.`,
    Icono: Scale,
  },
  {
    href: "/empresas/calculadoras/facturacion-electronica",
    titulo: "¿Debo facturar electrónicamente?",
    pregunta: "Cinco preguntas y te decimos.",
    ejemplo: "Con los topes vigentes de la DIAN, y cuándo conviene preguntarle a tu contador.",
    Icono: Calculator,
  },
];

export function AdelantoCalculadoras() {
  return (
    <section aria-labelledby="calculadoras" className="seccion-cobalto-suave py-24 md:py-32">
      <div className="contenedor">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="calculadoras" className="titular text-[clamp(40px,5.6vw,88px)]">
              Calculadoras
              <br />
              gratis.
            </h2>
            <p className="mt-5 max-w-[44ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed">Funcionan aquí mismo, sin registro. Son las mismas de la app.</p>
          </div>
          <Link href={NAV_EMPRESAS.calculadoras.href} className="focus-ring inline-flex h-14 items-center gap-2.5 rounded-full bg-fg px-7 text-[16px] font-medium text-on-fg transition-colors hover:bg-fg/85">
            Ver las cinco <ArrowUpRight size={18} aria-hidden />
          </Link>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {TARJETAS_CALC.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="focus-ring group flex h-full flex-col rounded-[28px] bg-bg p-6 text-fg transition-transform duration-300 hover:-translate-y-1">
                <span className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--char-cobalt)] text-[var(--char-ink)]">
                    <t.Icono size={22} aria-hidden />
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-card transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={18} aria-hidden />
                  </span>
                </span>
                <span className="mt-6 text-[22px] font-bold leading-tight tracking-[-0.02em]">{t.titulo}</span>
                <span className="mt-1 text-[15px] text-muted">{t.pregunta}</span>
                <span className="mt-5 rounded-[18px] bg-card px-4 py-3 text-[14px] leading-snug">
                  <span className="font-bold">Ejemplo: </span>
                  {t.ejemplo}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[13.5px]">Es una guía para decidir. Confírmalo con tu contador.</p>
      </div>
    </section>
  );
}


/* ───────── 10. Seguridad en una frase ───────── */

export function SeguridadFrase() {
  return (
    <section aria-labelledby="seguridad-frase" className="seccion-cobalto-suave py-20 md:py-28">
      <div className="contenedor flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
        <h2 id="seguridad-frase" className="max-w-[24ch] text-[clamp(28px,3.6vw,52px)] font-bold leading-[1.05] tracking-[-0.03em]">
          Poku Poku organiza la plata de tu negocio. No la mueve ni la guarda.
        </h2>
        <Link href={NAV_EMPRESAS.seguridad.href} className="focus-ring inline-flex h-14 shrink-0 items-center gap-2.5 rounded-full bg-fg px-7 text-[16px] font-medium text-on-fg transition-colors hover:bg-fg/85">
          Cómo te cuidamos <ArrowUpRight size={18} aria-hidden />
        </Link>
      </div>
    </section>
  );
}

