/**
 * Capturas del paquete: vuelo del loader al hero, menú de Funciones, clóset y ánimo, botón de WhatsApp y
 * vistas de escritorio por módulo.  node scripts/paquete.mjs fase7
 */
import { chromium } from "playwright-core";
import { mkdirSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const salida = resolve("docs", process.argv[2] ?? "fase7");
mkdirSync(salida, { recursive: true });
const URL = process.env.SITIO_URL ?? "http://localhost:5231";
const dir = join(homedir(), "AppData", "Local", "ms-playwright");
const hs = readdirSync(dir).filter((d) => /^chromium_headless_shell-\d+$/.test(d)).sort().pop();
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? join(dir, hs, "chrome-headless-shell-win64", "chrome-headless-shell.exe") });
const errores = [];

// 1. Vuelo del loader (sin sessionStorage: primera visita)
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  p.on("pageerror", (e) => errores.push(String(e)));
  await p.goto(URL + "/", { waitUntil: "domcontentloaded" });
  const t0 = Date.now();
  for (const ms of [1500, 1900, 2100, 2300, 2600, 3400]) {
    await p.waitForTimeout(Math.max(0, ms - (Date.now() - t0)));
    await p.screenshot({ path: join(salida, `vuelo-${ms}.png`) });
  }
  console.log("vuelo:", await p.evaluate(() => window.__pokuVuelo));
  await ctx.close();
}

const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript(() => sessionStorage.setItem("poku-loader-visto", "1"));
const p = await ctx.newPage();
p.on("pageerror", (e) => errores.push(String(e)));
p.on("console", (m) => m.type() === "error" && errores.push(m.text()));

// 2. Menú de Funciones
await p.goto(URL + "/", { waitUntil: "load" });
await p.waitForTimeout(1200);
await p.locator('header a[href="/funciones"]').first().hover();
await p.waitForTimeout(900);
await p.screenshot({ path: join(salida, "menu-funciones.png"), clip: { x: 300, y: 0, width: 900, height: 520 } });
await p.keyboard.press("Escape");
await p.mouse.move(10, 600);

// 3. Clóset y ánimo
const closet = p.locator("#closet-titulo").locator("xpath=..");
await closet.scrollIntoViewIfNeeded();
await p.waitForTimeout(1200);
await p.getByRole("button", { name: "Corona" }).click();
await p.getByRole("button", { name: "Bien", exact: true }).click();
await p.waitForTimeout(900);
await closet.screenshot({ path: join(salida, "closet.png") });

// 4. Vistas de escritorio por módulo (selector de formato en escritorio)
for (const id of ["brote", "tuerca", "tic", "cima", "antojo"]) {
  await p.goto(`${URL}/personajes/${id}`, { waitUntil: "load" });
  await p.waitForTimeout(800);
  const sec = p.getByRole("heading", { name: /Así se ve en tu celular/ }).locator("xpath=ancestor::section");
  await sec.scrollIntoViewIfNeeded();
  await p.waitForTimeout(600);
  await sec.getByText("Escritorio", { exact: true }).first().click();
  await p.waitForTimeout(1500);
  await sec.screenshot({ path: join(salida, `escritorio-${id}.png`) });
}

// 5. WhatsApp en celular
const m = await b.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2 });
await m.addInitScript(() => sessionStorage.setItem("poku-loader-visto", "1"));
const pm = await m.newPage();
await pm.goto(URL + "/", { waitUntil: "load" });
await pm.waitForTimeout(1500);
await pm.screenshot({ path: join(salida, "whatsapp-375.png") });
await p.goto(URL + "/funciones", { waitUntil: "load" });
await p.waitForTimeout(1200);
await p.locator('a[aria-label^="Escríbenos"]').hover();
await p.waitForTimeout(500);
await p.screenshot({ path: join(salida, "whatsapp-1440.png"), clip: { x: 1140, y: 760, width: 300, height: 140 } });

await b.close();
console.log(errores.length ? "Errores:\n" + errores.join("\n") : "Sin errores");
