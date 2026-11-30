/**
 * Imágenes para compartir del subsitio: fondo cobalto, tinta encima (5,32:1) y el personaje de la página.
 * Usa la misma plantilla del sitio (src/sitio/og.tsx) y los SVG reales de los personajes.
 */
import type { AsistenteId, Momento } from "@/lib/asistentes/tipos";
import { imagenOg } from "~/sitio/og";
import { NOMBRE_EMPRESAS } from "./config";

/** Momento disponible en src/og/personajes para cada personaje del subsitio */
const MOMENTO_OG: Partial<Record<AsistenteId, Momento>> = { tuerca: "trabajando", centavo: "saludo", tic: "senalando", cima: "orgulloso" };

export function ogEmpresas({ titulo, antetitulo, personaje = "tuerca" }: { titulo: string; antetitulo: string; personaje?: AsistenteId }) {
  return imagenOg({
    titulo,
    antetitulo,
    fondo: "var(--char-cobalt)",
    tinta: "var(--char-ink)",
    marca: NOMBRE_EMPRESAS,
    personajes: [{ id: personaje, momento: MOMENTO_OG[personaje] ?? "saludo" }],
  });
}
