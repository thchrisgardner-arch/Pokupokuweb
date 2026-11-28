/**
 * Capturas y videos de revisión de fase (necesita el servidor corriendo: npm run dev).
 *   node scripts/capturas.mjs fase1
 * Usa el Chromium que Playwright ya tenga instalado en el equipo (o CHROME_PATH).
 * Salida: docs/<fase>/
 */
import { chromium } from "playwright-core";
import { existsSync, mkdirSync, readdirSync, renameSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const fase = process.argv[2] ?? "fase1";
const base = process.env.SITIO_URL ?? "http://localhost:5231";
const salida = resolve("docs", fase);
mkdirSync(salida, { recursive: true });

function chrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const dir = join(homedir(), "AppData", "Local", "ms-playwright");
  // El "headless shell" de Playwright (el chrome.exe completo puede estar bloqueado en el equipo)
  const ultimo = readdirSync(dir).filter((d) => /^chromium_headless_shell-\d+$/.test(d)).sort().pop();
  const exe = join(dir, ultimo ?? "", "chrome-headless-shell-win64", "chrome-headless-shell.exe");
  if (!existsSync(exe)) throw new Error("No encontré Chromium; define CHROME_PATH.");
  return exe;
}

const navegador = await chromium.launch({ executablePath: chrome() });

async function seccion(page, titulo) {
  const h = page.getByRole("heading", { name: titulo });
  return h.locator("xpath=ancestor::section[1]");
}

/* ── Capturas en 375, 768 y 1440 ── */
for (const ancho of [375, 768, 1440]) {
  const page = await navegador.newPage({ viewport: { width: ancho, height: ancho < 768 ? 812 : 1000 }, deviceScaleFactor: 2 });
  await page.goto(`${base}/dev/kit`, { waitUntil: "networkidle" });
  const mockups = await seccion(page, "Mockups con pantalla viva");
  await mockups.scrollIntoViewIfNeeded();
  // Momento en que Centavo ya interpretó la primera frase
  await page.waitForFunction(() => document.body.innerText.includes("Anotado:"), null, { timeout: 20000 });
  await page.waitForTimeout(400);
  await mockups.screenshot({ path: join(salida, `mockups-${ancho}.png`) });
  const componentes = await seccion(page, "Componentes base");
  await componentes.screenshot({ path: join(salida, `componentes-${ancho}.png`) });
  const motion = await seccion(page, "Sistema de motion");
  await motion.screenshot({ path: join(salida, `personajes-${ancho}.png`) });
  const sinScroll = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  console.log(`${ancho}px · sin scroll horizontal: ${sinScroll}`);
  await page.close();
}

/* ── Video: la captura guiada en el dispositivo doble ── */
{
  const ctx = await navegador.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: salida, size: { width: 1440, height: 900 } } });
  const page = await ctx.newPage();
  await page.goto(`${base}/dev/kit`, { waitUntil: "networkidle" });
  const titulo = page.getByText("Dispositivo doble (mismo estado en los dos)");
  await titulo.evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 40 }));
  await page.waitForTimeout(16000);
  const video = page.video();
  await ctx.close();
  renameSync(await video.path(), join(salida, "video-captura-guiada.webm"));
}

/* ── Video: personajes saltando y celebrando ── */
{
  const ctx = await navegador.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: salida, size: { width: 1440, height: 900 } } });
  const page = await ctx.newPage();
  await page.goto(`${base}/dev/kit`, { waitUntil: "networkidle" });
  const motion = await seccion(page, "Sistema de motion");
  await motion.evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 20 }));
  await page.waitForTimeout(800);
  const saltar = page.getByRole("button", { name: "Saltar" });
  const celebrar = page.getByRole("button", { name: "Celebrar" });
  for (let i = 0; i < 6; i++) {
    await saltar.nth(i).click();
    await page.waitForTimeout(220);
  }
  await page.waitForTimeout(1200);
  for (let i = 0; i < 6; i++) {
    await celebrar.nth(i).click();
    await page.waitForTimeout(220);
  }
  // El cursor pasa sobre los personajes: lo siguen con la mirada
  for (let x = 100; x <= 1340; x += 60) {
    await page.mouse.move(x, 250);
    await page.waitForTimeout(40);
  }
  await page.waitForTimeout(1500);
  const video = page.video();
  await ctx.close();
  renameSync(await video.path(), join(salida, "video-personajes.webm"));
}

await navegador.close();
console.log(`Listo: ${salida}`);
