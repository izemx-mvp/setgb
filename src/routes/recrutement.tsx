import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { ApplicationForm } from "@/components/forms";
import { Icon } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { SiteImage } from "@/components/site-image";
import { Breadcrumb, CTASection, PageIntro, SectionHeading } from "@/components/site-layout";
import { pageImages } from "@/data/images";
import { SPONTANEOUS_APPLICATION, jobs } from "@/data/jobs";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/recrutement")({
  head: () =>
    buildSeo({
      title: "Recrutement : ingénieurs, techniciens, stages | S.E.T.G.B MAROC",
      description:
        "Rejoignez un bureau d'études techniques pluridisciplinaire à Fès : offres d'emploi, stages et candidatures spontanées.",
      path: "/recrutement",
      structuredData: [breadcrumbData([{ name: "Recrutement", path: "/recrutement" }])],
    }),
  component: RecrutementPage,
});

const reasons = [
  {
    icon: "Network",
    title: "Des projets variés",
    text: "Bâtiment, voirie, hydraulique, réhabilitation : les ouvrages étudiés changent, et les questions techniques aussi.",
  },
  {
    icon: "DraftingCompass",
    title: "Une équipe pluridisciplinaire",
    text: "Les spécialités se côtoient au quotidien. Une question de structure ou de réseaux se règle autour d'une table.",
  },
  {
    icon: "HardHat",
    title: "Du calcul au chantier",
    text: "Nos missions vont de l'étude au suivi des travaux : vous voyez comment un plan devient un ouvrage.",
  },
];

function RecrutementPage() {
  const [position, setPosition] = useState("");
  const formRef = useRef<HTMLDivElement>(null);

  const apply = (title: string) => {
    setPosition(title);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    formRef.current?.focus({ preventScroll: true });
    formRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <>
      <PageIntro
        breadcrumb={<Breadcrumb current="Recrutement" />}
        title="Rejoignez S.E.T.G.B"
        description="Ingénieurs, techniciens et stagiaires : participez à des études concrètes au sein d'une équipe pluridisciplinaire basée à Fès."
        aside={
          <SiteImage
            src={pageImages.recruitment}
            alt="Équipe d'ingénieurs autour d'un plan"
            icon="DraftingCompass"
            priority
          />
        }
      />

      <section className="section">
        <div className="page-container">
          <Reveal>
            <SectionHeading title="Pourquoi nous rejoindre ?" />
          </Reveal>
          <Stagger className="grid-3">
            {reasons.map((reason) => (
              <StaggerItem key={reason.title} className="card value-card">
                <span className="card-icon">
                  <Icon name={reason.icon} />
                </span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section-tint">
        <div className="page-container">
          <Reveal>
            <SectionHeading title="Nos offres" />
          </Reveal>
          <Stagger as="ul" className="job-list">
            {jobs.map((job) => (
              <StaggerItem as="li" key={job.slug} className="card job-card">
                <div>
                  <h3>{job.title}</h3>
                  <p className="job-meta">
                    <span className="chip">{job.contract}</span>
                    <span>
                      <MapPin aria-hidden="true" size={15} /> {job.location}
                    </span>
                  </p>
                  <p>{job.summary}</p>
                  <ul className="job-skills" aria-label="Compétences attendues">
                    {job.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  className="button button-outline"
                  aria-label={`Postuler\u00a0: ${job.title}`}
                  onClick={() => apply(job.title)}
                >
                  Postuler <ArrowRight aria-hidden="true" size={17} />
                </button>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="job-spontaneous">
            Aucune offre ne correspond à votre profil ?{" "}
            <button
              type="button"
              className="text-link"
              onClick={() => apply(SPONTANEOUS_APPLICATION)}
            >
              Envoyez une candidature spontanée
            </button>
          </p>
        </div>
      </section>

      <section className="section">
        <div
          ref={formRef}
          tabIndex={-1}
          id="candidature"
          className="page-container narrow-container"
        >
          <ApplicationForm position={position} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
