import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";
import { z } from "zod";
import { HoursList } from "@/components/contact-details";
import { QuoteForm } from "@/components/forms";
import { Breadcrumb, PageIntro } from "@/components/site-layout";
import { site, telHref } from "@/config/site";
import { breadcrumbData, buildSeo } from "@/lib/seo";

const searchSchema = z.object({ service: z.string().optional().catch(undefined) });

export const Route = createFileRoute("/devis")({
  validateSearch: (search: Record<string, unknown>): { service?: string } => {
    const { service } = searchSchema.parse(search);
    return service ? { service } : {};
  },
  head: () =>
    buildSeo({
      title: "Demander un devis d'étude technique | S.E.T.G.B MAROC",
      description:
        "Décrivez votre projet en trois étapes et recevez une réponse de notre bureau d'études à Fès, en général sous 48h ouvrées.",
      path: "/devis",
      structuredData: [breadcrumbData([{ name: "Devis", path: "/devis" }])],
    }),
  component: DevisPage,
});

function DevisPage() {
  const { service } = Route.useSearch();
  return (
    <>
      <PageIntro
        breadcrumb={<Breadcrumb current="Devis" />}
        title="Demander un devis"
        description="Trois étapes suffisent pour nous présenter votre projet. Vous pouvez joindre un plan ou un descriptif si vous en avez un."
      />
      <section className="section">
        <div className="page-container form-layout">
          <QuoteForm key={service ?? "none"} selectedService={service} />
          <aside className="side-panel">
            <h2>Réponse sous 48h ouvrées</h2>
            <div className="side-panel-links">
              {site.phones.map((phone) => (
                <a key={phone} href={telHref(phone)}>
                  <Phone aria-hidden="true" size={17} /> {phone}
                </a>
              ))}
              <a href={`mailto:${site.email}`}>
                <Mail aria-hidden="true" size={17} /> {site.email}
              </a>
            </div>
            <HoursList />
            <h3>Préférez l'appel ?</h3>
            <a className="button button-white" href={telHref(site.phones[0]!)}>
              <Phone aria-hidden="true" size={17} /> Appeler le bureau
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
