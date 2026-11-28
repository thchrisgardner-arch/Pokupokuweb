/**
 * Componentes base del sitio. Lo que existe en la App se reutiliza tal cual (Button, Chip, Segmented);
 * la tarjeta usa las mismas clases .card de los tokens compartidos.
 */
import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export { Button, BotonEnlace, clasesBoton } from "./Boton";
export { Chip, Badge, Segmented, Progress } from "@/components/ui/misc";
export { Isotipo } from "@/components/layout/Isotipo";

/** Tarjeta gris redondeada de la App: plano de color, sin borde ni sombra */
export function Tarjeta({
  variante = "default",
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { variante?: "default" | "inverse" | "warm" }) {
  return (
    <div
      className={cn("card p-5 sm:p-6", variante === "inverse" && "card-inverse", variante === "warm" && "card-warm", className)}
      {...props}
    />
  );
}

/** URL de la App. Nunca fija en el código: sale de NEXT_PUBLIC_APP_URL. */
export function urlApp(ruta = "/"): string {
  const base = process.env.NEXT_PUBLIC_APP_URL;
  if (!base) return "#configura-NEXT_PUBLIC_APP_URL";
  return new URL(ruta, base).toString();
}
