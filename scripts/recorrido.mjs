/**
 * Recorrido de una página por secciones: captura de pantalla de cada <section> en 375, 768 y 1440,
 * revisa scroll horizontal y errores de consola, y graba video del loader + recorrido en 1440.
 *   node scripts/recorrido.mjs fase2 /            (servidor corriendo)
 */
import { chromium } from "playwright-core";
import { mkdirSync, readdirSync, renameSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const fase = process.argv[2] ?? "fase2";
const ruta = process.argv[3] ?? "/";
const base = process.env.SITIO_URL ?? "http://localhost:5231";
const anchos = (process.env.ANCHOS ?? "375,768,1440").split(",").map(Number);
const salida = resolve("docs", fase);
mkdirSync(salida, { recursive: true });
const nombre = (ruta === "/" ? "inicio" : ruta.replace(/\//g, "-").replace(/^-/, "")) + (process.env.FORMATO ? `-${process.env.FORMATO}` : "");

const dir = join(homedir(), "AppData", "Local", "ms-playwright");
const hs = readdirSync(dir).filter((d) => /^chromium_headless_shell-\d+$/.test(d)).sort().pop();
const navegador = await chromium.launch({
  executablePath: process.env.CHROME_PATH ?? join(dir, hs, "chrome-headless-shell-win64", "chrome-headless-shell.exe"),
});

const informe = [];

for (const ancho of anchos) {
  const ctx = await navegador.newContext({ viewport: { width: ancho, height: ancho < 768 ? 812 : 900 }, deviceScaleFactor: ancho < 768 ? 2 : 1 });
  // Sin loader para las capturas por sección
  await ctx.addInitScript((formato) => {
    sessionStorage.setItem("poku-loader-visto", "1");
    if (formato) localStorage.setItem("poku-formato", formato);
  }, process.env.FORMATO ?? "");
  const page = await ctx.newPage();
  const errores = [];
  page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
  page.on("pageerror", (e) => errores.push(String(e)));
  await page.goto(base + ruta, { waitUntil: "load" });
  await page.waitForTimeout(2500);
  const secciones = await page.locator(process.env.CAPTURAR ?? "main > section").count();
  for (let i = 0; i < secciones; i++) {
    const s = page.locator(process.env.CAPTURAR ?? "main > section").nth(i);
    // Secciones fijadas (más altas que la ventana): se captura a mitad del recorrido
    const { top, alto } = await s.evaluate((el) => ({ top: el.getBoundingClientRect().top + window.scrollY, alto: el.offsetHeight }));
    const vh = page.viewportSize().height;
    const y = alto > vh * 1.6 ? top + (alto - vh) * 0.62 : top - 40;
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(1600);
    await page.screenshot({ path: join(salida, `${nombre}-${ancho}-${String(i + 1).padStart(2, "0")}.png`) });
  }
  const sinScroll = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  informe.push(`${ancho}px · ${secciones} secciones · sin scroll horizontal: ${sinScroll} · errores: ${errores.length ? errores.join(" | ") : 0}`);
  await ctx.close();
}

/* Video: primera visita (loader) y recorrido del hero hacia abajo */
if (!process.env.SIN_VIDEO) {
  const ctx = await navegador.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: salida, size: { width: 1440, height: 900 } } });
  const page = await ctx.newPage();
  await page.goto(base + ruta, { waitUntil: "load" });
  await page.waitForTimeout(4200);
  for (let i = 0; i < 26; i++) {
    await page.mouse.wheel(0, 240);
    await page.waitForTimeout(160);
  }
  await page.waitForTimeout(800);
  const video = page.video();
  await ctx.close();
  renameSync(await video.path(), join(salida, `video-${nombre}-loader-hero.webm`));
}

await navegador.close();
console.log(informe.join("\n"));
