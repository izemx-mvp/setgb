import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { NotFoundPage } from "@/components/not-found-page";
import { BigTitle, PageHero, SectionLabel } from "@/components/page-hero";
import { ReferenceTile } from "@/components/premium-cards";
import { SiteImage } from "@/components/site-image";
import { Breadcrumb, CTASection } from "@/components/site-layout";
import { missionLabel, references } from "@/data/references";
import { findService } from "@/data/services";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/references/$slug")({
  loader: ({ params }) => {
    const index = references.findIndex((reference) => reference.slug === params.slug);
    const reference = references[index];
    if (!reference) throw notFound();
    const count = references.length;
    return {
      reference,
      index,
      previous: references[(index - 1 + count) % count]!,
      next: references[(index + 1) % count]!,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { reference } = loaderData;
    const path = `/references/${reference.slug}`;
    return buildSeo({
      title: `${reference.title}, ${reference.city} | S.E.T.G.B MAROC`,
      description: `${reference.summary} Mission : ${missionLabel(reference)}, ${reference.city}, ${reference.year}.`,
      path,
      structuredData: [
        breadcrumbData([
          { name: "Références", path: "/references" },
          { name: reference.title, path },
        ]),
      ],
    });
  },
  notFoundComponent: NotFoundPage,
  component: ReferencePage,
});

const pad = (value: number) => String(value).padStart(2, "0");

function ReferencePage() {
  const { reference, index, previous, next } = Route.useLoaderData();
  const similar = references
    .filter((item) => item.slug !== reference.slug)
    .sort(
      (a, b) =>
        Number(b.category === reference.category) - Number(a.category === reference.category),
    )
    .slice(0, 2);

  return (
    <div className="pg-page">
      <PageHero
        size="lg"
        code={pad(index + 1)}
        label={`Référence · ${pad(index + 1)} / ${pad(references.length)}`}
        breadcrumb={
          <Breadcrumb
            trail={[{ to: "/references", label: "Références" }]}
            current={reference.title}
          />
        }
        kicker={reference.category}
        title={reference.title}
        lead={reference.summary}
        image={reference.image}
        meta={[
          <>
            <MapPin aria-hidden="true" size={14} /> {reference.city}
          </>,
          String(reference.year),
          reference.clientType,
        ]}
      />

      {/* 01 — Project */}
      <section className="hm-section">
        <div className="page-container pg-split pg-split-wide">
          <div>
            <Reveal>
              <SectionLabel number="01">Le projet</SectionLabel>
              <p className="pg-statement pg-statement-sm">{reference.detail}</p>
            </Reveal>

            <Reveal className="pg-photo-frame pg-photo-frame-wide">
              <SiteImage
                src={reference.image}
                alt={`${reference.title}, ${reference.city}`}
                icon={reference.category}
                width={1600}
                height={1200}
              />
              <span className="pg-photo-caption">
                {reference.city} · {reference.year}
              </span>
            </Reveal>

            <Reveal className="pg-missions">
              <p className="hm-fiche-label pg-label-dark">Missions réalisées</p>
              <ul>
                {reference.missions.map((mission) => (
                  <li key={mission.label}>
                    <Link
                      to="/expertises/$slug"
                      params={{ slug: mission.service }}
                      className="pg-mission-link"
                    >
                      <span>
                        <strong>{mission.label}</strong>
                        <small>{findService(mission.service)?.title}</small>
                      </span>
                      <ArrowUpRight aria-hidden="true" size={18} />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <aside className="pg-sticky" aria-label="Fiche du projet">
            <div className="hm-fiche-card pg-fiche-static">
              <div className="hm-fiche-grid" />
              <span className="hm-fiche-corner hm-fiche-corner-tl" />
              <span className="hm-fiche-corner hm-fiche-corner-br" />
              <p className="hm-fiche-ref">Fiche projet · {pad(index + 1)}</p>
              <span className="hm-fiche-num pg-fiche-num" aria-hidden="true">
                {pad(index + 1)}
              </span>
              <dl className="pg-fiche-list">
                <div>
                  <dt>Type de maître d'ouvrage</dt>
                  <dd>{reference.clientType}</dd>
                </div>
                <div>
                  <dt>Localisation</dt>
                  <dd>{reference.city}</dd>
                </div>
                <div>
                  <dt>Année</dt>
                  <dd>{reference.year}</dd>
                </div>
                <div>
                  <dt>Catégorie</dt>
                  <dd>{reference.category}</dd>
                </div>
                <div>
                  <dt>Mission</dt>
                  <dd>{missionLabel(reference)}</dd>
                </div>
              </dl>
              <Link to="/devis" className="hm-btn hm-btn-primary pg-fiche-btn">
                <span>Un projet comparable ?</span>
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* 02 — More projects */}
      <section className="hm-section pg-section-tint">
        <div className="page-container">
          <Reveal className="hm-head">
            <SectionLabel number="02">Autres projets</SectionLabel>
            <div className="hm-head-row">
              <BigTitle title="Continuer" accent="la visite." />
              <Link to="/references" className="hm-link">
                Toutes les références <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </div>
          </Reveal>
          <Stagger className="pg-ref-grid pg-ref-grid-2">
            {similar.map((item) => (
              <StaggerItem key={item.slug}>
                <ReferenceTile reference={item} />
              </StaggerItem>
            ))}
          </Stagger>

          <nav className="pg-pager" aria-label="Projet précédent et suivant">
            <Link to="/references/$slug" params={{ slug: previous.slug }} className="pg-pager-link">
              <span className="pg-pager-dir">
                <ArrowLeft aria-hidden="true" size={16} /> Projet précédent
              </span>
              <strong>{previous.title}</strong>
            </Link>
            <Link
              to="/references/$slug"
              params={{ slug: next.slug }}
              className="pg-pager-link pg-pager-next"
            >
              <span className="pg-pager-dir">
                Projet suivant <ArrowRight aria-hidden="true" size={16} />
              </span>
              <strong>{next.title}</strong>
            </Link>
          </nav>
        </div>
      </section>

      <CTASection title="Un projet comparable ? Parlons-en." />
    </div>
  );
}
