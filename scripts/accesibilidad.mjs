/**
 * Accesibilidad: axe-core (WCAG 2.1 AA) en cada página, recorriendo toda la página para que todo se
 * monte, y una prueba de teclado (Tab) que revisa que cada elemento enfocado tenga nombre y foco visible.
 *   node scripts/accesibilidad.mjs [ruta ...]
 */
import { chromium } from "playwright-core";
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { createRequire } from "node:module";

const base = process.env.SITIO_URL ?? "http://localhost:5231";
const rutas = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ["/", "/como-funciona", "/funciones", "/funciones/finanzas", "/personajes", "/personajes/centavo", "/personajes/tuerca", "/instalar", "/privacidad", "/preguntas", "/terminos", "/no-existe"];
const axe = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const dir = join(homedir(), "AppData", "Local", "ms-playwright");
const hs = readdirSync(dir).filter((d) => /^chromium_headless_shell-\d+$/.test(d)).sort().pop();
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? join(dir, hs, "chrome-headless-shell-win64", "chrome-headless-shell.exe") });
const informe = {};

for (const ruta of rutas) {
  for (const ancho of [375, 1440]) {
    const ctx = await b.newContext({ viewport: { width: ancho, height: 900 } });
    await ctx.addInitScript(() => {
      sessionStorage.setItem("poku-loader-visto", "1");
      sessionStorage.setItem("poku-empresas-loader-visto", "1");
    });
    const p = await ctx.newPage();
    await p.goto(base + ruta, { waitUntil: "load" });
    await p.waitForTimeout(1500);
    // Recorrer la página para que todo entre en pantalla y se monte
    const alto = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < alto; y += 700) {
      await p.evaluate((y) => window.scrollTo(0, y), y);
      await p.waitForTimeout(120);
    }
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(600);
    await p.addScriptTag({ content: axe });
    const r = await p.evaluate(async () => {
      // eslint-disable-next-line no-undef
      const res = await axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } });
      return res.violations.map((v) => ({ id: v.id, impacto: v.impact, n: v.nodes.length, ejemplo: v.nodes[0]?.html.slice(0, 160) }));
    });
    // Teclado: 25 tabulaciones
    const teclado = [];
    if (ancho === 1440) {
      for (let i = 0; i < 25; i++) {
        await p.keyboard.press("Tab");
        const info = await p.evaluate(() => {
          const el = document.activeElement;
          if (!el || el === document.body) return null;
          const cs = getComputedStyle(el);
          const visible = cs.outlineStyle !== "none" || cs.boxShadow !== "none";
          const nombre = (el.getAttribute("aria-label") || el.textContent || el.getAttribute("title") || "").trim().slice(0, 40);
          return { tag: el.tagName.toLowerCase(), nombre, visible };
        });
        if (info && (!info.nombre || !info.visible)) teclado.push(info);
      }
    }
    informe[`${ruta} @${ancho}`] = { axe: r, tecladoProblemas: teclado };
    console.log(`${ruta} @${ancho}: axe ${r.length ? r.map((x) => `${x.id}(${x.n})`).join(", ") : "OK"} · teclado ${teclado.length ? JSON.stringify(teclado.slice(0, 3)) : "OK"}`);
    await ctx.close();
  }
}
await b.close();
mkdirSync(resolve("docs", "fase6"), { recursive: true });
writeFileSync(resolve("docs", "fase6", "accesibilidad.json"), JSON.stringify(informe, null, 2));
