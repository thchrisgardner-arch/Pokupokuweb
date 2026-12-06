"use client";

/**
 * Plantilla de las 7 funciones del subsitio:
 * 1. Hero cobalto con el nombre, una línea, el personaje y la pantalla del módulo en el iPhone.
 * 2. Tres bloques «antes → con Poku Poku»: el cuaderno (en grises, como papel) se tacha y llega la tarjeta de la app.
 * 3. Una gráfica animada del módulo (las de la app) y una segunda pantalla.
 * 4. Funciones relacionadas y el cierre con «Probar el demo».
 */
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BarraApilada, BarrasHorizontales, BarrasPastilla, Diferido, LineaArea, MedidorSegmentado } from "@/components/graficas";
import { Personaje } from "~/personajes/Personaje";
import { Iphone } from "~/dispositivos/Iphone";
import { Confirmar } from "~/sitio/Confirmar";
import { TextoRevelado } from "~/motion/TextoRevelado";
import { useGsap } from "~/motion/useGsap";
import { CURVA } from "~/motion/tokens";
import { BotonDemo } from "../marco/EncabezadoEmpresas";
import { FUNCIONES_EMPRESAS } from "../config";
import { NEGOCIOS } from "../demo";
import { ETIQUETA_PANTALLA, PantallaModulo } from "../pantallas/Modulos";
import { CierreEmpresas } from "../inicio/Secciones";
import { funcionPorSlug, type BloqueFuncion, type FuncionEmpresas, type GraficaFuncion } from "./datos";

function Bloque({ b, i }: { b: BloqueFuncion; i: number }) {
  const contenido = (
    <li data-bloque className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr] md:gap-5">
      {/* Antes: hoja de cuaderno en grises, con renglones */}
      <div
        data-antes
        className="relative rounded-[24px] bg-bg p-6 text-fg"
        style={{ backgroundImage: "repeating-linear-gradient(to bottom, transparent 0 31px, var(--color-line) 31px 32px)", backgroundPosition: "0 18px" }}
      >
        <p className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-muted">Antes</p>
        <p className="mt-2 text-[21px] font-bold leading-tight">
          <span data-tachar className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-[position:0_55%] bg-no-repeat">
            {b.antes}
          </span>
        </p>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{b.antesDetalle}</p>
      </div>
      <span aria-hidden className="mx-auto grid h-12 w-12 rotate-90 place-items-center self-center rounded-full bg-fg text-on-fg md:rotate-0">
        <ArrowRight size={20} />
      </span>
      {/* Después: la tarjeta de la app, en cobalto suave */}
      <div data-despues className="seccion-cobalto-suave rounded-[24px] p-6">
        <p className="text-[12.5px] font-bold uppercase tracking-[0.08em]">Con Poku Poku</p>
        <p className="mt-2 text-[21px] font-bold leading-tight">{b.despues}</p>
        <p className="mt-2 text-[15px] leading-relaxed">{b.despuesDetalle}</p>
      </div>
      <span className="sr-only">Bloque {i + 1}</span>
    </li>
  );
  return b.confirmar ? (
    <Confirmar nota={b.confirmar} bloque>
      {contenido}
    </Confirmar>
  ) : (
    contenido
  );
}

/* Datos ilustrativos de las gráficas (los del demo) */
const CAJA = Array.from({ length: 31 }, (_, i) => ({
  etiqueta: i % 5 === 0 ? `${i + 1}` : "",
  valor: 6_200_000 + i * 95_000 - (i >= 14 ? 2_600_000 : 0) - (i >= 25 ? 1_900_000 : 0) + (i >= 20 ? 1_200_000 : 0),
  detalle: `Día ${i + 1}`,
}));
const COBRADO = [
  { etiqueta: "Jun", valor: 6_200_000 },
  { etiqueta: "Jul", valor: 7_450_000 },
  { etiqueta: "Ago", valor: 5_900_000 },
  { etiqueta: "Sep", valor: 8_100_000 },
  { etiqueta: "Oct", valor: 9_300_000 },
  { etiqueta: "Nov", valor: 4_800_000, proyectado: true },
];

function GraficaModulo({ tipo }: { tipo: GraficaFuncion }) {
  const tienda = NEGOCIOS.productos;
  switch (tipo) {
    case "semana":
      return <BarrasPastilla espacio="negocio" resumen="Las ventas de esta semana; los días que faltan, con el promedio de ese día." datos={tienda.semana!} seleccionado={3} alto={220} />;
    case "cartera": {
      const alDia = Math.round(((tienda.meDeben.total - tienda.meDeben.vencido) / tienda.meDeben.total) * 100);
      return <MedidorSegmentado espacio="negocio" valor={alDia} maximo={100} etiqueta="Al día" resumen={`El ${alDia} % de lo que te deben está al día.`} ancho={280} />;
    }
    case "caja":
      return <LineaArea espacio="negocio" resumen="La caja de los próximos 30 días no baja de cero." puntos={CAJA} indiceHoy={0} marcadores={[{ indice: 14, texto: "Nómina" }, { indice: 25, texto: "Arriendo" }]} alto={240} />;
    case "equipo":
      return (
        <BarraApilada
          espacio="negocio"
          resumen="Hoy Yeison vendió $286.500, Marta $140.000 y Rosa $60.000."
          partes={[
            { etiqueta: "Yeison", valor: 286_500, tono: "acento" },
            { etiqueta: "Marta", valor: 140_000, tono: "tinta" },
            { etiqueta: "Rosa", valor: 60_000, tono: "gris" },
          ]}
          alto={32}
        />
      );
    case "existencias":
      return (
        <BarrasHorizontales
          espacio="negocio"
          resumen="El arroz y la panela están por debajo del mínimo."
          filas={[
            { etiqueta: "Arroz Diana 500 g", valor: 6, referencia: 12, tono: "late", texto: "6 de 12 un." },
            { etiqueta: "Panela", valor: 4, referencia: 10, tono: "late", texto: "4 de 10 un." },
            { etiqueta: "Aceite 1 L", valor: 14, referencia: 8, tono: "acento", texto: "14 de 8 un." },
            { etiqueta: "Huevos (cubeta)", valor: 9, referencia: 6, tono: "acento", texto: "9 de 6 un." },
          ]}
        />
      );
    case "cobrado":
      return <BarrasPastilla espacio="negocio" resumen="Lo cobrado en los últimos meses; noviembre va en curso." datos={COBRADO} seleccionado={4} alto={220} />;
    case "fuentes":
      return (
        <BarrasHorizontales
          espacio="negocio"
          resumen="Este mes: Diseño $780.000 de $1.000.000, Plantillas $400.000 de $400.000 y Curso $0 de $600.000."
          nombreReferencia="Meta"
          filas={[
            { etiqueta: "Diseño (ventas)", valor: 780_000, referencia: 1_000_000, tono: "acento", texto: "$780.000 de $1 M" },
            { etiqueta: "Plantillas", valor: 400_000, referencia: 400_000, tono: "tinta", texto: "$400.000 de $400.000" },
            { etiqueta: "Curso", valor: 0, referencia: 600_000, tono: "late", texto: "$0 de $600.000" },
          ]}
        />
      );
  }
}

export function PaginaFuncionEmpresas({ slug }: { slug: string }) {
  const f = funcionPorSlug(slug) as FuncionEmpresas;
  const raiz = useRef<HTMLDivElement>(null);
  const menu = FUNCIONES_EMPRESAS.find((m) => m.href.endsWith(`/${f.slug}`));

  useGsap(raiz, (gsap, _ST, el) => {
    el.querySelectorAll<HTMLElement>("[data-bloque]").forEach((b) => {
      const st = { trigger: b, start: "top 78%", once: true };
      gsap.from(b.querySelector("[data-antes]"), { x: -30, opacity: 0, duration: 0.5, ease: "power2.out", scrollTrigger: st });
      // El problema se tacha y llega la solución
      gsap.to(b.querySelector("[data-tachar]"), { backgroundSize: "100% 2px", duration: 0.45, ease: "power1.inOut", delay: 0.45, scrollTrigger: st });
      gsap.from(b.querySelector("[data-despues]"), { scale: 0.92, opacity: 0, duration: 0.55, ease: CURVA.rebote, delay: 0.7, scrollTrigger: st });
    });
  });

  return (
    <main ref={raiz}>
      <section aria-labelledby="funcion-titulo" className="seccion-verde overflow-hidden pb-16 pt-[140px] md:pb-24 md:pt-[170px]">
        <div className="contenedor grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="inline-flex rounded-full bg-bg px-3 py-1 text-[13px] font-bold">Funciones</p>
            <h1 id="funcion-titulo" className="sr-only">
              {f.nombre}: {f.linea}
            </h1>
            <TextoRevelado como="p" alEntrar={false} lineas={f.nombre.split(" y ").length > 1 ? [f.nombre.split(" y ")[0], `y ${f.nombre.split(" y ")[1]}`] : [f.nombre]} className={f.nombre.includes(" y ") ? "titular mt-5 text-[clamp(34px,5.4vw,88px)]" : "titular mt-5 text-[clamp(48px,8.4vw,140px)]"} />
            <p className="mt-6 max-w-[40ch] text-[clamp(19px,1.9vw,26px)] font-medium leading-snug">{f.linea}</p>
            <p className="mt-4 max-w-[48ch] text-[17px] leading-relaxed text-muted">{f.descripcion}</p>
            <div className="mt-8">
              <BotonDemo tamano="lg" />
            </div>
          </div>
          {/* A la derecha: el iPhone con el personaje grande parado a su lado */}
          <div className="relative mx-auto flex w-full max-w-[560px] items-end justify-center">
            <div className="relative z-10 w-[58%] max-w-[320px]">
              <Iphone etiqueta={`${ETIQUETA_PANTALLA[f.pantalla]} en Poku Poku Business`}>
                <PantallaModulo id={f.pantalla} vende={f.vende} />
              </Iphone>
            </div>
            <div className="relative z-20 -ml-[10%] w-[44%] shrink-0">
              <Personaje id={f.personaje} momento={f.momento} fluido etiqueta={menu?.pista} />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="bloques" className="py-24 md:py-32">
        <div className="contenedor">
          <h2 id="bloques" className="titular text-[clamp(36px,5vw,80px)]">
            Del cuaderno
            <br />a la app.
          </h2>
          <ol className="mt-12 flex flex-col gap-6">
            {f.bloques.map((b, i) => (
              <Bloque key={b.antes} b={b} i={i} />
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="grafica" className="bg-fg py-24 text-on-fg md:py-32">
        <div className="contenedor grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 id="grafica" className="titular text-[clamp(36px,5vw,80px)]">
              {f.tituloGrafica}
            </h2>
            <p className="mt-5 max-w-[42ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-on-fg/75">{f.textoGrafica}</p>
            <div className="mt-8 rounded-[28px] bg-bg p-6 text-fg">
              <Diferido alto={260}>
                <GraficaModulo tipo={f.grafica} />
              </Diferido>
            </div>
            <p className="mt-3 text-[13px] text-on-fg/70">Datos del negocio de ejemplo del demo.</p>
          </div>
          <div className="mx-auto w-[min(72vw,320px)] text-fg">
            <Iphone etiqueta={`${ETIQUETA_PANTALLA[f.pantalla2]} en Poku Poku Business`}>
              <PantallaModulo id={f.pantalla2} vende={f.vende} />
            </Iphone>
          </div>
        </div>
      </section>

      <section aria-labelledby="relacionadas" className="py-24 md:py-32">
        <div className="contenedor">
          <h2 id="relacionadas" className="text-[clamp(28px,3.4vw,48px)] font-bold tracking-[-0.03em]">
            Va muy bien con
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {f.relacionadas.map((s) => {
              const r = funcionPorSlug(s)!;
              const m = FUNCIONES_EMPRESAS.find((x) => x.href.endsWith(`/${s}`))!;
              return (
                <li key={s}>
                  <Link href={m.href} className="focus-ring group flex items-center gap-5 rounded-[28px] bg-card p-5 transition-colors hover:bg-elev">
                    <span className="w-[84px] shrink-0">
                      <Personaje id={r.personaje} momento="saludo" fluido interactivo={false} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[22px] font-bold leading-tight tracking-[-0.02em]">{r.nombre}</span>
                      <span className="block text-[15px] text-muted">{m.pista}</span>
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-bg transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight size={18} aria-hidden />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CierreEmpresas />
    </main>
  );
}
