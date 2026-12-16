import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { mapEmbedUrl, mapUrl, site, telHref } from "@/config/site";

export function MapFrame() {
  return (
    <iframe
      className="map-frame"
      src={mapEmbedUrl}
      title={`Carte : ${site.name}, ${site.address}`}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  );
}

export function HoursList() {
  return (
    <dl className="hours-list">
      {site.hours.map((item) => (
        <div key={item.days}>
          <dt>{item.days}</dt>
          <dd>{item.hours}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ContactDetails({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <div className="contact-details">
      <div className="contact-item">
        <MapPin aria-hidden="true" size={22} />
        <Heading>Adresse</Heading>
        <p>{site.address}</p>
        <a href={mapUrl} target="_blank" rel="noreferrer">
          Voir sur la carte
        </a>
      </div>
      <div className="contact-item">
        <Phone aria-hidden="true" size={22} />
        <Heading>Téléphones</Heading>
        {site.phones.map((phone) => (
          <a key={phone} href={telHref(phone)}>
            {phone}
          </a>
        ))}
      </div>
      <div className="contact-item">
        <Mail aria-hidden="true" size={22} />
        <Heading>E-mail</Heading>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
      <div className="contact-item">
        <Clock aria-hidden="true" size={22} />
        <Heading>Horaires</Heading>
        <HoursList />
      </div>
    </div>
  );
}
