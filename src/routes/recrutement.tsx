import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { ApplicationForm } from "@/components/forms";
import { Icon } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { BigTitle, PageHero, SectionLabel } from "@/components/page-hero";
import { Breadcrumb, CTASection } from "@/components/site-layout";
import { pageImages } from "@/data/images";
import { SPONTANEOUS_APPLICATION, jobs } from "@/data/jobs";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/recrutement")({
  head: () =>
    buildSeo({
      title: "Recrutement : ingénieurs, techniciens, stages | S.E.T.G.B MAROC",
      description:
        "Rejoignez un bureau d'études techniques pluridisciplinaire à Fès : offres d'emploi, stages et candidatures spontanées.",
      path: "/recrutement",
      structuredData: [breadcrumbData([{ name: "Recrutement", path: "/recrutement" }])],
    }),
  component: RecrutementPage,
});

const reasons = [
  {
    icon: "Network",
    title: "Des projets variés",
    text: "Bâtiment, voirie, hydraulique, réhabilitation : les ouvrages étudiés changent, et les questions techniques aussi.",
  },
  {
    icon: "DraftingCompass",
    title: "Une équipe pluridisciplinaire",
    text: "Les spécialités se côtoient au quotidien. Une question de structure ou de réseaux se règle autour d'une table.",
  },
  {
    icon: "HardHat",
    title: "Du calcul au chantier",
    text: "Nos missions vont de l'étude au suivi des travaux : vous voyez comment un plan devient un ouvrage.",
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
    <div className="pg-page">
      <PageHero
        size="lg"
        code="G"
        label={`Recrutement · ${String(jobs.length).padStart(2, "0")} offres`}
        breadcrumb={<Breadcrumb current="Recrutement" />}
        kicker="Ingénieurs, techniciens, stagiaires"
        title={["Rejoignez", "S.E.T.G.B."]}
        lead="Participez à des études concrètes au sein d'une équipe pluridisciplinaire basée à Fès."
        image={pageImages.recruitment}
        actions={
          <a href="#offres" className="hm-btn hm-btn-primary">
            <span>Voir les offres</span>
            <ArrowRight aria-hidden="true" size={18} />
          </a>
        }
      />

      {/* 01 — Why */}
      <section className="hm-section">
        <div className="page-container">
          <Reveal className="hm-head">
            <SectionLabel number="01">Pourquoi nous rejoindre ?</SectionLabel>
            <BigTitle title="Apprendre," accent="du calcul au chantier." />
          </Reveal>
          <Stagger className="pg-value-grid">
            {reasons.map((reason, index) => (
              <StaggerItem
                key={reason.title}
                className={`hm-tile pg-value-tile ${index === 1 ? "hm-tile-dark" : ""}`}
              >
                <span className="hm-tile-icon" aria-hidden="true">
                  <Icon name={reason.icon} />
                </span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 02 — Jobs */}
      <section className="hm-section pg-section-tint" id="offres">
        <div className="page-container">
          <Reveal className="hm-head">
            <SectionLabel number="02">Nos offres</SectionLabel>
            <div className="hm-head-row">
              <BigTitle title="Postes" accent="ouverts." />
              <p className="hm-head-text">
                Aucune offre ne correspond à votre profil ? Les candidatures spontanées sont
                également étudiées.
              </p>
            </div>
          </Reveal>

          <Stagger as="ul" className="pg-jobs">
            {jobs.map((job, index) => (
              <StaggerItem as="li" key={job.slug} className="pg-job">
                <span className="pg-job-num">{String(index + 1).padStart(2, "0")}</span>
                <div className="pg-job-main">
                  <h3>{job.title}</h3>
                  <p>{job.summary}</p>
                  <ul className="pg-job-skills" aria-label="Compétences attendues">
                    {job.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
                <div className="pg-job-side">
                  <p className="pg-job-meta">
                    <span className="pg-job-contract">{job.contract}</span>
                    <span>
                      <MapPin aria-hidden="true" size={14} /> {job.location}
                    </span>
                  </p>
                  <button
                    type="button"
                    className="hm-btn hm-btn-outline pg-job-btn"
                    aria-label={`Postuler : ${job.title}`}
                    onClick={() => apply(job.title)}
                  >
                    <span>Postuler</span>
                    <ArrowUpRight aria-hidden="true" size={17} />
                  </button>
                </div>
              </StaggerItem>
            ))}
            <StaggerItem as="li" className="pg-job pg-job-spontaneous">
              <span className="pg-job-num">+</span>
              <div className="pg-job-main">
                <h3>Candidature spontanée</h3>
                <p>Présentez-nous votre parcours : nous étudions chaque profil technique.</p>
              </div>
              <div className="pg-job-side">
                <button
                  type="button"
                  className="hm-btn hm-btn-primary pg-job-btn"
                  onClick={() => apply(SPONTANEOUS_APPLICATION)}
                >
                  <span>Envoyer ma candidature</span>
                  <ArrowRight aria-hidden="true" size={17} />
                </button>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* 03 — Application */}
      <section className="hm-section">
        <div
          ref={formRef}
          tabIndex={-1}
          id="candidature"
          className="page-container pg-split pg-form-anchor"
        >
          <Reveal className="pg-sticky">
            <SectionLabel number="03">Candidature</SectionLabel>
            <BigTitle title="Présentez-vous" accent="en quelques lignes." />
            <p className="hm-head-text pg-mt">
              Choisissez le poste, ajoutez quelques mots sur votre parcours et joignez votre CV :
              l'équipe étudie chaque candidature.
            </p>
          </Reveal>
          <Reveal className="pg-form-wrap">
            <ApplicationForm position={position} />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
