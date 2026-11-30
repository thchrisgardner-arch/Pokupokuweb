import { TAMANO_OG, imagenOg } from "~/sitio/og";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Tus datos son tuyos. · Poku Poku";

export default function Imagen() {
  return imagenOg({ antetitulo: "Privacidad", titulo: "Tus datos son tuyos.", personajes: [{ id: "tuerca", momento: "saludo" }] });
}
