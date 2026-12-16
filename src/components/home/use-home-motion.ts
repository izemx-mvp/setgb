import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** SSR-safe media query: false on the server and on the first client render. */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

/**
 * Scroll-linked effects (parallax, pinned tracks) are driven by motion values, which
 * MotionConfig's reducedMotion setting does not touch, so components check this themselves.
 */
export function useScrollEffects() {
  const reduced = useReducedMotion();
  return !reduced;
}
