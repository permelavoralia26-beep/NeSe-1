import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Droplets,
  MapPin,
  MessageCircle,
  Phone,
  Scissors,
  Sparkles,
  Star,
  Wind,
  Flower2,
  Maximize2,
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { salon, SITE_URL } from "@/lib/salon";
import about600 from "@/assets/about-waves-600.webp";
import about1200 from "@/assets/about-waves-1200.webp";
import onde600 from "@/assets/gallery-onde-600.webp";
import onde1200 from "@/assets/gallery-onde-1200.webp";
import riflessi600 from "@/assets/gallery-riflessi-600.webp";
import riflessi1200 from "@/assets/gallery-riflessi-1200.webp";
import raccolto600 from "@/assets/gallery-raccolto-600.webp";
import raccolto1200 from "@/assets/gallery-raccolto-1200.webp";

const ParticleScene = lazy(() => import("@/components/particles/ParticleScene"));
const ogImage = `${SITE_URL}/og-image.jpg`;

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Riflessi · Parrucchiere a Carignano" },
      {
        name: "description",
        content:
          "Taglio, colore e cura dei capelli. Riflessi ti aspetta in Piazza Carlo Alberto 41 a Carignano. Prenota su WhatsApp: 339 659 7305.",
      },
      { property: "og:title", content: "Riflessi · La bellezza è nei dettagli" },
      {
        property: "og:description",
        content:
          "Il tuo parrucchiere a Carignano. Taglio, colore, meches e trattamenti. Piazza Carlo Alberto 41.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "it_IT" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Riflessi, parrucchiere a Carignano" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: ogImage },
    ],
  }),
  component: Index,
});

const services = [
  {
    name: "Taglio",
    icon: Scissors,
    text: "Linee e forme pensate su di te, per valorizzare il viso e il tuo modo di portare i capelli.",
  },
  {
    name: "Piega",
    icon: Wind,
    text: "Volume, movimento e un finish curato, per tutti i giorni o per un'occasione speciale.",
  },
  {
    name: "Colore",
    icon: Droplets,
    text: "Dal ritocco alla nuova tonalità: il colore scelto insieme, in base a te e ai tuoi capelli.",
  },
  {
    name: "Meches e balayage",
    icon: Sparkles,
    text: "Luce tra i capelli con schiariture e sfumature morbide, dall'effetto naturale.",
  },
  {
    name: "Trattamenti",
    icon: Flower2,
    text: "Un momento di cura per capelli più morbidi e luminosi, dalle radici alle punte.",
  },
  {
    name: "Acconciature per eventi",
    icon: Star,
    text: "Raccolti e acconciature per cerimonie e serate importanti.",
  },
];

const gallery = [
  {
    title: "Onde morbide",
    small: onde600,
    large: onde1200,
    alt: "Illustrazione di capelli castani mossi, con onde morbide e riflessi caldi",
  },
  {
    title: "Riflessi dorati",
    small: riflessi600,
    large: riflessi1200,
    alt: "Illustrazione di capelli biondo miele con riflessi dorati e luminosi",
  },
  {
    title: "Raccolto per eventi",
    small: raccolto600,
    large: raccolto1200,
    alt: "Illustrazione di un raccolto a chignon, con ciocche avvolte color nocciola",
  },
];

function Stars() {
  return (
    <span className="stars5" aria-hidden="true">
      ★★★★★
    </span>
  );
}

function WhatsAppLink({
  info = false,
  children = "Prenota su WhatsApp",
  className = "pill",
}: {
  info?: boolean;
  children?: string;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={info ? salon.info : salon.booking}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle aria-hidden="true" />
      {children}
    </a>
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);
  return reduced;
}

function Index() {
  const reduced = usePrefersReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [stage, setStage] = useState(0);
  const [heroActive, setHeroActive] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [photo, setPhoto] = useState<number | null>(null);
  const [mapOn, setMapOn] = useState(false);

  // Progresso dello scroll nell'hero (0 → 1) e header compatto
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 40);
      const el = track.current;
      if (!el || reduced) return;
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

  // Sezioni che compaiono dal basso
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal");
    if (reduced) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [reduced]);

  // Frecce della tastiera nella galleria
  useEffect(() => {
    if (photo === null) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight")
        setPhoto((old) => (old === null ? null : (old + 1) % gallery.length));
      if (event.key === "ArrowLeft")
        setPhoto((old) => (old === null ? null : (old + gallery.length - 1) % gallery.length));
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [photo]);

  const current = gallery[photo ?? 0]!;

  return (
    <main className={`site ${reduced ? "reduced-motion" : ""}`}>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="shell header-inner">
          <a href="#inizio" className="logo" aria-label="Riflessi, torna all'inizio">
            Rifless<em>i</em>
          </a>
          <nav className="nav" aria-label="Menu principale">
            <a href="#servizi">Servizi</a>
            <a href="#chi-siamo">Chi siamo</a>
            <a href="#galleria">Galleria</a>
            <a href="#recensioni">Recensioni</a>
            <a href="#contatti">Contatti</a>
          </nav>
          <WhatsAppLink className="pill small" children="Prenota" />
        </div>
      </header>

      {/* ---------- HERO ---------- */}
      <div id="inizio" ref={track} className={`hero-track ${reduced ? "reduced" : ""}`}>
        {reduced ? (
          <section className="hero-static" aria-labelledby="hero-title">
            <div className="hero-eyebrow">Parrucchiere · Carignano</div>
            <h1 id="hero-title" className="sr-only">
              Riflessi, il tuo parrucchiere a Carignano
            </h1>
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
              <div className={`hero-step ${stage === 0 ? "active" : ""}`} aria-hidden={stage !== 0}>
                <div className="hero-eyebrow">Parrucchiere</div>
                <h1 className="hero-title">
                  Il tuo parrucchiere
                  <br />a <span className="gold-italic">Carignano</span>
                </h1>
              </div>
              <div className={`hero-step ${stage === 1 ? "active" : ""}`} aria-hidden={stage !== 1}>
                <div className="hero-eyebrow">Piazza Carlo Alberto 41</div>
                <p className="hero-title">
                  Taglio. Colore. <span className="gold-italic">Riflessi.</span>
                </p>
              </div>
              <div className={`hero-step ${stage === 2 ? "active" : ""}`} aria-hidden={stage !== 2}>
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
      <section id="servizi" className="section" aria-labelledby="servizi-title">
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
              Dal taglio di tutti i giorni all'acconciatura per un giorno speciale. Raccontaci cosa
              desideri: troviamo insieme la soluzione giusta per te.
            </p>
          </div>
          <div className="services">
            {services.map(({ name, icon: Icon, text }, i) => (
              <article
                className="service reveal"
                key={name}
                style={{ transitionDelay: `${(i % 3) * 80}ms` }}
              >
                <span className="service-num" aria-hidden="true">
                  0{i + 1}
                </span>
                <Icon className="service-icon" aria-hidden="true" />
                <h3>{name}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="section-action reveal">
            <WhatsAppLink info children="Chiedi info su WhatsApp" />
            <small>Ti rispondiamo per consigli, tempi e disponibilità.</small>
          </div>
        </div>
      </section>

      {/* ---------- CHI SIAMO ---------- */}
      <section id="chi-siamo" className="section cream" aria-labelledby="chi-title">
        <div className="shell about-grid">
          <div className="about-photo reveal">
            <img
              src={about1200}
              srcSet={`${about600} 600w, ${about1200} 1200w`}
              sizes="(max-width: 700px) 92vw, 46vw"
              alt="Illustrazione di capelli lisci e mossi color miele, con riflessi dorati"
              loading="lazy"
              decoding="async"
              width={1200}
              height={1500}
            />
            <span className="photo-caption">Immagine illustrativa</span>
          </div>
          <div className="about-copy reveal">
            <div className="eyebrow">Chi siamo</div>
            <h2 id="chi-title">
              La bellezza <br />
              <span className="gold-italic">è nei dettagli</span>
            </h2>
            <p>
              Nel cuore di Carignano, in Piazza Carlo Alberto, Riflessi è il salone dove prendersi
              cura dei propri capelli con calma, ascolto e attenzione.
            </p>
            <p>
              Ogni appuntamento inizia da una chiacchierata: capire cosa desideri è il primo passo
              per un risultato che ti somigli.
            </p>
            <p className="sample-note">
              Testo di esempio: sarà sostituito con la storia del salone.
            </p>
            <div className="about-stat">
              <strong>4,5</strong>
              <div>
                <Stars />
                <span>Valutazione media su Google</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- GALLERIA ---------- */}
      <section id="galleria" className="section" aria-labelledby="galleria-title">
        <div className="shell">
          <div className="section-top reveal">
            <div>
              <div className="eyebrow">Galleria</div>
              <h2 id="galleria-title">
                Forme, luce <br />
                <span className="gold-italic">e movimento</span>
              </h2>
            </div>
            <p className="section-intro">
              Sfumature e stili per lasciarti ispirare prima del tuo appuntamento.
            </p>
          </div>
          <div className="gallery-grid">
            {gallery.map((g, i) => (
              <button
                type="button"
                className="gallery-tile reveal"
                key={g.title}
                onClick={() => setPhoto(i)}
                aria-label={`Apri immagine: ${g.title}`}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <figure style={{ margin: 0, height: "100%" }}>
                  <img
                    src={g.large}
                    srcSet={`${g.small} 600w, ${g.large} 1200w`}
                    sizes="(max-width: 700px) 50vw, 33vw"
                    alt={g.alt}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={1500}
                  />
                  <figcaption>
                    <span>{g.title}</span>
                    <span className="gallery-zoom" aria-hidden="true">
                      <Maximize2 size={15} />
                    </span>
                  </figcaption>
                </figure>
              </button>
            ))}
          </div>
          <p className="gallery-note reveal">
            Immagini illustrative, in attesa delle foto del salone.
          </p>
        </div>
      </section>

      {/* ---------- RECENSIONI ---------- */}
      <section id="recensioni" className="section cream" aria-labelledby="recensioni-title">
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

      {/* ---------- CONTATTI ---------- */}
      <section id="contatti" className="section" aria-labelledby="contatti-title">
        <div className="shell contact-grid">
          <div className="reveal">
            <div className="eyebrow">Contatti</div>
            <h2 id="contatti-title">
              Vieni a <span className="gold-italic">trovarci</span>
            </h2>
            <div className="contact-row">
              <MapPin aria-hidden="true" />
              <div>
                <small>Indirizzo</small>
                {salon.address}
                <br />
                {salon.postalCity}
              </div>
            </div>
            <div className="contact-row">
              <Phone aria-hidden="true" />
              <div>
                <small>Telefono e WhatsApp</small>
                <a href={salon.telephone}>{salon.phone}</a>
              </div>
            </div>
            <div className="contact-row">
              <Clock3 aria-hidden="true" />
              <div>
                <small>Orari</small>
                {salon.hours ? (
                  <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    {salon.hours.map((h) => (
                      <li key={h.day}>
                        {h.day}: {h.time}
                      </li>
                    ))}
                  </ul>
                ) : (
                  "Orari da confermare"
                )}
              </div>
            </div>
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

      <footer className="footer">
        <div className="shell">
          <div className="footer-inner">
            <div>
              <div className="logo">
                Rifless<em>i</em>
              </div>
              <p>Il tuo parrucchiere a Carignano.</p>
            </div>
            <div>
              <div className="footer-title">Dove siamo</div>
              <p>
                {salon.address}
                <br />
                {salon.postalCity}
              </p>
            </div>
            <div>
              <div className="footer-title">Contatti</div>
              <ul>
                <li>
                  <a href={salon.telephone}>Tel. {salon.phone}</a>
                </li>
                <li>
                  <a href={salon.booking} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Riflessi · Partita IVA: da inserire</span>
            <span>Sito dimostrativo</span>
          </div>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={salon.booking}
        aria-label="Prenota su WhatsApp"
        title="Prenota su WhatsApp"
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle aria-hidden="true" />
      </a>

      <Dialog open={photo !== null} onOpenChange={(open) => !open && setPhoto(null)}>
        <DialogContent className="gallery-dialog">
          <DialogTitle className="sr-only">{current.title}</DialogTitle>
          <DialogDescription className="sr-only">{current.alt}</DialogDescription>
          <div className="lightbox-image" style={{ position: "relative" }}>
            <img src={current.large} alt={current.alt} width={1200} height={1500} />
            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              aria-label="Immagine precedente"
              onClick={() => setPhoto((old) => ((old ?? 0) + gallery.length - 1) % gallery.length)}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="lightbox-nav lightbox-next"
              aria-label="Immagine successiva"
              onClick={() => setPhoto((old) => ((old ?? 0) + 1) % gallery.length)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
          <div className="lightbox-caption">
            {current.title}
            <small>Immagine illustrativa</small>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
