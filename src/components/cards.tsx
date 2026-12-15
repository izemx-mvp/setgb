import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { Icon } from "@/components/icons";
import { SiteImage } from "@/components/site-image";
import { missionLabel, type Reference } from "@/data/references";
import type { Service } from "@/data/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link to="/expertises/$slug" params={{ slug: service.slug }} className="card service-card">
      <span className="card-icon">
        <Icon name={service.icon} />
      </span>
      <h3>{service.title}</h3>
      <p>{service.short}</p>
      <span className="card-more">
        En savoir plus <ArrowRight aria-hidden="true" size={16} />
      </span>
    </Link>
  );
}

export function ReferenceCard({ reference }: { reference: Reference }) {
  return (
    <Link to="/references/$slug" params={{ slug: reference.slug }} className="card reference-card">
      <div className="reference-visual">
        <SiteImage
          src={reference.image}
          alt={`${reference.title}, ${reference.city}`}
          icon={reference.category}
          width={1600}
          height={1200}
        />
        <span className="reference-tag">{reference.category}</span>
      </div>
      <div className="reference-body">
        <h3>{reference.title}</h3>
        <p className="reference-place">
          <MapPin aria-hidden="true" size={15} /> {reference.city}, {reference.year}
        </p>
        <dl>
          <div>
            <dt>Type</dt>
            <dd>{reference.clientType}</dd>
          </div>
          <div>
            <dt>Mission</dt>
            <dd>{missionLabel(reference)}</dd>
          </div>
        </dl>
      </div>
    </Link>
  );
}
