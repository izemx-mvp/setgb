import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Phone } from "lucide-react";
import { ReferenceTile } from "@/components/premium-cards";
import { Icon } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { NotFoundPage } from "@/components/not-found-page";
import { BigTitle, PageHero, SectionLabel } from "@/components/page-hero";
import { Breadcrumb, CTASection } from "@/components/site-layout";
import { site, telHref } from "@/config/site";
import { references } from "@/data/references";
import { findService, serviceFamilies, services } from "@/data/services";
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

// Display order (families first), shared with the home page and the expertises index.
const ordered = serviceFamilies.flatMap((family) =>
  services.filter((service) => service.family === family.id),
);
const pad = (value: number) => String(value).padStart(2, "0");

function relatedReferences(slug: string) {
  const matching = references.filter((reference) =>
    reference.missions.some((mission) => mission.service === slug),
  );
  const pool = matching.length ? matching : references;
  return [...pool].sort((a, b) => b.year - a.year).slice(0, 3);
}

function ExpertisePage() {
  const { service } = Route.useLoaderData();
  const index = ordered.indexOf(service);
  const previous = ordered[(index - 1 + ordered.length) % ordered.length]!;
  const next = ordered[(index + 1) % ordered.length]!;
  const family = serviceFamilies.find((item) => item.id === service.family);
  // Same family first, then the others, so the suggestions stay relevant.
  const others = ordered
    .filter((item) => item.slug !== service.slug)
    .sort((a, b) => Number(b.family === service.family) - Number(a.family === service.family))
    .slice(0, 4);

  return (
    <div className="pg-page">
      <PageHero
        size="lg"
        code={pad(index + 1)}
        label={`Fiche expertise · ${pad(index + 1)} / ${pad(ordered.length)}`}
        breadcrumb={
          <Breadcrumb
            trail={[{ to: "/expertises", label: "Expertises" }]}
            current={service.title}
          />
        }
        kicker={family?.title}
        title={service.title}
        lead={service.intro}
        image={service.image}
        meta={[
          `Mission ${pad(index + 1)} / ${pad(ordered.length)}`,
          `${service.deliverables.length} livrables`,
          `${service.steps.length} étapes`,
        ]}
        actions={
          <>
            <Link
              to="/devis"
              search={{ service: service.slug }}
              className="hm-btn hm-btn-primary"
            >
              <span>Demander un devis</span>
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <a href={telHref(site.phones[0]!)} className="hm-btn hm-btn-glass">
              <Phone aria-hidden="true" size={17} />
              <span>{site.phones[0]}</span>
            </a>
          </>
        }
      />

      {/* 01 — What we do */}
      <section className="hm-section">
        <div className="page-container pg-split">
          <Reveal className="pg-sticky">
            <SectionLabel number="01">La mission</SectionLabel>
            <BigTitle title="Ce que nous" accent="faisons pour vous." />
            <p className="hm-head-text pg-mt">{service.short}</p>
          </Reveal>
          <Stagger as="ol" className="pg-rows">
            {service.actions.map((action, actionIndex) => (
              <StaggerItem as="li" key={action} className="pg-row pg-row-simple">
                <span className="pg-row-num">{pad(actionIndex + 1)}</span>
                <p className="pg-row-text">{action}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 02 — Deliverables and method */}
      <section className="hm-section pg-section-navy">
        <div className="pg-navy-grid" aria-hidden="true" />
        <div className="page-container">
          <Reveal className="hm-head">
            <SectionLabel number="02" light>
              Livrables et démarche
            </SectionLabel>
            <BigTitle light title="Ce que vous recevez," accent="et comment." />
          </Reveal>
          <div className="pg-split pg-split-even">
            <Reveal className="pg-glass-card">
              <p className="hm-fiche-label">Livrables</p>
              <ul className="pg-deliverables">
                {service.deliverables.map((deliverable) => (
                  <li key={deliverable}>
                    <span aria-hidden="true">
                      <Check size={16} />
                    </span>
                    {deliverable}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="hm-fiche-label">Démarche</p>
              <ol className="pg-timeline">
                {service.steps.map((step, stepIndex) => (
                  <li key={step}>
                    <span className="pg-timeline-dot" aria-hidden="true">
                      {stepIndex + 1}
                    </span>
                    <h3>{step}</h3>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 — Related references */}
      <section className="hm-section">
        <div className="page-container">
          <Reveal className="hm-head">
            <SectionLabel number="03">Références associées</SectionLabel>
            <div className="hm-head-row">
              <BigTitle title="Des projets" accent="où nous l'avons menée." />
              <Link to="/references" className="hm-link">
                Toutes les références <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </div>
          </Reveal>
          <Stagger className="pg-ref-grid">
            {relatedReferences(service.slug).map((reference) => (
              <StaggerItem key={reference.slug}>
                <ReferenceTile reference={reference} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 04 — Other expertises */}
      <section className="hm-section pg-section-tint">
        <div className="page-container">
          <Reveal className="hm-head">
            <SectionLabel number="04">Autres expertises</SectionLabel>
            <BigTitle title="Elles complètent" accent="souvent cette mission." />
          </Reveal>
          <ul className="pg-index">
            {others.map((item) => (
              <li key={item.slug}>
                <Link to="/expertises/$slug" params={{ slug: item.slug }} className="hm-index-row">
                  <span className="hm-index-num">{pad(ordered.indexOf(item) + 1)}</span>
                  <span className="hm-index-icon" aria-hidden="true">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <span className="hm-index-title">{item.title}</span>
                  <span className="hm-index-short">{item.short}</span>
                  <span className="hm-index-arrow" aria-hidden="true">
                    <ArrowUpRight size={20} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <nav className="pg-pager" aria-label="Expertise précédente et suivante">
            <Link to="/expertises/$slug" params={{ slug: previous.slug }} className="pg-pager-link">
              <span className="pg-pager-dir">
                <ArrowLeft aria-hidden="true" size={16} /> Précédente
              </span>
              <strong>{previous.title}</strong>
            </Link>
            <Link
              to="/expertises/$slug"
              params={{ slug: next.slug }}
              className="pg-pager-link pg-pager-next"
            >
              <span className="pg-pager-dir">
                Suivante <ArrowRight aria-hidden="true" size={16} />
              </span>
              <strong>{next.title}</strong>
            </Link>
          </nav>
        </div>
      </section>

      <CTASection
        title="Cette expertise vous concerne ? Parlons-en."
        text="Donnez-nous quelques repères sur votre projet. La mission sera déjà sélectionnée dans le formulaire."
        label="Demander un devis pour ce service"
        service={service.slug}
      />
    </div>
  );
}
