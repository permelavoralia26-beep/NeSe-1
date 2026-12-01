import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BookingBand, Stars, useReveal, WhatsAppLink } from "@/components/site/Site";
import { salon, services } from "@/lib/salon";
import { hairSalonJsonLd, pageHead } from "@/lib/seo";
import { serviceIcons } from "@/components/site/icons";

const ParticleScene = lazy(() => import("@/components/particles/ParticleScene"));

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    ...pageHead({
      title: "Riflessi · Parrucchiere a Carignano",
      description:
        "Parrucchiere a Carignano in Piazza Carlo Alberto 41: taglio, piega, colore, meches e balayage, trattamenti e acconciature. Prenota su WhatsApp.",
      path: "/",
    }),
    scripts: [{ type: "application/ld+json", children: hairSalonJsonLd() }],
  }),
  component: Home,
});

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);
  return reduced;
}

function Home() {
  const reduced = usePrefersReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [stage, setStage] = useState(0);
  const [heroActive, setHeroActive] = useState(true);
  useReveal([reduced]);

  // Progresso dello scroll nell'hero (0 → 1)
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = track.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / total));
      progress.current = p;
      setStage(p < 0.3 ? 0 : p < 0.8 ? 1 : 2);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  // L'animazione si ferma quando l'hero non è sullo schermo
  useEffect(() => {
    const el = track.current;
    if (!el || reduced) return;
    const io = new IntersectionObserver(([entry]) => setHeroActive(!!entry?.isIntersecting), {
      rootMargin: "100px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <>
      {/* ---------- HERO ---------- */}
      <div ref={track} className={`hero-track ${reduced ? "reduced" : ""}`}>
        <h1 className="sr-only">Riflessi, parrucchiere a Carignano</h1>
        {reduced ? (
          <section className="hero-static" aria-label="Benvenuti">
            <div className="hero-eyebrow">Parrucchiere · Carignano</div>
            <div className="word" aria-hidden="true">
              RIFLESSI
            </div>
            <p className="hero-title" style={{ fontSize: "clamp(28px,4vw,44px)" }}>
              Taglio. Colore. <span className="gold-italic">Riflessi.</span>
            </p>
            <div className="hero-final">
              <span className="rating-badge">
                <span className="stars" aria-hidden="true">
                  ★
                </span>{" "}
                4,5 su Google
              </span>
              <WhatsAppLink />
            </div>
          </section>
        ) : (
          <div className="hero-sticky">
            <div className="hero-glow" aria-hidden="true" />
            <Suspense fallback={null}>
              <ParticleScene progress={progress} active={heroActive} />
            </Suspense>
            <div className="hero-copy">
              <div className={`hero-step ${stage === 0 ? "active" : ""}`} inert={stage !== 0}>
                <div className="hero-eyebrow">Parrucchiere</div>
                <p className="hero-title">
                  Il tuo parrucchiere
                  <br />a <span className="gold-italic">Carignano</span>
                </p>
              </div>
              <div className={`hero-step ${stage === 1 ? "active" : ""}`} inert={stage !== 1}>
                <div className="hero-eyebrow">Piazza Carlo Alberto 41</div>
                <p className="hero-title">
                  Taglio. Colore. <span className="gold-italic">Riflessi.</span>
                </p>
              </div>
              <div className={`hero-step ${stage === 2 ? "active" : ""}`} inert={stage !== 2}>
                <div className="hero-final">
                  <span className="rating-badge">
                    <span className="stars" aria-hidden="true">
                      ★
                    </span>{" "}
                    4,5 su Google
                  </span>
                  <WhatsAppLink />
                </div>
              </div>
            </div>
            <div className="hero-progress" aria-hidden="true">
              {[0, 1, 2].map((s) => (
                <i key={s} className={stage >= s ? "on" : ""} />
              ))}
            </div>
            <div className="scroll-cue" aria-hidden="true" style={{ opacity: stage === 0 ? 1 : 0 }}>
              Scorri
              <i />
            </div>
          </div>
        )}
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1, 2, 3].map((i) => (
            <span key={i}>
              Taglio<b>·</b>Colore<b>·</b>Meches<b>·</b>Piega<b>·</b>Trattamenti<b>·</b>
            </span>
          ))}
        </div>
      </div>

      {/* ---------- SERVIZI ---------- */}
      <section className="section" aria-labelledby="servizi-title">
        <div className="shell">
          <div className="section-top reveal">
            <div>
              <div className="eyebrow">I nostri servizi</div>
              <h2 id="servizi-title">
                Il tuo stile, <br />
                <span className="gold-italic">curato nei dettagli</span>
              </h2>
            </div>
            <p className="section-intro">
              Dal taglio di tutti i giorni all'acconciatura per un giorno speciale: raccontaci cosa
              desideri e troviamo insieme la soluzione giusta per te.
            </p>
          </div>
          <div className="services">
            {services.map((s, i) => {
              const Icon = serviceIcons[s.id];
              return (
                <Link
                  to="/servizi"
                  hash={s.id}
                  className="service reveal"
                  key={s.id}
                  style={{ transitionDelay: `${(i % 3) * 80}ms` }}
                >
                  <span className="service-num" aria-hidden="true">
                    0{i + 1}
                  </span>
                  {Icon && <Icon className="service-icon" aria-hidden="true" />}
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                </Link>
              );
            })}
          </div>
          <div className="section-action reveal">
            <Link to="/servizi" className="pill-outline">
              Scopri tutti i servizi
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- RECENSIONI ---------- */}
      <section className="section cream" aria-labelledby="recensioni-title">
        <div className="shell">
          <div className="section-top reveal">
            <div>
              <div className="eyebrow">Recensioni</div>
              <h2 id="recensioni-title">
                Le parole <br />
                <span className="gold-italic">di chi ci sceglie</span>
              </h2>
            </div>
          </div>
          <div className="rating-card reveal">
            <div className="big">4,5</div>
            <div>
              <div className="label">su Google</div>
              <div className="stars" role="img" aria-label="4,5 stelle su 5">
                <Stars />
              </div>
              <p>
                Leggi le opinioni dei clienti di Riflessi direttamente sulla scheda Google del
                salone.
              </p>
            </div>
            <a className="pill" href={salon.reviewsLink} target="_blank" rel="noopener noreferrer">
              Leggi le recensioni
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* ---------- DOVE SIAMO ---------- */}
      <section className="section" aria-labelledby="dove-title">
        <div className="shell where reveal">
          <div>
            <div className="eyebrow">Dove siamo</div>
            <h2 id="dove-title">
              Nel cuore <span className="gold-italic">di Carignano</span>
            </h2>
          </div>
          <div className="where-info">
            <p>
              {salon.address}
              <br />
              {salon.postalCity}
            </p>
            <Link to="/contatti" className="pill-outline">
              Contatti e mappa
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <BookingBand />
    </>
  );
}
