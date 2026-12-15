import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion";
import { NotFoundPage } from "@/components/not-found-page";
import { SiteImage } from "@/components/site-image";
import { Breadcrumb, CTASection, PageIntro } from "@/components/site-layout";
import { missionLabel, references } from "@/data/references";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/references/$slug")({
  loader: ({ params }) => {
    const index = references.findIndex((reference) => reference.slug === params.slug);
    const reference = references[index];
    if (!reference) throw notFound();
    const count = references.length;
    return {
      reference,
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
      description: `${reference.summary} Mission\u00a0: ${missionLabel(reference)}, ${reference.city}, ${reference.year}.`,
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

function ReferencePage() {
  const { reference, previous, next } = Route.useLoaderData();
  return (
    <>
      <PageIntro
        breadcrumb={
          <Breadcrumb
            trail={[{ to: "/references", label: "Références" }]}
            current={reference.title}
          />
        }
        title={reference.title}
        description={reference.summary}
      />
      <section className="section section-after-visual">
        <div className="page-container">
          <SiteImage
            className="reference-hero"
            src={reference.image}
            alt={`${reference.title}, ${reference.city}`}
            icon={reference.category}
            width={1600}
            height={1200}
            priority
          />
          <div className="reference-layout">
            <Reveal className="prose">
              <h2>Le projet</h2>
              <p>{reference.detail}</p>
              <h3>Missions réalisées</h3>
              <ul className="chip-list">
                {reference.missions.map((mission) => (
                  <li key={mission.label}>
                    <Link
                      className="chip chip-link"
                      to="/expertises/$slug"
                      params={{ slug: mission.service }}
                    >
                      {mission.label} <ArrowRight aria-hidden="true" size={15} />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
            <aside className="info-panel" aria-label="Fiche du projet">
              <dl>
                <dt>Type de maître d'ouvrage</dt>
                <dd>{reference.clientType}</dd>
                <dt>Localisation</dt>
                <dd>{reference.city}</dd>
                <dt>Année</dt>
                <dd>{reference.year}</dd>
                <dt>Mission</dt>
                <dd>{missionLabel(reference)}</dd>
              </dl>
            </aside>
          </div>
          <nav className="project-nav" aria-label="Autres projets">
            <Link to="/references/$slug" params={{ slug: previous.slug }}>
              <span>
                <ArrowLeft aria-hidden="true" size={16} /> Projet précédent
              </span>
              <strong>{previous.title}</strong>
            </Link>
            <Link to="/references/$slug" params={{ slug: next.slug }}>
              <span>
                Projet suivant <ArrowRight aria-hidden="true" size={16} />
              </span>
              <strong>{next.title}</strong>
            </Link>
          </nav>
        </div>
      </section>
      <CTASection title="Un projet comparable à étudier ?" />
    </>
  );
}
