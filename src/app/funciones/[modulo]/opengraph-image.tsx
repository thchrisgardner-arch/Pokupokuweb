import { FUNCION_POR_SLUG, FUNCIONES_PAGINAS } from "~/funciones/datos";
import { TAMANO_OG, imagenOg } from "~/sitio/og";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Funciones de Poku Poku";

export function generateStaticParams() {
  return FUNCIONES_PAGINAS.map((f) => ({ modulo: f.slug }));
}

export default async function Imagen({ params }: { params: Promise<{ modulo: string }> }) {
  const { modulo } = await params;
  const f = FUNCION_POR_SLUG[modulo];
  return imagenOg({ antetitulo: `Funciones · ${f.modulo}`, titulo: f.titulo, personajes: [{ id: f.personaje, momento: "saludo" }] });
}
