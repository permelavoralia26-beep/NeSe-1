// Genera l'immagine og:image (1200×630) e le favicon con la "R" oro.
// Uso: node scripts/make-images.mjs   (richiede Playwright/Chromium e sharp)
const { chromium } = (await import("node:module")).createRequire(import.meta.url)(
  process.env.PLAYWRIGHT_PATH || "playwright",
);
import sharp from "sharp";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const font = (pkg, file) =>
  readFileSync(
    path.join(path.dirname(require.resolve(`${pkg}/package.json`)), "files", file),
  ).toString("base64");
const cormorant = font(
  "@fontsource/cormorant-garamond",
  "cormorant-garamond-latin-500-normal.woff2",
);
const cormorantItalic = font(
  "@fontsource/cormorant-garamond",
  "cormorant-garamond-latin-300-italic.woff2",
);
const manrope = font("@fontsource/manrope", "manrope-latin-500-normal.woff2");

const fontCss = `
@font-face { font-family: C; src: url(data:font/woff2;base64,${cormorant}); font-weight: 500; }
@font-face { font-family: CI; src: url(data:font/woff2;base64,${cormorantItalic}); font-style: italic; font-weight: 300; }
@font-face { font-family: M; src: url(data:font/woff2;base64,${manrope}); font-weight: 500; }
html, body { margin: 0; padding: 0; }`;

const browser = await chromium.launch();
const shot = async (html, w, h) => {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.setContent(
    `<!doctype html><html><head><style>${fontCss}</style></head><body>${html}</body></html>`,
  );
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  const buf = await page.screenshot({ type: "png" });
  await page.close();
  return buf;
};

// og:image 1200×630
const og = await shot(
  `<div style="width:1200px;height:630px;position:relative;background:#FAF7F2;overflow:hidden;font-family:M">
    <div style="position:absolute;inset:0;background:radial-gradient(55% 60% at 50% 45%,rgba(232,196,188,.35),transparent 70%)"></div>
    <div style="position:absolute;inset:34px;border:1px solid rgba(184,155,114,.55)"></div>
    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px">
      <div style="font:500 13px M;letter-spacing:.42em;color:#7A6243">PARRUCCHIERE · CARIGNANO</div>
      <div style="font:500 150px C;letter-spacing:.08em;line-height:1;background:linear-gradient(100deg,#9A7E56 20%,#E9D3A8 48%,#9A7E56 70%);-webkit-background-clip:text;color:transparent">RIFLESSI</div>
      <div style="font:italic 300 44px CI;color:#1C1A17">La bellezza è nei dettagli</div>
      <div style="width:60px;height:1px;background:#B89B72;margin:8px 0"></div>
      <div style="font:500 18px M;color:#6B645B">Piazza Carlo Alberto 41 · ★ 4,5 su Google</div>
    </div>
  </div>`,
  1200,
  630,
);
await sharp(og).jpeg({ quality: 86 }).toFile(path.join(root, "public/og-image.jpg"));

// Favicon: "R" in oro su avorio
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1C1A17"/><text x="32" y="47" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-weight="500" font-size="46" fill="#C8A876">R</text></svg>`;
writeFileSync(path.join(root, "public/favicon.svg"), faviconSvg);
const iconHtml = (size) =>
  `<div style="width:${size}px;height:${size}px;border-radius:${size * 0.22}px;background:#1C1A17;display:flex;align-items:center;justify-content:center;font:500 ${size * 0.74}px C;color:#C8A876;line-height:1;padding-top:${size * 0.02}px;box-sizing:border-box">R</div>`;
const iconPng = async (size, file) => {
  const png = await shot(iconHtml(size), size, size);
  await sharp(png)
    .png()
    .toFile(path.join(root, "public", file));
  return png;
};
const ico32 = await iconPng(32, "favicon-32.png");
await iconPng(180, "apple-touch-icon.png");
await iconPng(512, "icon-512.png");
// favicon.ico con PNG incorporato (formato supportato da tutti i browser moderni)
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6);
header.writeUInt8(32, 7);
header.writeUInt8(0, 8);
header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(ico32.length, 14);
header.writeUInt32LE(22, 18);
writeFileSync(path.join(root, "public/favicon.ico"), Buffer.concat([header, ico32]));

await browser.close();
console.log("immagini pronte");
