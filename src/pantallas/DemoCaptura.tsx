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
import { useCaptura } from "./captura";
import { FRASES_GUIADAS } from "./datos";
import { FinanzasCelular, FinanzasEscritorio } from "./Finanzas";

const ETIQUETA_CEL = "En el celular, Centavo registra un almuerzo de $25.000 escrito en una frase";
const ETIQUETA_ESC = "En el computador, la misma captura rápida de Poku Poku registra la frase en Finanzas";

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
        <Iphone etiqueta={ETIQUETA_CEL} interactivo adornos={adornosCelular}>
          <FinanzasCelular c={c} />
        </Iphone>
      ) : dispositivo === "escritorio" ? (
        <Macbook etiqueta={ETIQUETA_ESC} interactivo adornos={adornosEscritorio}>
          <FinanzasEscritorio c={c} />
        </Macbook>
      ) : (
        <DispositivoDoble
          interactivo
          etiquetaCelular={ETIQUETA_CEL}
          etiquetaEscritorio={ETIQUETA_ESC}
          celular={<FinanzasCelular c={c} />}
          escritorio={<FinanzasEscritorio c={c} />}
          adornosCelular={adornosCelular}
          adornosEscritorio={adornosEscritorio}
        />
      )}
    </div>
  );
}
