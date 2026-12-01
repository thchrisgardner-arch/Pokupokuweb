/**
 * Capturas de la entrega «Novedades de la app: Pendientes y Entrenamiento» (servidor corriendo).
 *   node scripts/novedades.mjs
 * Celular (390 px) y escritorio (1440 px). Salida: docs/novedades-pendientes/
 */
import { chromium } from "playwright-core";
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const base = process.env.SITIO_URL ?? "http://localhost:5231";
const salida = resolve("docs", "novedades-pendientes");
mkdirSync(salida, { recursive: true });

function chrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const dir = join(homedir(), "AppData", "Local", "ms-playwright");
  const ultimo = readdirSync(dir).filter((d) => /^chromium_headless_shell-\d+$/.test(d)).sort().pop();
  const exe = join(dir, ultimo ?? "", "chrome-headless-shell-win64", "chrome-headless-shell.exe");
  if (!existsSync(exe)) throw new Error("No encontré Chromium; define CHROME_PATH.");
  return exe;
}

const navegador = await chromium.launch({ executablePath: chrome() });
const FORMATOS = [
  { nombre: "celular", viewport: { width: 390, height: 844 }, escala: 2 },
  { nombre: "escritorio", viewport: { width: 1440, height: 900 }, escala: 1 },
];

async function nueva(f, reducido) {
  const ctx = await navegador.newContext({ viewport: f.viewport, deviceScaleFactor: f.escala, reducedMotion: reducido ? "reduce" : "no-preference" });
  await ctx.addInitScript(() => sessionStorage.setItem("poku-loader-visto", "1"));
  return ctx.newPage();
}

const seccionDe = (page, selector) => page.locator(selector).locator("xpath=ancestor-or-self::section[1]");
async function foto(loc, archivo) {
  await loc.scrollIntoViewIfNeeded();
  await loc.page().waitForTimeout(700);
  await loc.screenshot({ path: join(salida, archivo) });
  console.log("✓", archivo);
}
async function sinScroll(page, ruta) {
  const ok = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  console.log(`${ruta} · sin scroll horizontal: ${ok}`);
}

for (const f of FORMATOS) {
  const n = f.nombre;

  /* /funciones/pendientes: página completa en su estado final, y el hero en movimiento */
  {
    const page = await nueva(f, true);
    await page.goto(`${base}/funciones/pendientes`, { waitUntil: "networkidle" });
    await page.waitForTimeout(1500);
    await sinScroll(page, "/funciones/pendientes");
    // Recorre la página para que todo lo diferido se monte
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(800);
    await page.screenshot({ path: join(salida, `pendientes-pagina-${n}.png`), fullPage: true });
    console.log("✓", `pendientes-pagina-${n}.png`);
    await page.close();
  }
  {
    const page = await nueva(f, false);
    await page.goto(`${base}/funciones/pendientes`, { waitUntil: "networkidle" });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: join(salida, `pendientes-hero-${n}.png`) });
    console.log("✓", `pendientes-hero-${n}.png`);
    // Micro-animación del aviso de Tuerca a mitad de camino
    const aviso = page.getByText("Eso que lleva un mes ahí").locator("xpath=ancestor::li[1]");
    await aviso.scrollIntoViewIfNeeded();
    await page.waitForTimeout(2600);
    await foto(aviso, `pendientes-aviso-animado-${n}.png`);
    const mueve = seccionDe(page, "#pendientes-se-mueve");
    await mueve.scrollIntoViewIfNeeded();
    await page.waitForTimeout(2000);
    await foto(mueve, `pendientes-se-mueve-${n}.png`);
    const escribe = seccionDe(page, "#pendientes-escribe");
    await escribe.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.body.innerText.includes("A tus pendientes"), null, { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(300);
    await foto(escribe, `pendientes-escribe-${n}.png`);
    await page.close();
  }

  /* Menú de Funciones (desplegable en escritorio, menú completo en celular) y pie */
  {
    const page = await nueva(f, true);
    await page.goto(`${base}/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(1000);
    if (n === "escritorio") {
      await page.getByRole("link", { name: "Funciones", exact: true }).first().hover();
      await page.waitForTimeout(600);
      await page.screenshot({ path: join(salida, `menu-funciones-${n}.png`), clip: { x: 0, y: 0, width: 1140, height: 720 } });
      console.log("✓", `menu-funciones-${n}.png`);
    } else {
      await page.getByRole("button", { name: /menú/i }).first().click();
      await page.waitForTimeout(900);
      await page.screenshot({ path: join(salida, `menu-${n}.png`) });
      console.log("✓", `menu-${n}.png`);
      await page.keyboard.press("Escape");
      await page.waitForTimeout(500);
    }
    const pie = page.locator("footer");
    await foto(pie, `pie-${n}.png`);
    await page.close();
  }

  /* Home: el selector con Tuerca y su chip de Pendientes, y «Escribe como hablas» con la frase nueva */
  {
    const page = await nueva(f, false);
    await page.goto(`${base}/`, { waitUntil: "networkidle" });
    await sinScroll(page, "/");
    const selector = seccionDe(page, "#selector-titulo");
    await selector.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await page.getByRole("button", { name: "Tuerca", exact: true }).click();
    await page.waitForTimeout(3000);
    await foto(selector, `home-selector-tuerca-${n}.png`);
    const escribe = seccionDe(page, "#escribe-titulo");
    await escribe.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.body.innerText.includes("A tus pendientes"), null, { timeout: 40000 }).catch(() => console.log("  (no llegó a la frase de Pendientes)"));
    await page.waitForTimeout(200);
    await foto(escribe, `home-escribe-pendiente-${n}.png`);
    await page.close();
  }

  /* /funciones/habitos: el bloque del gym (en el menú del día y al final) */
  {
    const page = await nueva(f, false);
    await page.goto(`${base}/funciones/habitos`, { waitUntil: "networkidle" });
    await sinScroll(page, "/funciones/habitos");
    const gym = seccionDe(page, "#habitos-gym");
    await gym.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.body.innerText.includes("Motivo (opcional)"), null, { timeout: 20000 }).catch(() => {});
    await foto(gym, `habitos-gym-no-fui-${n}.png`);
    await page.waitForFunction(() => document.body.innerText.includes("El domingo no se pudo"), null, { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(400);
    await foto(gym, `habitos-gym-balance-${n}.png`);
    await page.close();
  }

  /* /preguntas: las tres preguntas nuevas abiertas */
  {
    const page = await nueva(f, true);
    await page.goto(`${base}/preguntas`, { waitUntil: "networkidle" });
    await sinScroll(page, "/preguntas");
    for (const p of ["¿Puedo hacer listas dentro de una nota?", "¿Qué pasa si no fui al gym un día?"]) {
      await page.getByRole("button", { name: p }).click();
      await page.waitForTimeout(400);
    }
    const g1 = page.getByRole("button", { name: "¿Cuál es la diferencia entre un pendiente y una tarea de proyecto?" }).locator("xpath=ancestor::section[1]");
    await foto(g1, `preguntas-pendientes-${n}.png`);
    const g2 = page.getByRole("button", { name: "¿Qué pasa si no fui al gym un día?" }).locator("xpath=ancestor::section[1]");
    await foto(g2, `preguntas-habitos-${n}.png`);
    await page.close();
  }

  /* /funciones: el índice con la tarjeta de Pendientes */
  {
    const page = await nueva(f, true);
    await page.goto(`${base}/funciones`, { waitUntil: "networkidle" });
    await sinScroll(page, "/funciones");
    await foto(seccionDe(page, "#funciones-titulo"), `funciones-indice-${n}.png`);
    await page.close();
  }
}

await navegador.close();
console.log(`Listo: ${salida}`);
