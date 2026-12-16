import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, Phone, ShieldCheck } from "lucide-react";
import { z } from "zod";
import { HoursList } from "@/components/contact-details";
import { QuoteForm } from "@/components/forms";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { Breadcrumb } from "@/components/site-layout";
import { site, telHref } from "@/config/site";
import { findService } from "@/data/services";
import { breadcrumbData, buildSeo } from "@/lib/seo";

const searchSchema = z.object({ service: z.string().optional().catch(undefined) });

export const Route = createFileRoute("/devis")({
  validateSearch: (search: Record<string, unknown>): { service?: string } => {
    const { service } = searchSchema.parse(search);
    return service ? { service } : {};
  },
  head: () =>
    buildSeo({
      title: "Demander un devis d'étude technique | S.E.T.G.B MAROC",
      description:
        "Décrivez votre projet en trois étapes et recevez une réponse de notre bureau d'études à Fès, en général sous 48h ouvrées.",
      path: "/devis",
      structuredData: [breadcrumbData([{ name: "Devis", path: "/devis" }])],
    }),
  component: DevisPage,
});

const steps = ["Votre projet", "Vos coordonnées", "Votre besoin"];

function DevisPage() {
  const { service } = Route.useSearch();
  const selected = service ? findService(service) : undefined;

  return (
    <div className="pg-page">
      <PageHero
        code="E"
        label="Demande de devis · 3 étapes"
        breadcrumb={<Breadcrumb current="Devis" />}
        kicker="Réponse sous 48h ouvrées"
        title={["Demander", "un devis."]}
        lead={
          selected
            ? `Mission présélectionnée : ${selected.title}. Trois étapes suffisent pour nous présenter votre projet.`
            : "Trois étapes suffisent pour nous présenter votre projet. Vous pouvez joindre un plan ou un descriptif."
        }
        aside={
          <ol className="pg-hero-steps">
            {steps.map((step, index) => (
              <li key={step}>
                <span>0{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        }
      />

      <section className="hm-section pg-form-section">
        <div className="page-container pg-form-layout">
          <Reveal className="pg-form-wrap">
            <QuoteForm key={service ?? "none"} selectedService={service} />
          </Reveal>
          <aside className="pg-sticky">
            <div className="hm-fiche-card pg-side-card">
              <div className="hm-fiche-grid" />
              <span className="hm-fiche-corner hm-fiche-corner-tl" />
              <span className="hm-fiche-corner hm-fiche-corner-br" />
              <p className="hm-fiche-ref">Contact direct</p>
              <h2 className="pg-side-title">Réponse sous 48h ouvrées</h2>
              <ul className="pg-side-links">
                {site.phones.map((phone) => (
                  <li key={phone}>
                    <a href={telHref(phone)}>
                      <Phone aria-hidden="true" size={17} /> {phone}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${site.email}`}>
                    <Mail aria-hidden="true" size={17} /> {site.email}
                  </a>
                </li>
              </ul>
              <div className="pg-side-block">
                <p className="hm-fiche-label">
                  <Clock aria-hidden="true" size={13} /> Horaires
                </p>
                <HoursList />
              </div>
              <p className="pg-side-note">
                <ShieldCheck aria-hidden="true" size={16} />
                Vos informations servent uniquement à répondre à votre demande (loi 09-08).
              </p>
              <a className="hm-btn hm-btn-glass pg-side-btn" href={telHref(site.phones[0]!)}>
                <Phone aria-hidden="true" size={17} />
                <span>Préférez l'appel ?</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
