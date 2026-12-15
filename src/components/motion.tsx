import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  LazyMotion,
  MotionConfig,
  animate,
  domAnimation,
  m,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

/**
 * reducedMotion="user" makes framer-motion drop every transform and keep opacity when the
 * visitor prefers reduced motion. Doing it here rather than by changing the initial state keeps
 * server and client markup identical.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

type BlockProps = { children: ReactNode; className?: string; delay?: number };

/** Fades a block in, 20px upwards, once. */
export function Reveal({ children, className, delay = 0 }: BlockProps) {
  return (
    <m.div
      data-reveal=""
      {...(className ? { className } : {})}
      variants={rise}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
    >
      {children}
    </m.div>
  );
}

/** Reveals its StaggerItem children one after the other. */
export function Stagger({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
}) {
  const Component = m[as];
  return (
    <Component
      {...(className ? { className } : {})}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
      initial="hidden"
      whileInView="visible"
      // A long grid on mobile never shows 20% of itself at once, so trigger on the first pixels.
      viewport={{ once: true, amount: 0, margin: "0px 0px -12% 0px" }}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const Component = m[as];
  return (
    <Component data-reveal="" {...(className ? { className } : {})} variants={rise}>
      {children}
    </Component>
  );
}

/** Counts up once in view. The final value is in the server markup, for crawlers and no-JS. */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => {
      controls.stop();
      setDisplay(value);
    };
  }, [inView, reduced, value]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {display}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  );
}
