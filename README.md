# Riflessi · demo del sito

Sito one-page per **Riflessi**, parrucchiere in Piazza Carlo Alberto 41, Carignano (TO).
Stato: **DEMO** (con `noindex`, non va su Google). Regole di lavoro in `CLAUDE.md`.

Fatto con TanStack Start, React, Tailwind, shadcn e three.js (React Three Fiber). Compatibile con Lovable.

## Comandi

```sh
npm install            # oppure: bun install
npm run dev            # sviluppo
npm run typecheck      # controllo dei tipi
npm run lint           # lint
npm test               # test
npm run build          # build standard (Lovable / Cloudflare)
npm run build:netlify  # build statica → cartella netlify-dist/
```

## Pubblicazione su Netlify

- Collegando il repository: Netlify legge `netlify.toml` (build `npm run build:netlify`, cartella `netlify-dist`).
- A mano: trascina la cartella `netlify-dist` su app.netlify.com/drop.

## Cose da sapere

- Dati del salone: `src/lib/salon.ts` (orari e Partita IVA ancora mancanti).
- Immagini: sono **illustrazioni** generate da `scripts/make-images.mjs`, in attesa delle foto vere del salone.
- Recensioni: nessuna card finché non arrivano recensioni vere, copiate dalla scheda Google con il nome dell'autore.
