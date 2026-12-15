import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { hasIcon } from "@/components/icons";
import { site } from "@/config/site";
import { domains } from "@/data/domains";
import { pageImages } from "@/data/images";
import { references } from "@/data/references";
import { services } from "@/data/services";
import { buildSitemap } from "@/lib/sitemap";

describe("content", () => {
  it("has exactly one prompt for every image slot", () => {
    const prompts = readFileSync("IMAGE-PROMPTS.md", "utf8");
    const listed = [...prompts.matchAll(/\*\*Fichier :\*\* `public(.+?)`/g)].map((m) => m[1]);
    const slots = [
      ...Object.values(pageImages),
      ...services.map((service) => service.image),
      ...references.map((reference) => reference.image),
    ];
    expect(listed.sort()).toEqual(slots.sort());
  });

  it("uses URL-safe slugs and valid mission links", () => {
    for (const { slug } of [...services, ...references, ...domains]) {
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
    const serviceSlugs = services.map((service) => service.slug);
    for (const reference of references) {
      for (const mission of reference.missions) expect(serviceSlugs).toContain(mission.service);
    }
  });

  it("maps every icon name", () => {
    const names = [
      ...services.map((service) => service.icon),
      ...domains.map((domain) => domain.icon),
      ...references.map((reference) => reference.category),
      ...site.clientTypes,
    ];
    for (const name of names) expect(hasIcon(name), name).toBe(true);
  });

  it("builds an absolute sitemap, declared in robots.txt", () => {
    expect(buildSitemap()).toContain(`<loc>${site.siteUrl}/expertises/barrages</loc>`);
    expect(readFileSync("public/robots.txt", "utf8")).toContain(`${site.siteUrl}/sitemap.xml`);
    expect(existsSync("public/og-image.png")).toBe(true);
  });
});
