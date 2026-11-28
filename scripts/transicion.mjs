/**
 * Graba la transición circular hacia un personaje: Inicio → clic en su tarjeta del selector → su página.
 * Guarda el video y cuadros sueltos del recorrido.  node scripts/transicion.mjs fase3 centavo
 */
import { chromium } from "playwright-core";
import { mkdirSync, readdirSync, renameSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const fase = process.argv[2] ?? "fase3";
const id = process.argv[3] ?? "centavo";
const base = process.env.SITIO_URL ?? "http://localhost:5231";
const salida = resolve("docs", fase);
mkdirSync(salida, { recursive: true });

const dir = join(homedir(), "AppData", "Local", "ms-playwright");
const hs = readdirSync(dir).filter((d) => /^chromium_headless_shell-\d+$/.test(d)).sort().pop();
const navegador = await chromium.launch({
  executablePath: process.env.CHROME_PATH ?? join(dir, hs, "chrome-headless-shell-win64", "chrome-headless-shell.exe"),
});

const ctx = await navegador.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: salida, size: { width: 1440, height: 900 } } });
await ctx.addInitScript(() => sessionStorage.setItem("poku-loader-visto", "1"));
const page = await ctx.newPage();
const errores = [];
page.on("pageerror", (e) => errores.push(String(e)));
page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
await page.goto(base + "/", { waitUntil: "load" });
await page.waitForTimeout(1500);
const tarjeta = page.locator(`a[href="/personajes/${id}"]`).first();
await tarjeta.evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 300 }));
await page.waitForTimeout(1500);
await tarjeta.hover();
await page.waitForTimeout(700);
const t0 = Date.now();
await tarjeta.click();
// Cuadros durante la transición
for (const ms of [150, 400, 700, 1000, 1400, 2000]) {
  await page.waitForTimeout(Math.max(0, ms - (Date.now() - t0)));
  await page.screenshot({ path: join(salida, `transicion-${id}-${String(ms).padStart(4, "0")}ms.png`) });
}
await page.waitForTimeout(1200);
const url = page.url();
const video = page.video();
await ctx.close();
renameSync(await video.path(), join(salida, `video-transicion-${id}.webm`));
await navegador.close();
console.log(`URL final: ${url} · errores: ${errores.length ? errores.join(" | ") : 0}`);
