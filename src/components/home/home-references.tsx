import { useCallback, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Reveal } from "@/components/motion";
import { SiteImage } from "@/components/site-image";
import { missionLabel, references } from "@/data/references";

export function HomeReferences() {
  const [emblaRef, embla] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    if (!embla) return;
    setProgress(Math.max(0, Math.min(1, embla.scrollProgress())));
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    update();
    embla.on("scroll", update).on("reInit", update).on("select", update);
    return () => {
      embla.off("scroll", update).off("reInit", update).off("select", update);
    };
  }, [embla, update]);

  return (
    <section className="hm-section hm-references" aria-labelledby="hm-ref-title">
      <div className="page-container">
        <Reveal className="hm-head">
          <div className="hm-section-label">
            <span>04</span> Références
          </div>
          <div className="hm-head-row">
            <h2 id="hm-ref-title" className="hm-title">
              Des projets étudiés
              <br />
              <em>dans toute la région.</em>
            </h2>
            <div className="hm-carousel-nav">
              <button
                type="button"
                className="hm-round-btn"
                onClick={() => embla?.scrollPrev()}
                disabled={!canPrev}
                aria-label="Références précédentes"
              >
                <ArrowLeft size={19} />
              </button>
              <button
                type="button"
                className="hm-round-btn"
                onClick={() => embla?.scrollNext()}
                disabled={!canNext}
                aria-label="Références suivantes"
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="hm-carousel" ref={emblaRef}>
        <ul className="hm-carousel-track">
          {references.map((reference, index) => (
            <li key={reference.slug} className="hm-ref-slide">
              <Link
                to="/references/$slug"
                params={{ slug: reference.slug }}
                className="hm-ref-card"
              >
                <SiteImage
                  src={reference.image}
                  alt={`${reference.title}, ${reference.city}`}
                  icon={reference.category}
                  width={1600}
                  height={1200}
                  className="hm-ref-image"
                />
                <span className="hm-ref-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")} / {String(references.length).padStart(2, "0")}
                </span>
                <span className="hm-ref-tag">{reference.category}</span>
                <div className="hm-ref-body">
                  <p className="hm-ref-place">
                    <MapPin aria-hidden="true" size={14} /> {reference.city} · {reference.year}
                  </p>
                  <h3>{reference.title}</h3>
                  <p className="hm-ref-mission">{missionLabel(reference)}</p>
                </div>
                <span className="hm-ref-arrow" aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="page-container hm-carousel-foot">
        <div className="hm-carousel-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${0.12 + progress * 0.88})` }} />
        </div>
        <Link to="/references" className="hm-link">
          Toutes les références <ArrowRight aria-hidden="true" size={17} />
        </Link>
      </div>
    </section>
  );
}
