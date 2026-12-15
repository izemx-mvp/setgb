import { createFileRoute, notFound } from "@tanstack/react-router";
import { Check, FileCheck2 } from "lucide-react";
import { ReferenceCard, ServiceCard } from "@/components/cards";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { NotFoundPage } from "@/components/not-found-page";
import { SiteImage } from "@/components/site-image";
import { Breadcrumb, CTASection, PageIntro, SectionHeading } from "@/components/site-layout";
import { site } from "@/config/site";
import { references } from "@/data/references";
import { findService, services } from "@/data/services";
import { absoluteUrl, breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/expertises/$slug")({
  loader: ({ params }) => {
    const service = findService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { service } = loaderData;
    const path = `/expertises/${service.slug}`;
    return buildSeo({
      title: `${service.title} à Fès et au Maroc | S.E.T.G.B MAROC`,
      description: `${service.short} Bureau d'études techniques à Fès, interventions dans tout le Maroc.`,
      path,
      structuredData: [
        {
          "@type": "Service",
          name: service.title,
          description: service.intro,
          url: absoluteUrl(path),
          provider: { "@id": `${site.siteUrl}/#organisation` },
          areaServed: { "@type": "Country", name: "Maroc" },
        },
        breadcrumbData([
          { name: "Expertises", path: "/expertises" },
          { name: service.title, path },
        ]),
      ],
    });
  },
  notFoundComponent: NotFoundPage,
  component: ExpertisePage,
});

function relatedReferences(slug: string) {
  const matching = references.filter((reference) =>
    reference.missions.some((mission) => mission.service === slug),
  );
  const pool = matching.length ? matching : references;
  return [...pool].sort((a, b) => b.year - a.year).slice(0, 3);
}

function ExpertisePage() {
  const { service } = Route.useLoaderData();
  // Same family first, then the others, so the suggestions stay relevant.
  const others = services
    .filter((item) => item.slug !== service.slug)
    .sort((a, b) => Number(b.family === service.family) - Number(a.family === service.family))
    .slice(0, 3);

  return (
    <>
      <PageIntro
        breadcrumb={
          <Breadcrumb
            trail={[{ to: "/expertises", label: "Expertises" }]}
            current={service.title}
          />
        }
        title={service.title}
        description={service.intro}
        aside={<SiteImage src={service.image} alt={service.title} icon={service.icon} priority />}
      />

      <section className="section">
        <div className="page-container detail-layout">
          <Reveal>
            <h2>Ce que nous faisons</h2>
            <ul className="check-list">
              {service.actions.map((action) => (
                <li key={action}>
                  <Check aria-hidden="true" size={19} /> {action}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="deliverables">
            <h2>Livrables</h2>
            <ul className="chip-list">
              {service.deliverables.map((deliverable) => (
                <li key={deliverable} className="chip">
                  <FileCheck2 aria-hidden="true" size={16} /> {deliverable}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section-navy">
        <div className="page-container">
          <Reveal>
            <SectionHeading light title="Notre démarche" />
          </Reveal>
          <Stagger as="ol" className="numbered-steps">
            {service.steps.map((step, index) => (
              <StaggerItem as="li" key={step}>
                <span aria-hidden="true">{index + 1}</span>
                <h3>{step}</h3>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="page-container">
          <Reveal>
            <SectionHeading title="Références associées" />
          </Reveal>
          <Stagger className="grid-3">
            {relatedReferences(service.slug).map((reference) => (
              <StaggerItem key={reference.slug}>
                <ReferenceCard reference={reference} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section-tint">
        <div className="page-container">
          <Reveal>
            <SectionHeading title="Autres expertises" />
          </Reveal>
          <Stagger className="grid-3">
            {others.map((item) => (
              <StaggerItem key={item.slug}>
                <ServiceCard service={item} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTASection
        title="Cette expertise correspond à votre besoin ?"
        text="Donnez-nous quelques repères sur votre projet. La mission sera déjà sélectionnée dans le formulaire."
        label="Demander un devis pour ce service"
        service={service.slug}
      />
    </>
  );
}
