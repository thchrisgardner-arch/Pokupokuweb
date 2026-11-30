"use client";

/**
 * Secciones del inicio de empresas (de la 7 a la 11 del plan):
 * gráficas en vivo, adelanto de calculadoras, equipo y roles, seguridad en una frase, preguntas y cierre.
 */
import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calculator, Lock, Receipt, Scale } from "lucide-react";
import { cn } from "@/utils/cn";
import { BarrasPastilla, Diferido, MedidorSegmentado, TarjetaProtagonista, pesosLargos } from "@/components/graficas";
import { puede, type Accion } from "@/lib/negocio/permisos";
import type { Rol } from "@/lib/negocio/tipos";
import { calcularPrecio } from "@/lib/calculadoras/precio";
import { calcularEquilibrio } from "@/lib/calculadoras/equilibrio";
import { ORDEN_PERSONAJES, Personaje } from "~/personajes/Personaje";
import { TextoRevelado } from "~/motion/TextoRevelado";
import { useGsap } from "~/motion/useGsap";
import { CURVA, DURACION } from "~/motion/tokens";
import { BotonDemo } from "../marco/EncabezadoEmpresas";
import { NAV_EMPRESAS } from "../config";
import { NEGOCIOS } from "../demo";
import { useVende } from "./Vende";

/* ───────── 7. Gráficas en vivo ───────── */

/** Servicios no tienen caja del día: se muestran los cobros de los últimos meses (ilustrativos) */
const COBRADO_MESES = [
  { etiqueta: "Jun", valor: 6_200_000 },
  { etiqueta: "Jul", valor: 7_450_000 },
  { etiqueta: "Ago", valor: 5_900_000 },
  { etiqueta: "Sep", valor: 8_100_000 },
  { etiqueta: "Oct", valor: 9_300_000 },
  { etiqueta: "Nov", valor: 4_800_000, proyectado: true },
];

export function GraficasEnVivo() {
  const { vende } = useVende();
  const n = NEGOCIOS[vende];
  const p = n.protagonista;
  const tienda = vende === "productos";
  const barras = tienda ? n.semana! : COBRADO_MESES;
  const seleccionado = barras.findIndex((d) => d.proyectado) - 1;
  // Cartera al día: lo que no está vencido sobre el total que te deben
  const alDia = Math.round(((n.meDeben.total - n.meDeben.vencido) / n.meDeben.total) * 100);
  return (
    <section aria-labelledby="graficas" className="py-24 md:py-36">
      <div className="contenedor">
        <h2 id="graficas" className="sr-only">
          Tu negocio, en una mirada.
        </h2>
        <TextoRevelado como="p" lineas={["Tu negocio,", "en una mirada."]} className="titular text-[clamp(44px,6.6vw,108px)]" />
        <p className="mt-6 max-w-[48ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-muted">
          Las mismas gráficas de la app: cuánto vendiste, cómo va la semana y qué tanto de lo que te deben está al día. Sin tablas raras.
        </p>
        <div className="mt-12 grid gap-4 lg:grid-cols-3" key={vende}>
          <Diferido alto={260}>
            <TarjetaProtagonista espacio="negocio" titulo={p.titulo} valor={p.valor} variacion={p.variacion} contra={p.contra} ayuda={p.ayuda} sparkline={p.sparkline} className="h-full" />
          </Diferido>
          <Diferido alto={260}>
            <div className="card h-full p-5">
              <BarrasPastilla
                espacio="negocio"
                titulo={tienda ? "¿Cómo va la semana?" : "Cobrado por mes"}
                resumen={tienda ? `Esta semana llevas ${pesosLargos(barras.filter((d) => !d.proyectado).reduce((s, d) => s + d.valor, 0))}.` : "Lo cobrado en los últimos meses; noviembre va en curso."}
                datos={barras}
                seleccionado={seleccionado}
                alto={170}
              />
            </div>
          </Diferido>
          <Diferido alto={260}>
            <div className="card flex h-full flex-col items-center justify-center p-5">
              <MedidorSegmentado espacio="negocio" titulo="Cartera al día" valor={alDia} maximo={100} etiqueta="Al día" resumen={`El ${alDia} % de lo que te deben está al día.`} ancho={240} />
              <p className="mt-2 text-center text-[13px] text-muted">De lo que te deben, esto todavía no se ha vencido.</p>
            </div>
          </Diferido>
        </div>
        <p className="mt-4 text-[13px] text-muted">Datos del negocio de ejemplo del demo.</p>
      </div>
    </section>
  );
}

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

/* ───────── 9. Equipo y roles ───────── */

const ROLES: { rol: Rol; nombre: string; quien: string; frase: string }[] = [
  { rol: "dueno", nombre: "Dueño", quien: "Rosa", frase: "Ve y decide todo." },
  { rol: "admin", nombre: "Admin", quien: "Marta", frase: "Maneja el día a día y el equipo." },
  { rol: "miembro", nombre: "Miembro", quien: "Yeison", frase: "Vende y ve lo suyo, no la plata del negocio." },
  { rol: "contador", nombre: "Contador", quien: "Camilo", frase: "Ve los números, con fecha de vencimiento." },
];

/** Bloques del inicio y el permiso que pide cada uno (los permisos salen de la app: lib/negocio/permisos.ts) */
const BLOQUES: { titulo: string; detalle: string; permiso: Accion | "vender" }[] = [
  { titulo: "Vender", detalle: "Registrar ventas y fiados", permiso: "vender" },
  { titulo: "Caja y cartera", detalle: "Cuánto entra y quién te debe", permiso: "ver_dinero" },
  { titulo: "Editar la plata", detalle: "Gastos, pagos y cobros", permiso: "editar_dinero" },
  { titulo: "Rentabilidad", detalle: "Cuánto te deja cada cosa", permiso: "ver_rentabilidad" },
  { titulo: "Equipo", detalle: "Invitar y cambiar roles", permiso: "gestionar_equipo" },
  { titulo: "Configuración", detalle: "Datos del negocio y llave Bre-B", permiso: "ver_configuracion" },
];

const veBloque = (rol: Rol, permiso: Accion | "vender") =>
  // Vender: dueño y admin siempre; el miembro con «Puede registrar ventas» (Yeison lo tiene en el demo)
  permiso === "vender" ? rol !== "contador" : puede(rol, permiso);

export function EquipoRoles() {
  const [rol, setRol] = useState<Rol | null>(null);
  return (
    <section aria-labelledby="equipo" className="py-24 md:py-36">
      <div className="contenedor grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 id="equipo" className="titular text-[clamp(40px,5.8vw,92px)]">
            Cada quien
            <br />
            ve lo suyo.
          </h2>
          <p className="mt-6 max-w-[44ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-muted">
            Invita a tu equipo y a tu contador. Toca un rol y mira qué se apaga: lo que ese rol no puede ver.
          </p>
          <div role="group" aria-label="Elige un rol" className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
            {ROLES.map((r) => {
              const activo = rol === r.rol;
              return (
                <button
                  key={r.rol}
                  type="button"
                  aria-pressed={activo}
                  onClick={() => setRol(activo ? null : r.rol)}
                  onMouseEnter={() => setRol(r.rol)}
                  className={cn(
                    "focus-ring flex cursor-pointer flex-col items-start rounded-[22px] p-4 text-left transition-colors duration-200",
                    activo ? "bg-fg text-on-fg" : "bg-card hover:bg-elev",
                  )}
                >
                  <span className={cn("grid h-12 w-12 place-items-center rounded-full text-[18px] font-bold", activo ? "bg-[var(--char-cobalt)] text-[var(--char-ink)]" : "bg-bg")}>{r.quien[0]}</span>
                  <span className="mt-3 text-[17px] font-bold">{r.nombre}</span>
                  <span className={cn("text-[13px]", activo ? "text-on-fg/75" : "text-muted")}>
                    {r.quien} · {r.frase}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="card p-5 md:p-7" onMouseLeave={() => setRol(null)}>
          <p className="mb-4 text-[15px] font-bold">{rol ? `Así lo ve ${ROLES.find((r) => r.rol === rol)!.quien} (${ROLES.find((r) => r.rol === rol)!.nombre.toLowerCase()})` : "El negocio, completo"}</p>
          <ul className="grid gap-2.5 sm:grid-cols-2" aria-live="polite">
            {BLOQUES.map((b) => {
              const ve = !rol || veBloque(rol, b.permiso);
              return (
                <li key={b.titulo} className={cn("relative rounded-[18px] bg-bg p-4 transition-opacity duration-300", ve ? "opacity-100" : "opacity-40")}>
                  <p className="text-[16px] font-bold">{b.titulo}</p>
                  <p className="text-[13.5px] text-muted">{b.detalle}</p>
                  <span className={cn("absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-card transition-opacity", ve ? "opacity-0" : "opacity-100")}>
                    <Lock size={15} aria-hidden />
                    <span className="sr-only">No lo ve</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-[12.5px] text-muted">Los mismos permisos de la app, que también protege la base de datos.</p>
        </div>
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

/* ───────── 11. Cierre ───────── */

/** Personajes del cierre: Tuerca al centro con su equipo de negocio (Brote y Antojo son de la vida personal) */
const CIERRE = ORDEN_PERSONAJES.filter((id) => id !== "brote" && id !== "antojo");

export function CierreEmpresas() {
  const raiz = useRef<HTMLElement>(null);
  useGsap(raiz, (gsap, _ST, el) => {
    gsap.from(el.querySelectorAll("[data-adios]"), { yPercent: 100, duration: DURACION.largo, ease: CURVA.rebote, stagger: 0.08, scrollTrigger: { trigger: el, start: "top 60%", once: true } });
  });
  return (
    <section ref={raiz} aria-labelledby="cierre-empresas" className="seccion-verde relative overflow-hidden pt-24 md:pt-36">
      <div className="contenedor text-center">
        <h2 id="cierre-empresas" className="sr-only">
          Bueno, ya fue mucha página. Prueba el demo.
        </h2>
        <TextoRevelado como="p" lineas={["Bueno, ya fue", "mucha página."]} className="titular mx-auto whitespace-nowrap text-[clamp(30px,9.4vw,168px)] md:text-[clamp(46px,10vw,168px)]" />
        <p className="mx-auto mt-6 max-w-[38ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed">Prueba el demo con la tienda o el estudio de ejemplo. Tuerca ya dejó todo armado.</p>
        <div className="mt-8 flex justify-center">
          <BotonDemo tamano="lg" />
        </div>
      </div>
      <div aria-hidden className="mx-auto mt-16 flex max-w-[860px] items-end justify-center gap-[2%] overflow-hidden px-2">
        {(["centavo", "tic", "tuerca", "cima"] as const).filter((id) => CIERRE.includes(id)).map((id) => (
          <div key={id} data-adios className={id === "tuerca" ? "w-[30%] max-w-[260px]" : "w-[21%] max-w-[180px]"}>
            <Personaje id={id} momento={id === "tuerca" ? "saludo" : id === "tic" ? "senalando" : "despedida"} fluido />
          </div>
        ))}
      </div>
    </section>
  );
}
