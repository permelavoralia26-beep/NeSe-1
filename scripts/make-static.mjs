// Prepara la cartella "netlify-dist" pronta per Netlify: pagine HTML, 404, sitemap, robots e intestazioni.
import { cpSync, rmSync, writeFileSync, readFileSync, existsSync, renameSync } from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const src = path.join(root, "dist/client");
const out = path.join(root, "netlify-dist");
if (!existsSync(path.join(src, "index.html")))
  throw new Error("Manca dist/client/index.html: lancia prima la build statica");

// L'indirizzo del sito viene da src/lib/salon.ts (SITE_URL), così è in un solo posto.
const salonTs = readFileSync(path.join(root, "src/lib/salon.ts"), "utf8");
const SITE_URL = salonTs.match(/SITE_URL = "([^"]+)"/)?.[1];
if (!SITE_URL) throw new Error("SITE_URL non trovato in src/lib/salon.ts");

const pages = ["/", "/servizi", "/chi-siamo", "/contatti", "/privacy", "/cookie"];

rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });

// Ogni pagina diventa "nome.html" (non "nome/index.html"): così Netlify serve /servizi senza
// rimandare a /servizi/, e l'indirizzo resta identico a quello usato da router e canonical.
for (const p of pages) {
  if (p === "/") continue;
  const name = p.slice(1);
  const nested = path.join(out, name, "index.html");
  const flat = path.join(out, `${name}.html`);
  if (existsSync(nested)) {
    renameSync(nested, flat);
    rmSync(path.join(out, name), { recursive: true, force: true });
  }
  if (!existsSync(flat)) throw new Error(`Pagina non prerenderizzata: ${p}`);
}

// 404: la stessa app con il titolo giusto e noindex; il router mostra "Pagina non trovata".
const index = readFileSync(path.join(out, "index.html"), "utf8");
writeFileSync(
  path.join(out, "404.html"),
  index
    .replace(
      /<title>[^<]*<\/title>/,
      '<title>Pagina non trovata · Riflessi</title><meta name="robots" content="noindex"/>',
    )
    .replace(/<link rel="canonical"[^>]*>/, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, ""),
);

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  path.join(out, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`,
);
writeFileSync(
  path.join(out, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);

writeFileSync(
  path.join(out, "_headers"),
  `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; frame-src https://www.google.com https://maps.google.com; connect-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.png
  Cache-Control: public, max-age=2592000
/*.jpg
  Cache-Control: public, max-age=2592000
/*.svg
  Cache-Control: public, max-age=2592000
/*.ico
  Cache-Control: public, max-age=2592000
`,
);
// Redirect: quando ci sarà il dominio del cliente, il vecchio indirizzo netlify.app lo rimanda lì.
const domain = new URL(SITE_URL).host;
writeFileSync(
  path.join(out, "_redirects"),
  domain.endsWith(".netlify.app")
    ? "# Dominio finale non ancora collegato: nessun redirect.\n"
    : `https://www.${domain}/* ${SITE_URL}/:splat 301!\nhttps://riflessi-carignano-demo.netlify.app/* ${SITE_URL}/:splat 301!\n`,
);
console.log("Cartella pronta:", out, "·", SITE_URL);
