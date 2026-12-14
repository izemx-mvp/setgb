export const site = {
  name: "S.E.T.G.B MAROC",
  tagline: "Ingénierie - Conseil - Expertise",
  description:
    "Bureau d'études techniques pluridisciplinaire à Fès : structure, lots techniques, VRD, assainissement, hydraulique et pilotage de projets.",
  address: "42, Avenue Hassan II, 1er étage, Ville Nouvelle, Fès",
  city: "Fès",
  phones: ["+212 5 35 65 03 26", "+212 5 35 93 07 95"],
  whatsapp: "+212 5 35 65 03 26",
  email: "setgb@setgb-maroc.com",
  serviceArea: ["Fès-Meknès", "Tout le Maroc"],
  hours: [
    { days: "Lundi – Vendredi", hours: "9h – 16h30" },
    { days: "Samedi", hours: "9h – 13h" },
    { days: "Dimanche", hours: "Fermé" },
  ],
  // CONTENU EXEMPLE À REMPLACER — chiffres de présentation à valider par l'équipe.
  stats: [
    { value: 9, suffix: "", label: "expertises complémentaires" },
    { value: 7, suffix: "", label: "étapes clés de mission" },
    { value: 4, suffix: "", label: "profils de partenaires" },
    { value: 1, suffix: "", label: "fil conducteur : votre projet" },
  ],
  values: [
    {
      title: "Expérience",
      description: "Une lecture globale des contraintes techniques, réglementaires et opérationnelles.",
    },
    {
      title: "Sérieux",
      description: "Des études structurées, des hypothèses explicites et des livrables exploitables.",
    },
    {
      title: "Réactivité",
      description: "Un dialogue direct pour garder le projet lisible à chaque étape.",
    },
  ],
  clientTypes: ["Maîtres d'ouvrage publics", "Promoteurs", "Architectes", "Entreprises de travaux"],
  method: [
    "Études préalables",
    "Faisabilité",
    "Cahier des charges",
    "Exécution",
    "Ordonnancement",
    "Coordination & pilotage",
    "Réception",
  ],
} as const;

export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`;
