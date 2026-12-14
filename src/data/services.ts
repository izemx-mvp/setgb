export type Service = {
  slug: string;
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
    title: "Études préalables",
    short: "Cadrer les enjeux et comprendre les contraintes avant d'engager les études.",
    intro: "Nous posons les premières bases techniques et opérationnelles pour donner au projet un cadre clair.",
    icon: "ScanSearch",
    deliverables: ["Analyse du besoin et du site", "Repérage des contraintes", "Note de cadrage et premières orientations"],
    steps: ["Écoute du besoin", "Lecture du site et des données", "Restitution des enjeux"],
  },
  {
    slug: "etudes-de-faisabilite",
    title: "Études de faisabilité",
    short: "Comparer les scénarios, les coûts et les contraintes pour décider avec méthode.",
    intro: "Une étude de faisabilité transforme une intention en options comparables, documentées et réalistes.",
    icon: "Scale",
    deliverables: ["Scénarios d'aménagement", "Évaluation technique et économique", "Recommandation argumentée"],
    steps: ["Collecte des données", "Comparaison des variantes", "Aide au choix"],
  },
  {
    slug: "cahiers-des-charges",
    title: "Cahiers des charges",
    short: "Formaliser les attentes et les exigences pour consulter les entreprises.",
    intro: "Nous traduisons les objectifs du maître d'ouvrage en exigences lisibles et mesurables.",
    icon: "ClipboardList",
    deliverables: ["Programme technique", "Prescriptions et limites de prestations", "Pièces de consultation"],
    steps: ["Définition des objectifs", "Rédaction des exigences", "Relecture et finalisation"],
  },
  {
    slug: "etudes-d-execution",
    title: "Études d'exécution",
    short: "Développer les études techniques nécessaires à la réalisation des ouvrages.",
    intro: "Les études d'exécution assurent la cohérence des choix techniques avec les conditions de mise en œuvre.",
    icon: "Ruler",
    deliverables: ["Notes de calcul", "Plans et détails techniques", "Synthèse des interfaces"],
    steps: ["Vérification des données d'entrée", "Calcul et conception", "Coordination des plans"],
  },
  {
    slug: "ordonnancement",
    title: "Ordonnancement",
    short: "Structurer les séquences et anticiper les dépendances entre interventions.",
    intro: "L'ordonnancement rend le déroulement du chantier plus lisible et met en évidence les points sensibles.",
    icon: "CalendarDays",
    deliverables: ["Planning directeur", "Enchaînement des tâches", "Repérage des jalons critiques"],
    steps: ["Recensement des activités", "Analyse des dépendances", "Mise à jour des jalons"],
  },
  {
    slug: "coordination",
    title: "Coordination",
    short: "Faire dialoguer les intervenants et résoudre les interfaces techniques.",
    intro: "La coordination facilite les échanges entre études, entreprises et maîtrise d'ouvrage.",
    icon: "Network",
    deliverables: ["Synthèse des interfaces", "Comptes rendus de coordination", "Suivi des points ouverts"],
    steps: ["Préparation des échanges", "Arbitrage des interfaces", "Suivi des décisions"],
  },
  {
    slug: "pilotage",
    title: "Pilotage de projet",
    short: "Suivre l'avancement, les décisions et les objectifs jusqu'à la réception.",
    intro: "Le pilotage garde les objectifs, les responsabilités et les échéances au centre du projet.",
    icon: "Gauge",
    deliverables: ["Tableau de bord", "Suivi des risques et décisions", "Reporting d'avancement"],
    steps: ["Définition des indicateurs", "Revue périodique", "Actions de maîtrise"],
  },
  {
    slug: "aide-a-la-decision",
    title: "Aide à la prise de décision",
    short: "Éclairer les choix avec une analyse structurée des options et de leurs effets.",
    intro: "Nous rendons les arbitrages plus simples grâce à des éléments comparables et documentés.",
    icon: "Lightbulb",
    deliverables: ["Analyse multicritère", "Comparatif des options", "Synthèse pour décision"],
    steps: ["Clarification de la décision", "Évaluation des options", "Restitution synthétique"],
  },
  {
    slug: "barrages",
    title: "Hydraulique & barrages",
    short: "Accompagner les ouvrages hydrauliques et les aménagements liés à l'eau.",
    intro: "Une approche attentive aux écoulements, aux ouvrages et aux exigences de sécurité hydraulique.",
    icon: "Waves",
    deliverables: ["Études hydrauliques", "Dimensionnement d'ouvrages", "Plans et notes techniques"],
    steps: ["Analyse des données hydrologiques", "Étude des variantes", "Conception et vérification"],
  },
];
