import { useEffect } from "react";

// Cards that get a soft light following the cursor (see .fx-spot in effects.css).
const SPOT =
  ".hm-fiche-card, .hm-tile, .pg-glass-card, .pg-numbered-card, .pg-service-card, .pg-contact-card, .pg-job, .hm-step, .pg-pager-link, .mega-card";
// Dark sections whose blueprint grid lights up around the cursor.
const GLOW = ".hm-hero, .pg-hero, .pg-cta, .pg-404, .ft";
// Buttons pulled slightly towards the cursor.
const MAGNET = ".hm-btn-primary, .hm-round-btn, .hm-ref-arrow";

/**
 * One delegated pointer listener for the whole site, so no component has to opt in.
 * Desktop with a fine pointer only; nothing runs for touch screens or reduced motion.
 */
export function PointerEffects() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    let magnet: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;

    const release = () => {
      if (magnet) magnet.style.translate = "";
      magnet = null;
    };

    const update = () => {
      frame = 0;
      const event = last;
      if (!event) return;
      const target = event.target as Element | null;
      if (!target?.closest) return;

      for (const selector of [SPOT, GLOW]) {
        const element = target.closest<HTMLElement>(selector);
        if (!element) continue;
        const box = element.getBoundingClientRect();
        element.style.setProperty("--mx", `${event.clientX - box.left}px`);
        element.style.setProperty("--my", `${event.clientY - box.top}px`);
      }

      const button = target.closest<HTMLElement>(MAGNET);
      if (button !== magnet) release();
      if (button) {
        magnet = button;
        const box = button.getBoundingClientRect();
        const dx = event.clientX - (box.left + box.width / 2);
        const dy = event.clientY - (box.top + box.height / 2);
        button.style.translate = `${dx * 0.18}px ${dy * 0.28}px`;
      }
    };

    const onMove = (event: PointerEvent) => {
      last = event;
      if (!frame) frame = requestAnimationFrame(update);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", release);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", release);
      cancelAnimationFrame(frame);
      release();
    };
  }, []);
  return null;
}
