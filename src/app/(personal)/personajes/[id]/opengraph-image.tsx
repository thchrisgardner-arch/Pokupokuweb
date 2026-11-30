import type { AsistenteId } from "@/lib/asistentes/tipos";
import { CON_PAGINA, FICHAS } from "~/personajes/fichas";
import { TAMANO_OG, imagenOg } from "~/sitio/og";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Personaje de Poku Poku";

export function generateStaticParams() {
  return CON_PAGINA.map((id) => ({ id }));
}

// Cada personaje con su imagen, en el color de su página
export default async function Imagen({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const f = FICHAS[id as AsistenteId];
  return imagenOg({
    antetitulo: `${f.animal} · ${f.area}`,
    titulo: f.nombre,
    fondo: f.fondo,
    tinta: f.tinta === "on-fg" ? "var(--color-on-fg)" : "var(--color-fg)",
    personajes: [{ id: f.id, momento: "saludo" }],
  });
}
