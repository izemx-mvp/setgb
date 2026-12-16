import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { m, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Phone } from "lucide-react";
import { BlueprintMotif } from "@/components/blueprint";
import { hasImage } from "@/components/site-image";
import { site, telHref } from "@/config/site";
import { domains } from "@/data/domains";
import { pageImages } from "@/data/images";
import { useScrollEffects } from "./use-home-motion";

// Each entry is one masked line of the title, revealed one after the other (pure CSS, so it
// plays before hydration). Kept short so lines never wrap on desktop.
const titleLines = ["Concevoir, calculer,", "piloter.", "De l'étude", "au chantier."];


export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const effects = useScrollEffects();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.16]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="hm-hero" aria-labelledby="hm-hero-title">
      <div className="hm-hero-media" aria-hidden="true">
        {hasImage(pageImages.homeHero) ? (
          <m.img
            src={pageImages.homeHero}
            alt=""
            width={1920}
            height={1080}
            fetchPriority="high"
            style={effects ? { y: photoY, scale: photoScale } : undefined}
          />
        ) : null}
        <div className="hm-hero-shade" />
        <div className="hm-hero-grid" />
        <div className="hm-grain" />
      </div>

      <BlueprintMotif className="hm-hero-motif" draw dimensions />

      {/* Drawing-sheet details: corner marks and coordinates, like a plan's frame. */}
      <div className="hm-hero-frame" aria-hidden="true">
        <span className="hm-corner hm-corner-tl" />
        <span className="hm-corner hm-corner-tr" />
        <span className="hm-corner hm-corner-bl" />
        <span className="hm-corner hm-corner-br" />
        <span className="hm-hud hm-hud-tr">34°02′N — 5°00′O · Fès, Maroc</span>
        <span className="hm-hud hm-hud-side">Plan de principe — Indice A</span>
      </div>

      <m.div
        className="page-container hm-hero-inner"
        style={effects ? { y: contentY, opacity: contentOpacity } : undefined}
      >
        <p className="hm-kicker">
          <span className="hm-kicker-dot" aria-hidden="true" />
          Bureau d'études techniques pluridisciplinaire
        </p>

        <h1 id="hm-hero-title" className="hm-hero-title">
          {titleLines.map((line, index) => (
            <span key={line} className="hm-line">
              <span
                className={index % 2 === 1 ? "hm-line-inner hm-line-accent" : "hm-line-inner"}
                style={{ animationDelay: `${0.15 + index * 0.12}s` }}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div className="hm-hero-bottom">
          <p className="hm-hero-lead">
            Structure, lots techniques, voirie, réseaux et hydraulique : une seule équipe étudie
            votre projet à Fès et vous accompagne jusqu'à la réception.
          </p>
          <div className="hm-hero-actions">
            <Link to="/devis" className="hm-btn hm-btn-primary">
              <span>Demander un devis</span>
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <a href={telHref(site.phones[0])} className="hm-btn hm-btn-glass">
              <Phone aria-hidden="true" size={17} />
              <span>{site.phones[0]}</span>
            </a>
          </div>
        </div>
      </m.div>

      <div className="hm-hero-ticker" aria-hidden="true">
        <div className="hm-ticker-track">
          {[0, 1].map((copy) => (
            <ul key={copy}>
              {domains.map((domain) => (
                <li key={domain.slug}>{domain.title}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <a href="#positionnement" className="hm-scroll-cue">
        <span>Découvrir</span>
        <ArrowDown aria-hidden="true" size={16} />
      </a>
    </section>
  );
}
