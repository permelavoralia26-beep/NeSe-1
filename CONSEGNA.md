# Consegna · Riflessi

Sito: **https://riflessi-carignano-demo.netlify.app** (indirizzo provvisorio finché non c'è il dominio del cliente).

Pagine: Home, Servizi, Chi siamo, Contatti, Privacy, Cookie, pagina 404.

---

## ⚠️ Prima di consegnare: cosa manca

Il sito è in versione definitiva, ma **senza questi dati del cliente**. Le parti mancanti sono state tolte, non inventate.

| Manca | Dove va | Perché serve |
|---|---|---|
| **Ragione sociale e Partita IVA** | footer, privacy, dati strutturati | **Obbligatoria per legge** sul sito di un'attività con P.IVA. Non pubblicare sul dominio finale senza. |
| **Orari** | Contatti, dati strutturati | Oggi la riga orari non c'è. |
| **Dominio** | `SITE_URL` in `src/lib/salon.ts` | Canonical, sitemap e anteprima social ora puntano a netlify.app. |
| **Foto vere** del salone e dei lavori | pagina `/galleria` (da creare) e Chi siamo | Senza foto vere la galleria non c'è. |
| **Storia del salone** | Chi siamo | Oggi c'è solo: dove siamo, cosa facciamo, 4,5 su Google. |
| **Email** | footer, privacy | Facoltativa ma utile per la privacy. |
| **Instagram / Facebook** | dati strutturati (`sameAs`), footer | — |
| **Recensioni vere con nome** | Home | Oggi c'è solo il riquadro "4,5 su Google" con il link. |
| **Coordinate GPS esatte** | dati strutturati | Non inventate: si prendono dalla scheda Google quando è rivendicata. |
| **Conferma dei 6 servizi** | Servizi | In `CLAUDE.md` erano "da confermare col cliente". |

Quando arrivano: si compilano in `src/lib/salon.ts` (orari, ragione sociale, P.IVA, email, social, `SITE_URL`), poi `npm run build:netlify` e si ripubblica. Le parti tornano sul sito da sole.

**Privacy e cookie**: testi semplici basati su quello che il sito fa davvero (mappa Google solo al clic, link WhatsApp, nessun modulo, nessuna statistica). **Vanno fatti controllare al cliente** (o al suo consulente) prima della consegna.

---

## Checklist finale

- [ ] Dati mancanti inseriti (almeno ragione sociale e P.IVA)
- [ ] Dominio acquistato **intestato al cliente** e collegato a Netlify
- [ ] HTTPS attivo (lucchetto nel browser)
- [ ] `www.dominio.it` rimanda a `dominio.it`
- [ ] `SITE_URL` aggiornato e sito ripubblicato
- [ ] Sitemap inviata a Google Search Console (`https://dominio.it/sitemap.xml`)
- [ ] Link del sito aggiunto nella scheda Google del cliente
- [ ] Privacy e cookie controllati dal cliente
- [ ] Test rilanciati: `node scripts/check-site.mjs https://dominio.it`

---

## Collegare il dominio del cliente (passo passo)

1. Il cliente compra il dominio (es. `riflessicarignano.it`) **a suo nome**, da un registrar (Aruba, Register.it, OVH…). Tu lo aiuti, ma l'account è suo.
2. Su Netlify: apri il sito `riflessi-carignano-demo` → **Domain management** → **Add a domain** → scrivi `riflessicarignano.it` → conferma.
3. Nel pannello DNS del registrar del cliente aggiungi questi record (Netlify ti mostra gli stessi valori, segui quelli se diversi):
   - record **A** · nome `@` (o vuoto) · valore `75.2.60.5`
   - record **CNAME** · nome `www` · valore `riflessi-carignano-demo.netlify.app`
   - Togli eventuali altri record A o CNAME vecchi su `@` e `www`.
   - In alternativa: usa **Netlify DNS** cambiando i nameserver dal registrar con quelli che Netlify ti indica.
4. Aspetta la propagazione (da pochi minuti a 24–48 ore).
5. **HTTPS**: in Netlify → Domain management → HTTPS → il certificato gratuito (Let's Encrypt) si attiva da solo. Se non parte, premi "Verify DNS configuration" e poi "Provision certificate".
6. **Redirect www → senza www**: in Domain management imposta `riflessicarignano.it` come **Primary domain**. Netlify manda in automatico `www` al dominio principale.
7. Nel codice: in `src/lib/salon.ts` metti `SITE_URL = "https://riflessicarignano.it"`, poi `npm run build:netlify` e ripubblica. Il file `_redirects` manderà anche il vecchio indirizzo netlify.app al dominio nuovo.

---

## Aiutare il cliente a rivendicare la scheda Google

Lo fa **il cliente dal suo account Google**: tu lo guidi, non chiedere mai la sua password.

1. Il cliente apre **business.google.com** con il suo account Google (meglio uno dedicato al salone).
2. Cerca "Riflessi, Piazza Carlo Alberto 41, Carignano".
3. Sulla scheda trovata preme **"Rivendica questa attività"** (o "Gestisci ora").
4. Sceglie il metodo di verifica che Google propone (telefono, SMS, email, video o cartolina). Il metodo lo decide Google.
5. Completata la verifica, nella scheda:
   - aggiunge il **sito web** (il dominio nuovo);
   - controlla **orari**, indirizzo, telefono e categoria ("Parrucchiere");
   - carica qualche **foto** vera del salone.
6. Se vuole, ti aggiunge come **gestore** dalla sezione "Persone e accesso" (così puoi aiutarlo senza la sua password).

---

## Messaggio WhatsApp per il cliente

> Ciao! 😊 Il sito di Riflessi è pronto: https://riflessicarignano.it
>
> Cosa c'è dentro:
> • pagina iniziale con l'animazione e il 4,5 su Google
> • pagina dei servizi, ognuno con il pulsante per scriverti su WhatsApp
> • chi siamo, contatti con mappa e pulsanti per chiamare o scrivere
> • privacy e cookie
> • funziona benissimo dal telefono ed è pronto per farsi trovare su Google
>
> Il dominio è intestato a te. Il primo anno è compreso; dal secondo anno il rinnovo del dominio costa **[X] € all'anno**.
>
> Per finire mi servono: ragione sociale e Partita IVA (vanno per legge in fondo al sito), gli orari e qualche foto del salone. Così completiamo anche la galleria!

(Sostituisci **[X] €** con il tuo prezzo di rinnovo e il link con il dominio vero.)

---

## Esito dei test (01/12/2026, sul sito online)

- Build, controllo dei tipi e lint: nessun errore (lint: 2 avvisi non bloccanti).
- Test unitari: 14 su 14.
- Test Playwright (`scripts/check-site.mjs`), Chromium a 390×844 e 1440×900: **170 su 170**.
  WebKit e Firefox non sono installati in questo ambiente: lanciali dal tuo computer con
  `BROWSERS=chromium,webkit,firefox node scripts/check-site.mjs https://dominio.it`.
- Lighthouse mobile:

| Pagina | Prestazioni | Accessibilità | Best practice | SEO |
|---|---|---|---|---|
| Home | 84 | 100 | 100 | 100 |
| Servizi | 99 | 100 | 100 | 100 |
| Chi siamo | 99 | 100 | 100 | 100 |
| Contatti | 99 | 100 | 100 | 100 |
| Privacy | 99 | 100 | 100 | 100 |
| Cookie | 100 | 100 | 100 | 100 |
