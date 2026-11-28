import { notFound } from "next/navigation";
import { PersonajesSvg } from "./PersonajesSvg";

export const metadata = { robots: { index: false } };

// Solo desarrollo: los personajes estáticos de los que scripts/svg-personajes.mjs exporta los SVG de las imágenes OG
export default function Pagina() {
  if (process.env.NODE_ENV === "production") notFound();
  return <PersonajesSvg />;
}
