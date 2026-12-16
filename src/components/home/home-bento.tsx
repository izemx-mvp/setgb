import { Link } from "@tanstack/react-router";
import { ArrowRight, Gauge, ShieldCheck, Sparkles } from "lucide-react";
import { Icon } from "@/components/icons";
import { Stagger, StaggerItem, Reveal } from "@/components/motion";
import { SiteImage } from "@/components/site-image";
import { site } from "@/config/site";
import { pageImages } from "@/data/images";

const valueIcons = [Sparkles, ShieldCheck, Gauge];

export function HomeBento() {
  return (
    <section className="hm-section hm-bento-section" aria-labelledby="hm-bento-title">
      <div className="page-container">
        <Reveal className="hm-head">
          <div className="hm-section-label">
            <span>05</span> Nos valeurs
          </div>
          <h2 id="hm-bento-title" className="hm-title">
            Ce que vous pouvez
            <br />
            <em>attendre de nous.</em>
          </h2>
        </Reveal>

        <Stagger className="hm-bento">
          <StaggerItem className="hm-tile hm-tile-photo hm-tile-team">
            <SiteImage
              src={pageImages.recruitment}
              alt="L'équipe du bureau d'études autour de plans de construction"
              icon="Architectes"
              className="hm-tile-image"
            />
            <div className="hm-tile-overlay">
              <p className="hm-tile-quote">
                Ingénieurs et techniciens réunis autour d'un même projet : le vôtre.
              </p>
              <Link to="/le-bureau" className="hm-link hm-link-light">
                Découvrir le bureau <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </div>
          </StaggerItem>

          {site.values.map((value, index) => {
            const ValueIcon = valueIcons[index] ?? Sparkles;
            return (
              <StaggerItem
                key={value.title}
                className={`hm-tile hm-tile-value ${index === 0 ? "hm-tile-dark" : ""} ${index === 2 ? "hm-tile-wide" : ""}`}
              >
                <span className="hm-tile-icon" aria-hidden="true">
                  <ValueIcon size={22} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </StaggerItem>
            );
          })}

          <StaggerItem className="hm-tile hm-tile-clients">
            <h3>Ils nous font confiance</h3>
            <ul>
              {site.clientTypes.map((client) => (
                <li key={client}>
                  <Icon name={client} size={18} />
                  {client}
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem className="hm-tile hm-tile-photo hm-tile-office">
            <SiteImage
              src={pageImages.office}
              alt="Bureau d'études S.E.T.G.B en Ville Nouvelle de Fès"
              icon="Architectes"
              className="hm-tile-image"
            />
            <div className="hm-tile-overlay">
              <p className="hm-tile-caption">Ville Nouvelle, Fès</p>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
