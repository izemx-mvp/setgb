import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, LayoutGroup, m } from "framer-motion";
import { Reveal } from "@/components/motion";
import { BigTitle, PageHero, SectionLabel } from "@/components/page-hero";
import { ReferenceTile } from "@/components/premium-cards";
import { Breadcrumb, CTASection } from "@/components/site-layout";
import { referenceCategories, references } from "@/data/references";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/references/")({
  head: () =>
    buildSeo({
      title: "Références : structure, VRD, hydraulique | S.E.T.G.B MAROC",
      description:
        "Équipements publics, aménagements urbains, résidences, ouvrages hydrauliques et réhabilitations : les projets étudiés par notre bureau d'études à Fès.",
      path: "/references",
      structuredData: [breadcrumbData([{ name: "Références", path: "/references" }])],
    }),
  component: ReferencesPage,
});

const ALL = "Tous";
const cities = [...new Set(references.map((reference) => reference.city))];
const years = references.map((reference) => reference.year);

function ReferencesPage() {
  const [filter, setFilter] = useState(ALL);
  const visible = references.filter((item) => filter === ALL || item.category === filter);
  const countFor = (category: string) =>
    category === ALL
      ? references.length
      : references.filter((reference) => reference.category === category).length;

  return (
    <div className="pg-page">
      <PageHero
        size="lg"
        code="D"
        label={`Références · ${String(references.length).padStart(2, "0")} projets`}
        breadcrumb={<Breadcrumb current="Références" />}
        kicker="Fès · Meknès · Ifrane · Taza"
        title={["Des projets", "étudiés dans", "toute la région."]}
        lead="Des projets de nature et d'échelle différentes : équipements publics, aménagements urbains, bâtiments et ouvrages hydrauliques."
        image={references[0]?.image}
        meta={[
          `${references.length} projets`,
          `${cities.length} villes`,
          `${Math.min(...years)} – ${Math.max(...years)}`,
        ]}
      />

      <section className="hm-section">
        <div className="page-container">
          <Reveal className="hm-head">
            <SectionLabel number="01">Nos réalisations</SectionLabel>
            <div className="hm-head-row">
              <BigTitle title="Filtrer" accent="par type de projet." />
              <LayoutGroup>
                <div className="pg-filter" role="group" aria-label="Filtrer par catégorie">
                  {[ALL, ...referenceCategories].map((category) => (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={filter === category}
                      onClick={() => setFilter(category)}
                    >
                      {filter === category ? (
                        <m.span layoutId="pg-filter-pill" className="pg-filter-pill" />
                      ) : null}
                      <span className="pg-filter-label">
                        {category}
                        <small>{countFor(category)}</small>
                      </span>
                    </button>
                  ))}
                </div>
              </LayoutGroup>
            </div>
          </Reveal>

          <p className="sr-only" aria-live="polite">
            {visible.length} {visible.length > 1 ? "projets affichés" : "projet affiché"}
          </p>
          <m.ul layout className="pg-ref-masonry">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((reference, index) => (
                <m.li
                  key={reference.slug}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={index % 3 === 0 ? "pg-ref-wide" : ""}
                >
                  <ReferenceTile
                    reference={reference}
                    index={references.indexOf(reference)}
                    total={references.length}
                  />
                </m.li>
              ))}
            </AnimatePresence>
          </m.ul>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
