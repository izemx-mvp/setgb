import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/legal-layout";
import { site, telHref } from "@/config/site";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/mentions-legales")({
  head: () =>
    buildSeo({
      title: "Mentions légales | S.E.T.G.B MAROC",
      description:
        "Éditeur, hébergement, propriété intellectuelle et responsabilité : les mentions légales du site de S.E.T.G.B MAROC, bureau d'études à Fès.",
      path: "/mentions-legales",
      structuredData: [breadcrumbData([{ name: "Mentions légales", path: "/mentions-legales" }])],
    }),
  component: MentionsLegalesPage,
});

function MentionsLegalesPage() {
  return (
    <LegalLayout
      code="L1"
      crumb="Mentions légales"
      title={["Mentions", "légales."]}
      lead="Informations relatives à l'éditeur et à l'utilisation de ce site."
      sections={[
        {
          id: "editeur",
          title: "Éditeur du site",
          content: (
            <>
              <p>
                {site.name}
                <br />
                {site.address}, Maroc
                <br />
                Téléphone : <a href={telHref(site.phones[0]!)}>{site.phones[0]}</a>
                <br />
                E-mail : <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
              {site.legal.rc ? <p>Registre du commerce : {site.legal.rc}</p> : null}
              {site.legal.ice ? <p>ICE : {site.legal.ice}</p> : null}
            </>
          ),
        },
        {
          id: "hebergement",
          title: "Hébergement",
          content: (
            <p>
              Le site est hébergé par un prestataire spécialisé. Ses coordonnées peuvent être
              obtenues sur simple demande à l'adresse e-mail ci-dessus.
            </p>
          ),
        },
        {
          id: "propriete",
          title: "Propriété intellectuelle",
          content: (
            <p>
              Les textes, illustrations, éléments graphiques et logos présents sur ce site sont
              protégés. Toute reproduction ou réutilisation, totale ou partielle, nécessite l'accord
              écrit préalable de {site.name}.
            </p>
          ),
        },
        {
          id: "responsabilite",
          title: "Responsabilité",
          content: (
            <p>
              Les informations publiées ont une portée générale. Elles ne remplacent pas une étude
              technique menée pour un projet précis et ne constituent pas un engagement
              contractuel. Les réponses de l'assistant automatique ont la même portée.
            </p>
          ),
        },
        {
          id: "liens",
          title: "Liens externes",
          content: (
            <p>
              Ce site contient des liens vers des services tiers, notamment Google Maps et
              WhatsApp. {site.name} n'est pas responsable de leur contenu ni de leurs pratiques.
            </p>
          ),
        },
        {
          id: "droit",
          title: "Droit applicable",
          content: <p>Les présentes mentions sont soumises au droit marocain.</p>,
        },
      ]}
    />
  );
}
