"use client";

/**
 * Lógica de la captura rápida en los mockups: usa el parser real de la App (interpretarLocal, que corre
 * en el navegador) y repite la frase con la que el asistente confirma en la App.
 *
 * Modo guiado: escribe solas las frases de ejemplo, muestra la vista previa, "guarda" y pasa a la siguiente.
 * Modo "pruébalo tú": quien visita escribe y ve el resultado en vivo; Enter guarda.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ContextoCaptura, Propuesta, TipoCaptura } from "@/lib/captura/interpretar";
import type { AsistenteId } from "@/lib/asistentes/tipos";
import { formatCOP } from "@/utils/money";
import { relativeDay, todayISO } from "@/utils/dates";
import { contextoCaptura, MOVIMIENTOS, type MovimientoEjemplo } from "./datos";

// Igual que en la App (src/modules/captura/PanelCaptura.tsx)
export const ASISTENTE_DE: Record<TipoCaptura, AsistenteId> = {
  gasto: "centavo",
  ingreso: "centavo",
  "pago-fijo": "centavo",
  habito: "brote",
  tarea: "tuerca",
  pendiente: "tuerca",
  evento: "tic",
  deseo: "antojo",
};
const NOMBRE: Record<AsistenteId, string> = { centavo: "Centavo", brote: "Brote", tuerca: "Tuerca", tic: "Tic", cima: "Cima", antojo: "Antojo" };
const NOMBRE_DIA = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábados", "Domingos"];

function listaDias(dias: number[]) {
  const n = dias.map((d, i) => (i === 0 ? NOMBRE_DIA[d] : NOMBRE_DIA[d].toLowerCase()));
  return n.length > 1 ? `${n.slice(0, -1).join(", ")} y ${n[n.length - 1]}` : (n[0] ?? "Sin días");
}

/** La frase del asistente en la vista previa, copiada de la App para que diga exactamente lo mismo */
export function fraseAsistente(p: Propuesta | null, hoy = todayISO()): string {
  if (!p) return "";
  const monto = p.monto ? formatCOP(p.monto) : "";
  const cuando = p.fecha ? relativeDay(p.fecha, hoy).toLowerCase() : "";
  switch (p.tipo) {
    case "gasto":
      return monto ? `Anotado: ${monto} en ${p.categoria ?? "Otros"}.` : "Dime cuánto fue y lo anoto.";
    case "ingreso":
      return monto ? `Entraron ${monto}. Así da gusto.` : "¿Cuánto entró? Escribe el valor.";
    case "pago-fijo":
      return `Cada ${p.diaDelMes ?? 1} del mes te lo dejo pendiente para confirmar.`;
    case "habito":
      return p.dias?.length === 7 ? "Todos los días. Sin afán, pero constante." : `${listaDias(p.dias ?? [])}. Sin afán, pero constante.`;
    case "tarea":
      return cuando ? `A la lista, para ${cuando}.` : "A la lista. Sin fecha por ahora.";
    case "pendiente":
      return "A tus pendientes. Sin fecha, sin afán.";
    case "evento":
      return `Agendado para ${cuando || "hoy"}${p.hora ? ` a las ${p.hora}` : ""}.`;
    case "deseo":
      return monto ? `A la lista de deseos: ${monto}. Sin culpa.` : "A la lista de deseos. ¿Cuánto cuesta más o menos?";
  }
}

// Etiquetas de tipo, iguales a TIPO_CAPTURA_LABEL de la App (aquí para no cargar el parser en el JS inicial)
export const TIPO_LABEL: Record<TipoCaptura, string> = {
  gasto: "Gasto",
  ingreso: "Ingreso",
  "pago-fijo": "Gasto fijo",
  habito: "Hábito",
  evento: "Evento",
  tarea: "Tarea",
  pendiente: "Pendiente",
  deseo: "Deseo",
};

/** El parser de la App se carga aparte, apenas el navegador queda libre (no pesa en el JS inicial) */
type Parser = (texto: string, ctx: ContextoCaptura) => Propuesta;
let parserCargado: Parser | null = null;
function useParser(): Parser | null {
  const [parser, setParser] = useState<Parser | null>(() => parserCargado);
  useEffect(() => {
    if (parserCargado) return;
    let activo = true;
    import("@/lib/captura/interpretar").then((m) => {
      parserCargado = m.interpretarLocal;
      if (activo) setParser(() => m.interpretarLocal);
    });
    return () => {
      activo = false;
    };
  }, []);
  return parser;
}

export const nombreAsistente = (id: AsistenteId) => NOMBRE[id];

export type FaseCaptura = "escribiendo" | "vista" | "guardado";

export interface EstadoCaptura {
  texto: string;
  propuesta: Propuesta | null;
  asistente: AsistenteId;
  frase: string;
  fase: FaseCaptura;
  /** Cambia cada vez que se guarda (para disparar la celebración) */
  guardados: number;
  movimientos: MovimientoEjemplo[];
  /** "guiado" mientras corre la demostración, "libre" cuando la persona escribe */
  modo: "guiado" | "libre";
  setTexto: (t: string) => void;
  guardar: () => void;
  probarYo: () => void;
}

export function useCaptura({
  frases,
  activo,
  reducido,
  libreAlFinal = true,
}: {
  frases: string[];
  /** false fuera de pantalla: la demostración se pausa */
  activo: boolean;
  reducido: boolean;
  /** Al terminar las frases pasa a "Ahora tú"; si no, vuelve a empezar */
  libreAlFinal?: boolean;
}): EstadoCaptura {
  const [texto, setTextoInterno] = useState(reducido ? frases[0] : "");
  const [fase, setFase] = useState<FaseCaptura>(reducido ? "vista" : "escribiendo");
  const [modo, setModo] = useState<"guiado" | "libre">("guiado");
  const [guardados, setGuardados] = useState(0);
  const [movimientos, setMovimientos] = useState<MovimientoEjemplo[]>(MOVIMIENTOS);
  const paso = useRef({ frase: 0, letra: 0 });
  const ctx = useMemo(() => contextoCaptura(), []);

  const interpretar = useParser();
  const propuesta = useMemo(() => (interpretar && texto.trim().length >= 2 ? interpretar(texto, ctx) : null), [interpretar, texto, ctx]);
  const asistente = ASISTENTE_DE[propuesta?.tipo ?? "gasto"];

  const guardar = useCallback(() => {
    if (!propuesta) return;
    setFase("guardado");
    setGuardados((n) => n + 1);
    if ((propuesta.tipo === "gasto" || propuesta.tipo === "ingreso") && propuesta.monto) {
      const cuenta = ctx.cuentas?.find((c) => c.id === propuesta.cuentaId)?.name ?? propuesta.cuentaMencionada ?? "Efectivo";
      setMovimientos((m) => [
        {
          id: `n${Date.now()}`,
          descripcion: propuesta.descripcion || "Movimiento",
          categoria: propuesta.categoria ?? "Otros",
          cuenta,
          monto: propuesta.monto ?? 0,
          tipo: propuesta.tipo as "gasto" | "ingreso",
          cuando: "Hoy",
        },
        ...m,
      ].slice(0, 6));
    }
  }, [propuesta, ctx]);

  // Línea de tiempo del modo guiado
  useEffect(() => {
    if (modo !== "guiado" || !activo || reducido) return;
    const p = paso.current;
    const objetivo = frases[p.frase];
    let t: ReturnType<typeof setTimeout>;
    if (fase === "escribiendo") {
      if (p.letra < objetivo.length) {
        t = setTimeout(() => {
          p.letra++;
          setTextoInterno(objetivo.slice(0, p.letra));
        }, p.letra === 0 ? 500 : 45 + Math.random() * 45);
      } else {
        t = setTimeout(() => setFase("vista"), 250);
      }
    } else if (fase === "vista") {
      t = setTimeout(guardar, 1500);
    } else if (fase === "guardado") {
      t = setTimeout(() => {
        const siguiente = p.frase + 1;
        if (siguiente >= frases.length && libreAlFinal) {
          setModo("libre");
          setTextoInterno("");
          setFase("escribiendo");
          return;
        }
        p.frase = siguiente % frases.length;
        p.letra = 0;
        setTextoInterno("");
        setFase("escribiendo");
      }, 1700);
    }
    return () => clearTimeout(t);
  }, [modo, activo, reducido, fase, texto, frases, guardar, libreAlFinal]);

  // En modo libre, después de guardar se limpia el campo para otra frase
  useEffect(() => {
    if (modo !== "libre" || fase !== "guardado") return;
    const t = setTimeout(() => {
      setTextoInterno("");
      setFase("escribiendo");
    }, 1700);
    return () => clearTimeout(t);
  }, [modo, fase]);

  const setTexto = useCallback((t: string) => {
    setModo("libre");
    setTextoInterno(t);
    setFase("escribiendo");
  }, []);

  const probarYo = useCallback(() => {
    setModo("libre");
    setTextoInterno("");
    setFase("escribiendo");
  }, []);

  return {
    texto,
    propuesta,
    asistente,
    frase: fraseAsistente(propuesta),
    fase,
    guardados,
    movimientos,
    modo,
    setTexto,
    guardar,
    probarYo,
  };
}
