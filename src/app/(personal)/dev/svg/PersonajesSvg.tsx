"use client";

import { Asistente } from "@/components/asistentes/Asistente";
import type { AsistenteId, Momento } from "@/lib/asistentes/tipos";

const LISTA: { id: AsistenteId; momento: Momento }[] = [
  { id: "centavo", momento: "euforico" },
  { id: "brote", momento: "feliz" },
  { id: "tuerca", momento: "trabajando" },
  { id: "tic", momento: "senalando" },
  { id: "cima", momento: "orgulloso" },
  { id: "antojo", momento: "enamorado" },
  { id: "centavo", momento: "saludo" },
  { id: "brote", momento: "saludo" },
  { id: "tuerca", momento: "saludo" },
  { id: "tic", momento: "saludo" },
  { id: "cima", momento: "saludo" },
  { id: "antojo", momento: "saludo" },
];

export function PersonajesSvg() {
  return (
    <main className="flex flex-wrap gap-4 p-[120px]">
      {LISTA.map((p) => (
        <div key={`${p.id}-${p.momento}`} data-exportar={`${p.id}-${p.momento}`}>
          <Asistente id={p.id} momento={p.momento} size={400} animado={false} interactivo={false} decorativo />
        </div>
      ))}
    </main>
  );
}
