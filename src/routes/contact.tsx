import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { HoursList, MapFrame } from "@/components/contact-details";
import { ContactForm } from "@/components/forms";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { BigTitle, PageHero, SectionLabel } from "@/components/page-hero";
import { Breadcrumb } from "@/components/site-layout";
import { mapUrl, site, telHref, whatsappUrl } from "@/config/site";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    buildSeo({
      title: "Contact : bureau d'études à Fès | S.E.T.G.B MAROC",
      description:
        "Contactez S.E.T.G.B MAROC au 42, Avenue Hassan II à Fès : adresse, téléphones, e-mail, horaires, plan d'accès et formulaire.",
      path: "/contact",
      structuredData: [breadcrumbData([{ name: "Contact", path: "/contact" }])],
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="pg-page">
      <PageHero
        code="F"
        label="Contact · Ville Nouvelle, Fès"
        breadcrumb={<Breadcrumb current="Contact" />}
        kicker="Lundi – samedi"
        title={["Parlons de", "votre projet."]}
        lead="Par téléphone, par e-mail ou dans nos bureaux de la Ville Nouvelle, à Fès."
        actions={
          <>
            <a href={telHref(site.phones[0]!)} className="hm-btn hm-btn-primary">
              <Phone aria-hidden="true" size={17} />
              <span>{site.phones[0]}</span>
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="hm-btn hm-btn-glass">
              <span>Écrire sur WhatsApp</span>
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </>
        }
      />

      {/* 01 — Details */}
      <section className="hm-section pg-contact-top">
        <div className="page-container">
          <h2 className="sr-only">Coordonnées</h2>
          <Stagger as="ul" className="pg-contact-cards">
            <StaggerItem as="li" className="pg-contact-card">
              <span className="pg-contact-icon" aria-hidden="true">
                <MapPin size={22} />
              </span>
              <h3>Adresse</h3>
              <p>{site.address}</p>
              <a href={mapUrl} target="_blank" rel="noreferrer" className="hm-link">
                Itinéraire <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </StaggerItem>
            <StaggerItem as="li" className="pg-contact-card">
              <span className="pg-contact-icon" aria-hidden="true">
                <Phone size={22} />
              </span>
              <h3>Téléphones</h3>
              {site.phones.map((phone) => (
                <a key={phone} href={telHref(phone)} className="pg-contact-value">
                  {phone}
                </a>
              ))}
            </StaggerItem>
            <StaggerItem as="li" className="pg-contact-card">
              <span className="pg-contact-icon" aria-hidden="true">
                <Mail size={22} />
              </span>
              <h3>E-mail</h3>
              <a href={`mailto:${site.email}`} className="pg-contact-value">
                {site.email}
              </a>
            </StaggerItem>
            <StaggerItem as="li" className="pg-contact-card pg-contact-card-dark">
              <span className="pg-contact-icon" aria-hidden="true">
                <Clock size={22} />
              </span>
              <h3>Horaires</h3>
              <HoursList />
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* 02 — Form and map */}
      <section className="hm-section pg-section-tint">
        <div className="page-container">
          <Reveal className="hm-head">
            <SectionLabel number="01">Écrivez-nous</SectionLabel>
            <BigTitle title="Une question," accent="un projet ?" />
          </Reveal>
          <div className="pg-form-layout">
            <Reveal className="pg-form-wrap">
              <ContactForm />
            </Reveal>
            <div className="pg-contact-side">
              <Reveal className="pg-map-frame">
                <MapFrame />
                <a href={mapUrl} target="_blank" rel="noreferrer" className="pg-map-badge">
                  <MapPin aria-hidden="true" size={15} /> Voir la fiche Google
                </a>
              </Reveal>
              <Reveal className="hm-fiche-card pg-side-card pg-side-compact">
                <div className="hm-fiche-grid" />
                <p className="hm-fiche-ref">Projet à chiffrer</p>
                <h2 className="pg-side-title">Vous avez un projet à chiffrer ?</h2>
                <p className="pg-side-text">
                  Le formulaire de devis nous donne les repères utiles pour vous répondre.
                </p>
                <Link to="/devis" className="hm-btn hm-btn-primary">
                  <span>Demander un devis</span>
                  <ArrowRight aria-hidden="true" size={18} />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
