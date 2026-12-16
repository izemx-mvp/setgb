import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { serviceFamilies, services, type Service } from "@/data/services";

// Numbering follows the display order (families first), not the order of the data file.
const ordered = serviceFamilies.flatMap((family) =>
  services.filter((service) => service.family === family.id),
);
const numberOf = (service: Service) => String(ordered.indexOf(service) + 1).padStart(2, "0");
const familyOf = (service: Service) =>
  serviceFamilies.find((family) => family.id === service.family)?.title ?? "";

const ease = [0.22, 1, 0.36, 1] as const;

/** Technical sheet for the hovered service: typography and lines only, no photo. */
function ServiceSheet({ service }: { service: Service }) {
  return (
    <m.div
      key={service.slug}
      className="hm-fiche-content"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease }}
    >
      <div className="hm-fiche-top">
        <span className="hm-fiche-num" aria-hidden="true">
          {numberOf(service)}
        </span>
        <span className="hm-fiche-icon" aria-hidden="true">
          <Icon name={service.icon} size={26} />
        </span>
      </div>

      <p className="hm-fiche-family">{familyOf(service)}</p>
      <h3 className="hm-fiche-title">{service.title}</h3>
      <p className="hm-fiche-intro">{service.intro}</p>

      <div className="hm-fiche-block">
        <p className="hm-fiche-label">Livrables</p>
        <ul className="hm-fiche-list">
          {service.deliverables.slice(0, 4).map((item) => (
            <li key={item}>
              <Check aria-hidden="true" size={15} />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="hm-fiche-block">
        <p className="hm-fiche-label">Démarche</p>
        <ol className="hm-fiche-steps">
          {service.steps.map((step, index) => (
            <li key={step}>
              <span aria-hidden="true">{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <Link
        to="/expertises/$slug"
        params={{ slug: service.slug }}
        className="hm-link"
        tabIndex={-1}
        aria-hidden="true"
      >
        Voir l'expertise <ArrowRight size={17} />
      </Link>
    </m.div>
  );
}

export function HomeExpertises() {
  const [active, setActive] = useState<Service>(ordered[0]!);

  return (
    <section className="hm-section hm-expertises">
      <div className="page-container">
        <Reveal className="hm-head">
          <div className="hm-section-label">
            <span>02</span> Nos expertises
          </div>
          <div className="hm-head-row">
            <h2 className="hm-title">
              Neuf expertises,
              <br />
              <em>une seule équipe.</em>
            </h2>
            <p className="hm-head-text">
              Du premier cadrage aux plans d'exécution, puis l'organisation du chantier : confiez-nous
              toute la mission ou seulement l'étape dont vous avez besoin.
            </p>
          </div>
        </Reveal>

        <div className="hm-expertise-layout">
          <div className="hm-index">
            {serviceFamilies.map((family) => (
              <div key={family.id} className="hm-index-family">
                <p className="hm-index-family-title">{family.title}</p>
                <ul>
                  {ordered
                    .filter((service) => service.family === family.id)
                    .map((service) => (
                      <li key={service.slug}>
                        <Link
                          to="/expertises/$slug"
                          params={{ slug: service.slug }}
                          className="hm-index-row"
                          data-active={active.slug === service.slug || undefined}
                          onPointerEnter={() => setActive(service)}
                          onFocus={() => setActive(service)}
                        >
                          <span className="hm-index-num">{numberOf(service)}</span>
                          <span className="hm-index-icon" aria-hidden="true">
                            <Icon name={service.icon} size={20} />
                          </span>
                          <span className="hm-index-title">{service.title}</span>
                          <span className="hm-index-short">{service.short}</span>
                          <span className="hm-index-arrow" aria-hidden="true">
                            <ArrowUpRight size={20} />
                          </span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Desktop only (hidden by CSS below 1024px): follows the hovered or focused row. */}
          <aside className="hm-fiche" aria-hidden="true">
            <div className="hm-fiche-card">
              <div className="hm-fiche-grid" />
              <span className="hm-fiche-corner hm-fiche-corner-tl" />
              <span className="hm-fiche-corner hm-fiche-corner-br" />
              <p className="hm-fiche-ref">
                Fiche technique · {numberOf(active)} / {String(ordered.length).padStart(2, "0")}
              </p>
              <AnimatePresence mode="wait">
                <ServiceSheet key={active.slug} service={active} />
              </AnimatePresence>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
