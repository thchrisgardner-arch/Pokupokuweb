import { TAMANO_OG } from "~/sitio/og";
import { ogEmpresas } from "~/empresas/og";

export const size = TAMANO_OG;
export const contentType = "image/png";
export const alt = "La plata no pasa por Poku Poku · Poku Poku Business";

export default function Imagen() {
  return ogEmpresas({ antetitulo: "Seguridad", titulo: "La plata no pasa por aquí.", personaje: "tic" });
}
