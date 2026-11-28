import { SEIS_SALUDANDO, TAMANO_OG, imagenOg } from "~/sitio/og";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Así funciona. Poco a poco. · Poku Poku";

export default function Imagen() {
  return imagenOg({ antetitulo: "Cómo funciona", titulo: "Así funciona. Poco a poco.", personajes: SEIS_SALUDANDO });
}
