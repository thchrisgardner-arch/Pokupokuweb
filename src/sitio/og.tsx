/**
 * Imágenes Open Graph (1200 × 630) con los personajes de verdad.
 * Los personajes son el póster estático (primer cuadro) de los GIF aprobados, en public/asistentes/, el mismo
 * estado que mostraría <Asistente> con ese momento (lib/asistentes/mapeoLegado.ts). Los colores salen de los tokens: nada de colores nuevos.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { AsistenteId, Momento } from "@/lib/asistentes/tipos";
import { rutasEstado } from "@/lib/asistentes/catalogo";
import { estadoLegado } from "@/lib/asistentes/mapeoLegado";

export const TAMANO_OG = { width: 1200, height: 630 };

let tokens: Record<string, string> | null = null;
/** Valor hexadecimal de un token (var(--char-yellow), var(--color-brand)…) leído de los CSS de la App */
export function colorDeToken(valor: string): string {
  if (!tokens) {
    tokens = {};
    for (const archivo of ["src/app-poku/components/asistentes/asistentes.css", "src/app-poku/tokens.css"]) {
      const texto = readFileSync(join(/* turbopackIgnore: true */ process.cwd(), archivo), "utf8");
      // Primera aparición de cada token (tema claro)
      for (const m of texto.matchAll(/--((?:char|color)-[a-z-]+):\s*(#[0-9a-fA-F]{3,8})/g)) tokens[m[1]] ??= m[2];
    }
  }
  const nombre = valor.match(/var\(--([a-z-]+)\)/)?.[1];
  return (nombre && tokens[nombre]) || valor;
}

/** Inter de la App (pesos 700 y 900) para el texto de las imágenes */
function fuentes() {
  const leer = (peso: number) => readFileSync(join(/* turbopackIgnore: true */ process.cwd(), "node_modules/@fontsource/inter/files", `inter-latin-${peso}-normal.woff`));
  return [
    { name: "Inter", data: leer(700), weight: 700 as const, style: "normal" as const },
    { name: "Inter", data: leer(900), weight: 900 as const, style: "normal" as const },
  ];
}

function svgPersonaje(id: AsistenteId, momento: Momento): string {
  const poster = rutasEstado(id, estadoLegado({ personaje: id, momento })).estatico.png;
  const png = readFileSync(join(/* turbopackIgnore: true */ process.cwd(), "public", poster));
  return `data:image/png;base64,${png.toString("base64")}`;
}

/** Imagen OG: fondo de color, titular grande y uno o varios personajes */
export function imagenOg({
  titulo,
  antetitulo,
  fondo = "var(--color-brand)",
  tinta = "var(--color-fg)",
  personajes,
  marca = "Poku Poku",
}: {
  /** Nombre que va abajo (el subsitio de empresas usa NOMBRE_EMPRESAS) */
  marca?: string;
  titulo: string;
  antetitulo: string;
  fondo?: string;
  tinta?: string;
  personajes: { id: AsistenteId; momento: Momento }[];
}) {
  const solo = personajes.length === 1;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: colorDeToken(fondo), color: colorDeToken(tinta), padding: 64, fontFamily: "Inter" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: solo ? 660 : 1072, gap: solo ? 0 : 36 }}>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", opacity: 0.75 }}>{antetitulo}</div>
          <div style={{ display: "flex", fontSize: solo ? 104 : 80, fontWeight: 900, lineHeight: 0.92, letterSpacing: -4, textTransform: "uppercase" }}>{titulo}</div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>{marca}</div>
        </div>
        {solo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={svgPersonaje(personajes[0].id, personajes[0].momento)} width={520} height={520} alt="" style={{ position: "absolute", right: 30, bottom: 30 }} />
        ) : (
          <div style={{ position: "absolute", right: 48, bottom: 36, display: "flex" }}>
            {personajes.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.id} src={svgPersonaje(p.id, p.momento)} width={140} height={140} alt="" />
            ))}
          </div>
        )}
      </div>
    ),
    { ...TAMANO_OG, fonts: fuentes() },
  );
}

export const SEIS_SALUDANDO: { id: AsistenteId; momento: Momento }[] = (["centavo", "brote", "tuerca", "tic", "cima", "antojo"] as const).map((id) => ({
  id,
  momento: "saludo",
}));
