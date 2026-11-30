import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Kit } from "./Kit";

export const metadata: Metadata = { title: "Kit (desarrollo)", robots: { index: false, follow: false } };

// Solo en desarrollo: en producción esta ruta no existe
export default function PaginaKit() {
  if (process.env.NODE_ENV === "production") notFound();
  return <Kit />;
}
