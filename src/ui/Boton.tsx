/**
 * Botones píldora del sitio, idénticos a los de la app.
 * - <Button> (acciones): es el componente de la app tal cual.
 * - <BotonEnlace> (navegación): mismas clases que el Button de la app (src/components/ui/Button.tsx),
 *   pero como enlace, porque los CTA del sitio llevan a otra página o a la app.
 */
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Magnetico } from "~/motion/Magnetico";

export { Button } from "@/components/ui/Button";

type Variante = "primary" | "secondary" | "ghost";
type Tamano = "sm" | "md" | "lg";

// Copiado de las clases del Button de la app; "lg" es propio del sitio (CTA grandes del hero)
const VARIANTES: Record<Variante, string> = {
  primary: "bg-fg text-on-fg hover:bg-fg/85 font-medium",
  secondary: "bg-card text-fg hover:bg-elev",
  ghost: "text-fg hover:bg-elev",
};
const TAMANOS: Record<Tamano, string> = {
  sm: "h-9 px-3.5 text-[13px] gap-1.5 rounded-full",
  md: "h-11 px-5 text-[14px] gap-2 rounded-full",
  lg: "h-14 px-7 text-[16px] gap-2.5 rounded-full",
};

export const clasesBoton = (variante: Variante = "secondary", tamano: Tamano = "md") =>
  cn(
    "focus-ring inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap transition-all duration-200 ease-(--ease-os)",
    VARIANTES[variante],
    TAMANOS[tamano],
  );

export function BotonEnlace({
  variante = "secondary",
  tamano = "md",
  magnetico = true,
  className,
  children,
  externo,
  ...props
}: Omit<ComponentProps<typeof Link>, "className"> & {
  variante?: Variante;
  tamano?: Tamano;
  magnetico?: boolean;
  externo?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const enlace = (
    <Link
      className={cn(clasesBoton(variante, tamano), className)}
      {...(externo ? { target: "_blank", rel: "noopener" } : {})}
      {...props}
    >
      {children}
    </Link>
  );
  return magnetico ? <Magnetico>{enlace}</Magnetico> : enlace;
}
