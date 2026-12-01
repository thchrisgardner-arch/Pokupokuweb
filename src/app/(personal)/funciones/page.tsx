import type { Metadata } from "next";
import { IndiceFunciones } from "~/funciones/IndiceFunciones";
import { Conexiones } from "~/inicio/Conexiones";
import { Cierre } from "~/inicio/Cierre";

export const metadata: Metadata = {
  title: "Funciones",
  description: "Pendientes, calendario, finanzas, hábitos, proyectos, objetivos y wishlist en una sola App, con un personaje para cada área. Mira qué hace cada uno.",
};

export default function Funciones() {
  return (
    <main>
      <IndiceFunciones />
      <Conexiones />
      <Cierre />
    </main>
  );
}
