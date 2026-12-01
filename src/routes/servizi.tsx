import { createFileRoute } from "@tanstack/react-router";
import { BookingBand, PageIntro, useReveal, WhatsAppLink } from "@/components/site/Site";
import { serviceIcons } from "@/components/site/icons";
import { services, serviceWhatsapp } from "@/lib/salon";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/servizi")({
  head: () =>
    pageHead({
      title: "Servizi · Riflessi, parrucchiere a Carignano",
      description:
        "Taglio, piega, colore, meches e balayage, trattamenti e acconciature per eventi a Carignano. Chiedi informazioni su WhatsApp.",
      path: "/servizi",
    }),
  component: Servizi,
});

function Servizi() {
  useReveal();
  return (
    <>
      <PageIntro eyebrow="Servizi" title="I nostri" gold="servizi">
        Ogni servizio inizia ascoltando cosa desideri. Qui trovi cosa facciamo, a chi è adatto e
        cosa aspettarti; per tempi e disponibilità scrivici su WhatsApp.
      </PageIntro>
      <section className="section services-page" aria-label="Elenco dei servizi">
        <div className="shell">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.id];
            return (
              <article
                id={s.id}
                className="service-detail reveal"
                key={s.id}
                aria-labelledby={`${s.id}-title`}
              >
                <div className="service-detail-head">
                  <span className="service-num" aria-hidden="true">
                    0{i + 1}
                  </span>
                  {Icon && <Icon className="service-icon" aria-hidden="true" />}
                  <h2 id={`${s.id}-title`}>{s.name}</h2>
                </div>
                <div className="service-detail-main">
                  <dl className="service-detail-body">
                    <div>
                      <dt>Cos'è</dt>
                      <dd>{s.what}</dd>
                    </div>
                    <div>
                      <dt>A chi è adatto</dt>
                      <dd>{s.forWho}</dd>
                    </div>
                    <div>
                      <dt>Cosa aspettarti</dt>
                      <dd>{s.expect}</dd>
                    </div>
                  </dl>
                  <div className="service-detail-cta">
                    <WhatsAppLink
                      href={serviceWhatsapp(s)}
                      className="pill-outline"
                      label={`Chiedi info su WhatsApp: ${s.name}`}
                    >
                      Chiedi info su WhatsApp
                    </WhatsAppLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <BookingBand />
    </>
  );
}
