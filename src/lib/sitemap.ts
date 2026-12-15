import { references } from "@/data/references";
import { services } from "@/data/services";
import { absoluteUrl } from "@/lib/seo";

export const staticPaths = [
  "/",
  "/le-bureau",
  "/expertises",
  "/domaines",
  "/references",
  "/devis",
  "/recrutement",
  "/contact",
  "/mentions-legales",
  "/politique-de-confidentialite",
] as const;

export const sitemapPaths = (): string[] => [
  ...staticPaths,
  ...services.map((service) => `/expertises/${service.slug}`),
  ...references.map((reference) => `/references/${reference.slug}`),
];

export function buildSitemap() {
  const urls = sitemapPaths().map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`);
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}
