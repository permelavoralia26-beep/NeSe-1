import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Clock3, MapPin, Phone } from "lucide-react";
import { PageIntro, useReveal, WhatsAppLink } from "@/components/site/Site";
import { salon } from "@/lib/salon";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contatti")({
  head: () =>
    pageHead({
      title: "Contatti · Riflessi, Piazza Carlo Alberto 41 Carignano",
      description:
        "Riflessi, parrucchiere a Carignano: Piazza Carlo Alberto 41, telefono e WhatsApp 339 659 7305. Mappa e indicazioni per raggiungerci.",
      path: "/contatti",
    }),
  component: Contatti,
});

function Contatti() {
  useReveal();
  const [mapOn, setMapOn] = useState(false);
  return (
    <>
      <PageIntro eyebrow="Contatti" title="Vieni a" gold="trovarci">
        Siamo in {salon.address} a Carignano. Per appuntamenti scrivici su WhatsApp o chiamaci.
      </PageIntro>
      <section
        className="section"
        aria-label="Indirizzo, telefono e mappa"
        style={{ paddingTop: 40 }}
      >
        <div className="shell contact-grid">
          <div className="reveal">
            <div className="contact-row">
              <MapPin aria-hidden="true" />
              <div>
                <h2 className="contact-label">Indirizzo</h2>
                {salon.address}
                <br />
                {salon.postalCity}
              </div>
            </div>
            <div className="contact-row">
              <Phone aria-hidden="true" />
              <div>
                <h2 className="contact-label">Telefono e WhatsApp</h2>
                <a href={salon.telephone}>{salon.phone}</a>
              </div>
            </div>
            {salon.hours && (
              <div className="contact-row">
                <Clock3 aria-hidden="true" />
                <div>
                  <h2 className="contact-label">Orari</h2>
                  <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    {salon.hours.map((h) => (
                      <li key={h.day}>
                        {h.day}: {h.time}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            <div className="contact-cta">
              <WhatsAppLink />
              <a className="pill-outline" href={salon.telephone}>
                <Phone aria-hidden="true" />
                Chiama
              </a>
            </div>
          </div>
          <div className="reveal">
            <div className="map-box">
              {mapOn ? (
                <iframe
                  title="Mappa: Riflessi, Piazza Carlo Alberto 41, Carignano"
                  src={salon.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div className="map-placeholder">
                  <span className="pin" aria-hidden="true">
                    <MapPin />
                  </span>
                  <button type="button" className="pill" onClick={() => setMapOn(true)}>
                    Mostra mappa
                  </button>
                  <p>Caricando la mappa accetti i cookie di Google</p>
                </div>
              )}
            </div>
            <a className="map-link" href={salon.mapLink} target="_blank" rel="noopener noreferrer">
              Apri in Google Maps
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
