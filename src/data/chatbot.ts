import { mapUrl, site, telHref, whatsappUrl } from "@/config/site";
import { domains } from "@/data/domains";
import { references } from "@/data/references";
import { serviceFamilies, services, type ServiceFamilyId } from "@/data/services";

/** `to` is an internal path ("/devis", "/domaines#opc") or an absolute tel:/mailto:/https: URL. */
export type ChatLink = { label: string; to: string };

export type ChatIntent = {
  id: string;
  /** Lowercase, unaccented, singular is enough: the engine handles plurals and accents. */
  keywords: string[];
  answer: string;
  quickReplies?: string[];
  links?: ChatLink[];
  /** Multiplier used to rank intents that match equally well. Defaults to 1. */
  weight?: number;
};

const [mainPhone = "", secondPhone = ""] = site.phones;

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
const listing = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(", ")} et ${items.at(-1)}` : (items[0] ?? "");

const quoteLink: ChatLink = { label: "Demander un devis", to: "/devis" };
const callLink: ChatLink = { label: "Appeler", to: telHref(mainPhone) };
const whatsappLink: ChatLink = { label: "WhatsApp", to: whatsappUrl };
const serviceLink = (service: (typeof services)[number]): ChatLink => ({
  label: service.title,
  to: `/expertises/${service.slug}`,
});

export const quickReplies = [
  "Nos expertises",
  "Demander un devis",
  "Horaires",
  "Où êtes-vous ?",
  "Nos références",
];

export const welcome =
  "Bonjour et bienvenue chez S.E.T.G.B MAROC. Je peux vous renseigner sur nos expertises, nos coordonnées ou votre demande de devis. Que souhaitez-vous savoir ?";

export const fallback: ChatIntent = {
  id: "fallback",
  keywords: [],
  answer:
    "Je n'ai pas toute l'information pour vous répondre précisément. Notre équipe peut vous aider directement :",
  links: [quoteLink, callLink, whatsappLink],
};

const generalIntents: ChatIntent[] = [
  {
    id: "salutation",
    keywords: ["bonjour", "bonsoir", "salut", "salam", "hello", "coucou", "assalam", "slt", "bjr"],
    answer: welcome,
    quickReplies,
    // Greetings usually open a real question: let any other topic win.
    weight: 0.4,
  },
  {
    id: "presentation",
    keywords: [
      "qui etes vous",
      "presentation",
      "presentez vous",
      "bureau d etude",
      "setgb",
      "votre societe",
      "votre entreprise",
      "que faites vous",
      "c est quoi",
    ],
    answer:
      "S.E.T.G.B MAROC est un bureau d'études techniques pluridisciplinaire basé à Fès. Une même équipe réunit la structure, les lots techniques, la voirie, l'assainissement et le pilotage de projets.",
    links: [{ label: "Découvrir le bureau", to: "/le-bureau" }],
    quickReplies: ["Nos expertises", "Vos domaines d'intervention", "Nos références"],
    weight: 0.8,
  },
  {
    id: "expertises",
    keywords: ["expertise", "service", "prestation", "competence", "mission", "offre", "metier"],
    answer: `Nous proposons ${services.length} expertises, du premier cadrage jusqu'à la réception des travaux. Choisissez celle qui vous intéresse\u00a0:`,
    links: services.map(serviceLink),
    quickReplies: ["Demander un devis", "Vos domaines d'intervention", "Nos références"],
  },
  {
    id: "domaines",
    keywords: ["domaine", "domaine d intervention", "specialite", "lot technique"],
    answer: `Nous couvrons ${domains.length} domaines\u00a0: ${listing(domains.map((domain) => (domain.title === "OPC" || domain.title.startsWith("AEP") ? domain.title : lowerFirst(domain.title))))}.`,
    links: [{ label: "Voir les domaines", to: "/domaines" }],
    quickReplies: ["Nos expertises", "Demander un devis"],
  },
  {
    id: "devis",
    keywords: [
      "devis",
      "prix",
      "tarif",
      "cout",
      "combien",
      "honoraire",
      "budget",
      "estimation",
      "facturation",
      "cher",
    ],
    answer:
      "Le prix dépend de la nature du projet, de sa taille et des études à réaliser. Décrivez-nous votre besoin en quelques minutes et nous vous ferons une proposition adaptée.",
    links: [quoteLink],
    quickReplies: ["Délai de réponse", "Nos expertises", "Vous appeler"],
    weight: 1.9,
  },
  {
    id: "delai",
    keywords: [
      "delai de reponse",
      "delai",
      "combien de temps",
      "sous combien",
      "quand aurai je",
      "48h",
      "rapidement",
    ],
    answer: "Nous revenons vers vous rapidement, en général sous 48h ouvrées.",
    links: [quoteLink],
    quickReplies: ["Horaires", "Vous appeler"],
    weight: 1.7,
  },
  {
    id: "horaires",
    keywords: [
      "horaire",
      "heure",
      "ouvert",
      "ouverture",
      "ferme",
      "fermeture",
      "samedi",
      "dimanche",
      "quand etes vous",
    ],
    answer: `Nos horaires\u00a0: ${site.hours.map((item) => `${item.days.toLowerCase()} ${lowerFirst(item.hours)}`).join(", ")}.`,
    links: [callLink],
    quickReplies: ["Où êtes-vous ?", "Demander un devis"],
    weight: 1.2,
  },
  {
    id: "adresse",
    keywords: [
      "adresse",
      "localisation",
      "ou etes vous",
      "ou etes",
      "ou se trouve",
      "ou est",
      "ou vous trouver",
      "situe",
      "locaux",
      "carte",
      "itineraire",
      "plan d acces",
      "venir",
    ],
    answer: `Notre bureau se trouve au ${site.address}.`,
    links: [
      { label: "Voir sur la carte", to: mapUrl },
      { label: "Page contact", to: "/contact" },
    ],
    quickReplies: ["Horaires", "Vous appeler"],
    weight: 1.2,
  },
  {
    id: "contact",
    keywords: [
      "telephone",
      "contact",
      "contacter",
      "email",
      "e mail",
      "mail",
      "appeler",
      "joindre",
      "numero",
      "whatsapp",
      "rendez vous",
      "rdv",
    ],
    answer: `Vous pouvez nous joindre au ${mainPhone} ou au ${secondPhone}, ou par e-mail à ${site.email}.`,
    links: [callLink, { label: "Écrire un e-mail", to: `mailto:${site.email}` }, whatsappLink],
    quickReplies: ["Horaires", "Où êtes-vous ?"],
    weight: 1.1,
  },
  {
    id: "zone",
    keywords: [
      "zone",
      "zone d intervention",
      "region",
      "ville",
      "tout le maroc",
      "maroc",
      "deplacement",
      "casablanca",
      "rabat",
      "meknes",
      "tanger",
      "marrakech",
      "agadir",
      "oujda",
      "ifrane",
      "taza",
      "sefrou",
    ],
    answer:
      "Nous sommes basés à Fès et intervenons en priorité dans la région Fès-Meknès, ainsi que dans tout le Maroc selon les projets.",
    links: [{ label: "Notre zone d'intervention", to: "/le-bureau#zone" }],
    quickReplies: ["Nos références", "Demander un devis"],
    weight: 0.9,
  },
  {
    id: "references",
    keywords: ["reference", "projet realise", "realisation", "portfolio", "exemple de projet"],
    answer: `Nos références couvrent la structure, la voirie, l'hydraulique, le bâtiment et le pilotage, notamment à ${listing([...new Set(references.map((item) => item.city))])}.`,
    links: [{ label: "Voir nos références", to: "/references" }],
    quickReplies: ["Nos expertises", "Demander un devis"],
    weight: 1.1,
  },
  {
    id: "clients",
    keywords: [
      "client",
      "type de client",
      "particulier",
      "promoteur",
      "architecte",
      "collectivite",
      "commune",
      "maitre d ouvrage",
      "avec qui",
      "maison",
      "villa",
    ],
    answer: `Nous travaillons avec différents profils\u00a0: ${listing(site.clientTypes.map(lowerFirst))}.`,
    links: [quoteLink],
    quickReplies: ["Nos références", "Nos expertises"],
  },
  {
    id: "chantier",
    keywords: [
      "chantier",
      "suivi de travaux",
      "suivi des travaux",
      "suivi de chantier",
      "travaux",
      "accompagnement",
      "accompagner",
      "reception",
    ],
    answer:
      "Oui, nous accompagnons les projets jusqu'au chantier : pilotage de l'avancement, coordination des intervenants et assistance à la réception.",
    links: services
      .filter((service) => ["pilotage", "coordination"].includes(service.slug))
      .map(serviceLink),
    quickReplies: ["Demander un devis", "Nos références"],
    weight: 1.1,
  },
  {
    id: "recrutement",
    keywords: [
      "recrutement",
      "recruter",
      "recrute",
      "emploi",
      "stage",
      "stagiaire",
      "candidature",
      "cv",
      "poste",
      "travailler chez vous",
      "travailler avec vous",
      "embauche",
      "postuler",
      "carriere",
    ],
    answer:
      "Vous pouvez consulter nos offres et envoyer votre candidature, y compris spontanée, depuis la page Recrutement.",
    links: [{ label: "Voir le recrutement", to: "/recrutement" }],
    quickReplies: ["Qui êtes-vous ?", "Où êtes-vous ?"],
    weight: 1.4,
  },
  {
    id: "cloture",
    keywords: ["merci", "au revoir", "bonne journee", "bonne soiree", "a bientot", "parfait"],
    answer:
      "Merci à vous et à bientôt. Notre équipe reste disponible si vous avez une autre question sur votre projet.",
    quickReplies: ["Demander un devis", "Vous appeler"],
    weight: 0.5,
  },
];

const familyKeywords: Record<ServiceFamilyId, string[]> = {
  etudes: ["etude", "etude technique", "ingenierie"],
  opc: ["opc", "management", "gestion de chantier", "ordonnancement pilotage coordination"],
  hydraulique: ["ouvrage hydraulique", "ouvrage lie a l eau"],
};

const familyIntents: ChatIntent[] = serviceFamilies.map((family) => ({
  id: `famille-${family.id}`,
  keywords: familyKeywords[family.id],
  answer: family.intro,
  links: services.filter((service) => service.family === family.id).map(serviceLink),
  quickReplies: ["Demander un devis", "Nos références"],
  weight: family.id === "etudes" ? 0.8 : 1.3,
}));

const serviceIntents: ChatIntent[] = services.map((service) => ({
  id: `service-${service.slug}`,
  keywords: [service.title, ...service.keywords],
  answer: `${service.title}\u00a0: ${lowerFirst(service.short)}`,
  links: [
    { label: "En savoir plus", to: `/expertises/${service.slug}` },
    { label: "Demander un devis", to: `/devis?service=${service.slug}` },
  ],
  quickReplies: ["Nos expertises", "Nos références", "Délai de réponse"],
  weight: 1.1,
}));

const domainIntents: ChatIntent[] = domains.map((domain) => ({
  id: `domaine-${domain.slug}`,
  keywords: [domain.title, ...domain.keywords],
  answer: `Oui, nous intervenons dans ce domaine. ${domain.title}\u00a0: ${lowerFirst(domain.description)}`,
  links: [{ label: "Voir ce domaine", to: `/domaines#${domain.slug}` }, quoteLink],
  quickReplies: ["Nos expertises", "Nos références"],
}));

export const intents: ChatIntent[] = [
  ...generalIntents,
  ...familyIntents,
  ...serviceIntents,
  ...domainIntents,
];
