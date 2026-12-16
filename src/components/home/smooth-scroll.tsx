import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import Lenis from "lenis";

/**
 * Inertia scrolling for the whole site (mounted once in the root layout).
 * Skipped for reduced motion and touch devices, which already scroll natively and smoothly.
 * Lenis scrolls the window itself, so position: sticky, framer-motion's useScroll and the
 * header's scroll listener keep working unchanged.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: true });
    lenisRef.current = lenis;
    // Exposed for the footer's "back to top" button.
    (window as unknown as { setgbLenis?: Lenis }).setgbLenis = lenis;
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    document.documentElement.classList.add("lenis");

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
      delete (window as unknown as { setgbLenis?: Lenis }).setgbLenis;
      document.documentElement.classList.remove("lenis");
    };
  }, []);

  // The router restores or resets the scroll position on navigation: re-sync Lenis with it and
  // with the new page height, so the next wheel tick does not jump back to the old position.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    const id = requestAnimationFrame(() => {
      lenis.resize();
      lenis.scrollTo(window.scrollY, { immediate: true });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
