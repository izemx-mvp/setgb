import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { BlueprintMotif } from "@/components/blueprint";
import { MotionProvider } from "@/components/motion";
import { NotFoundPage } from "@/components/not-found-page";
import { SmoothScroll } from "@/components/home/smooth-scroll";
import { PointerEffects } from "@/components/pointer-effects";
import { RouteTransition } from "@/components/route-transition";
import { SiteLayout } from "@/components/site-layout";
import { site } from "@/config/site";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&display=swap";

const DEFAULT_TITLE = "S.E.T.G.B MAROC — Bureau d'études techniques à Fès";

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  // Rendered without SiteLayout on purpose: the layout itself may be what failed.
  return (
    <main className="status-page status-page-full">
      <BlueprintMotif className="status-motif" />
      <h1>Cette page n'a pas pu s'afficher</h1>
      <p>Un problème technique est survenu. Rechargez la page ou revenez à l'accueil.</p>
      <div className="button-row">
        <button
          type="button"
          className="button button-primary"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Réessayer
        </button>
        <a href="/" className="button button-outline">
          Retour à l'accueil
        </a>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Each content route sets its own head() with buildSeo(); these are only fallbacks.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: DEFAULT_TITLE },
      { name: "description", content: site.description },
      { name: "author", content: site.name },
      { name: "theme-color", content: "#262B5E" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: FONTS_URL },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "64x64" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundPage,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <MotionProvider>
        <SmoothScroll />
        <PointerEffects />
        <RouteTransition />
        <SiteLayout>
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </SiteLayout>
      </MotionProvider>
    </QueryClientProvider>
  );
}
