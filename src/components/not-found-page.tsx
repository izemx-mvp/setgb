import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { BlueprintMotif } from "@/components/blueprint";

export function NotFoundPage() {
  useEffect(() => {
    document.title = "Page introuvable | S.E.T.G.B MAROC";
  }, []);
  return (
    <section className="status-page">
      <BlueprintMotif className="status-motif" draw />
      <h1>Page introuvable</h1>
      <p>Cette adresse ne correspond à aucune page du site. Le contenu a peut-être été déplacé.</p>
      <div className="button-row">
        <Link to="/" className="button button-primary">
          Accueil
        </Link>
        <Link to="/expertises" className="button button-outline">
          Expertises
        </Link>
        <Link to="/contact" className="button button-outline">
          Contact
        </Link>
      </div>
    </section>
  );
}
