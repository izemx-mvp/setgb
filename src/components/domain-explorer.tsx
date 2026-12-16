import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, LayoutGroup, m } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { DomainArt } from "@/components/domain-art";
import { Icon } from "@/components/icons";
import { hasImage } from "@/components/site-image";
import { domains, type Domain } from "@/data/domains";
import { domainImage } from "@/data/images";

/** The 16 domains in four families (same grouping as the photo series). */
export const domainGroups = [
  {
    id: "structure",
    title: "Structure & ouvrages",
    slugs: ["beton-arme", "charpente-metallique", "calcul-de-structures", "ouvrages-d-art"],
  },
  {
    id: "reseaux",
    title: "Voirie, eau & aménagement",
    slugs: ["voirie-reseaux", "aep-assainissement", "hydraulique-urbaine", "amenagement"],
  },
  {
    id: "batiment",
    title: "Équipements & réhabilitation",
    slugs: ["fluides-du-batiment", "courants-forts-faibles", "acoustique", "rehabilitation"],
  },
  {
    id: "etudes",
    title: "Études & pilotage",
    slugs: ["etudes-generales", "conception", "opc", "expertise-technique"],
  },
] as const;

const ALL = "tous";
const pad = (value: number) => String(value).padStart(2, "0");
const groupOf = (slug: string) => domainGroups.find((group) => group.slugs.includes(slug as never));

// Display order follows the families, so numbers read 01–16 from top to bottom.
const ordered: Domain[] = domainGroups.flatMap((group) =>
  group.slugs
    .map((slug) => domains.find((domain) => domain.slug === slug))
    .filter((domain): domain is Domain => Boolean(domain)),
);
// Any domain added later without a family still shows, at the end.
for (const domain of domains) if (!ordered.includes(domain)) ordered.push(domain);

const numberOf = (domain: Domain) => pad(ordered.indexOf(domain) + 1);

function DomainVisual({ domain, sizes }: { domain: Domain; sizes?: string }) {
  const src = domainImage(domain.slug);
  if (hasImage(src)) {
    return (
      <img
        src={src}
        alt={`${domain.title} : illustration`}
        width={1200}
        height={900}
        loading="lazy"
        decoding="async"
        sizes={sizes}
      />
    );
  }
  return (
    <span className="dx-art">
      <DomainArt slug={domain.slug} title={domain.title} />
    </span>
  );
}

/** Decorative photo mosaic for the page hero (desktop). */
export function DomainMosaic() {
  const picks = domainGroups
    .map((group): string => group.slugs[0])
    .concat(["aep-assainissement", "rehabilitation"])
    .map((slug) => domains.find((domain) => domain.slug === slug))
    .filter((domain): domain is Domain => Boolean(domain) && hasImage(domainImage(domain!.slug)));
  if (picks.length < 4) return null;
  return (
    <div className="dx-mosaic" aria-hidden="true">
      {picks.slice(0, 6).map((domain, index) => (
        <a
          key={domain.slug}
          href={`#${domain.slug}`}
          tabIndex={-1}
          className="dx-mosaic-tile"
          style={{ animationDelay: `${0.35 + index * 0.08}s` }}
        >
          <img src={domainImage(domain.slug)} alt="" width={1200} height={900} />
          <span>{domain.title}</span>
        </a>
      ))}
    </div>
  );
}

/**
 * Desktop: numbered list + sticky viewer that follows hover, focus and scroll.
 * Below 1024px the viewer is hidden and each row shows its own photo and text.
 */
export function DomainExplorer() {
  const [filter, setFilter] = useState<string>(ALL);
  const [active, setActive] = useState<Domain>(ordered[0]!);
  const listRef = useRef<HTMLOListElement>(null);
  const hovering = useRef(false);
  const preloaded = useRef(false);

  const visible = useMemo(
    () =>
      filter === ALL
        ? ordered
        : ordered.filter((domain) => groupOf(domain.slug)?.id === filter),
    [filter],
  );
  const position = Math.max(0, visible.indexOf(active));

  const choose = (domain: Domain) => setActive(domain);
  const step = (direction: 1 | -1) =>
    setActive(visible[(position + direction + visible.length) % visible.length]!);

  // Keep the active domain inside the current filter.
  useEffect(() => {
    if (!visible.includes(active)) setActive(visible[0]!);
  }, [visible, active]);

  // Scroll spy: on desktop the row crossing the middle of the screen becomes active,
  // unless the pointer is already choosing one in the list.
  useEffect(() => {
    const list = listRef.current;
    if (!list || !window.matchMedia("(min-width: 1024px)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (hovering.current) return;
        const hit = entries.find((entry) => entry.isIntersecting);
        const slug = hit?.target.getAttribute("data-slug");
        const domain = slug ? ordered.find((item) => item.slug === slug) : undefined;
        if (domain) setActive(domain);
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    list.querySelectorAll("[data-slug]").forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [visible]);

  // Links like /domaines#beton-arme (site search, hero mosaic) open on that domain.
  useEffect(() => {
    const fromHash = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      const domain = ordered.find((item) => item.slug === slug);
      if (!domain) return;
      setFilter(ALL);
      setActive(domain);
      requestAnimationFrame(() =>
        document.getElementById(slug)?.scrollIntoView({ block: "center" }),
      );
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  // Warm the cache the first time the visitor reaches the list, so the viewer swaps instantly.
  const preload = () => {
    if (preloaded.current) return;
    preloaded.current = true;
    for (const domain of ordered) {
      const src = domainImage(domain.slug);
      if (hasImage(src)) new Image().src = src;
    }
  };

  const group = groupOf(active.slug);

  return (
    <div className="dx">
      <LayoutGroup>
        <div className="pg-filter dx-tabs" role="group" aria-label="Filtrer les domaines">
          {[{ id: ALL, title: "Tous" }, ...domainGroups].map((item) => {
            const count =
              item.id === ALL
                ? ordered.length
                : ordered.filter((domain) => groupOf(domain.slug)?.id === item.id).length;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {filter === item.id ? (
                  <m.span layoutId="dx-filter-pill" className="pg-filter-pill" />
                ) : null}
                <span className="pg-filter-label">
                  {item.title}
                  <small>{count}</small>
                </span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <div className="dx-layout">
        <ol
          ref={listRef}
          className="dx-list"
          onPointerEnter={() => {
            hovering.current = true;
            preload();
          }}
          onPointerLeave={() => (hovering.current = false)}
        >
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((domain) => {
              const isActive = domain === active;
              return (
                <m.li
                  key={domain.slug}
                  id={domain.slug}
                  data-slug={domain.slug}
                  layout="position"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="dx-item"
                >
                  <button
                    type="button"
                    className="dx-row"
                    aria-current={isActive || undefined}
                    onPointerEnter={() => choose(domain)}
                    onFocus={() => choose(domain)}
                    onClick={() => choose(domain)}
                  >
                    <span className="dx-row-media" aria-hidden="true">
                      <DomainVisual domain={domain} />
                    </span>
                    <span className="dx-row-num">{numberOf(domain)}</span>
                    <span className="dx-row-icon" aria-hidden="true">
                      <Icon name={domain.icon} size={18} />
                    </span>
                    <span className="dx-row-main">
                      <span className="dx-row-title">{domain.title}</span>
                      <span className="dx-row-group">{groupOf(domain.slug)?.title}</span>
                    </span>
                    <span className="dx-row-desc">{domain.description}</span>
                    <span className="dx-row-arrow" aria-hidden="true">
                      <ArrowRight size={18} />
                    </span>
                  </button>
                </m.li>
              );
            })}
          </AnimatePresence>
        </ol>

        <aside className="dx-viewer" aria-live="polite" aria-label="Domaine sélectionné">
          <div className="dx-stage">
            <AnimatePresence initial={false}>
              <m.div
                key={active.slug}
                className="dx-stage-media"
                initial={{ opacity: 0, clipPath: "inset(0 0 0 100%)" }}
                animate={{ opacity: 1, clipPath: "inset(0 0 0 0%)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <DomainVisual domain={active} sizes="(min-width: 1024px) 520px, 100vw" />
              </m.div>
            </AnimatePresence>
            <span className="dx-stage-fig">
              Fig. {numberOf(active)} / {pad(ordered.length)}
            </span>
            {group ? <span className="dx-stage-group">{group.title}</span> : null}
            <div className="dx-stage-nav">
              <button
                type="button"
                className="hm-round-btn dx-nav-btn"
                onClick={() => step(-1)}
                aria-label="Domaine précédent"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                className="hm-round-btn dx-nav-btn"
                onClick={() => step(1)}
                aria-label="Domaine suivant"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={active.slug}
              className="dx-info"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="dx-info-head">
                <span className="dx-info-num" aria-hidden="true">
                  {numberOf(active)}
                </span>
                <h3>{active.title}</h3>
              </div>
              <p>{active.description}</p>
            </m.div>
          </AnimatePresence>

          <div className="dx-progress" aria-hidden="true">
            {visible.map((domain) => (
              <span key={domain.slug} data-on={domain === active || undefined} />
            ))}
          </div>

          <Link to="/devis" className="hm-link dx-cta">
            Un projet dans ce domaine ? Demander un devis
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </aside>
      </div>
    </div>
  );
}
