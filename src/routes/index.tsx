import { createFileRoute } from "@tanstack/react-router";
import { HomeBento } from "@/components/home/home-bento";
import { HomeContact, HomeCta, HomeFaq } from "@/components/home/home-closing";
import { HomeExpertises } from "@/components/home/home-expertises";
import { HomeHero } from "@/components/home/home-hero";
import { HomeManifesto } from "@/components/home/home-manifesto";
import { HomeMethod } from "@/components/home/home-method";
import { HomeReferences } from "@/components/home/home-references";
import { faq } from "@/data/faq";
import { pageImages } from "@/data/images";
import { buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => {
    const seo = buildSeo({
      title: "Bureau d'études techniques à Fès | S.E.T.G.B MAROC",
      description:
        "Bureau d'études à Fès : ingénierie structure, études d'exécution, VRD, assainissement, hydraulique et OPC. De l'étude au chantier, partout au Maroc.",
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
    });
    return {
      ...seo,
      // The hero photo is the largest element above the fold: fetch it before the CSS settles.
      links: [
        ...(seo.links ?? []),
        { rel: "preload", as: "image", href: pageImages.homeHero, fetchPriority: "high" },
      ],
    };
  },
  component: HomePage,
});

function HomePage() {
  return (
    <div className="hm-page">
      <HomeHero />
      <HomeManifesto />
      <HomeExpertises />
      <HomeMethod />
      <HomeReferences />
      <HomeBento />
      <HomeFaq />
      <HomeContact />
      <HomeCta />
    </div>
  );
}
