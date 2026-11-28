"use client";

/**
 * iPhone y MacBook juntos: el portátil atrás y el celular adelante, montado sobre la esquina de la base.
 * En celular (< 768 px) el iPhone gana protagonismo y el MacBook queda más pequeño detrás.
 * Los adornos (personajes asomados, sentados en la tapa) se pasan a cada dispositivo.
 */
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Iphone } from "./Iphone";
import { Macbook } from "./Macbook";

export function DispositivoDoble({
  celular,
  escritorio,
  etiquetaCelular,
  etiquetaEscritorio,
  adornosCelular,
  adornosEscritorio,
  interactivo,
  className,
}: {
  celular: ReactNode;
  escritorio: ReactNode;
  etiquetaCelular: string;
  etiquetaEscritorio: string;
  adornosCelular?: ReactNode;
  adornosEscritorio?: ReactNode;
  interactivo?: boolean;
  className?: string;
}) {
  return (
    // Los dos aparatos completos en cualquier tamaño: el MacBook atrás y el iPhone adelante, a la derecha
    <div className={cn("relative mx-auto w-full max-w-[1200px] pb-[4%]", className)}>
      <Macbook
        etiqueta={etiquetaEscritorio}
        interactivo={interactivo}
        adornos={adornosEscritorio}
        className="w-[80%] md:w-[88%]"
      >
        {escritorio}
      </Macbook>
      <Iphone
        etiqueta={etiquetaCelular}
        interactivo={interactivo}
        adornos={adornosCelular}
        className="!absolute bottom-0 right-0 w-[31%] md:w-[21%]"
      >
        {celular}
      </Iphone>
    </div>
  );
}
