/**
 * Graba el cambio Celular ↔ Escritorio en una página con selector de formato.
 *   node scripts/video-formato.mjs fase4 /como-funciona
 */
import { chromium } from "playwright-core";
import { mkdirSync, readdirSync, renameSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const fase = process.argv[2] ?? "fase4";
const ruta = process.argv[3] ?? "/como-funciona";
const base = process.env.SITIO_URL ?? "http://localhost:5231";
const salida = resolve("docs", fase);
mkdirSync(salida, { recursive: true });

const dir = join(homedir(), "AppData", "Local", "ms-playwright");
const hs = readdirSync(dir).filter((d) => /^chromium_headless_shell-\d+$/.test(d)).sort().pop();
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? join(dir, hs, "chrome-headless-shell-win64", "chrome-headless-shell.exe") });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: salida, size: { width: 1440, height: 900 } } });
await ctx.addInitScript(() => sessionStorage.setItem("poku-loader-visto", "1"));
const p = await ctx.newPage();
await p.goto(base + ruta, { waitUntil: "load" });
await p.waitForTimeout(1200);
const paso = p.locator("[data-paso]").nth(2);
await paso.evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120 }));
await p.waitForTimeout(3500);
await p.getByRole("tab", { name: "Escritorio" }).click();
await p.waitForTimeout(3500);
await p.getByRole("tab", { name: "Celular" }).click();
await p.waitForTimeout(2500);
const video = p.video();
await ctx.close();
const nombre = `video-formato-${ruta.replace(/\//g, "-").replace(/^-/, "")}.webm`;
renameSync(await video.path(), join(salida, nombre));
await b.close();
console.log(`Listo: ${nombre}`);
