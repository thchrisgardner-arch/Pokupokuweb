import { TAMANO_OG, imagenOg } from "~/sitio/og";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Ruta de crisis · Poku Poku";

export default function Imagen() {
  return imagenOg({ antetitulo: "Ruta de crisis", titulo: "No estás solo.", personajes: [{ id: "brote", momento: "saludo" }] });
}
