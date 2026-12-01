import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/Site";
import { salon } from "@/lib/salon";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      title: "Privacy · Riflessi, parrucchiere a Carignano",
      description:
        "Informativa privacy del sito di Riflessi, parrucchiere a Carignano: quali dati tratta il sito, perché e quali sono i tuoi diritti.",
      path: "/privacy",
    }),
  component: Privacy,
});

// TESTO DA FAR CONTROLLARE AL CLIENTE. Ragione sociale, P.IVA ed email del titolare mancanti.
function Privacy() {
  return (
    <>
      <PageIntro eyebrow="Informativa" title="Privacy" gold="policy" />
      <section className="section legal" style={{ paddingTop: 24 }}>
        <div className="shell legal-text">
          <p>Ultimo aggiornamento: dicembre 2026.</p>

          <h2>Chi è il titolare</h2>
          <p>
            Il titolare del trattamento è {salon.legalName ?? salon.name}, {salon.address},{" "}
            {salon.postalCity}
            {salon.vat ? `, P.IVA ${salon.vat}` : ""}. Puoi contattarci al numero{" "}
            <a href={salon.telephone}>{salon.phone}</a>
            {salon.email ? (
              <>
                {" "}
                o all'indirizzo <a href={`mailto:${salon.email}`}>{salon.email}</a>
              </>
            ) : null}
            .
          </p>

          <h2>Quali dati tratta il sito</h2>
          <p>
            Questo sito è una vetrina: non ha moduli di contatto, non ha aree riservate, non vende
            online e non usa strumenti di statistica o di pubblicità.
          </p>
          <ul>
            <li>
              <strong>Dati tecnici di navigazione.</strong> Il servizio che ospita il sito (Netlify)
              registra in automatico dati tecnici come l'indirizzo IP, il browser e le pagine
              visitate, per far funzionare il sito e proteggerlo. Questi dati non vengono usati per
              identificarti.
            </li>
            <li>
              <strong>WhatsApp e telefono.</strong> Se ci scrivi su WhatsApp o ci chiami usando i
              link del sito, riceviamo il tuo numero e il tuo messaggio. Li usiamo solo per
              risponderti e per gestire il tuo appuntamento. WhatsApp è un servizio di WhatsApp
              Ireland Ltd., con la sua informativa privacy.
            </li>
            <li>
              <strong>Mappa di Google.</strong> La mappa si carica solo se premi "Mostra mappa". Da
              quel momento Google può raccogliere dati secondo la sua informativa privacy. Vedi
              anche la <Link to="/cookie">cookie policy</Link>.
            </li>
          </ul>

          <h2>Perché e per quanto tempo</h2>
          <p>
            I dati servono a rispondere alle tue richieste e a fissare gli appuntamenti (art. 6,
            par. 1, lett. b del GDPR), e a far funzionare il sito in modo sicuro (legittimo
            interesse, lett. f). Li conserviamo solo per il tempo necessario a questi scopi.
          </p>

          <h2>I tuoi diritti</h2>
          <p>
            Puoi chiedere in ogni momento di accedere ai tuoi dati, correggerli, cancellarli,
            limitarne l'uso o opporti al trattamento, contattandoci ai recapiti qui sopra. Puoi
            anche presentare un reclamo al Garante per la protezione dei dati personali
            (www.garanteprivacy.it).
          </p>
        </div>
      </section>
    </>
  );
}
