import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { cn } from "@/utils/cn";
import { BotonEnlace } from "~/ui";
import { PersonajeCliente } from "~/sitio/PersonajeCliente";
import { Confirmar } from "~/sitio/Confirmar";
import { Preguntas } from "~/inicio/Preguntas";
import { soloPublicadas, type Pregunta } from "~/inicio/preguntas-datos";
import { BotonDemo } from "~/empresas/marco/EncabezadoEmpresas";
import { COMPARADOR_EMPRESAS, EMPRESAS_LANZADO, PRECIOS_EMPRESAS, RUTA_ACCESO } from "~/empresas/config";
import { CierreEmpresas } from "~/empresas/inicio/Secciones";

export const metadata: Metadata = {
  title: "Precios",
  description: "Los planes de Poku Poku Business: Gratis, Negocio y precio fundador para el acceso anticipado.",
};

const pesos = (n: number) => `$${n.toLocaleString("es-CO")}`;

const PREGUNTAS_FACTURACION: Pregunta[] = soloPublicadas([
  { p: "¿Cómo se paga?", r: "Lo contamos apenas definamos los precios.", confirmar: "Medios de pago de la suscripción por definir." },
  { p: "¿Me dan factura?", r: "Sí, por cada pago.", confirmar: "Confirmar facturación de la suscripción." },
  { p: "¿Puedo cancelar cuando quiera?", r: "Sí, sin permanencia.", confirmar: "Confirmar condiciones de cancelación." },
  { p: "¿El precio fundador se mantiene?", r: "Mientras sigas con el plan.", confirmar: "Confirmar condiciones del precio fundador." },
]);

export default function Precios() {
  return (
    <main>
      <section aria-labelledby="precios" className="seccion-verde pb-20 pt-[140px] md:pt-[170px]">
        <div className="contenedor grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 id="precios" className="titular text-[clamp(44px,7.6vw,124px)]">
              Un precio justo
              <br />
              para empezar.
            </h1>
            <p className="mt-6 max-w-[46ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed">
              Todavía estamos definiendo los precios. Si te apuntas al acceso anticipado, te avisamos primero.
            </p>
          </div>
          <div className="mx-auto w-[min(72vw,340px)] md:w-full md:max-w-[480px]">
            <PersonajeCliente id="cima" momento="orgulloso" etiqueta="Cima, orgulloso" />
          </div>
        </div>
      </section>

      <section aria-label="Planes" className="contenedor py-20 md:py-28">
        <Confirmar nota="Precios, precio fundador y lo que incluye cada plan: por definir (constantes PRECIOS_EMPRESAS y COMPARADOR_EMPRESAS)." bloque>
          <ul className="grid gap-4 md:grid-cols-3">
            {PRECIOS_EMPRESAS.map((p) => (
              <li key={p.id} className={cn("flex flex-col rounded-[28px] p-7", p.destacado ? "bg-fg text-on-fg" : "bg-card")}>
                <p className="text-[22px] font-bold">{p.nombre}</p>
                <p className={cn("mt-1 text-[15px]", p.destacado ? "text-on-fg/75" : "text-muted")}>{p.para}</p>
                <p className="figure mt-6 text-[44px] font-bold leading-none">{p.precio === null ? "Por definir" : pesos(p.precio)}</p>
                {p.precio !== null ? <p className="mt-1 text-[14px]">al mes</p> : null}
                {p.nota ? <p className={cn("mt-3 text-[13.5px]", p.destacado ? "text-on-fg/75" : "text-muted")}>{p.nota}</p> : null}
              </li>
            ))}
          </ul>
          <div tabIndex={0} role="region" aria-label="Qué incluye cada plan (se puede desplazar)" className="focus-ring relative mt-8 overflow-x-auto rounded-[28px] bg-card">
            <table className="w-full min-w-[560px] text-left text-[15px]">
              <caption className="sr-only">Qué incluye cada plan</caption>
              <thead>
                <tr className="border-b border-line-strong">
                  <th scope="col" className="p-4 font-bold">
                    Incluye
                  </th>
                  {PRECIOS_EMPRESAS.map((p) => (
                    <th key={p.id} scope="col" className="p-4 text-center font-bold">
                      {p.nombre}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARADOR_EMPRESAS.map((f) => (
                  <tr key={f.funcion} className="border-b border-line-strong last:border-0">
                    <th scope="row" className="p-4 font-medium">
                      {f.funcion}
                    </th>
                    {PRECIOS_EMPRESAS.map((p) => {
                      const v = f.incluye[p.id];
                      return (
                        <td key={p.id} className="p-4 text-center">
                          {v === null ? (
                            <span className="text-[13px] text-muted">Por definir</span>
                          ) : v ? (
                            <Check size={18} aria-label="Sí" className="inline" />
                          ) : (
                            <Minus size={18} aria-label="No" className="inline text-muted" />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Confirmar>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          {EMPRESAS_LANZADO ? null : (
            <BotonEnlace href={RUTA_ACCESO} variante="primary" tamano="lg">
              Quiero acceso anticipado
            </BotonEnlace>
          )}
          <BotonDemo tamano="lg" />
        </div>
        <p className="mt-6 text-[14px] text-muted">Las calculadoras son gratis y funcionan aquí, sin registro.</p>
      </section>

      {PREGUNTAS_FACTURACION.length ? <Preguntas preguntas={PREGUNTAS_FACTURACION} titulo="Sobre pagos y facturas" personaje="cima" nombre="Cima" frase="Cuentas claras, como debe ser." abiertaInicial={0} /> : null}
      <CierreEmpresas />
    </main>
  );
}
