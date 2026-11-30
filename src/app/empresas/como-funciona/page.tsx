import type { Metadata } from "next";
import { RecorridoEmpresas } from "~/empresas/como-funciona/RecorridoEmpresas";
import { CierreEmpresas } from "~/empresas/inicio/Secciones";

export const metadata: Metadata = {
  title: "Cómo funciona",
  description: "Crea tu negocio, dile qué vendes, invita a tu equipo, anota como hablas y cobra sin perseguir a nadie. Así funciona Poku Poku Empresas.",
};

export default function ComoFuncionaEmpresas() {
  return (
    <main>
      <RecorridoEmpresas />
      <CierreEmpresas />
    </main>
  );
}
