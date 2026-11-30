import { TAMANO_OG } from "~/sitio/og";
import { ogEmpresas } from "~/empresas/og";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "Calculadoras gratis para tu negocio · Poku Poku Business";

export default function Imagen() {
  return ogEmpresas({ antetitulo: "Gratis y sin registro", titulo: "Calculadoras para tu negocio.", personaje: "centavo" });
}
