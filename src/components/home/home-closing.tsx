import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import { ContactDetails, MapFrame } from "@/components/contact-details";
import { Reveal } from "@/components/motion";
import { hasImage } from "@/components/site-image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { site, telHref } from "@/config/site";
import { faq } from "@/data/faq";
import { services } from "@/data/services";

const ctaImage = services.find((service) => service.slug === "ordonnancement")?.image ?? "";

export function HomeFaq() {
  return (
    <section className="hm-section hm-faq" aria-labelledby="hm-faq-title">
      <div className="page-container hm-faq-layout">
        <Reveal className="hm-faq-aside">
          <div className="hm-section-label">
            <span>06</span> Questions fréquentes
          </div>
          <h2 id="hm-faq-title" className="hm-title">
            Avant de nous
            <br />
            <em>confier votre projet.</em>
          </h2>
          <p className="hm-head-text">
            Une autre question ? Appelez le bureau ou utilisez l'assistant en bas de l'écran.
          </p>
          <a href={telHref(site.phones[0])} className="hm-btn hm-btn-outline">
            <Phone aria-hidden="true" size={17} />
            <span>{site.phones[0]}</span>
          </a>
        </Reveal>
        <Reveal>
          <Accordion type="single" collapsible className="hm-accordion">
            {faq.map((item, index) => (
              <AccordionItem key={item.question} value={item.question}>
                <AccordionTrigger>
                  <span className="hm-faq-num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="hm-faq-q">{item.question}</span>
                </AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

export function HomeContact() {
  return (
    <section className="hm-section hm-contact" aria-labelledby="hm-contact-title">
      <div className="page-container">
        <Reveal className="hm-head">
          <div className="hm-section-label">
            <span>07</span> Nous trouver
          </div>
          <h2 id="hm-contact-title" className="hm-title">
            Un bureau en
            <br />
            <em>Ville Nouvelle de Fès.</em>
          </h2>
        </Reveal>
        <div className="hm-contact-grid">
          <Reveal className="hm-contact-card">
            <ContactDetails />
          </Reveal>
          <Reveal className="hm-contact-map" delay={0.1}>
            <MapFrame />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function HomeCta() {
  return (
    <section className="hm-cta" aria-labelledby="hm-cta-title">
      {hasImage(ctaImage) ? (
        <img className="hm-cta-photo" src={ctaImage} alt="" loading="lazy" width={1200} height={900} />
      ) : null}
      <div className="hm-cta-shade" aria-hidden="true" />
      <div className="hm-grain" aria-hidden="true" />
      <div className="page-container hm-cta-inner">
        <Reveal>
          <p className="hm-kicker">
            <span className="hm-kicker-dot" aria-hidden="true" />
            Réponse sous 48h ouvrées
          </p>
          <h2 id="hm-cta-title" className="hm-cta-title">
            Un projet ?<br />
            <em>Parlons-en.</em>
          </h2>
          <div className="hm-hero-actions">
            <Link to="/devis" className="hm-btn hm-btn-primary hm-btn-lg">
              <span>Demander un devis</span>
              <ArrowRight aria-hidden="true" size={19} />
            </Link>
            <a href={telHref(site.phones[0])} className="hm-btn hm-btn-glass hm-btn-lg">
              <Phone aria-hidden="true" size={18} />
              <span>Appeler le bureau</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
