import { SEIS_SALUDANDO, TAMANO_OG, imagenOg } from "~/sitio/og";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Siete áreas. Una sola App. · Poku Poku";

export default function Imagen() {
  return imagenOg({ antetitulo: "Funciones", titulo: "Siete áreas. Una sola App.", personajes: SEIS_SALUDANDO });
}
