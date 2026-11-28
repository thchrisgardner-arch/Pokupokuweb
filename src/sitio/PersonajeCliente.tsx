"use client";

/** Personaje fluido para usar dentro de páginas de servidor (Personaje.tsx no exporta valores a servidor). */
import type { AsistenteId, Momento } from "@/lib/asistentes/tipos";
import { Personaje } from "~/personajes/Personaje";

export function PersonajeCliente({ id, momento, etiqueta }: { id: AsistenteId; momento: Momento; etiqueta?: string }) {
  return <Personaje id={id} momento={momento} fluido entrada="pop" etiqueta={etiqueta} />;
}
