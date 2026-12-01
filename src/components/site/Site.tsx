import { Link, useRouterState } from "@tanstack/react-router";
import { MessageCircle, Menu, X, Phone } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { salon } from "@/lib/salon";

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/servizi", label: "Servizi" },
  { to: "/chi-siamo", label: "Chi siamo" },
  { to: "/contatti", label: "Contatti" },
] as const;

export function WhatsAppLink({
  href = salon.booking,
  children = "Prenota su WhatsApp",
  className = "pill",
  label,
}: {
  href?: string;
  children?: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...(label ? { "aria-label": label } : {})}
    >
      <MessageCircle aria-hidden="true" />
      {children}
    </a>
  );
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Il menu si chiude cambiando pagina o con Esc
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || !home || open;
  return (
    <>
      <header className={`header ${solid ? "scrolled" : ""}`}>
        <a className="skip-link" href="#contenuto">
          Vai al contenuto
        </a>
        <div className="shell header-inner">
          <Link to="/" className="logo" aria-label="Riflessi, home">
            Rifless<em>i</em>
          </Link>
          <nav className="nav" aria-label="Menu principale">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                activeProps={{ "aria-current": "page", className: "active" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <WhatsAppLink className="pill small header-cta" children="Prenota" />
            <button
              ref={button}
              type="button"
              className="menu-button"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Chiudi il menu" : "Apri il menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <div id="menu-mobile" className={`mobile-menu ${open ? "open" : ""}`} hidden={!open}>
        <nav aria-label="Menu mobile">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              activeProps={{ "aria-current": "page", className: "active" }}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-cta">
          <WhatsAppLink />
          <a className="pill-outline" href={salon.telephone}>
            <Phone aria-hidden="true" />
            {salon.phone}
          </a>
        </div>
      </div>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-inner">
          <div>
            <Link to="/" className="logo">
              Rifless<em>i</em>
            </Link>
            <p>Parrucchiere a Carignano.</p>
          </div>
          <div>
            <h2 className="footer-title">Dove siamo</h2>
            <p>
              {salon.address}
              <br />
              {salon.postalCity}
            </p>
          </div>
          <div>
            <h2 className="footer-title">Contatti</h2>
            <ul>
              <li>
                <a href={salon.telephone}>Tel. {salon.phone}</a>
              </li>
              <li>
                <a href={salon.booking} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              {salon.email && (
                <li>
                  <a href={`mailto:${salon.email}`}>{salon.email}</a>
                </li>
              )}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {salon.legalName ?? salon.name}
            {salon.vat ? ` · P.IVA ${salon.vat}` : ""}
          </span>
          <span className="footer-links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/cookie">Cookie</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

export function Stars() {
  return (
    <span className="stars5" aria-hidden="true">
      ★★★★★
    </span>
  );
}

export function FloatingWhatsApp() {
  return (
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
  );
}

/** Le sezioni con classe .reveal compaiono dal basso; con "riduci movimento" sono subito visibili. */
export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal:not(.in)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function PageIntro({
  eyebrow,
  title,
  gold,
  children,
}: {
  eyebrow: string;
  title: string;
  gold: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="shell">
        <div className="eyebrow">{eyebrow}</div>
        <h1>
          {title} <span className="gold-italic">{gold}</span>
        </h1>
        {children && <p className="page-lead">{children}</p>}
      </div>
    </section>
  );
}

export function BookingBand() {
  return (
    <section className="section cream booking-band" aria-labelledby="prenota-title">
      <div className="shell booking-inner reveal">
        <div>
          <div className="eyebrow">Prenota</div>
          <h2 id="prenota-title">
            Ti aspettiamo <span className="gold-italic">in salone</span>
          </h2>
          <p className="section-intro" style={{ marginTop: 16 }}>
            Scrivici su WhatsApp o chiamaci: ti rispondiamo per disponibilità e consigli.
          </p>
        </div>
        <div className="booking-actions">
          <WhatsAppLink />
          <a className="pill-outline" href={salon.telephone}>
            <Phone aria-hidden="true" />
            Chiama {salon.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
