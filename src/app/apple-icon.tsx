import { ImageResponse } from "next/og";
import { ROSTRO_DATA_URI, ROSTRO_PROPORCION } from "@/components/layout/Isotipo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Ícono para "Agregar a inicio": el rostro de Centavo sobre el fondo de la app
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: 180, height: 180, display: "flex", alignItems: "center", justifyContent: "center", background: "#f4f4f2" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={ROSTRO_DATA_URI} width={132} height={Math.round(132 * ROSTRO_PROPORCION)} alt="" />
      </div>
    ),
    { ...size },
  );
}
