"use client";

/**
 * Celular: «Probar el demo» siempre a un toque, en una píldora fija abajo. Dentro de /empresas reemplaza al
 * botón flotante de WhatsApp para que no compitan. Entra cuando el sitio ya entró (después del loader).
 */
import { useEntrada } from "~/motion/entrada";
import { cn } from "@/utils/cn";
import { BotonDemo } from "./EncabezadoEmpresas";

export function BarraDemo() {
  const lista = useEntrada();
  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[max(14px,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-500 ease-(--ease-os) md:hidden",
        lista ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
      )}
    >
      <BotonDemo tamano="lg" magnetico={false} className="w-full max-w-[420px] shadow-[0_16px_40px_-12px_rgb(0_0_0/0.45)]" />
    </div>
  );
}
