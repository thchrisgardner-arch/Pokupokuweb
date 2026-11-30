import { SEIS_SALUDANDO, TAMANO_OG, imagenOg } from "~/sitio/og";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Elige a tu asistente. · Poku Poku";

export default function Imagen() {
  return imagenOg({ antetitulo: "Personajes", titulo: "Elige a tu asistente.", personajes: SEIS_SALUDANDO });
}
