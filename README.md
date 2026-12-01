# Riflessi · sito

Sito di **Riflessi**, parrucchiere in Piazza Carlo Alberto 41, Carignano (TO).
Stato: **PRODUZIONE** (mancano ancora alcuni dati del cliente: vedi `CONSEGNA.md`). Regole di lavoro in `CLAUDE.md`.

Fatto con TanStack Start, React, Tailwind e three.js (React Three Fiber). Compatibile con Lovable.

## Pagine

`/` Home · `/servizi` · `/chi-siamo` · `/contatti` · `/privacy` · `/cookie` · 404

## Comandi

```sh
npm install            # oppure: bun install
npm run dev            # sviluppo
npm run typecheck      # controllo dei tipi
npm run lint           # lint
npm test               # test unitari
npm run build          # build standard (Lovable / Cloudflare)
npm run build:netlify  # build statica → cartella netlify-dist/ (pagine, 404, sitemap, robots, intestazioni)
node scripts/check-site.mjs <URL>   # test Playwright di tutto il sito
node scripts/make-images.mjs        # rigenera og:image e favicon
```

## Dove si cambiano i dati

Tutto in `src/lib/salon.ts`: `SITE_URL` (dominio), orari, ragione sociale, P.IVA, email, social, servizi.
Le parti senza dati non compaiono sul sito; appena compilate tornano da sole.

## Pubblicazione su Netlify

- Collegando il repository: Netlify legge `netlify.toml` (build `npm run build:netlify`, cartella `netlify-dist`).
- A mano: carica la cartella `netlify-dist`.
- Dominio, HTTPS e redirect www: vedi `CONSEGNA.md`.
