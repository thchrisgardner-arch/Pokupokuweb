import { TAMANO_OG, imagenOg } from "~/sitio/og";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Nunca estarás solo. · Poku Care";

export default function Imagen() {
  return imagenOg({ antetitulo: "Poku Care", titulo: "Nunca estarás solo.", personajes: [{ id: "brote", momento: "saludo" }] });
}
