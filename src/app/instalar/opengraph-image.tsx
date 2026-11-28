import { TAMANO_OG, imagenOg } from "~/sitio/og";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Instálala en un minuto. · Poku Poku";

export default function Imagen() {
  return imagenOg({ antetitulo: "Instalar", titulo: "Instálala en un minuto.", personajes: [{ id: "centavo", momento: "saludo" }] });
}
