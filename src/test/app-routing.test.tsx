import { QueryClient } from "@tanstack/react-query";
import {
  RouterProvider,
  createMemoryHistory,
  createRouter,
  rootRouteId,
} from "@tanstack/react-router";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { references } from "@/data/references";
import { sitemapPaths, staticPaths } from "@/lib/sitemap";
import { routeTree } from "@/routeTree.gen";

function createTestRouter(path: string) {
  return createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [path] }),
  });
}

const matchedRoute = (path: string) =>
  createTestRouter(path).matchRoutes(path).at(-1)?.routeId as string | undefined;

describe("App routing", () => {
  it.each([...staticPaths, "/expertises/pilotage", `/references/${references[0]!.slug}`])(
    "matches a page for %s",
    (path) => {
      expect(matchedRoute(path)).toBeDefined();
      expect(matchedRoute(path)).not.toBe(rootRouteId);
    },
  );

  it("matches a page for every URL of the sitemap", () => {
    for (const path of sitemapPaths()) expect(matchedRoute(path), path).not.toBe(rootRouteId);
  });

  it.each(["/expertises/inconnu", "/references/inconnu"])(
    "answers not found for %s",
    async (path) => {
      const router = createTestRouter(path);
      await router.load();
      expect(router.state.matches.some((match) => match.status === "notFound")).toBe(true);
    },
  );

  it.each(["/expertises/inconnu", "/page-inconnue"])(
    "renders the 404 page for %s",
    async (path) => {
      const router = createTestRouter(path);
      await router.load();
      const html = renderToString(<RouterProvider router={router} />);
      expect(html).toMatch(/<h1[^>]*>Page introuvable<\/h1>/);
      expect(html).toContain("site-footer");
    },
  );
});
