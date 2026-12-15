export type ServiceFamilyId = "etudes" | "opc" | "hydraulique";

export const serviceFamilies: { id: ServiceFamilyId; title: string; intro: string }[] = [
  {
    id: "etudes",
    title: "Études",
    intro:
      "Du premier cadrage aux plans d'exécution, des études techniques qui éclairent les choix et préparent le chantier.",
  },
  {
    id: "opc",
    title: "Management de projet (OPC)",
    intro:
      "Ordonnancement, pilotage et coordination : une organisation claire pour tenir les délais, les coûts et la qualité.",
  },
  {
    id: "hydraulique",
    title: "Ouvrages hydrauliques",
    intro:
      "Barrages, retenues et ouvrages de régulation, étudiés avec une attention constante à la sécurité.",
  },
];

export type Service = {
  slug: string;
  family: ServiceFamilyId;
  /** Words visitors use for this service (used by the assistant). */
  keywords: string[];
  /** "Ce que nous faisons" */
  actions: string[];
  /** Path under public/. The blueprint placeholder is shown until the file exists. */
  image: string;
  title: string;
  short: string;
  intro: string;
  icon: string;
  deliverables: string[];
  steps: string[];
};

// The nine public expertise pages requested for the initial site release.
export const services: Service[] = [
  {
    slug: "etudes-prealables",
    family: "etudes",
    keywords: ["etude prealable", "etudes prealables", "esquisse", "cadrage"],
    actions: [
      "Recueil des besoins et des objectifs du maître d'ouvrage",
      "Visite du site et relevé des contraintes d'accès, de relief et de voisinage",
      "Analyse des données disponibles : topographie, géotechnique, réseaux, urbanisme",
      "Identification des études complémentaires à engager",
      "Première estimation des enjeux techniques, de coût et de délai",
    ],
    image: "/images/expertises/etudes-prealables.webp",
    title: "Études préalables",
    short: "Cadrer les enjeux et comprendre les contraintes avant d'engager les études.",
    intro:
      "Nous posons les premières bases techniques et opérationnelles pour donner au projet un cadre clair.",
    icon: "ScanSearch",
    deliverables: [
      "Analyse du besoin et du site",
      "Repérage des contraintes",
      "Note de cadrage et premières orientations",
    ],
    steps: ["Écoute du besoin", "Lecture du site et des données", "Restitution des enjeux"],
  },
  {
    slug: "etudes-de-faisabilite",
    family: "etudes",
    keywords: ["faisabilite", "variante", "scenario"],
    actions: [
      "Définition de plusieurs scénarios techniques et d'implantation",
      "Vérification des contraintes réglementaires et géotechniques",
      "Estimation des coûts d'investissement et d'exploitation",
      "Évaluation des délais et des risques propres à chaque option",
      "Recommandation argumentée pour engager la suite",
    ],
    image: "/images/expertises/etudes-de-faisabilite.webp",
    title: "Études de faisabilité",
    short: "Comparer les scénarios, les coûts et les contraintes pour décider avec méthode.",
    intro:
      "Une étude de faisabilité transforme une intention en options comparables, documentées et réalistes.",
    icon: "Scale",
    deliverables: [
      "Scénarios d'aménagement",
      "Évaluation technique et économique",
      "Recommandation argumentée",
    ],
    steps: ["Collecte des données", "Comparaison des variantes", "Aide au choix"],
  },
  {
    slug: "cahiers-des-charges",
    family: "etudes",
    keywords: [
      "cahier des charges",
      "cahiers des charges",
      "cps",
      "cctp",
      "appel d offres",
      "consultation",
    ],
    actions: [
      "Traduction des objectifs en exigences techniques mesurables",
      "Définition des limites de prestations entre les lots",
      "Rédaction des prescriptions et des descriptifs techniques",
      "Préparation des bordereaux et des devis quantitatifs estimatifs",
      "Assistance à l'analyse des offres des entreprises",
    ],
    image: "/images/expertises/cahiers-des-charges.webp",
    title: "Cahiers des charges",
    short: "Formaliser les attentes et les exigences pour consulter les entreprises.",
    intro: "Nous traduisons les objectifs du maître d'ouvrage en exigences lisibles et mesurables.",
    icon: "ClipboardList",
    deliverables: [
      "Programme technique",
      "Prescriptions et limites de prestations",
      "Pièces de consultation",
    ],
    steps: ["Définition des objectifs", "Rédaction des exigences", "Relecture et finalisation"],
  },
  {
    slug: "etudes-d-execution",
    family: "etudes",
    keywords: ["etude d execution", "execution", "note de calcul", "plan d execution"],
    actions: [
      "Calcul et dimensionnement des structures en béton armé et en charpente métallique",
      "Plans de coffrage, de ferraillage et détails d'assemblage",
      "Études des lots techniques : fluides, courants forts et faibles",
      "Plans de voirie, de réseaux et d'assainissement",
      "Synthèse entre les lots et repérage des conflits",
      "Mise à jour des plans selon les conditions du chantier",
    ],
    image: "/images/expertises/etudes-d-execution.webp",
    title: "Études d'exécution",
    short: "Développer les études techniques nécessaires à la réalisation des ouvrages.",
    intro:
      "Les études d'exécution assurent la cohérence des choix techniques avec les conditions de mise en œuvre.",
    icon: "Ruler",
    deliverables: ["Notes de calcul", "Plans et détails techniques", "Synthèse des interfaces"],
    steps: ["Vérification des données d'entrée", "Calcul et conception", "Coordination des plans"],
  },
  {
    slug: "ordonnancement",
    family: "opc",
    keywords: ["ordonnancement", "planning", "calendrier", "delai de chantier"],
    actions: [
      "Découpage du projet en tâches et en zones d'intervention",
      "Identification des dépendances et du chemin critique",
      "Élaboration du planning directeur et des plannings détaillés",
      "Anticipation des approvisionnements et des interventions sensibles",
      "Actualisation du calendrier et propositions de rattrapage",
    ],
    image: "/images/expertises/ordonnancement.webp",
    title: "Ordonnancement",
    short: "Structurer les séquences et anticiper les dépendances entre interventions.",
    intro:
      "L'ordonnancement rend le déroulement du chantier plus lisible et met en évidence les points sensibles.",
    icon: "CalendarDays",
    deliverables: [
      "Planning directeur",
      "Enchaînement des tâches",
      "Repérage des jalons critiques",
    ],
    steps: ["Recensement des activités", "Analyse des dépendances", "Mise à jour des jalons"],
  },
  {
    slug: "coordination",
    family: "opc",
    keywords: ["coordination", "interface", "reunion de chantier"],
    actions: [
      "Préparation et animation des réunions de coordination",
      "Gestion des interfaces entre architecte, études et entreprises",
      "Circulation et suivi des plans et des documents validés",
      "Traitement des points ouverts et relance des intervenants",
      "Rédaction de comptes rendus clairs et orientés vers l'action",
    ],
    image: "/images/expertises/coordination.webp",
    title: "Coordination",
    short: "Faire dialoguer les intervenants et résoudre les interfaces techniques.",
    intro: "La coordination facilite les échanges entre études, entreprises et maîtrise d'ouvrage.",
    icon: "Network",
    deliverables: [
      "Synthèse des interfaces",
      "Comptes rendus de coordination",
      "Suivi des points ouverts",
    ],
    steps: ["Préparation des échanges", "Arbitrage des interfaces", "Suivi des décisions"],
  },
  {
    slug: "pilotage",
    family: "opc",
    keywords: ["pilotage", "gestion de projet", "management de projet", "conduite de projet"],
    actions: [
      "Mise en place des indicateurs de coût, de délai et de qualité",
      "Suivi de l'avancement des études et des travaux",
      "Identification des risques et des actions correctives",
      "Préparation des décisions du maître d'ouvrage",
      "Assistance aux opérations de réception et à la levée des réserves",
    ],
    image: "/images/expertises/pilotage.webp",
    title: "Pilotage de projet",
    short: "Suivre l'avancement, les décisions et les objectifs jusqu'à la réception.",
    intro:
      "Le pilotage garde les objectifs, les responsabilités et les échéances au centre du projet.",
    icon: "Gauge",
    deliverables: ["Tableau de bord", "Suivi des risques et décisions", "Reporting d'avancement"],
    steps: ["Définition des indicateurs", "Revue périodique", "Actions de maîtrise"],
  },
  {
    slug: "aide-a-la-decision",
    family: "etudes",
    keywords: ["aide a la decision", "prise de decision", "arbitrage", "conseil"],
    actions: [
      "Clarification de la question à trancher et des critères de choix",
      "Comparaison technique, économique et calendaire des options",
      "Analyse des risques et des conséquences à long terme",
      "Avis indépendant sur une solution ou une offre",
      "Synthèse lisible pour les décideurs non techniques",
    ],
    image: "/images/expertises/aide-a-la-decision.webp",
    title: "Aide à la prise de décision",
    short: "Éclairer les choix avec une analyse structurée des options et de leurs effets.",
    intro:
      "Nous rendons les arbitrages plus simples grâce à des éléments comparables et documentés.",
    icon: "Lightbulb",
    deliverables: ["Analyse multicritère", "Comparatif des options", "Synthèse pour décision"],
    steps: ["Clarification de la décision", "Évaluation des options", "Restitution synthétique"],
  },
  {
    slug: "barrages",
    family: "hydraulique",
    keywords: [
      "barrage",
      "hydraulique",
      "crue",
      "hydrologie",
      "retenue",
      "digue",
      "ouvrage hydraulique",
    ],
    actions: [
      "Analyse hydrologique et estimation des débits de crue",
      "Études de barrages, de retenues et d'ouvrages de régulation",
      "Dimensionnement des évacuateurs, des prises d'eau et des canaux",
      "Vérification de la stabilité et de la sécurité des ouvrages",
      "Prise en compte de l'exploitation et de l'entretien",
      "Préparation des plans et des notes techniques",
    ],
    image: "/images/expertises/barrages.webp",
    title: "Hydraulique & barrages",
    short: "Accompagner les ouvrages hydrauliques et les aménagements liés à l'eau.",
    intro:
      "Une approche attentive aux écoulements, aux ouvrages et aux exigences de sécurité hydraulique.",
    icon: "Waves",
    deliverables: [
      "Études hydrauliques",
      "Dimensionnement d'ouvrages",
      "Plans et notes techniques",
    ],
    steps: [
      "Analyse des données hydrologiques",
      "Étude des variantes",
      "Conception et vérification",
    ],
  },
];

export const findService = (slug: string) => services.find((service) => service.slug === slug);
