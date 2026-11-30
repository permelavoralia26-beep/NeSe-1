// Prepara la cartella "netlify-dist" pronta da caricare su Netlify (anche trascinandola).
import { cpSync, rmSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const src = path.join(root, "dist/client");
const out = path.join(root, "netlify-dist");
if (!existsSync(path.join(src, "index.html"))) throw new Error("Manca dist/client/index.html: lancia prima la build statica");

rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });

// 404: stessa app, il router mostra la pagina "Pagina non trovata" nello stile del sito.
const index = readFileSync(path.join(out, "index.html"), "utf8");
writeFileSync(path.join(out, "404.html"), index.replace(/<title>[^<]*<\/title>/, "<title>Pagina non trovata · Riflessi</title>"));

writeFileSync(
  path.join(out, "_headers"),
  `/*
  X-Robots-Tag: noindex, nofollow
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable
`,
);
// Nessun redirect necessario: è una sola pagina. Le pagine inesistenti mostrano 404.html.
writeFileSync(path.join(out, "_redirects"), "# Sito one-page: nessun redirect necessario.\n");
writeFileSync(path.join(out, "robots.txt"), "# Sito dimostrativo: non indicizzare\nUser-agent: *\nDisallow: /\n");
console.log("Cartella pronta:", out);
