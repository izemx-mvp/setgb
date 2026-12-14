export type Reference = {
  slug: string;
  title: string;
  city: string;
  clientType: string;
  mission: string;
  year: number;
  category: string;
  summary: string;
  detail: string;
};

// CONTENU EXEMPLE À REMPLACER — références illustratives, non attribuées à des clients nommés.
export const references: Reference[] = [
  { slug: "equipement-scolaire-fes", title: "Étude de structure d'un équipement scolaire", city: "Fès", clientType: "Équipement public", mission: "Structure · Béton armé", year: 2025, category: "Structure", summary: "Étude et coordination des éléments porteurs d'un équipement recevant du public.", detail: "Exemple de mission de conception structurelle, avec analyse des hypothèses, dimensionnement et coordination des interfaces avec les lots architecturaux." },
  { slug: "amenagement-urbain-meknes", title: "Aménagement d'un axe urbain", city: "Meknès", clientType: "Aménagement urbain", mission: "VRD · Assainissement", year: 2024, category: "VRD & hydraulique", summary: "Étude des réseaux et de l'organisation des circulations sur un axe urbain.", detail: "Exemple de mission portant sur la voirie, les réseaux et la gestion des eaux, avec une attention portée aux interfaces et aux phases de réalisation." },
  { slug: "residence-iftane", title: "Résidence et commerces de proximité", city: "Fès", clientType: "Programme immobilier", mission: "Lots techniques · Coordination", year: 2024, category: "Bâtiment", summary: "Coordination technique d'un programme mixte à l'échelle d'un îlot.", detail: "Exemple de mission de synthèse entre structure, fluides et aménagement, depuis les études jusqu'à la préparation des interventions." },
  { slug: "ouvrage-hydraulique-ifrane", title: "Ouvrage de régulation hydraulique", city: "Ifrane", clientType: "Ouvrage hydraulique", mission: "Hydraulique · Étude technique", year: 2023, category: "VRD & hydraulique", summary: "Étude de fonctionnement et de dimensionnement d'un ouvrage lié à l'eau.", detail: "Exemple d'étude hydraulique intégrant les données disponibles, le fonctionnement attendu et les contraintes d'exploitation de l'ouvrage." },
  { slug: "rehabilitation-taza", title: "Réhabilitation d'un bâtiment existant", city: "Taza", clientType: "Bâtiment existant", mission: "Diagnostic · Structure", year: 2025, category: "Structure", summary: "Analyse de l'existant et recommandations pour organiser les travaux.", detail: "Exemple de mission de diagnostic technique, de repérage des désordres visibles et de préparation de solutions de réhabilitation." },
  { slug: "pôle-administratif-meknes", title: "Pôle administratif de proximité", city: "Meknès", clientType: "Équipement public", mission: "Faisabilité · Pilotage", year: 2023, category: "Pilotage", summary: "Cadrage du programme, des contraintes et des principales étapes de réalisation.", detail: "Exemple de mission de faisabilité et d'aide à la décision pour clarifier le programme et la logique de mise en œuvre." },
  { slug: "voirie-fes-nord", title: "Voirie et réseaux d'un secteur résidentiel", city: "Fès", clientType: "Aménagement urbain", mission: "Voirie · Réseaux AEP", year: 2024, category: "VRD & hydraulique", summary: "Étude des aménagements extérieurs et des réseaux associés.", detail: "Exemple de mission intégrant la conception de voirie, les réseaux d'alimentation en eau et la coordination avec l'assainissement." },
  { slug: "bâtiment-activites-fes", title: "Bâtiment d'activités et locaux techniques", city: "Fès", clientType: "Programme privé", mission: "Études d'exécution · OPC", year: 2025, category: "Bâtiment", summary: "Préparation des études d'exécution et organisation des interfaces chantier.", detail: "Exemple de mission de mise au point des études et d'ordonnancement des interventions, avec suivi des points de coordination." },
];
