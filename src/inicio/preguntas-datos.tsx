/**
 * Preguntas frecuentes (datos). Archivo sin "use client" para poder usarlo también en páginas de servidor
 * y en los datos estructurados (FAQPage). `rTexto`: la respuesta en texto plano cuando `r` lleva enlaces.
 */
import Link from "next/link";
import type { ReactNode } from "react";

export interface Pregunta {
  p: string;
  r: ReactNode;
  rTexto?: string;
  confirmar?: string;
}

/** En producción no viaja ninguna pregunta pendiente de confirmar (ni siquiera en los datos de la página) */
export function soloPublicadas<T extends { confirmar?: string }>(lista: T[]): T[] {
  return process.env.NODE_ENV === "production" ? lista.filter((q) => !q.confirmar) : lista;
}

const TODAS_INICIO: Pregunta[] = [
  {
    p: "¿Cuánto cuesta?",
    r: "Respuesta pendiente: precio o modelo (gratis, pago único, suscripción).",
    confirmar: "Precio de la App",
  },
  {
    p: "¿Mis datos están seguros?",
    r: "Lo que anotas se guarda en tu celular o tu computador. Y cuando quieras, exportas todo en un archivo y te lo llevas. Además, la App no tiene anuncios ni rastreadores.",
  },
  {
    p: "¿Se conecta a mi banco?",
    r: "No. Anotas con una frase, como «Almuerzo 25 mil nequi», o importas el extracto de tu banco en CSV o Excel. El archivo se lee en tu navegador: no se sube a ningún lado.",
  },
  {
    p: "¿Funciona sin internet?",
    r: "Sí. Una vez la abres, sigue funcionando sin conexión, porque tus datos ya están en el dispositivo.",
  },
  {
    p: "¿Cómo la instalo?",
    r: (
      <>
        En iPhone, descárgala en el App Store. En Android, en Google Play. Búscala como «Poku Poku». En el computador se instala desde el navegador.{" "}
        <Link href="/instalar" className="font-medium underline underline-offset-4">
          Ver el paso a paso
        </Link>
        .
      </>
    ),
    rTexto: "En iPhone, descárgala en el App Store. En Android, en Google Play. Búscala como «Poku Poku». En el computador se instala desde el navegador.",
  },
  {
    p: "¿En qué celulares funciona?",
    r: "En iPhone y en celulares Android, con el sistema actualizado. En el computador, en Chrome, Edge o Safari.",
    confirmar: "Versiones mínimas de iOS y Android",
  },
  {
    p: "¿Me van a regañar si no anoto nada?",
    r: "Para nada. Si un día no anotas, nadie hace drama. Y si tienes un día difícil, se lo dices y bajan el tono. Brote lo resume: sin afán, pero hoy.",
  },
  {
    p: "¿Y si se me olvida abrirla?",
    r: "En las apps de iPhone y Android, tus personajes te escriben a los 2, 4, 7 y 14 días, sin regaños. Cuando vuelves, la cuenta empieza de cero. Y si no los quieres, los apagas en Configuración.",
  },
  {
    p: "¿Quiénes son los personajes?",
    r: "Seis asistentes, cada uno a cargo de su área: Centavo (finanzas), Brote (hábitos), Tuerca (proyectos y pendientes), Tic (calendario), Cima (objetivos) y Antojo (wishlist). Reaccionan a lo que haces, celebran tus avances y crecen contigo.",
  },
];

export const PREGUNTAS_INICIO = soloPublicadas(TODAS_INICIO);
