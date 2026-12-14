import { site } from "@/config/site";

const localBusiness = {
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  telephone: site.phones[0],
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "42, Avenue Hassan II, 1er étage, Ville Nouvelle",
    addressLocality: site.city,
    addressCountry: "MA",
  },
  areaServed: site.serviceArea.map((name) => ({ "@type": "AdministrativeArea", name })),
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "16:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "13:00" },
  ],
};

export function buildSeo({
  title,
  description,
  path,
  structuredData = [],
}: {
  title: string;
  description: string;
  path: string;
  structuredData?: Record<string, unknown>[];
}) {
  const url = path.startsWith("/") ? path : `/${path}`;
  const jsonLd = { "@context": "https://schema.org", "@graph": [localBusiness, ...structuredData] };
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  };
}

export function breadcrumbData(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
