import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";
import logo from "@/assets/setgb-logo.png";
import { Chatbot } from "@/components/chatbot";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { site, telHref, whatsappUrl } from "@/config/site";
import { services } from "@/data/services";

const secondaryLinks = [
  { to: "/domaines", label: "Domaines" },
  { to: "/references", label: "Références" },
  { to: "/recrutement", label: "Recrutement" },
  { to: "/contact", label: "Contact" },
] as const;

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
      <div className="nav-dropdown-panel">
        {services.map((service) => (
          <Link
            key={service.slug}
            to="/expertises/$slug"
            params={{ slug: service.slug }}
            className="nav-dropdown-link"
          >
            {service.title}
            <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        ))}
        <Link to="/expertises" className="nav-dropdown-all" activeOptions={{ exact: true }}>
          Toutes nos expertises <ArrowRight aria-hidden="true" size={15} />
        </Link>
      </div>
    </div>
  );
}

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
        <Dialog.Content className="mobile-menu-dialog">
          <Dialog.Title className="sr-only">Navigation principale</Dialog.Title>
          <Dialog.Description className="sr-only">
            Accéder aux pages du site S.E.T.G.B MAROC.
          </Dialog.Description>
          <div className="mobile-menu-head">
            <img src={logo} alt={site.name} width="512" height="378" />
            <Dialog.Close className="mobile-close" aria-label="Fermer le menu">
              <X aria-hidden="true" size={24} />
            </Dialog.Close>
          </div>
          <nav className="mobile-nav" aria-label="Navigation mobile">
            <Link to="/" onClick={close}>
              Accueil
            </Link>
            <Link to="/le-bureau" onClick={close}>
              Le Bureau
            </Link>
            <Link to="/expertises" onClick={close} activeOptions={{ exact: true }}>
              Expertises
            </Link>
            <div className="mobile-service-list">
              {services.map((service) => (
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
            {secondaryLinks.map((item) => (
              <Link key={item.to} to={item.to} onClick={close}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mobile-menu-cta">
            <Link to="/devis" className="button button-primary" onClick={close}>
              Demander un devis <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <a className="button button-outline" href={telHref(site.phones[0]!)}>
              <Phone aria-hidden="true" size={17} /> Appeler le bureau
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  // Only the home hero is dark behind the header; every other page starts on a light background.
  const overHero = useRouterState({ select: (state) => state.location.pathname === "/" });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerClass = [
    "site-header",
    overHero ? "site-header-over-hero" : "site-header-solid",
    scrolled ? "site-header-scrolled" : "",
  ].join(" ");

  return (
    <div className="site-shell">
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <header className={headerClass}>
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
  return (
    <section className="cta-band">
      <div className="page-container cta-band-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link to="/devis" search={service ? { service } : {}} className="button button-white">
          {label} <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </div>
    </section>
  );
}

function Footer() {
  const socials = Object.entries(site.socials);
  return (
    <footer className="site-footer">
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
          <Link to="/devis" className="footer-cta-link">
            Parlons de votre projet <ArrowRight aria-hidden="true" size={16} />
          </Link>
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
          {services.map((service) => (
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
          <p>{site.address}</p>
          {site.phones.map((phone) => (
            <a key={phone} href={telHref(phone)}>
              <Phone aria-hidden="true" size={15} /> {phone}
            </a>
          ))}
          <a href={`mailto:${site.email}`}>
            <Mail aria-hidden="true" size={15} /> {site.email}
          </a>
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
      <div className="page-container footer-bottom">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span className="footer-location">{site.tagline}</span>
        <div>
          <Link to="/mentions-legales">Mentions légales</Link>
          <Link to="/politique-de-confidentialite">Confidentialité</Link>
        </div>
      </div>
    </footer>
  );
}
