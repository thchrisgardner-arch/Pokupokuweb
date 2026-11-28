import { TAMANO_OG, imagenOg } from "~/sitio/og";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Pregunta sin pena. · Poku Poku";

export default function Imagen() {
  return imagenOg({ antetitulo: "Preguntas", titulo: "Pregunta sin pena.", personajes: [{ id: "antojo", momento: "saludo" }] });
}
