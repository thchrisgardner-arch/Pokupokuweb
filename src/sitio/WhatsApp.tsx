"use client";

/**
 * Botón flotante para escribir por WhatsApp. El número sale de NEXT_PUBLIC_WHATSAPP (solo dígitos, con
 * indicativo: 57…), nunca fijo en el código. Sin la variable: en producción no se muestra; en desarrollo se
 * ve para revisar el diseño, con un enlace de aviso.
 * Ícono genérico de chat (no el logo de WhatsApp: el sitio no usa logos de terceros).
 */
import { MessageCircle } from "lucide-react";
import { useEntrada } from "~/motion/entrada";
import { cn } from "@/utils/cn";

const MENSAJE = "Hola, quiero saber más de Poku Poku.";

export function WhatsApp() {
  const lista = useEntrada();
  const numero = (process.env.NEXT_PUBLIC_WHATSAPP ?? "").replace(/\D/g, "");
  if (!numero && process.env.NODE_ENV === "production") return null;
  const href = numero ? `https://wa.me/${numero}?text=${encodeURIComponent(MENSAJE)}` : "#configura-NEXT_PUBLIC_WHATSAPP";

  return (
    <a
      href={href}
      target={numero ? "_blank" : undefined}
      rel="noopener"
      aria-label="Escríbenos por WhatsApp (se abre en otra pestaña)"
      className={cn(
        "focus-ring group fixed bottom-5 right-4 z-40 flex h-14 items-center gap-2.5 rounded-full bg-fg pl-[17px] pr-[17px] text-[15px] font-medium text-on-fg",
        "shadow-[0_16px_40px_-12px_rgb(0_0_0/0.45)] transition-[background-color,color,transform,opacity] duration-300 ease-(--ease-os)",
        "hover:-translate-y-0.5 hover:bg-brand hover:text-fg md:right-6 md:bottom-6 md:pr-6",
        lista ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <span className="relative grid place-items-center">
        <MessageCircle size={22} strokeWidth={2.2} aria-hidden className="transition-transform duration-300 group-hover:-rotate-12" />
        {/* Punto verde de "en línea"; con el fondo verde pasa a negro */}
        <span aria-hidden className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-brand ring-2 ring-fg transition-colors duration-300 group-hover:bg-fg group-hover:ring-brand" />
      </span>
      <span className="hidden md:inline">Escríbenos</span>
    </a>
  );
}
