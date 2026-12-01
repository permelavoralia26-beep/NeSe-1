import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/Site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/cookie")({
  head: () =>
    pageHead({
      title: "Cookie · Riflessi, parrucchiere a Carignano",
      description:
        "Cookie policy del sito di Riflessi: il sito non usa cookie di profilazione né statistiche. La mappa di Google si carica solo con un clic.",
      path: "/cookie",
    }),
  component: Cookie,
});

// TESTO DA FAR CONTROLLARE AL CLIENTE.
function Cookie() {
  return (
    <>
      <PageIntro eyebrow="Informativa" title="Cookie" gold="policy" />
      <section className="section legal" style={{ paddingTop: 24 }}>
        <div className="shell legal-text">
          <p>Ultimo aggiornamento: dicembre 2026.</p>

          <h2>Cookie di questo sito</h2>
          <p>
            Questo sito non usa cookie di profilazione, di pubblicità o di statistica. Per questo
            non ti chiediamo il consenso all'apertura.
          </p>
          <p>
            Il sito salva solo un piccolo dato tecnico nel tuo browser (memoria della sessione) per
            ricordare la posizione di scorrimento quando torni indietro tra le pagine. Si cancella
            quando chiudi la scheda e non serve a riconoscerti.
          </p>

          <h2>Mappa di Google</h2>
          <p>
            Nella pagina <Link to="/contatti">Contatti</Link> la mappa di Google Maps non si carica
            da sola: compare solo se premi "Mostra mappa". Premendo il pulsante accetti che Google
            imposti i suoi cookie, secondo la propria informativa (policies.google.com). Se non
            vuoi, puoi usare il link "Apri in Google Maps" o semplicemente non caricare la mappa.
          </p>

          <h2>Link esterni</h2>
          <p>
            I link a WhatsApp e a Google Maps aprono servizi esterni, che hanno le loro regole sui
            cookie. Questo sito non controlla quei cookie.
          </p>

          <h2>Come gestire i cookie</h2>
          <p>
            Puoi cancellare o bloccare i cookie dalle impostazioni del tuo browser. Per altre
            informazioni leggi la <Link to="/privacy">privacy policy</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
