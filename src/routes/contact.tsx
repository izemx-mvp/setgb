import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ContactDetails, MapFrame } from "@/components/contact-details";
import { ContactForm } from "@/components/forms";
import { Breadcrumb, PageIntro } from "@/components/site-layout";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    buildSeo({
      title: "Contact : bureau d'études à Fès | S.E.T.G.B MAROC",
      description:
        "Contactez S.E.T.G.B MAROC au 42, Avenue Hassan II à Fès : adresse, téléphones, e-mail, horaires, plan d'accès et formulaire.",
      path: "/contact",
      structuredData: [breadcrumbData([{ name: "Contact", path: "/contact" }])],
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageIntro
        breadcrumb={<Breadcrumb current="Contact" />}
        title="Contactez-nous"
        description="Par téléphone, par e-mail ou dans nos bureaux de la Ville Nouvelle, à Fès."
      />
      <section className="section">
        <div className="page-container">
          <div className="contact-cards">
            <ContactDetails headingLevel="h2" />
          </div>
          <div className="form-layout contact-layout">
            <ContactForm />
            <div className="contact-side">
              <MapFrame />
              <div className="contact-quote">
                <h2>Vous avez un projet à chiffrer ?</h2>
                <p>Le formulaire de devis nous donne les repères utiles pour vous répondre.</p>
                <Link to="/devis" className="button button-primary">
                  Demander un devis <ArrowRight aria-hidden="true" size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
