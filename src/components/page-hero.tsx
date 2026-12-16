import { useRef, type ReactNode } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { BlueprintMotif } from "@/components/blueprint";
import { hasImage } from "@/components/site-image";
import { useScrollEffects } from "@/components/home/use-home-motion";

/**
 * Dark hero shared by every inner page, in the style of the home hero: masked title lines,
 * blueprint grid, corner marks and an optional photo with a slow parallax.
 * Pass `title` as an array to control line breaks; the last line takes the accent colour.
 */
export function PageHero({
  code,
  label,
  kicker,
  title,
  lead,
  breadcrumb,
  image,
  actions,
  meta,
  aside,
  size = "md",
}: {
  /** Section number shown in the frame, e.g. "02". */
  code?: string;
  /** Drawing-sheet caption in the top-right corner. */
  label?: string;
  kicker?: string;
  title: string | string[];
  lead?: ReactNode;
  breadcrumb?: ReactNode;
  /** Path under public/; ignored until the file exists. */
  image?: string;
  actions?: ReactNode;
  /** Small facts shown as glass chips under the lead. */
  meta?: ReactNode[];
  /** Content shown on the right on desktop (replaces the blueprint motif). */
  aside?: ReactNode;
  size?: "md" | "lg";
}) {
  const ref = useRef<HTMLElement>(null);
  const effects = useScrollEffects();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.1]);

  const lines = Array.isArray(title) ? title : [title];
  const withPhoto = image ? hasImage(image) : false;

  return (
    <section
      ref={ref}
      className={`pg-hero pg-hero-${size} ${withPhoto ? "pg-hero-photo" : ""} ${aside ? "pg-hero-has-aside" : ""}`}
    >
      <div className="hm-hero-media" aria-hidden="true">
        {withPhoto ? (
          <m.img
            src={image}
            alt=""
            width={1600}
            height={1200}
            fetchPriority="high"
            style={effects ? { y: photoY } : undefined}
          />
        ) : null}
        <div className="pg-hero-shade" />
        <div className="hm-hero-grid" />
        <div className="hm-grain" />
      </div>

      {aside ? null : <BlueprintMotif className="pg-hero-motif" draw dimensions />}

      <div className="hm-hero-frame pg-hero-frame" aria-hidden="true">
        <span className="hm-corner hm-corner-tl" />
        <span className="hm-corner hm-corner-tr" />
        <span className="hm-corner hm-corner-bl" />
        <span className="hm-corner hm-corner-br" />
        {label ? <span className="hm-hud hm-hud-tr">{label}</span> : null}
        {code ? <span className="pg-hero-code">{code}</span> : null}
      </div>

      <m.div
        className="page-container pg-hero-inner"
        style={effects ? { y: contentY, opacity: contentOpacity } : undefined}
      >
        <div className="pg-hero-text">
          {breadcrumb ? <div className="pg-hero-crumb">{breadcrumb}</div> : null}
          {kicker ? (
            <p className="hm-kicker">
              <span className="hm-kicker-dot" aria-hidden="true" />
              {kicker}
            </p>
          ) : null}
          <h1 className="pg-hero-title">
            {lines.map((line, index) => (
              <span key={`${line}-${index}`} className="hm-line">
                <span
                  className={
                    index === lines.length - 1 && lines.length > 1
                      ? "hm-line-inner hm-line-accent"
                      : "hm-line-inner"
                  }
                  style={{ animationDelay: `${0.12 + index * 0.1}s` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>
          {lead ? <div className="pg-hero-lead">{lead}</div> : null}
          {meta?.length ? (
            <ul className="pg-hero-meta">
              {meta.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          ) : null}
          {actions ? <div className="hm-hero-actions pg-hero-actions">{actions}</div> : null}
        </div>
        {aside ? <div className="pg-hero-aside">{aside}</div> : null}
      </m.div>
    </section>
  );
}

/** Section label "01 · Title", as on the home page. */
export function SectionLabel({
  number,
  children,
  light = false,
}: {
  number?: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <div className={`hm-section-label ${light ? "hm-section-label-light" : ""}`}>
      {number ? <span>{number}</span> : null} {children}
    </div>
  );
}

/** Big two-tone heading: `title` in navy, `accent` on a second line in blue. */
export function BigTitle({
  title,
  accent,
  light = false,
  as: Tag = "h2",
  id,
}: {
  title: string;
  accent?: string;
  light?: boolean;
  as?: "h2" | "h3";
  id?: string;
}) {
  return (
    <Tag id={id} className={`hm-title ${light ? "hm-title-light" : ""}`}>
      {title}
      {accent ? (
        <>
          <br />
          <em>{accent}</em>
        </>
      ) : null}
    </Tag>
  );
}
