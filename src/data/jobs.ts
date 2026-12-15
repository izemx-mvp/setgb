export type Job = {
  slug: string;
  title: string;
  contract: string;
  location: string;
  summary: string;
  skills: string[];
};

export const SPONTANEOUS_APPLICATION = "Candidature spontanée";

// CONTENU EXEMPLE À REMPLACER — offres indicatives, à confirmer avant publication.
export const jobs: Job[] = [
  {
    slug: "ingenieur-structure",
    title: "Ingénieur·e études de structure",
    contract: "CDI",
    location: "Fès",
    summary: "Participer aux études de conception et d'exécution des ouvrages de bâtiment.",
    skills: ["Calcul de structures", "Béton armé", "Coordination technique"],
  },
  {
    slug: "technicien-vrd",
    title: "Technicien·ne VRD",
    contract: "CDI",
    location: "Fès",
    summary: "Contribuer aux études de voirie, de réseaux et d'assainissement.",
    skills: ["Voirie et réseaux", "Plans techniques", "Travail en équipe"],
  },
  {
    slug: "stage-etudes-techniques",
    title: "Stage — études techniques",
    contract: "Stage",
    location: "Fès",
    summary: "Découvrir les différentes phases d'une mission de bureau d'études.",
    skills: ["Curiosité technique", "Rigueur", "Envie d'apprendre"],
  },
];
