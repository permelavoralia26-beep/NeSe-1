import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BookingBand, PageIntro, Stars, useReveal } from "@/components/site/Site";
import { salon, services } from "@/lib/salon";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/chi-siamo")({
  head: () =>
    pageHead({
      title: "Chi siamo · Riflessi, parrucchiere a Carignano",
      description:
        "Riflessi è un salone da parrucchiere in Piazza Carlo Alberto 41 a Carignano (TO), valutato 4,5 su Google. Scopri il salone e i servizi.",
      path: "/chi-siamo",
    }),
  component: ChiSiamo,
});

// STORIA DEL SALONE MANCANTE: qui ci sono solo dati veri (luogo, servizi, valutazione).
function ChiSiamo() {
  useReveal();
  return (
    <>
      <PageIntro eyebrow="Chi siamo" title="Il salone" gold="Riflessi">
        Riflessi è un salone da parrucchiere nel centro di Carignano, in {salon.address}.
      </PageIntro>
      <section className="section" aria-labelledby="cosa-title">
        <div className="shell about-grid simple">
          <div className="reveal">
            <h2 id="cosa-title">
              Di cosa <span className="gold-italic">ci occupiamo</span>
            </h2>
            <ul className="tick-list">
              {services.map((s) => (
                <li key={s.id}>
                  <Link to="/servizi" hash={s.id}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/servizi" className="pill-outline" style={{ marginTop: 28 }}>
              Tutti i servizi
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="reveal">
            <div className="rating-card vertical">
              <div className="big">4,5</div>
              <div>
                <div className="label">su Google</div>
                <div className="stars" role="img" aria-label="4,5 stelle su 5">
                  <Stars />
                </div>
                <p>La valutazione media data dai clienti sulla scheda Google del salone.</p>
              </div>
              <a
                className="pill"
                href={salon.reviewsLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Leggi le recensioni
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <BookingBand />
    </>
  );
}
