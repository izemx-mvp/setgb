import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import logo from "@/assets/setgb-logo.png";
import { BlueprintMotif } from "@/components/blueprint";
import { Chatbot } from "@/components/chatbot";
import { SiteSearch } from "@/components/site-search";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { geo, mapUrl, site, telHref, whatsappUrl } from "@/config/site";
import { serviceFamilies, services } from "@/data/services";

const secondaryLinks = [
  { to: "/domaines", label: "Domaines" },
  { to: "/references", label: "Références" },
  { to: "/recrutement", label: "Recrutement" },
  { to: "/contact", label: "Contact" },
] as const;

const ordered = serviceFamilies.flatMap((family) =>
  services.filter((service) => service.family === family.id),
);
const pad = (value: number) => String(value).padStart(2, "0");

function ExpertisesDropdown() {
  // Hover and focus open the panel in CSS; this only forces it shut after a choice or Escape.
  const [dismissed, setDismissed] = useState(false);
  return (
    <div
      className="nav-dropdown"
      data-dismissed={dismissed || undefined}
      onClick={() => setDismissed(true)}
      onMouseLeave={() => setDismissed(false)}
      onFocus={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setDismissed(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setDismissed(true);
      }}
    >
      <Link to="/expertises" className="nav-link nav-expertise-link">
        Expertises <ChevronDown aria-hidden="true" size={15} />
      </Link>
      {/* Mega menu: one column per family, plus a quote card. */}
      <div className="mega-panel">
        <div className="mega-inner">
          {serviceFamilies.map((family, familyIndex) => (
            <div key={family.id} className="mega-col">
              <p className="mega-family">
                <span>{pad(familyIndex + 1)}</span>
                {family.title}
              </p>
              <ul>
                {ordered
                  .filter((service) => service.family === family.id)
                  .map((service) => (
                    <li key={service.slug}>
                      <Link
                        to="/expertises/$slug"
                        params={{ slug: service.slug }}
                        className="mega-link"
                      >
                        <span className="mega-num">{pad(ordered.indexOf(service) + 1)}</span>
                        <span className="mega-text">
                          <strong>{service.title}</strong>
                          <small>{service.short}</small>
                        </span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
          <div className="mega-card">
            <div className="hm-fiche-grid" aria-hidden="true" />
            <p className="hm-fiche-ref">Devis · 48h ouvrées</p>
            <p className="mega-card-title">Vous ne savez pas par où commencer ?</p>
            <p className="mega-card-text">
              Décrivez votre projet : nous vous orientons vers la bonne mission.
            </p>
            <Link to="/devis" className="hm-btn hm-btn-primary mega-card-btn">
              <span>Demander un devis</span>
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <Link to="/expertises" className="mega-all" activeOptions={{ exact: true }}>
              Toutes nos expertises <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const mainLinks = [
  { to: "/", label: "Accueil" },
  { to: "/le-bureau", label: "Le Bureau" },
  { to: "/expertises", label: "Expertises" },
  ...secondaryLinks,
] as const;

function MobileMenu({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const close = () => onOpenChange(false);
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger className="mobile-menu-trigger" aria-label="Ouvrir le menu">
        <Menu aria-hidden="true" size={24} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content className="mm-dialog">
          <Dialog.Title className="sr-only">Navigation principale</Dialog.Title>
          <Dialog.Description className="sr-only">
            Accéder aux pages du site S.E.T.G.B MAROC.
          </Dialog.Description>
          <div className="mm-grid" aria-hidden="true" />
          <div className="mm-head">
            <img src={logo} alt={site.name} width="512" height="378" />
            <Dialog.Close className="mm-close" aria-label="Fermer le menu">
              <X aria-hidden="true" size={24} />
            </Dialog.Close>
          </div>
          <SiteSearch variant="menu" />
          <nav className="mm-nav" aria-label="Navigation mobile">
            {mainLinks.map((item, index) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={close}
                activeOptions={{ exact: item.to === "/" || item.to === "/expertises" }}
                style={{ animationDelay: `${0.05 + index * 0.04}s` }}
              >
                <span>{pad(index + 1)}</span>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mm-services">
            <p className="hm-fiche-label">Expertises</p>
            <div>
              {ordered.map((service) => (
                <Link
                  key={service.slug}
                  to="/expertises/$slug"
                  params={{ slug: service.slug }}
                  onClick={close}
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>
          <div className="mm-cta">
            <Link to="/devis" className="hm-btn hm-btn-primary" onClick={close}>
              <span>Demander un devis</span>
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <a className="hm-btn hm-btn-glass" href={telHref(site.phones[0]!)}>
              <Phone aria-hidden="true" size={17} />
              <span>{site.phones[0]}</span>
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  // Every page now opens on a dark hero (home hero or PageHero), so the header starts transparent.
  const overHero = true;

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      headerRef.current?.style.setProperty(
        "--scroll-progress",
        String(max > 0 ? Math.min(1, y / max) : 0),
      );
      setScrolled(y > 24);
      // Hide while reading down, show again as soon as the visitor scrolls up.
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 480);
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const headerClass = [
    "site-header",
    overHero ? "site-header-over-hero" : "site-header-solid",
    scrolled ? "site-header-scrolled" : "",
    hidden && !mobileOpen ? "site-header-hidden" : "",
  ].join(" ");

  return (
    <div className="site-shell">
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <header
        ref={headerRef}
        className={headerClass}
        // A keyboard user tabbing into the hidden header must see it.
        onFocus={() => setHidden(false)}
      >
        <div className="site-header-inner page-container">
          <Link to="/" className="brand-link" aria-label="S.E.T.G.B MAROC — Accueil">
            <img src={logo} alt="" width="512" height="378" />
          </Link>
          <nav className="desktop-nav" aria-label="Navigation principale">
            <Link to="/" className="nav-link">
              Accueil
            </Link>
            <Link to="/le-bureau" className="nav-link">
              Le Bureau
            </Link>
            <ExpertisesDropdown />
            {secondaryLinks.map((item) => (
              <Link key={item.to} to={item.to} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <SiteSearch />
            <a
              href={telHref(site.phones[0]!)}
              className="header-phone"
              aria-label={`Appeler le ${site.phones[0]}`}
            >
              <Phone aria-hidden="true" size={17} /> <span>{site.phones[0]}</span>
            </a>
            <Link to="/devis" className="button button-primary header-cta">
              Demander un devis
            </Link>
            <MobileMenu open={mobileOpen} onOpenChange={setMobileOpen} />
          </div>
        </div>
        <span className="header-progress" aria-hidden="true" />
      </header>

      <main id="contenu" tabIndex={-1} className={`site-main ${overHero ? "site-main-hero" : ""}`}>
        {children}
      </main>
      <Footer />
      {mobileOpen ? null : (
        <a
          className="whatsapp-float"
          href={whatsappUrl}
          aria-label="Contacter S.E.T.G.B MAROC sur WhatsApp"
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon size={28} />
        </a>
      )}
      <Chatbot hidden={mobileOpen} />
    </div>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
      <span className="eyebrow-mark" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
      {eyebrow ? <Eyebrow light={light}>{eyebrow}</Eyebrow> : null}
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

/** Visible breadcrumb: `trail` holds the intermediate links, `current` the page itself. */
export function Breadcrumb({
  trail = [],
  current,
}: {
  trail?: { to: "/expertises" | "/references"; label: string }[];
  current: string;
}) {
  return (
    <nav className="breadcrumb" aria-label="Fil d'Ariane">
      <ol>
        <li>
          <Link to="/">Accueil</Link>
          <ChevronRight aria-hidden="true" size={14} />
        </li>
        {trail.map((item) => (
          <li key={item.to}>
            <Link to={item.to}>{item.label}</Link>
            <ChevronRight aria-hidden="true" size={14} />
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  variant = "light",
  breadcrumb,
  aside,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  description: string;
  variant?: "light" | "navy";
  breadcrumb?: ReactNode;
  /** Visual shown next to the text on desktop. */
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className={`page-intro page-intro-${variant}`}>
      <div className={`page-container page-intro-inner ${aside ? "page-intro-split" : ""}`}>
        <div className="page-intro-text">
          {breadcrumb}
          {eyebrow ? <Eyebrow light={variant === "navy"}>{eyebrow}</Eyebrow> : null}
          <h1>{title}</h1>
          <p>{description}</p>
          {children}
        </div>
        {aside ? <div className="page-intro-aside">{aside}</div> : null}
      </div>
    </section>
  );
}

export function CTASection({
  title = "Un projet ? Parlons-en.",
  text = "Décrivez-nous votre besoin. Nous vous répondrons avec une première orientation claire.",
  label = "Demander un devis",
  service,
}: {
  title?: string;
  text?: string;
  label?: string;
  /** Preselects this expertise in the quote form. */
  service?: string;
}) {
  // The last word group after "?" or "." goes on its own line, in the accent colour.
  const split = title.match(/^(.*?[?.!])\s+(.+)$/);
  return (
    <section className="pg-cta" aria-labelledby="pg-cta-title">
      <div className="pg-cta-grid" aria-hidden="true" />
      <div className="hm-grain" aria-hidden="true" />
      <BlueprintMotif className="pg-cta-motif" />
      <div className="page-container pg-cta-inner">
        <p className="hm-kicker">
          <span className="hm-kicker-dot" aria-hidden="true" />
          Réponse sous 48h ouvrées
        </p>
        <h2 id="pg-cta-title" className="pg-cta-title">
          {split ? (
            <>
              {split[1]}
              <br />
              <em>{split[2]}</em>
            </>
          ) : (
            title
          )}
        </h2>
        <p className="pg-cta-text">{text}</p>
        <div className="hm-hero-actions">
          <Link
            to="/devis"
            search={service ? { service } : {}}
            className="hm-btn hm-btn-primary hm-btn-lg"
          >
            <span>{label}</span>
            <ArrowRight aria-hidden="true" size={19} />
          </Link>
          <a href={telHref(site.phones[0]!)} className="hm-btn hm-btn-glass hm-btn-lg">
            <Phone aria-hidden="true" size={18} />
            <span>Appeler le bureau</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/** Scrolls to the top through Lenis when it runs, so both scroll systems stay in step. */
function scrollToTop() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lenis = (window as unknown as { setgbLenis?: { scrollTo: (y: number) => void } })
    .setgbLenis;
  if (lenis && !reduced) lenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  document.getElementById("contenu")?.focus({ preventScroll: true });
}

function Footer() {
  const socials = Object.entries(site.socials);
  return (
    <footer className="site-footer ft">
      <div className="ft-grid" aria-hidden="true" />
      <div className="page-container ft-top">
        <div className="ft-pitch">
          <p className="hm-kicker">
            <span className="hm-kicker-dot" aria-hidden="true" />
            {site.tagline}
          </p>
          <p className="ft-pitch-title">
            Un projet à Fès
            <br />
            <em>ou ailleurs au Maroc ?</em>
          </p>
        </div>
        <div className="ft-pitch-actions">
          <Link to="/devis" className="hm-btn hm-btn-primary">
            <span>Demander un devis</span>
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
          <a href={`mailto:${site.email}`} className="hm-btn hm-btn-glass">
            <Mail aria-hidden="true" size={17} />
            <span>{site.email}</span>
          </a>
        </div>
      </div>

      <div className="page-container footer-main">
        <div className="footer-brand-col">
          <Link to="/" aria-label="S.E.T.G.B MAROC — Accueil">
            <img
              className="footer-logo"
              src={logo}
              alt=""
              width="512"
              height="378"
              loading="lazy"
            />
          </Link>
          <p>Bureau d'études techniques pluridisciplinaire à Fès.</p>
          {socials.length ? (
            <ul className="footer-socials">
              {socials.map(([label, url]) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="footer-column">
          <h2>Expertises</h2>
          {ordered.map((service) => (
            <Link key={service.slug} to="/expertises/$slug" params={{ slug: service.slug }}>
              {service.title}
            </Link>
          ))}
        </div>
        <div className="footer-column">
          <h2>Le bureau</h2>
          <Link to="/le-bureau">Notre approche</Link>
          <Link to="/domaines">Domaines d'intervention</Link>
          <Link to="/references">Références</Link>
          <Link to="/recrutement">Recrutement</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-column footer-contact">
          <h2>Nous trouver</h2>
          <a href={mapUrl} target="_blank" rel="noreferrer">
            <MapPin aria-hidden="true" size={15} /> {site.address}
          </a>
          {site.phones.map((phone) => (
            <a key={phone} href={telHref(phone)}>
              <Phone aria-hidden="true" size={15} /> {phone}
            </a>
          ))}
          <div className="footer-hours">
            <strong>Horaires</strong>
            {site.hours.map((item) => (
              <p key={item.days}>
                {item.days}
                <span>{item.hours}</span>
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Giant outlined wordmark, filled from left to right on hover. */}
      <div className="page-container ft-wordmark-wrap" aria-hidden="true">
        <p className="ft-wordmark" data-text="S.E.T.G.B">
          S.E.T.G.B
        </p>
      </div>

      <div className="page-container footer-bottom">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span className="ft-coords">
          {geo.latitude.toFixed(4)}° N · {Math.abs(geo.longitude).toFixed(4)}° O
        </span>
        <div>
          <Link to="/mentions-legales">Mentions légales</Link>
          <Link to="/politique-de-confidentialite">Confidentialité</Link>
          <button type="button" className="ft-top-btn" onClick={scrollToTop}>
            Haut de page <ArrowUp aria-hidden="true" size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
