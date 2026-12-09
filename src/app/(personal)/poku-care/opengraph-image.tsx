import { TAMANO_OG, imagenOg } from "~/sitio/og";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Ayuda que no depende de tu plata. · Poku Care";

export default function Imagen() {
  return imagenOg({ antetitulo: "Poku Care", titulo: "Ayuda que no depende de tu plata.", personajes: [{ id: "brote", momento: "saludo" }] });
}
