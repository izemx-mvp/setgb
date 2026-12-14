import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import logo from "@/assets/setgb-logo.png.asset.json";
import { site } from "@/config/site";
import { services } from "@/data/services";

const mainLinks = [
  { to: "/le-bureau", label: "Le Bureau" },
  { to: "/domaines", label: "Domaines" },
  { to: "/references", label: "Références" },
  { to: "/recrutement", label: "Recrutement" },
  { to: "/contact", label: "Contact" },
] as const;

function WhatsAppButton() {
  const number = site.whatsapp.replace(/\D/g, "");
  return (
    <a
      className="whatsapp-float"
      href={`https://wa.me/${number}?text=${encodeURIComponent("Bonjour, je souhaite échanger au sujet d'un projet.")}`}
      aria-label="Contacter S.E.T.G.B MAROC sur WhatsApp"
      target="_blank"
      rel="noreferrer"
    >
      <MessageCircle aria-hidden="true" size={23} />
    </a>
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <div className="site-shell">
      <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}>
        <div className="site-header-inner page-container">
          <Link to="/" className="brand-link" aria-label="S.E.T.G.B MAROC — Accueil" onClick={closeMenu}>
            <img src={logo.url} alt={site.name} width="512" height="378" fetchPriority="high" />
          </Link>
          <nav className="desktop-nav" aria-label="Navigation principale">
            <Link to="/" className="nav-link">Accueil</Link>
            {mainLinks.slice(0, 1).map((item) => <Link key={item.to} to={item.to} className="nav-link">{item.label}</Link>)}
            <div className="nav-dropdown">
              <Link to="/expertises" className="nav-link nav-expertise-link">Expertises <ArrowDownRight aria-hidden="true" size={14} /></Link>
              <div className="nav-dropdown-panel">
                {services.slice(0, 6).map((service) => (
                  <Link key={service.slug} to="/expertises/$slug" params={{ slug: service.slug }} className="nav-dropdown-link">
                    {service.title}<ArrowUpRight aria-hidden="true" size={13} />
                  </Link>
                ))}
                <Link to="/expertises" className="nav-dropdown-all">Toutes nos expertises <ArrowRight aria-hidden="true" size={14} /></Link>
              </div>
            </div>
            {mainLinks.slice(1).map((item) => <Link key={item.to} to={item.to} className="nav-link">{item.label}</Link>)}
          </nav>
          <div className="header-actions">
            <a href={`tel:${site.phones[0].replaceAll(" ", "")}`} className="header-phone" aria-label={`Appeler ${site.phones[0]}`}>
              <Phone aria-hidden="true" size={15} /> <span>{site.phones[0]}</span>
            </a>
            <Link to="/devis" className="button button-primary header-cta">Demander un devis <ArrowRight aria-hidden="true" size={15} /></Link>
            <button type="button" className="mobile-menu-trigger" aria-label="Ouvrir le menu" onClick={() => setMobileOpen(true)}>
              <Menu aria-hidden="true" size={22} />
            </button>
          </div>
        </div>
      </header>

      <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
        <DialogContent className="mobile-menu-dialog">
          <div className="mobile-menu-head">
            <img src={logo.url} alt={site.name} width="512" height="378" />
            <button type="button" className="mobile-close" aria-label="Fermer le menu" onClick={closeMenu}><X size={21} /></button>
          </div>
          <DialogTitle className="sr-only">Navigation principale</DialogTitle>
          <DialogDescription className="sr-only">Accéder aux pages du site S.E.T.G.B MAROC.</DialogDescription>
          <nav className="mobile-nav" aria-label="Navigation mobile">
            <Link to="/" onClick={closeMenu}>Accueil</Link>
            <Link to="/le-bureau" onClick={closeMenu}>Le Bureau</Link>
            <Link to="/expertises" onClick={closeMenu}>Expertises <ArrowRight size={17} /></Link>
            <div className="mobile-service-list">
              {services.slice(0, 5).map((service) => <Link key={service.slug} to="/expertises/$slug" params={{ slug: service.slug }} onClick={closeMenu}>{service.title}</Link>)}
            </div>
            <Link to="/domaines" onClick={closeMenu}>Domaines</Link>
            <Link to="/references" onClick={closeMenu}>Références</Link>
            <Link to="/recrutement" onClick={closeMenu}>Recrutement</Link>
            <Link to="/contact" onClick={closeMenu}>Contact</Link>
          </nav>
          <a className="button button-primary mobile-menu-cta" href={`tel:${site.phones[0].replaceAll(" ", "")}`}><Phone size={16} /> Appeler le bureau</a>
        </DialogContent>
      </Dialog>

      <main className="site-main">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <div className={`eyebrow ${light ? "eyebrow-light" : ""}`}><span className="eyebrow-mark" />{children}</div>;
}

export function SectionHeading({ eyebrow, title, text, light = false }: { eyebrow: string; title: React.ReactNode; text?: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

export function PageIntro({ eyebrow, title, description, variant = "light" }: { eyebrow: string; title: React.ReactNode; description: string; variant?: "light" | "navy" }) {
  return (
    <section className={`page-intro page-intro-${variant}`}>
      <div className="page-container page-intro-inner">
        <Eyebrow light={variant === "navy"}>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

export function CTASection({ title = "Un projet ? Parlons-en.", text = "Décrivez-nous votre besoin. Nous vous répondrons avec une première orientation claire." }: { title?: string; text?: string }) {
  return (
    <section className="cta-band">
      <div className="page-container cta-band-inner">
        <div><Eyebrow light>À vos côtés, dès la première idée</Eyebrow><h2>{title}</h2><p>{text}</p></div>
        <Link to="/devis" className="button button-white">Demander un devis <ArrowRight size={17} /></Link>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-main">
        <div className="footer-brand-col">
          <Link to="/" aria-label="S.E.T.G.B MAROC — Accueil"><img className="footer-logo" src={logo.url} alt={site.name} width="512" height="378" loading="lazy" /></Link>
          <p>{site.tagline}<br />Bureau d'études techniques pluridisciplinaire à Fès.</p>
          <Link to="/devis" className="footer-cta-link">Parlons de votre projet <ArrowRight size={15} /></Link>
        </div>
        <div className="footer-column"><h2>Expertises</h2>{services.slice(0, 5).map((service) => <Link key={service.slug} to="/expertises/$slug" params={{ slug: service.slug }}>{service.title}</Link>)}<Link to="/expertises" className="footer-all-link">Toutes les expertises <ArrowRight size={13} /></Link></div>
        <div className="footer-column"><h2>Le bureau</h2><Link to="/le-bureau">Notre approche</Link><Link to="/domaines">Domaines d'intervention</Link><Link to="/references">Références</Link><Link to="/recrutement">Recrutement</Link><Link to="/contact">Contact</Link></div>
        <div className="footer-column footer-contact"><h2>Nous trouver</h2><p>{site.address}</p><a href={`tel:${site.phones[0].replaceAll(" ", "")}`}>{site.phones[0]}</a><a href={`tel:${site.phones[1].replaceAll(" ", "")}`}>{site.phones[1]}</a><a href={`mailto:${site.email}`}>{site.email}</a><div className="footer-hours"><strong>Horaires</strong>{site.hours.map((item) => <p key={item.days}>{item.days}<span>{item.hours}</span></p>)}</div></div>
      </div>
      <div className="page-container footer-bottom"><span>© {new Date().getFullYear()} S.E.T.G.B MAROC · {site.tagline}</span><div><Link to="/mentions-legales">Mentions légales</Link><Link to="/politique-de-confidentialite">Confidentialité</Link></div><span className="footer-location">Fès · Maroc</span></div>
    </footer>
  );
}
