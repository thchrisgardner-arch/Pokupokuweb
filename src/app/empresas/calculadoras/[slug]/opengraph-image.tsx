import { TAMANO_OG } from "~/sitio/og";
import { ogEmpresas } from "~/empresas/og";
import { CALCULADORAS, calculadoraPorSlug } from "~/empresas/calculadoras/datos";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Calculadora gratis · Poku Poku Business";

export function generateStaticParams() {
  return CALCULADORAS.map((c) => ({ slug: c.slug }));
}

export default async function Imagen({ params }: { params: Promise<{ slug: string }> }) {
  const c = calculadoraPorSlug((await params).slug)!;
  return ogEmpresas({ antetitulo: "Calculadora gratis", titulo: c.titulo, personaje: c.personaje });
}
