/** Captura del menú del celular abierto (375 × 812).  node scripts/menu-movil.mjs fase6 */
import { chromium } from "playwright-core";
import { mkdirSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const salida = resolve("docs", process.argv[2] ?? "fase6");
mkdirSync(salida, { recursive: true });
const dir = join(homedir(), "AppData", "Local", "ms-playwright");
const hs = readdirSync(dir).filter((d) => /^chromium_headless_shell-\d+$/.test(d)).sort().pop();
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? join(dir, hs, "chrome-headless-shell-win64", "chrome-headless-shell.exe") });
for (const [w, h] of [
  [375, 812],
  [390, 700],
]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => sessionStorage.setItem("poku-loader-visto", "1"));
  const p = await ctx.newPage();
  await p.goto(`${process.env.SITIO_URL ?? "http://localhost:5231"}/`, { waitUntil: "load" });
  await p.waitForTimeout(1500);
  const boton = p.getByRole("button", { name: "Menú" });
  await p.screenshot({ path: join(salida, `menu-boton-${w}.png`), clip: { x: w - 170, y: 0, width: 170, height: 90 } });
  await boton.hover();
  await p.waitForTimeout(400);
  await p.screenshot({ path: join(salida, `menu-boton-hover-${w}.png`), clip: { x: w - 170, y: 0, width: 170, height: 90 } });
  await boton.click();
  await p.waitForTimeout(1600);
  await p.screenshot({ path: join(salida, `menu-movil-${w}x${h}.png`) });
  // Con el cursor sobre la segunda tarjeta
  await p.locator("#menu-movil a[href=\"/funciones\"]").first().hover();
  await p.waitForTimeout(700);
  await p.screenshot({ path: join(salida, `menu-movil-${w}x${h}-hover.png`) });
  await ctx.close();
}
await b.close();
console.log("Listo");
