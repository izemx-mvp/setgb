// Photo slots that are not attached to a service or a reference. Every path here, in
// data/services.ts and in data/references.ts has its prompt in IMAGE-PROMPTS.md.
export const pageImages = {
  homeHero: "/images/accueil/hero.webp",
  office: "/images/le-bureau/bureau.webp",
  tools: "/images/le-bureau/outils.webp",
  recruitment: "/images/recrutement/equipe.webp",
};

/** One photo per domain (prompts in SETGB-domaines-image-prompts.md), 1200 × 900. */
export const domainImage = (slug: string) => `/images/domaines/${slug}.webp`;
