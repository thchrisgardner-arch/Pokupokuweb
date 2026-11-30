import type { Metadata, Viewport } from "next";
import { EncabezadoEmpresas } from "~/empresas/marco/EncabezadoEmpresas";
import { PieEmpresas } from "~/empresas/marco/PieEmpresas";
import { BarraDemo } from "~/empresas/marco/BarraDemo";
import { LoaderEmpresas } from "~/empresas/marco/LoaderEmpresas";
import { EMPRESAS_LANZADO, NOMBRE_EMPRESAS } from "~/empresas/config";

export const metadata: Metadata = {
  title: { default: `${NOMBRE_EMPRESAS} · Tu negocio en orden, poku a poku`, template: `%s · ${NOMBRE_EMPRESAS}` },
  description: "Ventas, fiados, cobros y la plata del negocio en una sola app. Para tiendas, emprendedores y equipos pequeños.",
  openGraph: { siteName: NOMBRE_EMPRESAS },
  // Antes del lanzamiento solo se indexan las calculadoras y Seguridad (cada una lo abre en su página)
  robots: EMPRESAS_LANZADO ? undefined : { index: false, follow: true },
};

export const viewport: Viewport = {
  // Cobalto (--char-cobalt): el hero del subsitio es cobalto
  themeColor: "#4d7cff",
};

/** Marco del subsitio de empresas: tema cobalto, su header, su pie y la barra del demo en celular */
export default function LayoutEmpresas({ children }: LayoutProps<"/empresas">) {
  return (
    <div data-sitio="empresas">
      <LoaderEmpresas />
      <EncabezadoEmpresas />
      <div id="contenido">{children}</div>
      <PieEmpresas />
      <BarraDemo />
    </div>
  );
}
