import { TAMANO_OG } from "~/sitio/og";
import { ogEmpresas } from "~/empresas/og";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Tu negocio en orden. Poku a poku. · Poku Poku Business";

export default function Imagen() {
  return ogEmpresas({ antetitulo: "Para tu negocio", titulo: "Tu negocio en orden." });
}
