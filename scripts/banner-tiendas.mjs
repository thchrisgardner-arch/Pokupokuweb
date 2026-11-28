/** Captura del banner de tiendas en /instalar (1440 y 375).  node scripts/banner-tiendas.mjs fase7 */
import { chromium } from "playwright-core";
import { mkdirSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const salida = resolve("docs", process.argv[2] ?? "fase7");
mkdirSync(salida, { recursive: true });
const dir = join(homedir(), "AppData", "Local", "ms-playwright");
const hs = readdirSync(dir).filter((d) => /^chromium_headless_shell-\d+$/.test(d)).sort().pop();
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? join(dir, hs, "chrome-headless-shell-win64", "chrome-headless-shell.exe") });
for (const [w, h] of [[1440, 900], [375, 812]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 500 ? 2 : 1 });
  await ctx.addInitScript(() => sessionStorage.setItem("poku-loader-visto", "1"));
  const p = await ctx.newPage();
  await p.goto(`${process.env.SITIO_URL ?? "http://localhost:5231"}/instalar`, { waitUntil: "load" });
  const sec = p.locator("#tiendas-titulo").locator("xpath=ancestor::section");
  await sec.scrollIntoViewIfNeeded();
  await p.waitForTimeout(1800);
  await sec.screenshot({ path: join(salida, `banner-tiendas-${w}.png`) });
  if (w > 500) {
    await sec.getByRole("link", { name: /Google Play/ }).hover();
    await p.waitForTimeout(500);
    await sec.screenshot({ path: join(salida, `banner-tiendas-${w}-hover.png`) });
  }
  console.log(w, "scrollW", await p.evaluate(() => document.documentElement.scrollWidth));
  await ctx.close();
}
await b.close();
