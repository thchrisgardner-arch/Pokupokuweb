import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PersonajeCliente } from "~/sitio/PersonajeCliente";
import { BotonDemo } from "~/empresas/marco/EncabezadoEmpresas";
import { BotonEnlace } from "~/ui";
import { FUNCIONES_EMPRESAS, NAV_EMPRESAS, PARA_QUIEN, RUTA_ACCESO } from "~/empresas/config";

/**
 * Páginas del menú que llegan en las fases W2 y W3: mientras tanto muestran este aviso en vez de un 404.
 * Cualquier otra ruta bajo /empresas sí da 404.
 */
const PENDIENTES = new Set(
  [...FUNCIONES_EMPRESAS, ...PARA_QUIEN, NAV_EMPRESAS.comoFunciona, NAV_EMPRESAS.calculadoras, NAV_EMPRESAS.seguridad, NAV_EMPRESAS.precios, NAV_EMPRESAS.preguntas, { href: RUTA_ACCESO }].map((e) => e.href),
);

export const metadata: Metadata = { title: "En construcción", robots: { index: false } };

export default async function Pendiente({ params }: PageProps<"/empresas/[...pendiente]">) {
  const { pendiente } = await params;
  if (!PENDIENTES.has(`/empresas/${pendiente.join("/")}`)) notFound();
  return (
    <main className="seccion-verde flex min-h-[80dvh] items-center pb-16 pt-[140px]">
      <div className="contenedor grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="titular text-[clamp(48px,8vw,128px)]">
            Tuerca la
            <br />
            está armando.
          </h1>
          <p className="mt-6 max-w-[38ch] text-[clamp(18px,1.8vw,22px)] leading-snug">Esta página llega muy pronto. Mientras tanto, el demo ya funciona.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BotonDemo tamano="lg" />
            <BotonEnlace href="/empresas" tamano="lg" className="bg-bg">
              Volver al inicio
            </BotonEnlace>
          </div>
        </div>
        <div className="mx-auto w-[min(70vw,380px)]">
          <PersonajeCliente id="tuerca" momento="trabajando" etiqueta="Tuerca, trabajando" />
        </div>
      </div>
    </main>
  );
}
