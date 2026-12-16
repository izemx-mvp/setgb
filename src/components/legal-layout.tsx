import type { ReactNode } from "react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumb, CTASection } from "@/components/site-layout";

export type LegalSection = { id: string; title: string; content: ReactNode };

/** Legal pages: compact hero, sticky table of contents and numbered sections. */
export function LegalLayout({
  code,
  crumb,
  title,
  lead,
  sections,
}: {
  code: string;
  crumb: string;
  title: string[];
  lead: string;
  sections: LegalSection[];
}) {
  return (
    <div className="pg-page">
      <PageHero
        code={code}
        label={`${crumb} · ${String(sections.length).padStart(2, "0")} rubriques`}
        breadcrumb={<Breadcrumb current={crumb} />}
        title={title}
        lead={lead}
      />
      <section className="hm-section">
        <div className="page-container pg-legal-layout">
          <nav className="pg-toc pg-sticky" aria-label="Sommaire">
            <p className="hm-fiche-label pg-label-dark">Sommaire</p>
            <ol>
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="pg-legal">
            {sections.map((section, index) => (
              <section key={section.id} id={section.id} className="pg-legal-section">
                <span className="pg-legal-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="prose">
                  <h2>{section.title}</h2>
                  {section.content}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </div>
  );
}
