// Test del sito con Playwright (browser già installato nel sistema).
// Uso: node scripts/check-site.mjs [URL] [cartella-screenshot]
//   es. node scripts/check-site.mjs https://riflessi-carignano-demo.netlify.app ./screenshot
// Variabili: PLAYWRIGHT_PATH (percorso del pacchetto playwright), BROWSERS (es. "chromium,webkit,firefox").
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";

const require = createRequire(import.meta.url);
const pw = require(process.env.PLAYWRIGHT_PATH || "playwright");
const BASE = (process.argv[2] || "http://localhost:4173").replace(/\/$/, "");
const SHOTS = process.argv[3] || "";
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

const PAGES = ["/", "/servizi", "/chi-siamo", "/contatti", "/privacy", "/cookie"];
const VIEWPORTS = { mobile: { width: 390, height: 844 }, desktop: { width: 1440, height: 900 } };
const PHONE = "393396597305";
const browsers = (process.env.BROWSERS || "chromium").split(",");
const proxy =
  process.env.HTTPS_PROXY && !BASE.includes("localhost")
    ? { server: process.env.HTTPS_PROXY }
    : undefined;

let fails = 0;
const ok = (cond, msg) => {
  if (!cond) fails++;
  console.log(`${cond ? "OK  " : "FAIL"} ${msg}`);
};
const ignorable = (t) => /THREE\.Clock|GPU stall|willReadFrequently|GL Driver/.test(t);

for (const name of browsers) {
  const type = pw[name];
  if (!type) {
    ok(false, `browser ${name} non disponibile`);
    continue;
  }
  let browser;
  try {
    browser = await type.launch({
      proxy,
      args:
        name === "chromium"
          ? ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
          : [],
    });
  } catch (e) {
    ok(false, `${name}: impossibile avviare il browser (${e.message.split("\n")[0]})`);
    continue;
  }
  for (const [vpName, viewport] of Object.entries(VIEWPORTS)) {
    const tag = `[${name} ${vpName}]`;
    const ctx = await browser.newContext({ viewport });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on(
      "console",
      (m) => m.type() === "error" && !ignorable(m.text()) && errors.push(m.text()),
    );
    const internal = new Set();

    for (const path of PAGES) {
      errors.length = 0;
      const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
      ok(res?.status() === 200, `${tag} ${path} si apre (${res?.status()})`);
      if (path === "/")
        await page.waitForSelector('[data-scene-ready="true"]', { timeout: 30000 }).catch(() => {});
      // scorre tutta la pagina per caricare immagini e sezioni
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) {
          scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
      });
      await page.waitForTimeout(400);
      const info = await page.evaluate(() => ({
        h1: document.querySelectorAll("h1").length,
        title: document.title,
        desc: document.querySelector('meta[name="description"]')?.content || "",
        canonical: document.querySelector('link[rel="canonical"]')?.href || "",
        noindex: !!document.querySelector('meta[name="robots"][content*="noindex"]'),
        imgs: [...document.images].map((i) => ({
          ok: i.complete && i.naturalWidth > 0,
          alt: i.alt,
          src: i.src,
        })),
        links: [...document.querySelectorAll("a[href]")].map((a) => ({
          href: a.href,
          raw: a.getAttribute("href"),
          target: a.target,
          rel: a.rel,
        })),
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
      }));
      ok(info.h1 === 1, `${tag} ${path} ha un solo H1 (${info.h1})`);
      ok(
        info.title.length > 0 && info.title.length <= 60,
        `${tag} ${path} title ≤ 60 (${info.title.length})`,
      );
      ok(
        info.desc.length > 0 && info.desc.length <= 155,
        `${tag} ${path} description ≤ 155 (${info.desc.length})`,
      );
      ok(info.canonical.endsWith(path === "/" ? "/" : path), `${tag} ${path} canonical`);
      ok(!info.noindex, `${tag} ${path} senza noindex`);
      ok(!info.overflow, `${tag} ${path} nessuno scorrimento orizzontale`);
      ok(
        info.imgs.every((i) => i.ok && i.alt),
        `${tag} ${path} immagini caricate con alt (${info.imgs.length})`,
      );
      const wa = info.links.filter((l) => l.href.includes("wa.me"));
      ok(
        wa.every(
          (l) =>
            l.href.startsWith(`https://wa.me/${PHONE}?text=`) &&
            l.target === "_blank" &&
            l.rel.includes("noopener"),
        ),
        `${tag} ${path} link WhatsApp corretti (${wa.length})`,
      );
      const tel = info.links.filter((l) => l.raw.startsWith("tel:"));
      ok(
        tel.every((l) => l.raw === `tel:+${PHONE}`),
        `${tag} ${path} link tel corretti (${tel.length})`,
      );
      ok(
        !info.links.some((l) => /lovable\.(app|dev)/.test(l.href)),
        `${tag} ${path} nessun link Lovable`,
      );
      for (const l of info.links) if (l.href.startsWith(BASE)) internal.add(l.href.split("#")[0]);
      if (SHOTS) {
        await page.evaluate(() => scrollTo(0, 0));
        await page.waitForTimeout(600);
        const file = path === "/" ? "home" : path.slice(1);
        await page.screenshot({
          path: `${SHOTS}/${name}-${vpName}-${file}.png`,
          fullPage: path !== "/",
        });
      }
      ok(errors.length === 0, `${tag} ${path} nessun errore in console ${errors.join(" | ")}`);
    }

    // nessun link interno porta a un 404
    for (const href of internal) {
      const r = await ctx.request.get(href);
      ok(
        r.status() === 200,
        `${tag} link interno ${href.replace(BASE, "") || "/"} → ${r.status()}`,
      );
    }

    // menu
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    if (vpName === "mobile") {
      await page.click(".menu-button");
      ok(await page.isVisible("#menu-mobile"), `${tag} menu mobile si apre`);
      await page.keyboard.press("Escape");
      ok(!(await page.isVisible("#menu-mobile")), `${tag} menu mobile si chiude con Esc`);
      await page.click(".menu-button");
      await page.click('#menu-mobile a[href="/servizi"]');
      await page.waitForURL("**/servizi");
      ok(!(await page.isVisible("#menu-mobile")), `${tag} menu mobile porta a Servizi e si chiude`);
    } else {
      await page.click('nav.nav a[href="/contatti"]');
      await page.waitForURL("**/contatti");
      ok(true, `${tag} menu porta a Contatti`);
    }

    // mappa solo dopo il clic
    await page.goto(BASE + "/contatti", { waitUntil: "networkidle" });
    ok(
      (await page.$$('iframe[src*="google"]')).length === 0,
      `${tag} mappa non caricata prima del clic`,
    );
    await page.click("text=Mostra mappa");
    const src = await page.$eval('iframe[src*="google"]', (f) => f.src).catch(() => "");
    ok(
      src.includes("Piazza%20Carlo%20Alberto%2041") && src.includes("output=embed"),
      `${tag} mappa caricata dopo il clic`,
    );
    const maps = await page.$eval("a.map-link", (a) => ({ href: a.href, target: a.target }));
    ok(
      maps.href ===
        "https://www.google.com/maps/search/?api=1&query=Piazza+Carlo+Alberto+41+Carignano+TO" &&
        maps.target === "_blank",
      `${tag} "Apri in Google Maps" corretto`,
    );

    // 404
    const r404 = await page.goto(BASE + "/pagina-che-non-esiste", { waitUntil: "networkidle" });
    ok(r404?.status() === 404 && (await page.isVisible("text=non trovata")), `${tag} pagina 404`);
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name}-${vpName}-404.png` });
    await ctx.close();

    // riduci movimento
    const rctx = await browser.newContext({ viewport, reducedMotion: "reduce" });
    const rp = await rctx.newPage();
    await rp.goto(BASE + "/", { waitUntil: "networkidle" });
    ok(
      (await rp.$("canvas")) === null && (await rp.$(".hero-static .word")) !== null,
      `${tag} riduci movimento: hero statico`,
    );
    if (SHOTS) await rp.screenshot({ path: `${SHOTS}/${name}-${vpName}-reduced.png` });
    await rctx.close();
  }
  await browser.close();
}
console.log(fails ? `\n${fails} controlli FALLITI` : "\nTutti i controlli passati");
process.exit(fails ? 1 : 0);
