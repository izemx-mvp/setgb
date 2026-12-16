import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BlueprintMotif } from "@/components/blueprint";

export function NotFoundPage() {
  useEffect(() => {
    document.title = "Page introuvable | S.E.T.G.B MAROC";
  }, []);
  return (
    <section className="pg-404">
      <div className="hm-hero-grid" aria-hidden="true" />
      <div className="hm-grain" aria-hidden="true" />
      <BlueprintMotif className="pg-404-motif" draw dimensions />
      <div className="hm-hero-frame pg-hero-frame" aria-hidden="true">
        <span className="hm-corner hm-corner-tl" />
        <span className="hm-corner hm-corner-tr" />
        <span className="hm-corner hm-corner-bl" />
        <span className="hm-corner hm-corner-br" />
        <span className="hm-hud hm-hud-tr">Erreur 404 · Plan introuvable</span>
      </div>
      <div className="page-container pg-404-inner">
        <p className="pg-404-code" aria-hidden="true">
          404
        </p>
        <h1 className="pg-hero-title">
          <span className="hm-line">
            <span className="hm-line-inner">Page</span>
          </span>
          <span className="hm-line">
            <span className="hm-line-inner hm-line-accent" style={{ animationDelay: "0.1s" }}>
              introuvable.
            </span>
          </span>
        </h1>
        <p className="pg-hero-lead">
          Cette adresse ne correspond à aucune page du site. Le contenu a peut-être été déplacé.
        </p>
        <div className="hm-hero-actions">
          <Link to="/" className="hm-btn hm-btn-primary">
            <span>Retour à l'accueil</span>
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
          <Link to="/expertises" className="hm-btn hm-btn-glass">
            <span>Nos expertises</span>
          </Link>
          <Link to="/contact" className="hm-btn hm-btn-glass">
            <span>Contact</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
