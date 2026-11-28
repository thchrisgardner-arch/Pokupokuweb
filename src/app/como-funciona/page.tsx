import type { Metadata } from "next";
import { Recorrido } from "~/como-funciona/Recorrido";
import { Cierre } from "~/inicio/Cierre";

export const metadata: Metadata = {
  title: "Cómo funciona",
  description: "Ábrela, elige a tu asistente, anota con una frase, marca tus hábitos y organiza tus proyectos. Así funciona Poku Poku en tu celular y en tu computador.",
};

export default function ComoFunciona() {
  return (
    <main>
      <Recorrido />
      <Cierre />
    </main>
  );
}
