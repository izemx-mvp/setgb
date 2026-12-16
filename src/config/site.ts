export const site = {
  name: "S.E.T.G.B MAROC",
  siteUrl: "https://setgb-maroc.com",
  tagline: "Ingénierie - Conseil - Expertise",
  description:
    "Bureau d'études techniques pluridisciplinaire à Fès : structure, lots techniques, VRD, assainissement, hydraulique et pilotage de projets.",
  address: "42, Avenue Hassan II, 1er étage, Ville Nouvelle, Fès",
  city: "Fès",
  phones: ["+212 5 35 65 03 26", "+212 5 35 93 07 95"],
  // Temporary: this is a landline. Replace it with the client's WhatsApp mobile number.
  whatsapp: "+212 5 35 65 03 26",
  whatsappMessage: "Bonjour SETGB, je souhaite des informations sur un projet.",
  email: "setgb@setgb-maroc.com",
  serviceArea: ["Fès-Meknès", "Tout le Maroc"],
  hours: [
    { days: "Lundi – Vendredi", hours: "9h – 16h30" },
    { days: "Samedi", hours: "9h – 13h" },
    { days: "Dimanche", hours: "Fermé" },
  ],
  // CONTENU EXEMPLE À REMPLACER — chiffres de présentation à valider par l'équipe.
  stats: [
    { value: 150, suffix: "+", label: "projets étudiés" },
    { value: 16, suffix: "", label: "domaines d'intervention" },
    { value: 9, suffix: "", label: "expertises" },
    { value: 100, suffix: "%", label: "approche pluridisciplinaire" },
  ],
  values: [
    {
      title: "Expérience",
      description:
        "Une lecture globale des contraintes techniques, réglementaires et opérationnelles.",
      detail:
        "Chaque projet s'inscrit dans un site, un budget, un cadre réglementaire et un calendrier. Nous lisons ces contraintes ensemble, dès le départ, pour proposer des solutions qui tiennent sur le papier comme sur le chantier.",
    },
    {
      title: "Sérieux",
      description:
        "Des études structurées, des hypothèses explicites et des livrables exploitables.",
      detail:
        "Nos notes et nos plans énoncent clairement leurs hypothèses et leurs limites. Les entreprises savent quoi exécuter, le maître d'ouvrage sait ce qu'il valide, et les décisions restent traçables.",
    },
    {
      title: "Réactivité",
      description: "Un dialogue direct pour garder le projet lisible à chaque étape.",
      detail:
        "Une question de chantier n'attend pas la prochaine réunion. Nous privilégions les échanges directs avec l'architecte, les entreprises et le maître d'ouvrage afin de lever rapidement les points bloquants.",
    },
  ],
  clientTypes: [
    "Maîtres d'ouvrage publics",
    "Collectivités territoriales",
    "Promoteurs",
    "Architectes",
    "Entreprises de travaux",
    "Particuliers",
  ],
  method: [
    "Études préalables",
    "Faisabilité",
    "Cahier des charges",
    "Exécution",
    "Ordonnancement",
    "Coordination & pilotage",
    "Réception",
  ],
  // Lines are hidden on the legal page while these are empty.
  legal: { rc: "", ice: "" },
  // Add { label: url } pairs when the official pages exist; nothing is rendered while empty.
  socials: {} as Record<string, string>,
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
export const whatsappUrl = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(site.whatsappMessage)}`;
// Official Google Business Profile of S.E.T.G.B MAROC.
export const mapUrl = "https://maps.app.goo.gl/oDDZ8s3haYadebjMA";
export const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3306.062151828654!2d-5.00118192428393!3d34.042276773161326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd9f8b3ddef920b5%3A0x8cccde817b5cdb85!2ssetgb%20maroc!5e0!3m2!1sfr!2sma!4v1797352619131!5m2!1sfr!2sma";
/** Office coordinates, taken from the Google Business Profile embed. */
export const geo = { latitude: 34.0422768, longitude: -5.0011819 };
