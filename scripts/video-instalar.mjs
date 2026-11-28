/** Graba la guía de instalación recorriendo iPhone, Android y computador.  node scripts/video-instalar.mjs fase5 */
import { chromium } from "playwright-core";
import { mkdirSync, readdirSync, renameSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const salida = resolve("docs", process.argv[2] ?? "fase5");
mkdirSync(salida, { recursive: true });
const dir = join(homedir(), "AppData", "Local", "ms-playwright");
const hs = readdirSync(dir).filter((d) => /^chromium_headless_shell-\d+$/.test(d)).sort().pop();
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? join(dir, hs, "chrome-headless-shell-win64", "chrome-headless-shell.exe") });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: salida, size: { width: 1440, height: 900 } } });
await ctx.addInitScript(() => sessionStorage.setItem("poku-loader-visto", "1"));
const p = await ctx.newPage();
await p.goto(`${process.env.SITIO_URL ?? "http://localhost:5231"}/instalar`, { waitUntil: "load" });
await p.waitForTimeout(1000);
await p.locator("#guia-titulo").evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90 }));
await p.waitForTimeout(8800);
await p.getByRole("tab", { name: "Android" }).click();
await p.waitForTimeout(8800);
await p.getByRole("tab", { name: "Computador" }).click();
await p.waitForTimeout(8800);
const video = p.video();
await ctx.close();
renameSync(await video.path(), join(salida, "video-instalar.webm"));
await b.close();
console.log("Listo: video-instalar.webm");
