import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, m } from "framer-motion";
import { ReferenceCard } from "@/components/cards";
import { Breadcrumb, CTASection, PageIntro } from "@/components/site-layout";
import { referenceCategories, references } from "@/data/references";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/references/")({
  head: () =>
    buildSeo({
      title: "Références : structure, VRD, hydraulique | S.E.T.G.B MAROC",
      description:
        "Équipements publics, aménagements urbains, résidences, ouvrages hydrauliques et réhabilitations : les projets étudiés par notre bureau d'études à Fès.",
      path: "/references",
      structuredData: [breadcrumbData([{ name: "Références", path: "/references" }])],
    }),
  component: ReferencesPage,
});

const ALL = "Tous";

function ReferencesPage() {
  const [filter, setFilter] = useState(ALL);
  const visible = references.filter((item) => filter === ALL || item.category === filter);

  return (
    <>
      <PageIntro
        breadcrumb={<Breadcrumb current="Références" />}
        title="Nos références"
        description="Des projets de nature et d'échelle différentes, étudiés à Fès, Meknès, Ifrane et Taza."
      />
      <section className="section">
        <div className="page-container">
          <h2 className="sr-only">Projets</h2>
          <div className="filter-bar" role="group" aria-label="Filtrer par catégorie">
            {[ALL, ...referenceCategories].map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {visible.length} {visible.length > 1 ? "projets affichés" : "projet affiché"}
          </p>
          <div className="grid-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((reference) => (
                <m.div
                  key={reference.slug}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                >
                  <ReferenceCard reference={reference} />
                </m.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
