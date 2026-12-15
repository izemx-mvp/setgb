import { useRef } from "react";
import { useInView } from "framer-motion";
import { site } from "@/config/site";

/** Horizontal on desktop, vertical on mobile; the line is drawn by CSS once in view. */
export function MethodStepper() {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <ol ref={ref} className="stepper" data-visible={inView || undefined}>
      {site.method.map((step, index) => (
        <li key={step} style={{ transitionDelay: `${index * 160}ms` }}>
          <span className="stepper-number" aria-hidden="true">
            {index + 1}
          </span>
          <h3>{step}</h3>
        </li>
      ))}
    </ol>
  );
}
