import { createFileRoute } from "@tanstack/react-router";
import { ServiceCard } from "@/components/cards";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Breadcrumb, CTASection, PageIntro } from "@/components/site-layout";
import { serviceFamilies, services } from "@/data/services";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/expertises/")({
  head: () =>
    buildSeo({
      title: "Nos expertises : études, OPC et hydraulique | S.E.T.G.B MAROC",
      description:
        "Études préalables, faisabilité, études d'exécution, ordonnancement, coordination, pilotage et barrages : les neuf expertises de notre bureau d'études à Fès.",
      path: "/expertises",
      structuredData: [breadcrumbData([{ name: "Expertises", path: "/expertises" }])],
    }),
  component: ExpertisesPage,
});

function ExpertisesPage() {
  return (
    <>
      <PageIntro
        breadcrumb={<Breadcrumb current="Expertises" />}
        title="Nos expertises"
        description="Neuf missions réparties en trois familles. Elles peuvent se suivre du début à la fin d'un projet, ou répondre chacune à un besoin précis."
      />
      {serviceFamilies.map((family, index) => (
        <section
          key={family.id}
          id={family.id}
          className={`section ${index % 2 ? "section-tint" : ""}`}
        >
          <div className="page-container">
            <Reveal className="section-heading">
              <h2>{family.title}</h2>
              <p>{family.intro}</p>
            </Reveal>
            <Stagger className="grid-3">
              {services
                .filter((service) => service.family === family.id)
                .map((service) => (
                  <StaggerItem key={service.slug}>
                    <ServiceCard service={service} />
                  </StaggerItem>
                ))}
            </Stagger>
          </div>
        </section>
      ))}
      <CTASection
        title="Vous hésitez sur la mission adaptée ?"
        text="Décrivez votre projet et son stade d'avancement. Nous vous indiquerons par où commencer."
      />
    </>
  );
}
