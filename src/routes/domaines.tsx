import { createFileRoute } from "@tanstack/react-router";
import { Icon } from "@/components/icons";
import { Stagger, StaggerItem } from "@/components/motion";
import { Breadcrumb, CTASection, PageIntro } from "@/components/site-layout";
import { domains } from "@/data/domains";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/domaines")({
  head: () =>
    buildSeo({
      title: "Domaines d'intervention : structure, VRD, fluides | S.E.T.G.B MAROC",
      description:
        "Béton armé, charpente métallique, VRD, AEP, assainissement, fluides, électricité, acoustique, réhabilitation : les 16 domaines de notre bureau d'études.",
      path: "/domaines",
      structuredData: [breadcrumbData([{ name: "Domaines", path: "/domaines" }])],
    }),
  component: DomainesPage,
});

function DomainesPage() {
  return (
    <>
      <PageIntro
        breadcrumb={<Breadcrumb current="Domaines" />}
        title="Nos domaines d'intervention"
        description="Seize spécialités réunies dans un même bureau d'études, pour traiter un ouvrage de ses fondations à ses réseaux."
      />
      <section className="section">
        <div className="page-container">
          <h2 className="sr-only">Liste des domaines</h2>
          <Stagger as="ul" className="domain-grid">
            {domains.map((domain) => (
              <StaggerItem as="li" key={domain.slug}>
                <div id={domain.slug} className="domain-item">
                  <span className="card-icon">
                    <Icon name={domain.icon} />
                  </span>
                  <h3>{domain.title}</h3>
                  <p>{domain.description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <CTASection
        title="Votre projet touche plusieurs domaines ?"
        text="C'est le cas de la plupart des ouvrages. Décrivez-le-nous, nous réunirons les bonnes compétences."
      />
    </>
  );
}
