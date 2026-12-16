import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/legal-layout";
import { site } from "@/config/site";
import { breadcrumbData, buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/politique-de-confidentialite")({
  head: () =>
    buildSeo({
      title: "Politique de confidentialité | S.E.T.G.B MAROC",
      description:
        "Données collectées, finalités, durée de conservation et droits des personnes selon la loi 09-08 : la politique de confidentialité de S.E.T.G.B MAROC.",
      path: "/politique-de-confidentialite",
      structuredData: [
        breadcrumbData([
          { name: "Politique de confidentialité", path: "/politique-de-confidentialite" },
        ]),
      ],
    }),
  component: ConfidentialitePage,
});

function ConfidentialitePage() {
  const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;
  return (
    <LegalLayout
      code="L2"
      crumb="Confidentialité"
      title={["Politique de", "confidentialité."]}
      lead="Comment nous traitons les informations que vous nous confiez, dans le cadre de la loi 09-08."
      sections={[
        {
          id: "responsable",
          title: "Responsable du traitement",
          content: (
            <p>
              {site.name}, {site.address}, Maroc. Contact : {mail}.
            </p>
          ),
        },
        {
          id: "donnees",
          title: "Données concernées",
          content: (
            <ul>
              <li>
                Demande de devis et message de contact : nom, coordonnées, organisme, informations
                sur le projet et document joint éventuel.
              </li>
              <li>Candidature : nom, coordonnées, poste souhaité, présentation et CV.</li>
            </ul>
          ),
        },
        {
          id: "finalites",
          title: "Finalités",
          content: (
            <p>
              Ces informations servent uniquement à répondre à votre demande, à préparer une
              proposition ou à étudier votre candidature. Elles ne sont ni vendues ni utilisées à
              des fins publicitaires.
            </p>
          ),
        },
        {
          id: "conservation",
          title: "Destinataires et conservation",
          content: (
            <p>
              Les informations sont destinées aux membres de l'équipe chargés de votre dossier.
              Elles sont conservées pendant la durée nécessaire au traitement de la demande et au
              respect de nos obligations légales.
            </p>
          ),
        },
        {
          id: "assistant",
          title: "Assistant automatique",
          content: (
            <p>
              L'assistant fonctionne entièrement dans votre navigateur. La conversation y est
              conservée le temps de la session et ne nous est pas transmise.
            </p>
          ),
        },
        {
          id: "tiers",
          title: "Services tiers",
          content: (
            <p>
              L'affichage de la carte (Google Maps) et des polices de caractères (Google Fonts)
              entraîne une connexion aux serveurs de Google, qui reçoivent votre adresse IP. Les
              échanges par WhatsApp sont soumis aux conditions de ce service.
            </p>
          ),
        },
        {
          id: "droits",
          title: "Vos droits",
          content: (
            <>
              <p>
                La loi n° 09-08 relative à la protection des personnes physiques à l'égard du
                traitement des données à caractère personnel vous donne un droit d'accès, de
                rectification et d'opposition. Pour l'exercer, écrivez à {mail} en précisant votre
                demande.
              </p>
              <p>
                Vous pouvez également vous adresser à la Commission nationale de contrôle de la
                protection des données à caractère personnel (CNDP).
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
