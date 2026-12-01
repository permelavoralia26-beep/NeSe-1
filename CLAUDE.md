# Siti per attività locali: istruzioni per Claude Code

Faccio siti per negozi e attività locali (parrucchieri, barbieri, centri estetici, pizzerie, bar).
Ogni sito nasce come DEMO gratuita. Quando il cliente dice sì, diventa la VERSIONE DA VENDERE.
Rispondimi sempre in italiano semplice: frasi brevi, elenchi puntati, niente paroloni tecnici.

---

## REGOLE SEMPRE VALIDE

- Non cambiare lo stack e non rinominare file o cartelle esistenti: il progetto deve restare compatibile con Lovable (è sincronizzato via GitHub).
- NON INVENTARE MAI niente che riguarda il cliente: recensioni, numeri (anni di attività, clienti), premi, marchi di prodotti usati, prezzi, orari, storia. Se un dato manca:
  - in DEMO: usa un segnaposto chiaro;
  - in PRODUZIONE: togli quella parte e scrivimi che manca.
- Le recensioni sul sito devono essere solo quelle vere, copiate dalla scheda Google del cliente, con il nome dell'autore.
- Mai password, chiavi o dati privati nel repository. Non chiedere mai le password del cliente.
- Tutto mobile-first: la maggior parte dei clienti apre il sito dal telefono.
- Prima di ogni modifica grande, fai la build. Dopo ogni modifica grande, rilancia i test.

---

## DATI CLIENTE (da compilare per ogni progetto)

- Nome attività: Riflessi
- Tipo: parrucchiere
- Indirizzo: Piazza Carlo Alberto 41, 10041 Carignano (TO)
- Telefono / WhatsApp: 339 659 7305 → https://wa.me/393396597305
- Valutazione Google: 4,5
- Scheda Google rivendicata: NO (da aiutare il cliente a rivendicarla alla consegna)
- Ragione sociale e Partita IVA: [DA CHIEDERE AL CLIENTE]
- Email: [DA CHIEDERE AL CLIENTE]
- Orari: [DA CHIEDERE / SCHEDA GOOGLE]
- Servizi: Taglio, Piega, Colore, Meches e balayage, Trattamenti, Acconciature per eventi (da confermare col cliente)
- Prezzi sul sito: NO (il cliente non li vuole)
- Social (Instagram / Facebook): [DA CHIEDERE]
- Dominio finale: [DA SCEGLIERE, es. riflessicarignano.it], intestato al cliente
- Stato attuale: PRODUZIONE (passaggio richiesto il 01/12/2026 senza materiali: orari, foto, storia, P.IVA, email, social e dominio ancora mancanti)

---

## MODALITÀ DEMO (stato attuale)

- Sito one-page, stile chiaro ed elegante, animazione 3D a particelle nell'hero.
- Va bene usare foto prese dalla scheda Google o foto di esempio, ma i testi di esempio devono essere riconoscibili come tali.
- Aggiungi `<meta name="robots" content="noindex">`: la demo non deve finire su Google.
- Obiettivo: far vedere al cliente come verrà il sito, nel modo più bello possibile.

---

## MODALITÀ PRODUZIONE

Si attiva quando scrivo: "Il cliente ha detto sì: passa alla versione da vendere".
Insieme al messaggio ti do i materiali del cliente (foto nella cartella /materiali, testi, orari, servizi, storia, P.IVA, dominio, social).
Aggiorna subito la sezione DATI CLIENTE con questi materiali e metti "Stato attuale: PRODUZIONE".
Poi segui queste fasi in ordine. Alla fine di ogni fase scrivimi 2-3 righe su cosa hai fatto.

### Fase 1 – Analisi profonda
- Leggi tutto il progetto, file per file.
- Fai una lista di: bug, codice inutile, dipendenze non usate, segnaposto, foto di esempio, testi finti, link sbagliati, problemi su mobile.
- Confronta il sito con i materiali del cliente e scrivimi cosa manca ancora.
- Non fermarti per aspettarmi: lavora con quello che c'è, senza inventare niente.

### Fase 2 – Pagine e contenuti
Trasforma il sito in un sito vero, con più pagine (route di TanStack Router):
- `/` Home: animazione hero, sintesi dei servizi, anteprima della galleria, recensioni, invito a prenotare.
- `/servizi`: una sezione per ogni servizio. Spiega cos'è, a chi è adatto e cosa aspettarsi, solo con informazioni date dal cliente o generiche e vere. Pulsante WhatsApp con un messaggio precompilato per quel servizio. Prezzi solo se il cliente li vuole.
- `/chi-siamo`: la storia del cliente, presa dai suoi messaggi e riscritta bene, ma fedele a quello che ha detto.
- `/galleria`: solo foto vere del cliente, ottimizzate, con testo alternativo descrittivo e categorie se servono.
- `/contatti`: indirizzo, telefono, WhatsApp, orari, mappa caricata solo dopo un clic, link "Apri in Google Maps".
- `/privacy` e `/cookie`: testi semplici, basati su quello che il sito usa davvero (mappa Google caricata con un clic, link WhatsApp, nessun modulo, nessuna statistica se non aggiunta). Indica nel report che vanno fatti controllare al cliente.
- Pagina 404 nello stile del sito.
- Ogni pagina ha un solo H1, un title unico (massimo 60 caratteri) e una meta description unica (massimo 155 caratteri).
- Header con il menu delle pagine; footer con ragione sociale, indirizzo, Partita IVA (obbligatoria per legge sul sito di un'attività con P.IVA), telefono e link a privacy e cookie.

### Fase 3 – Pulizia della demo
- Togli segnaposto, foto di esempio, testi finti, scritte "provvisori" e il meta noindex.
- Sostituisci ogni link a domini di anteprima (lovable.app, netlify.app) con il dominio finale, anche in og:image e twitter:image.
- Togli badge o marchi di Lovable, i console.log, i file e le dipendenze non usati.

### Fase 4 – SEO locale
- Dati strutturati JSON-LD del tipo giusto (es. HairSalon, BarberShop, BeautySalon, Restaurant) con nome, indirizzo, coordinate, telefono, orari, url, immagine e link ai social (sameAs).
- sitemap.xml, robots.txt, link canonical su ogni pagina.
- Immagine di anteprima og:image 1200×630, salvata sul sito, nello stile del sito.
- Set completo di favicon.
- Inserisci in modo naturale le frasi che la gente cerca (es. "parrucchiere a Carignano"), senza ripeterle a forza.

### Fase 5 – Velocità, privacy e accessibilità
- Immagini in WebP/AVIF con srcset e caricamento lazy.
- Font scaricati e serviti dal sito stesso, non da Google Fonts (per la privacy).
- three.js caricato solo quando serve. L'animazione si ferma quando non è sullo schermo e rispetta "riduci movimento".
- Navigabile da tastiera, focus visibile, contrasto dei testi almeno WCAG AA.

### Fase 6 – Test (obbligatori, ripeti finché passano tutti)
- Build, controllo dei tipi (tsc --noEmit) e lint senza errori.
- Test Playwright su Chromium, WebKit e Firefox, a 390×844 e 1440×900:
  - ogni pagina si apre senza errori in console;
  - il menu funziona, anche su mobile;
  - nessun link interno porta a un 404 e i link esterni sono corretti;
  - ogni link WhatsApp e tel ha il numero giusto;
  - la mappa si carica dopo il clic;
  - la galleria si apre e si chiude (anche con Esc);
  - tutte le immagini si caricano;
  - la pagina 404 funziona;
  - con "riduci movimento" l'hero è statico.
- Screenshot di ogni pagina su telefono e computer: guardali e correggi tutto ciò che è tagliato, sovrapposto o brutto.
- Lighthouse mobile su ogni pagina. Obiettivi: Prestazioni ≥ 80, Accessibilità ≥ 95, Best practice ≥ 95, SEO = 100.

### Fase 7 – Pubblicazione su Netlify
- Capisci come fa la build questo progetto e configura il deploy su Netlify (netlify.toml, adapter se serve, redirect, intestazioni di sicurezza, cache delle immagini).
- Scrivimi passo passo come collegare il dominio del cliente (record DNS), con HTTPS e redirect da www a senza www.
- Il dominio deve essere intestato al cliente, non a me.

### Fase 8 – Consegna
Crea il file CONSEGNA.md con:
- la checklist finale: dominio collegato, HTTPS attivo, sitemap inviata a Google Search Console, link del sito aggiunto nella scheda Google del cliente;
- i passi semplici per aiutare il cliente a rivendicare la sua scheda Google (lo fa lui dal suo account, io lo guido);
- un messaggio WhatsApp pronto da mandare al cliente, con il link del sito, cosa include e il costo del rinnovo del dominio dal secondo anno;
- cosa manca ancora, se manca qualcosa.

Poi fai commit e push, e scrivimi il report finale: cosa hai fatto, l'esito dei test con i punteggi Lighthouse, e cosa devo fare io.
