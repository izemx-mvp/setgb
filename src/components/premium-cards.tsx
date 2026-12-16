import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SiteImage } from "@/components/site-image";
import { missionLabel, type Reference } from "@/data/references";

/** Full-bleed photo card for a reference, same look as the home carousel. */
export function ReferenceTile({
  reference,
  index,
  total,
  tall = false,
}: {
  reference: Reference;
  /** Shown as "01 / 08" when given. */
  index?: number;
  total?: number;
  tall?: boolean;
}) {
  return (
    <Link
      to="/references/$slug"
      params={{ slug: reference.slug }}
      className={`hm-ref-card pg-ref-tile ${tall ? "pg-ref-tile-tall" : ""}`}
    >
      <SiteImage
        src={reference.image}
        alt={`${reference.title}, ${reference.city}`}
        icon={reference.category}
        width={1600}
        height={1200}
        className="hm-ref-image"
      />
      {index !== undefined && total !== undefined ? (
        <span className="hm-ref-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      ) : null}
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
  );
}
