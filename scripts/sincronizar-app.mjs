/**
 * Trae de la app Poku Poku los archivos que el sitio reutiliza tal cual: los personajes animados (componente,
 * catálogo y mapeo de los nombres anteriores, más los WebP, pósteres y GIF que el sitio usa), el parser de la captura rápida, botones y controles, utilidades de fechas y
 * dinero, y los tokens de color. Así el arte nunca se redibuja ni se desincroniza.
 *
 * Uso:  npm run sincronizar            (busca la app en ../2027)
 *       POKU_APP_DIR=/ruta/app npm run sincronizar
 *
 * Los archivos quedan en src/app-poku/ con la misma ruta que tienen en la app (el alias "@/" del sitio
 * apunta ahí, por eso los imports de la app funcionan sin cambios). No se editan a mano.
 */
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const app = resolve(process.env.POKU_APP_DIR ?? join(raiz, "..", "2027"));
const destino = join(raiz, "src", "app-poku");

const ARCHIVOS = [
  // Personajes animados (GIF aprobados el 2026-12-02): <Asistente> sirve WebP, GIF de respaldo y póster
  "components/asistentes/Asistente.tsx",
  "components/asistentes/asistentes.css",
  "components/personajes/Personaje.tsx",
  "components/personajes/personajes.css",
  "lib/asistentes/catalogo.ts",
  "lib/asistentes/ejerciciosBrote.ts",
  "lib/asistentes/mapeoLegado.ts",
  "lib/asistentes/tipos.ts",
  "lib/asistentes/crecimiento.ts",
  "lib/captura/interpretar.ts",
  "lib/captura/categorias.ts",
  "lib/monedas.ts",
  "lib/almacenLocal.ts",
  "components/layout/Isotipo.tsx",
  "components/layout/isotipoCentavo.ts",
  "components/ui/Button.tsx",
  "components/ui/misc.tsx",
  "utils/cn.ts",
  "utils/dates.ts",
  "utils/money.ts",
  "utils/teclado.ts",
  // Pendientes: colores de las notas y antigüedad («hace 34 días»), iguales a los de la app
  "lib/pendientes/pendientes.ts",
  "modules/pendientes/pendientes.css",
  // Subsitio Empresas: gráficas, «Escribe como hablas» del negocio, permisos por rol y calculadoras
  ...listar("components/graficas", (n) => n !== "calculos.test.ts"),
  "lib/negocio/tipos.ts",
  "lib/negocio/permisos.ts",
  "lib/negocio/cartera.ts",
  "lib/negocio/fiado.ts",
  "lib/negocio/captura/interpretar.ts",
  "lib/negocio/captura/interpretar.test.ts",
  ...listar("lib/calculadoras"),
  ...listar("components/calculadoras"),
];

/** Archivos de una carpeta de la app (sin subcarpetas) */
function listar(carpeta, filtro = () => true) {
  const dir = join(app, "src", carpeta);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((n) => /\.(tsx?|css)$/.test(n) && filtro(n))
    .sort()
    .map((n) => `${carpeta}/${n}`);
}

/** Rutas que cambian al copiar (el JSON de parámetros queda en src/app-poku/datos/) */
const REESCRIBIR = [["../../../supabase/datos/parametros-legales.json", "../../datos/parametros-legales.json"]];

if (!existsSync(join(app, "src", "app", "globals.css"))) {
  console.error(`No encontré la app en ${app}. Indica la ruta con POKU_APP_DIR.`);
  process.exit(1);
}

let commit = "desconocido";
try {
  commit = execSync("git rev-parse --short HEAD", { cwd: app }).toString().trim();
} catch {}

rmSync(destino, { recursive: true, force: true });

const aviso = (ruta, css) =>
  css
    ? `/* Copiado de la app Poku Poku (src/${ruta}, commit ${commit}). No editar aquí: npm run sincronizar */\n`
    : `// Copiado de la app Poku Poku (src/${ruta}, commit ${commit}). No editar aquí: npm run sincronizar\n`;

for (const ruta of ARCHIVOS) {
  const origen = join(app, "src", ruta);
  let texto = readFileSync(origen, "utf8");
  for (const [de, a] of REESCRIBIR) texto = texto.replaceAll(de, a);
  const css = ruta.endsWith(".css");
  // "use client" tiene que seguir siendo la primera línea; los JSON van tal cual (no admiten comentarios)
  const directiva = texto.match(/^\s*["']use client["'];?\s*\n/);
  if (ruta.endsWith(".json")) {
    /* sin aviso */
  } else if (directiva) texto = directiva[0] + aviso(ruta, css) + texto.slice(directiva[0].length);
  else texto = aviso(ruta, css) + texto;
  const salida = join(destino, ruta);
  mkdirSync(dirname(salida), { recursive: true });
  writeFileSync(salida, texto);
}

/* ── Personajes animados: solo los estados a los que llegan los nombres anteriores (mapeoLegado), en WebP,
   póster y GIF de respaldo; los ejercicios de Brote no se copian porque el sitio no los muestra ── */
{
  const mapeo = readFileSync(join(app, "src", "lib", "asistentes", "mapeoLegado.ts"), "utf8");
  const estados = new Set(["pose:icono", "expresion:neutral", ...(mapeo.match(/"(?:expresion|pose):[a-z-]+"/g) ?? []).map((e) => e.slice(1, -1))]);
  const asisApp = join(app, "public", "asistentes");
  const asisSitio = join(raiz, "public", "asistentes");
  rmSync(asisSitio, { recursive: true, force: true });
  rmSync(join(raiz, "public", "personajes"), { recursive: true, force: true });
  let copiados = 0;
  for (const nombre of ["centavo", "brote", "tuerca", "tic", "cima", "antojo"]) {
    for (const [tipo, carpeta] of [["expresion", "expresiones"], ["pose", "poses"]]) {
      const dir = join(asisApp, nombre, carpeta);
      for (const archivo of readdirSync(dir)) {
        const m = archivo.match(/^[a-z]+-\d{2}-([a-z-]+?)(-poster)?\.(gif|webp|png)$/);
        if (!m || !estados.has(`${tipo}:${m[1]}`)) continue;
        mkdirSync(join(asisSitio, nombre, carpeta), { recursive: true });
        writeFileSync(join(asisSitio, nombre, carpeta, archivo), readFileSync(join(dir, archivo)));
        copiados++;
      }
    }
  }
  mkdirSync(join(raiz, "public", "marca"), { recursive: true });
  writeFileSync(join(raiz, "public", "marca", "centavo-icono.png"), readFileSync(join(app, "public", "marca", "centavo-icono.png")));
  console.log(`Personajes: ${estados.size} estados, ${copiados} archivos en public/asistentes/`);
}

/* ── Parámetros legales: fuente única de las calculadoras, igual que en la app ── */
mkdirSync(join(destino, "datos"), { recursive: true });
writeFileSync(join(destino, "datos", "parametros-legales.json"), readFileSync(join(app, "supabase", "datos", "parametros-legales.json"), "utf8"));

/* ── Tokens: se extraen de globals.css por marcadores ── */
const globals = readFileSync(join(app, "src", "app", "globals.css"), "utf8").replace(/\r\n/g, "\n");

function bloque(desde, opciones = {}) {
  const i = globals.indexOf(desde);
  if (i < 0) throw new Error(`No encontré «${desde}» en globals.css; revisa el script de sincronización.`);
  if (opciones.hasta) {
    const j = globals.indexOf(opciones.hasta, i);
    if (j < 0) throw new Error(`No encontré «${opciones.hasta}» en globals.css.`);
    return globals.slice(i, j + opciones.hasta.length);
  }
  // Hasta cerrar la llave que abre el bloque
  let nivel = 0;
  for (let k = globals.indexOf("{", i); k < globals.length; k++) {
    if (globals[k] === "{") nivel++;
    if (globals[k] === "}" && --nivel === 0) return globals.slice(i, k + 1);
  }
  throw new Error(`Bloque sin cerrar: ${desde}`);
}

const inicioTokens = globals.indexOf("/* ═════════════ Poku Poku");
const oscuro = bloque(':root[data-theme="dark"]');
const finTokens = globals.indexOf(oscuro) + oscuro.length;
if (inicioTokens < 0) throw new Error("No encontré el encabezado del sistema de diseño en globals.css.");

const tokens = [
  aviso("app/globals.css", true).trim(),
  "/* Tokens de color, tema claro/oscuro, clases base (.card, .num, .figure, .focus-ring) y foco visible. */",
  globals.slice(inicioTokens, finTokens),
  bloque("@layer components {"),
  bloque("/* Foco visible en todo", { hasta: ".focus-ring:focus-visible {\n  outline: none;\n}" }),
  "",
].join("\n\n");
writeFileSync(join(destino, "tokens.css"), tokens);

writeFileSync(
  join(destino, "ORIGEN.json"),
  JSON.stringify({ app: relative(raiz, app).split("\\").join("/"), commit, fecha: new Date().toISOString(), archivos: [...ARCHIVOS, "tokens.css (de app/globals.css)", "datos/parametros-legales.json (de supabase/datos)"] }, null, 2) + "\n",
);

console.log(`Listo: ${ARCHIVOS.length + 1} archivos de la app (commit ${commit}) en src/app-poku/`);
