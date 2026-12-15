export type Domain = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  /** Extra words visitors use for this domain (used by the assistant). */
  keywords: string[];
};

export const domains: Domain[] = [
  {
    slug: "etudes-generales",
    title: "Études générales",
    icon: "FileSearch",
    keywords: ["etude generale", "avant projet"],
    description:
      "Cadrage technique global d'une opération, avec données d'entrée, contraintes du site et grandes orientations avant les études détaillées.",
  },
  {
    slug: "opc",
    title: "OPC",
    icon: "CalendarDays",
    keywords: ["opc", "ordonnancement pilotage coordination"],
    description:
      "Ordonnancement, pilotage et coordination des intervenants pour tenir l'enchaînement des travaux et les délais.",
  },
  {
    slug: "ouvrages-d-art",
    title: "Ouvrages d'art",
    icon: "Landmark",
    keywords: ["ouvrage d art", "pont", "dalot", "mur de soutenement", "passerelle"],
    description:
      "Études de ponts, dalots, murs de soutènement et autres ouvrages de franchissement ou de soutien.",
  },
  {
    slug: "beton-arme",
    title: "Béton armé",
    icon: "Columns3",
    keywords: ["beton", "ferraillage", "coffrage"],
    description:
      "Dimensionnement des fondations, poteaux, poutres, voiles et dalles, avec plans de coffrage et de ferraillage.",
  },
  {
    slug: "amenagement",
    title: "Aménagement",
    icon: "Trees",
    keywords: ["amenagement", "lotissement", "espace public"],
    description:
      "Organisation des espaces extérieurs, des accès et des circulations pour les quartiers, lotissements et équipements.",
  },
  {
    slug: "charpente-metallique",
    title: "Charpente métallique",
    icon: "Warehouse",
    keywords: ["charpente", "metallique", "acier", "hangar"],
    description:
      "Conception et vérification de structures en acier pour halles, locaux d'activités, couvertures et extensions.",
  },
  {
    slug: "expertise-technique",
    title: "Expertise technique",
    icon: "SearchCheck",
    keywords: ["expertise technique", "diagnostic", "fissure", "desordre"],
    description:
      "Examen d'un ouvrage existant, analyse des désordres et recommandations argumentées pour y remédier.",
  },
  {
    slug: "hydraulique-urbaine",
    title: "Hydraulique urbaine",
    icon: "Droplets",
    keywords: ["hydraulique urbaine", "eau pluviale", "inondation", "ruissellement"],
    description:
      "Gestion des eaux pluviales et des écoulements en milieu urbain, du bassin versant jusqu'aux ouvrages de collecte.",
  },
  {
    slug: "conception",
    title: "Conception",
    icon: "DraftingCompass",
    keywords: ["conception", "plan technique"],
    description:
      "Mise au point des solutions techniques en dialogue avec l'architecte, puis traduction en plans et en notes.",
  },
  {
    slug: "fluides-du-batiment",
    title: "Fluides du bâtiment",
    icon: "Fan",
    keywords: ["fluide", "plomberie", "climatisation", "ventilation", "cvc", "chauffage"],
    description:
      "Dimensionnement des réseaux de plomberie, d'évacuation, de ventilation et de climatisation, et intégration dans le bâtiment.",
  },
  {
    slug: "rehabilitation",
    title: "Réhabilitation",
    icon: "Hammer",
    keywords: ["rehabilitation", "renovation", "restauration", "renforcement"],
    description:
      "Diagnostic, renforcement et adaptation de bâtiments existants, dans le respect de leur structure et de leur usage.",
  },
  {
    slug: "acoustique",
    title: "Acoustique",
    icon: "AudioLines",
    keywords: ["acoustique", "bruit", "isolation phonique"],
    description:
      "Prise en compte de l'isolement aux bruits et du confort sonore dans les choix de parois, d'équipements et de volumes.",
  },
  {
    slug: "voirie-reseaux",
    title: "Voirie & réseaux",
    icon: "Route",
    keywords: ["vrd", "voirie", "route", "chaussee", "reseau"],
    description:
      "Études VRD couvrant les tracés, les profils, les structures de chaussée et la coordination des réseaux enterrés.",
  },
  {
    slug: "aep-assainissement",
    title: "AEP & assainissement",
    icon: "Waypoints",
    keywords: ["aep", "assainissement", "eau potable", "egout", "eaux usees"],
    description:
      "Alimentation en eau potable et évacuation des eaux usées et pluviales, du calcul des débits aux plans de réseaux.",
  },
  {
    slug: "calcul-de-structures",
    title: "Calcul de structures",
    icon: "Calculator",
    keywords: ["calcul de structure", "structure", "parasismique", "fondation", "dimensionnement"],
    description:
      "Modélisation, descentes de charges et vérifications, y compris sous sollicitations sismiques.",
  },
  {
    slug: "courants-forts-faibles",
    title: "Courants forts et faibles",
    icon: "Zap",
    keywords: [
      "electricite",
      "electrique",
      "cfo",
      "cfa",
      "courant fort",
      "courant faible",
      "eclairage",
    ],
    description:
      "Distribution électrique, éclairage, réseaux de communication et sécurité, avec bilans de puissance, schémas et plans.",
  },
];
