import { TAMANO_OG } from "~/sitio/og";
import { ogEmpresas } from "~/empresas/og";
import { FUNCIONES_PAGINAS_EMPRESAS, funcionPorSlug } from "~/empresas/funciones/datos";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Funciones · Poku Poku Empresas";

export function generateStaticParams() {
  return FUNCIONES_PAGINAS_EMPRESAS.map((f) => ({ modulo: f.slug }));
}

export default async function Imagen({ params }: { params: Promise<{ modulo: string }> }) {
  const f = funcionPorSlug((await params).modulo)!;
  return ogEmpresas({ antetitulo: "Funciones", titulo: f.nombre, personaje: f.personaje });
}
