/**
 * El sitio personal no debe cambiar al construir /empresas. Este script toma capturas de página completa
 * de las rutas personales (390 y 1440 px, con movimiento reducido para que sean estables) y las compara
 * píxel a píxel con las de referencia.
 *
 *   node scripts/comparar-personal.mjs base       guarda la referencia en docs/empresas-base/
 *   node scripts/comparar-personal.mjs            compara contra la referencia (docs/empresas-comparacion/)
 *
 * Necesita el servidor corriendo (npm run dev o npm start). SITIO_URL cambia la dirección.
 */
import { chromium } from "playwright-core";
import { existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const modo = process.argv[2] === "base" ? "base" : "comparar";
const base = process.env.SITIO_URL ?? "http://localhost:5231";
const dirBase = resolve("docs", "empresas-base");
const dirNuevo = resolve("docs", "empresas-comparacion");
const salida = modo === "base" ? dirBase : dirNuevo;
mkdirSync(salida, { recursive: true });

export const RUTAS_PERSONALES = [
  "/",
  "/como-funciona",
  "/funciones",
  "/funciones/finanzas",
  "/personajes",
  "/personajes/centavo",
  "/instalar",
  "/preguntas",
  "/privacidad",
  "/terminos",
];

function chrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const dir = join(homedir(), "AppData", "Local", "ms-playwright");
  const ultimo = readdirSync(dir).filter((d) => /^chromium_headless_shell-\d+$/.test(d)).sort().pop();
  const exe = join(dir, ultimo ?? "", "chrome-headless-shell-win64", "chrome-headless-shell.exe");
  if (!existsSync(exe)) throw new Error("No encontré Chromium; define CHROME_PATH.");
  return exe;
}

const nombre = (ruta, ancho) => `${ruta === "/" ? "inicio" : ruta.slice(1).replaceAll("/", "_")}-${ancho}.png`;

const navegador = await chromium.launch({ executablePath: chrome() });
for (const ancho of [390, 1440]) {
  const ctx = await navegador.newContext({ viewport: { width: ancho, height: ancho < 768 ? 844 : 900 }, reducedMotion: "reduce" });
  await ctx.addInitScript(() => sessionStorage.setItem("poku-loader-visto", "1"));
  const page = await ctx.newPage();
  for (const ruta of RUTAS_PERSONALES) {
    await page.goto(base + ruta, { waitUntil: "load" });
    await page.waitForTimeout(1200);
    // Oculta el indicador de desarrollo de Next (no es parte del sitio)
    await page.addStyleTag({ content: "nextjs-portal{display:none!important}" });
    await page.screenshot({ path: join(salida, nombre(ruta, ancho)), fullPage: true, animations: "disabled" });
  }
  await ctx.close();
}

if (modo === "comparar") {
  // Compara en el navegador con un canvas: cuenta los píxeles distintos y dice en qué franja vertical están
  const page = await navegador.newPage();
  let cambios = 0;
  for (const ancho of [390, 1440]) {
    for (const ruta of RUTAS_PERSONALES) {
      const archivo = nombre(ruta, ancho);
      if (!existsSync(join(dirBase, archivo))) {
        console.log(`${archivo}: sin referencia`);
        continue;
      }
      const a = "data:image/png;base64," + readFileSync(join(dirBase, archivo)).toString("base64");
      const b = "data:image/png;base64," + readFileSync(join(dirNuevo, archivo)).toString("base64");
      const r = await page.evaluate(
        async ([a, b]) => {
          const carga = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = src; });
          const [ia, ib] = await Promise.all([carga(a), carga(b)]);
          if (ia.width !== ib.width || ia.height !== ib.height) return { tam: [ia.width, ia.height, ib.width, ib.height] };
          const lee = (img) => { const c = document.createElement("canvas"); c.width = img.width; c.height = img.height; const x = c.getContext("2d"); x.drawImage(img, 0, 0); return x.getImageData(0, 0, c.width, c.height).data; };
          const da = lee(ia), db = lee(ib);
          let n = 0, y0 = -1, y1 = -1;
          for (let i = 0; i < da.length; i += 4) {
            if (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]) > 24) {
              n++;
              const y = Math.floor(i / 4 / ia.width);
              if (y0 < 0) y0 = y;
              y1 = y;
            }
          }
          return { n, y0, y1 };
        },
        [a, b],
      );
      if (r.tam) {
        cambios++;
        console.log(`✗ ${archivo}: cambió el tamaño ${r.tam[0]}×${r.tam[1]} → ${r.tam[2]}×${r.tam[3]}`);
      } else if (r.n > 0) {
        cambios++;
        console.log(`✗ ${archivo}: ${r.n} píxeles distintos (filas ${r.y0}–${r.y1})`);
      } else console.log(`✓ ${archivo}`);
    }
  }
  console.log(cambios ? `${cambios} capturas con cambios` : "El sitio personal está idéntico");
}
await navegador.close();
