import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { BlueprintMotif } from "@/components/blueprint";

/**
 * Navy curtain that lifts off the new page after each client-side navigation (never on the first
 * load, never with reduced motion). It only covers what is already rendered and ignores the
 * pointer, so it never delays or blocks the page.
 */
export function RouteTransition() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const first = useRef(true);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setRun((value) => value + 1);
  }, [pathname]);

  if (!run) return null;
  return (
    <div key={run} className="route-curtain" aria-hidden="true">
      <BlueprintMotif className="route-curtain-motif" />
      <span className="route-curtain-line" />
    </div>
  );
}
