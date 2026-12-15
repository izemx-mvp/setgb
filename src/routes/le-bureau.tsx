import { createFileRoute } from "@tanstack/react-router";
import { Icon } from "@/components/icons";
import { MoroccoMap } from "@/components/morocco-map";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { SiteImage } from "@/components/site-image";
import { Breadcrumb, CTASection, PageIntro, SectionHeading } from "@/components/site-layout";
import { site } from "@/config/site";
import { pageImages } from "@/data/images";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/le-bureau")({
  head: () =>
    buildSeo({
      title: "Le bureau : équipe, approche et moyens | S.E.T.G.B MAROC",
      description:
        "Découvrez S.E.T.G.B MAROC, bureau d'études à Fès : une équipe pluridisciplinaire, une approche globale des projets et des moyens de calcul adaptés.",
      path: "/le-bureau",
      structuredData: [breadcrumbData([{ name: "Le Bureau", path: "/le-bureau" }])],
    }),
  component: BureauPage,
});

const approach = [
  {
    title: "Gérer le projet dans son ensemble",
    text: "La structure, les réseaux, les fluides et le calendrier sont traités comme un seul problème. Une décision prise sur un lot est vérifiée aussitôt sur les autres.",
  },
  {
    title: "Maîtriser les coûts",
    text: "Nous estimons les ouvrages dès les premières esquisses et comparons les solutions. L'économie se cherche dans la conception, pas dans la qualité d'exécution.",
  },
  {
    title: "Fixer les limites de prestations",
    text: "Les zones d'interface entre entreprises sont décrites dans les pièces du marché, pour éviter les oublis et les travaux supplémentaires.",
  },
  {
    title: "Se comparer aux normes",
    text: "Nos études sont continuellement confrontées aux normes nationales et internationales, pour des choix justifiés et vérifiables.",
  },
];

const tools = [
  {
    icon: "Calculator",
    title: "Calcul de structures",
    text: "Modélisation des ouvrages, descentes de charges et vérification sismique.",
  },
  {
    icon: "Ruler",
    title: "CAO / DAO",
    text: "Plans d'ensemble, coffrage, ferraillage, réseaux et détails d'exécution.",
  },
  {
    icon: "Building2",
    title: "Maquette numérique (BIM)",
    text: "Synthèse des lots en trois dimensions et repérage des conflits avant chantier.",
  },
  {
    icon: "CalendarDays",
    title: "Planification",
    text: "Plannings détaillés, chemin critique et suivi de l'avancement.",
  },
];

function BureauPage() {
  return (
    <>
      <PageIntro
        breadcrumb={<Breadcrumb current="Le Bureau" />}
        title="Un bureau d'études pluridisciplinaire, à Fès"
        description="Nous réunissons les compétences techniques d'un projet de construction, du premier calcul à la réception du chantier."
      />

      <section className="section">
        <div className="page-container split">
          <Reveal className="prose">
            <h2>Qui sommes-nous ?</h2>
            <p>
              S.E.T.G.B MAROC est un bureau d'études techniques installé à Fès, en Ville Nouvelle.
              Notre équipe couvre l'ingénierie structure, les lots techniques du bâtiment, la voirie
              et les réseaux divers (VRD), l'assainissement et l'hydraulique.
            </p>
            <p>
              Nous travaillons aux côtés des maîtres d'ouvrage publics, des collectivités, des
              promoteurs, des architectes et des entreprises. La mission peut se limiter à une note
              de calcul ou couvrir la conduite complète des études et du chantier.
            </p>
            <p>
              Dans tous les cas, chaque choix technique vous est expliqué en termes simples, avec
              ses conséquences sur le coût et le délai.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <SiteImage
              src={pageImages.office}
              alt="Bureau d'études avec plans et postes de travail"
              icon="DraftingCompass"
            />
          </Reveal>
        </div>
      </section>

      <section className="section section-tint">
        <div className="page-container">
          <Reveal>
            <SectionHeading
              eyebrow="Notre approche"
              title="Voir l'ouvrage entier, pas seulement un lot"
            />
          </Reveal>
          <Stagger className="approach-grid">
            {approach.map((item) => (
              <StaggerItem key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="page-container">
          <Reveal>
            <SectionHeading eyebrow="Nos valeurs" title="Expérience, sérieux, réactivité" />
          </Reveal>
          <Stagger className="grid-3">
            {site.values.map((value) => (
              <StaggerItem key={value.title} className="card value-card">
                <h3>{value.title}</h3>
                <p>{value.detail}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section-tint">
        <div className="page-container split">
          <Reveal>
            <SiteImage
              src={pageImages.tools}
              alt="Plans de structure et modèle numérique d'un bâtiment"
              icon="Calculator"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading eyebrow="Moyens et outils" title="Des outils adaptés à chaque étude" />
            <ul className="tool-list">
              {tools.map((tool) => (
                <li key={tool.title}>
                  <span className="card-icon">
                    <Icon name={tool.icon} />
                  </span>
                  <div>
                    <h3>{tool.title}</h3>
                    <p>{tool.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section-navy" id="zone">
        <div className="page-container split">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Zone d'intervention"
              title="Basés à Fès, au service de tout le Maroc"
              text="La région Fès-Meknès est notre terrain quotidien. Nous étudions aussi des projets dans les autres régions du Royaume."
            />
            <ul className="zone-legend">
              <li>
                <span className="legend-region" /> Région Fès-Meknès, intervention prioritaire
              </li>
              <li>
                <span className="legend-country" /> Tout le Maroc, selon les projets
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <MoroccoMap />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
