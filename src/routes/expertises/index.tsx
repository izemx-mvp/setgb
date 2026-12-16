import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { Icon } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { BigTitle, PageHero, SectionLabel } from "@/components/page-hero";
import { Breadcrumb, CTASection } from "@/components/site-layout";
import { serviceFamilies, services } from "@/data/services";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/expertises/")({
  head: () =>
    buildSeo({
      title: "Nos expertises : études, OPC et hydraulique | S.E.T.G.B MAROC",
      description:
        "Études préalables, faisabilité, études d'exécution, ordonnancement, coordination, pilotage et barrages : les neuf expertises de notre bureau d'études à Fès.",
      path: "/expertises",
      structuredData: [breadcrumbData([{ name: "Expertises", path: "/expertises" }])],
    }),
  component: ExpertisesPage,
});

const ordered = serviceFamilies.flatMap((family) =>
  services.filter((service) => service.family === family.id),
);

function ExpertisesPage() {
  return (
    <div className="pg-page">
      <PageHero
        size="lg"
        code="B"
        label="Expertises · 09 missions"
        breadcrumb={<Breadcrumb current="Expertises" />}
        kicker="Trois familles, neuf missions"
        title={["Nos expertises,", "de l'étude", "à l'ouvrage."]}
        lead="Elles peuvent se suivre du début à la fin d'un projet, ou répondre chacune à un besoin précis."
        actions={
          <nav className="pg-jump" aria-label="Familles d'expertises">
            {serviceFamilies.map((family, index) => (
              <a key={family.id} href={`#${family.id}`} className="pg-jump-link">
                <span>0{index + 1}</span>
                {family.title}
              </a>
            ))}
          </nav>
        }
      />

      {serviceFamilies.map((family, familyIndex) => {
        const items = services.filter((service) => service.family === family.id);
        return (
          <section
            key={family.id}
            id={family.id}
            className={`hm-section pg-family ${familyIndex % 2 ? "pg-section-tint" : ""}`}
          >
            <div className="page-container pg-family-layout">
              <Reveal className="pg-family-head">
                <SectionLabel number={`0${familyIndex + 1}`}>Famille</SectionLabel>
                <BigTitle title={family.title} />
                <p className="hm-head-text">{family.intro}</p>
                <p className="pg-family-count">
                  <strong>{String(items.length).padStart(2, "0")}</strong>
                  {items.length > 1 ? " missions" : " mission"}
                </p>
              </Reveal>

              <Stagger as="ul" className="pg-service-list">
                {items.map((service) => (
                  <StaggerItem as="li" key={service.slug}>
                    <Link
                      to="/expertises/$slug"
                      params={{ slug: service.slug }}
                      className="pg-service-card"
                    >
                      <div className="pg-service-top">
                        <span className="pg-service-num">
                          {String(ordered.indexOf(service) + 1).padStart(2, "0")}
                        </span>
                        <span className="pg-service-icon" aria-hidden="true">
                          <Icon name={service.icon} />
                        </span>
                        <span className="hm-index-arrow" aria-hidden="true">
                          <ArrowUpRight size={20} />
                        </span>
                      </div>
                      <h3>{service.title}</h3>
                      <p>{service.short}</p>
                      <ul className="pg-service-deliverables" aria-label="Livrables">
                        {service.deliverables.slice(0, 3).map((item) => (
                          <li key={item}>
                            <Check aria-hidden="true" size={14} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </Link>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>
        );
      })}

      <CTASection
        title="Vous hésitez ? Parlons de votre projet."
        text="Décrivez votre projet et son stade d'avancement. Nous vous indiquerons par où commencer."
      />
    </div>
  );
}
