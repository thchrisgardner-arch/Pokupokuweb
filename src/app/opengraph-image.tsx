import { SEIS_SALUDANDO, TAMANO_OG, imagenOg } from "~/sitio/og";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Tu vida en orden. Poku a poku. · Poku Poku";

export default function Imagen() {
  return imagenOg({ antetitulo: "Hecha para Colombia", titulo: "Tu vida en orden. Poku a poku.", personajes: SEIS_SALUDANDO });
}
