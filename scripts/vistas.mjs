/**
 * Captura de "una sola vista": la pantalla tal cual al llegar a una sección, en varios tamaños de ventana.
 *   node scripts/vistas.mjs fase6 / "#hero-titulo,#escribe-titulo"
 */
import { chromium } from "playwright-core";
import { mkdirSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const fase = process.argv[2] ?? "fase6";
const ruta = process.argv[3] ?? "/";
const selectores = (process.argv[4] ?? "main > section").split(",");
const base = process.env.SITIO_URL ?? "http://localhost:5240";
const salida = resolve("docs", fase, "vistas");
mkdirSync(salida, { recursive: true });
const tamanos = [
  [1860, 860],
  [1440, 900],
  [1366, 768],
  [375, 812],
];
const dir = join(homedir(), "AppData", "Local", "ms-playwright");
const hs = readdirSync(dir).filter((d) => /^chromium_headless_shell-\d+$/.test(d)).sort().pop();
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? join(dir, hs, "chrome-headless-shell-win64", "chrome-headless-shell.exe") });
for (const [w, h] of tamanos) {
  const ctx = await b.newContext({ viewport: { width: w, height: h } });
  await ctx.addInitScript(() => sessionStorage.setItem("poku-loader-visto", "1"));
  const p = await ctx.newPage();
  await p.goto(base + ruta, { waitUntil: "load" });
  await p.waitForTimeout(1500);
  for (const [i, sel] of selectores.entries()) {
    const seccion = p.locator(sel).first().locator("xpath=ancestor-or-self::section[1]");
    await seccion.evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY));
    await p.waitForTimeout(1800);
    const cabe = await seccion.evaluate((el) => el.getBoundingClientRect().height <= window.innerHeight + 2);
    await p.screenshot({ path: join(salida, `${ruta === "/" ? "inicio" : ruta.replace(/\//g, "-").replace(/^-/, "")}-${i + 1}-${w}x${h}.png`) });
    console.log(`${sel} @${w}x${h}: ${cabe ? "cabe en una vista" : "más alta que la ventana"}`);
  }
  await ctx.close();
}
await b.close();
