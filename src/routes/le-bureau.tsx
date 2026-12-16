import { createFileRoute } from "@tanstack/react-router";
import { Gauge, ShieldCheck, Sparkles } from "lucide-react";
import { Icon } from "@/components/icons";
import { MoroccoMap } from "@/components/morocco-map";
import { CountUp, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { BigTitle, PageHero, SectionLabel } from "@/components/page-hero";
import { SiteImage } from "@/components/site-image";
import { Breadcrumb, CTASection } from "@/components/site-layout";
import { geo, site } from "@/config/site";
import { pageImages } from "@/data/images";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/le-bureau")({
  head: () =>
    buildSeo({
      title: "Le bureau : équipe, approche et moyens | S.E.T.G.B MAROC",
      description:
        "Découvrez S.E.T.G.B MAROC, bureau d'études à Fès : une équipe pluridisciplinaire, une approche globale des projets et des moyens de calcul adaptés.",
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

const valueIcons = [Sparkles, ShieldCheck, Gauge];

function BureauPage() {
  return (
    <div className="pg-page">
      <PageHero
        size="lg"
        code="A"
        label="Le bureau · Fès, Maroc"
        breadcrumb={<Breadcrumb current="Le Bureau" />}
        kicker="Bureau d'études techniques pluridisciplinaire"
        title={["Un seul bureau,", "toutes les", "compétences."]}
        lead="Nous réunissons les compétences techniques d'un projet de construction, du premier calcul à la réception du chantier."
        image={pageImages.office}
        meta={["Ville Nouvelle, Fès", "Structure · VRD · Hydraulique", "Du calcul au chantier"]}
      />

      {/* 01 — Who we are */}
      <section className="hm-section">
        <div className="page-container">
          <SectionLabel number="01">Qui sommes-nous ?</SectionLabel>
          <Reveal>
            <p className="pg-statement">
              Un bureau d'études installé à Fès, qui couvre la structure, les lots techniques, la
              voirie, les réseaux et l'hydraulique — <em>et qui explique chaque choix.</em>
            </p>
          </Reveal>

          <div className="pg-split pg-split-top">
            <Reveal className="pg-prose">
              <p>
                S.E.T.G.B MAROC est un bureau d'études techniques installé à Fès, en Ville Nouvelle.
                Notre équipe couvre l'ingénierie structure, les lots techniques du bâtiment, la
                voirie et les réseaux divers (VRD), l'assainissement et l'hydraulique.
              </p>
              <p>
                Nous travaillons aux côtés des maîtres d'ouvrage publics, des collectivités, des
                promoteurs, des architectes et des entreprises. La mission peut se limiter à une
                note de calcul ou couvrir la conduite complète des études et du chantier.
              </p>
              <p>
                Dans tous les cas, chaque choix technique vous est expliqué en termes simples, avec
                ses conséquences sur le coût et le délai.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="pg-photo-frame">
              <SiteImage
                src={pageImages.tools}
                alt="Plans de structure et modèle numérique d'un bâtiment"
                icon="DraftingCompass"
              />
              <span className="pg-photo-caption">Plan de structure — Indice A</span>
            </Reveal>
          </div>

          <dl className="pg-stats">
            {site.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 02 — Approach */}
      <section className="hm-section pg-section-tint">
        <div className="page-container">
          <Reveal className="hm-head">
            <SectionLabel number="02">Notre approche</SectionLabel>
            <div className="hm-head-row">
              <BigTitle title="Voir l'ouvrage entier," accent="pas seulement un lot." />
              <p className="hm-head-text">
                Quatre principes guident chacune de nos missions, de la note de calcul au pilotage
                du chantier.
              </p>
            </div>
          </Reveal>
          <Stagger as="ol" className="pg-numbered-grid">
            {approach.map((item, index) => (
              <StaggerItem as="li" key={item.title} className="pg-numbered-card">
                <span className="pg-outline-num" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 03 — Values */}
      <section className="hm-section">
        <div className="page-container">
          <Reveal className="hm-head">
            <SectionLabel number="03">Nos valeurs</SectionLabel>
            <BigTitle title="Expérience, sérieux," accent="réactivité." />
          </Reveal>
          <Stagger className="pg-value-grid">
            {site.values.map((value, index) => {
              const ValueIcon = valueIcons[index] ?? Sparkles;
              return (
                <StaggerItem
                  key={value.title}
                  className={`hm-tile pg-value-tile ${index === 0 ? "hm-tile-dark" : ""}`}
                >
                  <span className="hm-tile-icon" aria-hidden="true">
                    <ValueIcon size={22} />
                  </span>
                  <h3>{value.title}</h3>
                  <p>{value.detail}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* 04 — Tools */}
      <section className="hm-section pg-section-tint">
        <div className="page-container pg-split">
          <Reveal className="pg-sticky">
            <SectionLabel number="04">Moyens et outils</SectionLabel>
            <BigTitle title="Des outils adaptés" accent="à chaque étude." />
            <div className="pg-photo-frame pg-photo-frame-sm">
              <SiteImage
                src={pageImages.office}
                alt="Bureau d'études avec plans et postes de travail"
                icon="Calculator"
              />
            </div>
          </Reveal>
          <Stagger as="ul" className="pg-rows">
            {tools.map((tool, index) => (
              <StaggerItem as="li" key={tool.title} className="pg-row">
                <span className="pg-row-num">0{index + 1}</span>
                <span className="pg-row-icon" aria-hidden="true">
                  <Icon name={tool.icon} />
                </span>
                <div>
                  <h3>{tool.title}</h3>
                  <p>{tool.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 05 — Area */}
      <section className="hm-section pg-section-navy" id="zone">
        <div className="pg-navy-grid" aria-hidden="true" />
        <div className="page-container pg-split pg-split-center">
          <Reveal>
            <SectionLabel number="05" light>
              Zone d'intervention
            </SectionLabel>
            <BigTitle light title="Basés à Fès," accent="au service du Maroc." />
            <p className="pg-light-text">
              La région Fès-Meknès est notre terrain quotidien. Nous étudions aussi des projets dans
              les autres régions du Royaume.
            </p>
            <ul className="pg-legend">
              <li>
                <span className="legend-region" /> Région Fès-Meknès, intervention prioritaire
              </li>
              <li>
                <span className="legend-country" /> Tout le Maroc, selon les projets
              </li>
            </ul>
            <p className="pg-coords" aria-hidden="true">
              {geo.latitude.toFixed(4)}° N · {Math.abs(geo.longitude).toFixed(4)}° O
            </p>
          </Reveal>
          <Reveal delay={0.1} className="pg-map-card">
            <MoroccoMap />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
