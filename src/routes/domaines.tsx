import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { DomainExplorer, DomainMosaic, domainGroups } from "@/components/domain-explorer";
import { Reveal } from "@/components/motion";
import { BigTitle, PageHero, SectionLabel } from "@/components/page-hero";
import { Breadcrumb, CTASection } from "@/components/site-layout";
import { domains } from "@/data/domains";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/domaines")({
  head: () =>
    buildSeo({
      title: "Domaines d'intervention : structure, VRD, fluides | S.E.T.G.B MAROC",
      description:
        "Béton armé, charpente métallique, VRD, AEP, assainissement, fluides, électricité, acoustique, réhabilitation : les 16 domaines de notre bureau d'études.",
      path: "/domaines",
      structuredData: [breadcrumbData([{ name: "Domaines", path: "/domaines" }])],
    }),
  component: DomainesPage,
});

function DomainesPage() {
  return (
    <div className="pg-page">
      <PageHero
        size="lg"
        code="C"
        label={`Domaines · ${domains.length} spécialités`}
        breadcrumb={<Breadcrumb current="Domaines" />}
        kicker={`${domainGroups.length} familles, ${domains.length} spécialités`}
        title={["Seize domaines,", "un même", "bureau d'études."]}
        lead="Seize spécialités réunies dans un même bureau, pour traiter un ouvrage de ses fondations à ses réseaux."
        actions={
          <Link to="/devis" className="hm-btn hm-btn-primary">
            <span>Demander un devis</span>
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        }
        aside={<DomainMosaic />}
      />

      <div className="pg-marquee" aria-hidden="true">
        <div className="pg-marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy}>
              {domains.map((domain) => (
                <li key={domain.slug}>{domain.title}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section className="hm-section">
        <div className="page-container">
          <Reveal className="hm-head">
            <SectionLabel number="01">Domaines d'intervention</SectionLabel>
            <div className="hm-head-row">
              <BigTitle title="Chaque spécialité," accent="au bon moment du projet." />
              <p className="hm-head-text">
                Parcourez la liste ou choisissez une famille. Sur la plupart des ouvrages, plusieurs
                domaines interviennent ensemble : c'est l'intérêt d'un bureau pluridisciplinaire.
              </p>
            </div>
          </Reveal>
          <DomainExplorer />
        </div>
      </section>

      <CTASection
        title="Plusieurs domaines ? C'est notre métier."
        text="C'est le cas de la plupart des ouvrages. Décrivez-le-nous, nous réunirons les bonnes compétences."
      />
    </div>
  );
}
