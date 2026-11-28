"use client";

/**
 * Demostración de la captura rápida dentro de los mockups, lista para usar en cualquier página.
 * - dispositivo "celular" | "escritorio" | "doble" (los dos a la vez, con el mismo estado).
 * - Se pausa fuera de pantalla. Con movimiento reducido muestra la primera frase ya interpretada.
 */
import { useRef, type ReactNode } from "react";
import { useMotion } from "~/motion/MotionProvider";
import { useEnPantalla } from "~/motion/hooks";
import { Iphone } from "~/dispositivos/Iphone";
import { Macbook } from "~/dispositivos/Macbook";
import { DispositivoDoble } from "~/dispositivos/DispositivoDoble";
import { nombreAsistente, useCaptura, type EstadoCaptura } from "./captura";
import { FRASES_GUIADAS } from "./datos";
import { FinanzasCelular, FinanzasEscritorio } from "./Finanzas";

/** aria-label del mockup: describe lo que está pasando en la pantalla (cambia con cada frase) */
export function etiquetaCaptura(dispositivo: "celular" | "escritorio", c: EstadoCaptura): string {
  const donde = dispositivo === "celular" ? "En el celular" : "En el computador";
  if (!c.propuesta) return `${donde}, la captura rápida de Poku Poku espera una frase`;
  return `${donde}, ${nombreAsistente(c.asistente)} interpreta «${c.texto}»: ${c.frase}`;
}

export function DemoCaptura({
  dispositivo = "celular",
  frases = FRASES_GUIADAS,
  libreAlFinal = true,
  adornosCelular,
  adornosEscritorio,
  className,
}: {
  dispositivo?: "celular" | "escritorio" | "doble";
  frases?: string[];
  libreAlFinal?: boolean;
  adornosCelular?: ReactNode;
  adornosEscritorio?: ReactNode;
  className?: string;
}) {
  const caja = useRef<HTMLDivElement>(null);
  const activo = useEnPantalla(caja, "0px");
  const { reducido } = useMotion();
  const c = useCaptura({ frases, activo, reducido, libreAlFinal });

  return (
    <div ref={caja} className={className}>
      {dispositivo === "celular" ? (
        <Iphone etiqueta={etiquetaCaptura("celular", c)} interactivo adornos={adornosCelular}>
          <FinanzasCelular c={c} />
        </Iphone>
      ) : dispositivo === "escritorio" ? (
        <Macbook etiqueta={etiquetaCaptura("escritorio", c)} interactivo adornos={adornosEscritorio}>
          <FinanzasEscritorio c={c} />
        </Macbook>
      ) : (
        <DispositivoDoble
          interactivo
          etiquetaCelular={etiquetaCaptura("celular", c)}
          etiquetaEscritorio={etiquetaCaptura("escritorio", c)}
          celular={<FinanzasCelular c={c} />}
          escritorio={<FinanzasEscritorio c={c} />}
          adornosCelular={adornosCelular}
          adornosEscritorio={adornosEscritorio}
        />
      )}
    </div>
  );
}
