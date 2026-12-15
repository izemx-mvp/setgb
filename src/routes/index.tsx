import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { BlueprintMotif, EngineeringSketch } from "@/components/blueprint";
import { ReferenceCard, ServiceCard } from "@/components/cards";
import { ContactDetails, MapFrame } from "@/components/contact-details";
import { Icon } from "@/components/icons";
import { MethodStepper } from "@/components/method-stepper";
import { CountUp, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { hasImage } from "@/components/site-image";
import { CTASection, Eyebrow, SectionHeading } from "@/components/site-layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { site } from "@/config/site";
import { domains } from "@/data/domains";
import { faq } from "@/data/faq";
import { pageImages } from "@/data/images";
import { references } from "@/data/references";
import { serviceFamilies, services } from "@/data/services";
import { buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    buildSeo({
      title: "Bureau d'études techniques à Fès | S.E.T.G.B MAROC",
      description:
        "Bureau d'études à Fès : ingénierie structure, études d'exécution, VRD, assainissement, hydraulique et OPC. De l'étude au chantier, partout au Maroc.",
      path: "/",
      structuredData: [
        {
          "@type": "FAQPage",
          mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        },
      ],
    }),
  component: HomePage,
});

const proofs = ["Approche pluridisciplinaire", "Maîtrise des coûts", "Réactivité"];

const positioningPoints = [
  {
    title: "Une gestion globale",
    text: "Structure, lots techniques, voirie, réseaux et assainissement sont étudiés ensemble.",
  },
  {
    title: "Des coûts optimisés",
    text: "Les variantes sont comparées tôt, quand elles peuvent encore changer le budget.",
  },
  {
    title: "Des limites anticipées",
    text: "Qui fait quoi, et jusqu'où : les limites de prestations sont fixées avant le chantier.",
  },
];

const previewDomains = [
  "beton-arme",
  "charpente-metallique",
  "voirie-reseaux",
  "aep-assainissement",
  "ouvrages-d-art",
  "hydraulique-urbaine",
  "courants-forts-faibles",
  "rehabilitation",
].flatMap((slug) => domains.find((domain) => domain.slug === slug) ?? []);

function Hero() {
  return (
    <section className="hero">
      {hasImage(pageImages.homeHero) ? (
        <img
          className="hero-photo"
          src={pageImages.homeHero}
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
        />
      ) : null}
      <BlueprintMotif className="hero-motif" draw dimensions />
      <div className="page-container hero-inner">
        <div className="hero-text">
          <Eyebrow light>Bureau d'études techniques pluridisciplinaire — Fès</Eyebrow>
          <h1>
            Concevoir, calculer, piloter : l'ingénierie de vos projets, de l'étude au chantier.
          </h1>
          <p>
            Une seule équipe étudie la structure, les lots techniques, la voirie et les réseaux de
            votre projet, puis vous accompagne jusqu'à la réception.
          </p>
          <div className="button-row">
            <Link to="/devis" className="button button-primary">
              Demander un devis <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <Link to="/expertises" className="button button-ghost-light">
              Nos expertises
            </Link>
          </div>
          <ul className="hero-proofs">
            {proofs.map((proof) => (
              <li key={proof}>
                <Check aria-hidden="true" size={17} /> {proof}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />

      <section className="section">
        <div className="page-container split">
          <Reveal>
            <SectionHeading
              eyebrow="Notre positionnement"
              title="Tous les lots techniques, une seule équipe"
              text="Un projet de construction fait souvent appel à des spécialistes dispersés. Notre bureau d'études à Fès réunit ces compétences pour que chaque choix tienne compte des autres."
            />
            <dl className="point-list">
              {positioningPoints.map((point) => (
                <div key={point.title}>
                  <dt>{point.title}</dt>
                  <dd>{point.text}</dd>
                </div>
              ))}
            </dl>
            <Link to="/le-bureau" className="text-link">
              Découvrir le bureau <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <EngineeringSketch />
          </Reveal>
        </div>
      </section>

      <section className="section section-tint">
        <div className="page-container">
          <Reveal>
            <SectionHeading
              eyebrow="Nos expertises"
              title="Neuf expertises, de la première idée à la réception"
            />
          </Reveal>
          {serviceFamilies.map((family) => {
            const items = services.filter((service) => service.family === family.id);
            return (
              <div key={family.id} className="family">
                <Reveal className="family-head">
                  <p className="family-title">{family.title}</p>
                  <p>{family.intro}</p>
                </Reveal>
                <Stagger className="family-grid">
                  {items.map((service) => (
                    <StaggerItem key={service.slug}>
                      <ServiceCard service={service} />
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="page-container">
          <Reveal className="heading-row">
            <SectionHeading eyebrow="Domaines d'intervention" title="Du béton armé aux réseaux" />
            <Link to="/domaines" className="text-link">
              Voir les {domains.length} domaines <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </Reveal>
          <Stagger as="ul" className="domain-chips">
            {previewDomains.map((domain) => (
              <StaggerItem as="li" key={domain.slug}>
                <Link to="/domaines" hash={domain.slug}>
                  <Icon name={domain.icon} /> {domain.title}
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section-navy">
        <div className="page-container">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Notre méthode"
              title="Sept étapes pour aller de l'étude à l'ouvrage"
              text="Vous pouvez nous confier toute la démarche ou seulement l'étape dont vous avez besoin."
            />
          </Reveal>
          <MethodStepper />
        </div>
      </section>

      <section className="stats-band" aria-label="S.E.T.G.B MAROC en chiffres">
        <dl className="page-container stats-grid">
          {site.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section">
        <div className="page-container">
          <Reveal className="heading-row">
            <SectionHeading eyebrow="Références" title="Des projets étudiés dans la région" />
            <Link to="/references" className="text-link">
              Voir toutes les références <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </Reveal>
          <Stagger className="grid-3">
            {references.slice(0, 3).map((reference) => (
              <StaggerItem key={reference.slug}>
                <ReferenceCard reference={reference} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section-tint">
        <div className="page-container">
          <Reveal>
            <SectionHeading eyebrow="Nos valeurs" title="Ce que vous pouvez attendre de nous" />
          </Reveal>
          <Stagger className="grid-3">
            {site.values.map((value) => (
              <StaggerItem key={value.title} className="card value-card">
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="clients">
            <h2>Ils nous font confiance</h2>
            <ul className="client-grid">
              {site.clientTypes.map((client) => (
                <li key={client}>
                  <Icon name={client} size={26} />
                  {client}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="page-container faq-layout">
          <Reveal>
            <SectionHeading
              eyebrow="Questions fréquentes"
              title="Avant de nous confier votre projet"
            />
          </Reveal>
          <Reveal>
            <Accordion type="single" collapsible className="faq">
              {faq.map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionTrigger className="text-[1.0625rem]">{item.question}</AccordionTrigger>
                  <AccordionContent className="text-base">{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <section className="section section-tint">
        <div className="page-container">
          <Reveal>
            <SectionHeading eyebrow="Nous trouver" title="Un bureau en Ville Nouvelle de Fès" />
          </Reveal>
          <div className="contact-strip">
            <ContactDetails />
            <MapFrame />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
