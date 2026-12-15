export type ReferenceCategory = "Structure" | "VRD & hydraulique" | "Bâtiment" | "Pilotage";

export type Reference = {
  slug: string;
  title: string;
  city: string;
  clientType: string;
  /** Each mission points to the expertise page that covers it. */
  missions: { label: string; service: string }[];
  year: number;
  category: ReferenceCategory;
  summary: string;
  detail: string;
  /** Path under public/. The blueprint placeholder is shown until the file exists. */
  image: string;
};

export const missionLabel = (reference: Reference) =>
  reference.missions.map((mission) => mission.label).join(" · ");

// CONTENU EXEMPLE À REMPLACER — références illustratives, non attribuées à des clients nommés.
export const references: Reference[] = [
  {
    slug: "equipement-scolaire-fes",
    title: "Étude de structure d'un équipement scolaire",
    city: "Fès",
    clientType: "Équipement public",
    missions: [
      { label: "Structure", service: "etudes-d-execution" },
      { label: "Béton armé", service: "etudes-d-execution" },
    ],
    year: 2025,
    category: "Structure",
    summary: "Étude et coordination des éléments porteurs d'un équipement recevant du public.",
    detail:
      "L'établissement réunit des salles de classe, une administration et des espaces communs répartis sur plusieurs niveaux. L'étude a porté sur la descente de charges, le dimensionnement des éléments en béton armé et la prise en compte du risque sismique. Les plans ont été mis au point avec l'architecte pour préserver la lumière et les circulations.",
    image: "/images/references/equipement-scolaire-fes.webp",
  },
  {
    slug: "amenagement-urbain-meknes",
    title: "Aménagement d'un axe urbain",
    city: "Meknès",
    clientType: "Aménagement urbain",
    missions: [
      { label: "VRD", service: "etudes-d-execution" },
      { label: "Assainissement", service: "etudes-d-execution" },
    ],
    year: 2024,
    category: "VRD & hydraulique",
    summary: "Étude des réseaux et de l'organisation des circulations sur un axe urbain.",
    detail:
      "Le projet requalifie un axe fréquenté en redonnant de la place aux piétons et en reprenant les réseaux enterrés. L'étude a couvert le profil de la voirie, la collecte des eaux pluviales et la coordination avec les réseaux existants. Le phasage a été conçu pour maintenir la circulation et l'accès aux commerces pendant les travaux.",
    image: "/images/references/amenagement-urbain-meknes.webp",
  },
  {
    slug: "residence-commerces-fes",
    title: "Résidence et commerces de proximité",
    city: "Fès",
    clientType: "Programme immobilier",
    missions: [
      { label: "Lots techniques", service: "etudes-d-execution" },
      { label: "Coordination", service: "coordination" },
    ],
    year: 2024,
    category: "Bâtiment",
    summary: "Coordination technique d'un programme mixte à l'échelle d'un îlot.",
    detail:
      "Ce programme associe des logements en étages et des commerces en rez-de-chaussée. La mission a consisté à faire la synthèse entre la structure, les fluides et l'électricité afin de repérer les conflits avant le chantier. Les réservations et les passages de gaines ont été fixés en amont avec chaque lot.",
    image: "/images/references/residence-commerces-fes.webp",
  },
  {
    slug: "ouvrage-hydraulique-ifrane",
    title: "Ouvrage de régulation hydraulique",
    city: "Ifrane",
    clientType: "Ouvrage hydraulique",
    missions: [
      { label: "Hydraulique", service: "barrages" },
      { label: "Étude technique", service: "etudes-de-faisabilite" },
    ],
    year: 2023,
    category: "VRD & hydraulique",
    summary: "Étude de fonctionnement et de dimensionnement d'un ouvrage lié à l'eau.",
    detail:
      "Situé dans un contexte de moyenne montagne, l'ouvrage régule des débits très variables selon les saisons. L'étude a croisé les données hydrologiques disponibles, le fonctionnement attendu et les conditions d'exploitation. Plusieurs variantes d'évacuation des crues ont été comparées avant de retenir la solution la plus simple à entretenir.",
    image: "/images/references/ouvrage-hydraulique-ifrane.webp",
  },
  {
    slug: "rehabilitation-taza",
    title: "Réhabilitation d'un bâtiment existant",
    city: "Taza",
    clientType: "Bâtiment existant",
    missions: [
      { label: "Diagnostic", service: "etudes-prealables" },
      { label: "Structure", service: "etudes-d-execution" },
    ],
    year: 2025,
    category: "Structure",
    summary: "Analyse de l'existant et recommandations pour organiser les travaux.",
    detail:
      "Le bâtiment présentait des fissures et des reprises successives dont l'historique était mal documenté. Le diagnostic a permis de relever les désordres visibles, d'en rechercher les causes et de hiérarchiser les interventions. Des solutions de renforcement compatibles avec l'occupation partielle des lieux ont ensuite été proposées.",
    image: "/images/references/rehabilitation-taza.webp",
  },
  {
    slug: "pole-administratif-meknes",
    title: "Pôle administratif de proximité",
    city: "Meknès",
    clientType: "Équipement public",
    missions: [
      { label: "Faisabilité", service: "etudes-de-faisabilite" },
      { label: "Pilotage", service: "pilotage" },
    ],
    year: 2023,
    category: "Pilotage",
    summary: "Cadrage du programme, des contraintes et des principales étapes de réalisation.",
    detail:
      "Le projet regroupe plusieurs services administratifs sur un même site pour simplifier l'accueil du public. L'étude de faisabilité a comparé des scénarios d'implantation selon leur coût, leur accessibilité et leurs contraintes techniques. Un calendrier directeur et un suivi des décisions ont ensuite guidé les étapes de réalisation.",
    image: "/images/references/pole-administratif-meknes.webp",
  },
  {
    slug: "voirie-fes-nord",
    title: "Voirie et réseaux d'un secteur résidentiel",
    city: "Fès",
    clientType: "Aménagement urbain",
    missions: [
      { label: "Voirie", service: "etudes-d-execution" },
      { label: "Réseaux AEP", service: "etudes-d-execution" },
    ],
    year: 2024,
    category: "VRD & hydraulique",
    summary: "Étude des aménagements extérieurs et des réseaux associés.",
    detail:
      "Le secteur, implanté sur un terrain en pente, devait être desservi par de nouvelles voies et raccordé aux réseaux existants. L'étude a défini les tracés, les profils et les structures de chaussée, ainsi que le réseau d'alimentation en eau potable. Les tranchées communes ont été coordonnées avec l'assainissement pour limiter les reprises.",
    image: "/images/references/voirie-fes-nord.webp",
  },
  {
    slug: "batiment-activites-fes",
    title: "Bâtiment d'activités et locaux techniques",
    city: "Fès",
    clientType: "Programme privé",
    missions: [
      { label: "Études d'exécution", service: "etudes-d-execution" },
      { label: "OPC", service: "ordonnancement" },
    ],
    year: 2025,
    category: "Bâtiment",
    summary: "Préparation des études d'exécution et organisation des interfaces chantier.",
    detail:
      "Le bâtiment combine une halle d'activités, des bureaux et des locaux techniques aux exigences différentes. Les études d'exécution ont précisé la structure, les charges d'exploitation et les réservations des équipements. Le planning a ensuite ordonné les interventions des lots, avec un suivi régulier des points de coordination.",
    image: "/images/references/batiment-activites-fes.webp",
  },
];

export const referenceCategories = [...new Set(references.map((item) => item.category))];
