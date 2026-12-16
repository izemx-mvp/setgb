import { geo, mapUrl, site } from "@/config/site";

export const absoluteUrl = (path: string) =>
  `${site.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

const DEFAULT_OG_IMAGE = "/og-image.png";

const localBusiness = {
  "@type": "ProfessionalService",
  "@id": `${site.siteUrl}/#organisation`,
  name: site.name,
  description: site.description,
  url: site.siteUrl,
  logo: absoluteUrl("/logo.png"),
  image: absoluteUrl(DEFAULT_OG_IMAGE),
  telephone: site.phones,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "42, Avenue Hassan II, 1er étage, Ville Nouvelle",
    addressLocality: site.city,
    addressCountry: "MA",
  },
  geo: { "@type": "GeoCoordinates", ...geo },
  hasMap: mapUrl,
  areaServed: site.serviceArea.map((name) => ({ "@type": "AdministrativeArea", name })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "16:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "13:00",
    },
  ],
};

export function buildSeo({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  structuredData = [],
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  structuredData?: Record<string, unknown>[];
}) {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const jsonLd = { "@context": "https://schema.org", "@graph": [localBusiness, ...structuredData] };
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: "fr_MA" },
      { property: "og:site_name", content: site.name },
      { property: "og:image", content: imageUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  };
}

/** Items take site-relative paths; the home page is always prepended. */
export function breadcrumbData(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Accueil", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
