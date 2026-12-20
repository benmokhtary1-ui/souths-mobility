// Les choix structurants qui conditionnent la lecture de tous les chiffres :
// perimetre, definitions retenues, decoupages, dates de reference.

export const methodConventions = [
  {
    label: { fr: "Périmètre et découpage", en: "Perimeter and breakdown" },
    value: { fr: "54 pays, 5 régions", en: "54 countries, 5 regions" },
    detail: {
      fr: "Les 54 pays sont regroupés selon les régions de l’Union africaine. Le Burundi relève de l’Afrique centrale, le Rwanda de l’Est et l’Angola de l’Afrique australe.",
      en: "The 54 countries follow African Union regional groupings. Burundi is in Central Africa, Rwanda in Eastern Africa and Angola in Southern Africa."
    }
  },
  {
    label: { fr: "Appartenance aux CER", en: "REC membership" },
    value: { fr: "Multiple assumée", en: "Multiple by design" },
    detail: {
      fr: "L’appartenance simultanée à plusieurs CER est la règle et non l’exception : elle est représentée telle quelle. Les retraits récents ou en cours sont signalés et datés plutôt que silencieusement appliqués.",
      en: "Simultaneous membership in several RECs is the rule, not the exception: it is represented as such. Recent or ongoing withdrawals are flagged and dated rather than silently applied."
    }
  },
  {
    label: { fr: "Échelles de l’indice AVOI", en: "AVOI index scales" },
    value: { fr: "0-100 / 0-1", en: "0-100 / 0-1" },
    detail: {
      fr: "Les scores nationaux de 2026 sont multipliés par 100 et affichés avec une décimale au plus. Les scores des communautés régionales restent sur l’échelle de 0 à 1. L’indice porte sur les formalités de visa entre pays africains.",
      en: "National 2026 scores are multiplied by 100 and shown with up to one decimal place. Regional community scores retain the 0–1 scale. The index measures visa requirements between African countries."
    }
  },
  {
    label: { fr: "Priorité définitionnelle", en: "Definitional priority" },
    value:{fr:"Selon le contexte",en:"Context-specific"},
    detail: {
      fr: "Le glossaire distingue la définition juridique applicable, le sens statistique et les concepts de recherche. La définition retenue pour un chiffre reste celle de son producteur.",
      en: "The glossary distinguishes legal definitions, statistical usage and research concepts. Each measure retains its producer’s definition."
    }
  },
  {
    label: { fr: "Millésimes", en: "Vintages" },
    value: { fr: "Datés, non alignés", en: "Dated, not aligned" },
    detail: {
      fr: "Les séries ne partagent pas toutes la même année de référence. Chaque champ concerné porte son année d’observation (transferts de fonds, activité des migrants, ratifications). Aucune interpolation n’est pratiquée pour produire une homogénéité de façade.",
      en: "Series do not all share a reference year. Each affected field carries its own observation year (remittances, migrant activity, ratifications). No interpolation is applied to manufacture surface-level homogeneity."
    }
  },
  {
    label: { fr: "Chiffres non vérifiables", en: "Unverifiable figures" },
    value: { fr: "Datés et réservés", en: "Dated and caveated" },
    detail: {
      fr: "Lorsqu’un décompte exact ne peut être confirmé sur une source officielle, la plateforme affiche la dernière valeur vérifiée avec sa date et une réserve explicite. Jamais une estimation lissée, jamais un chiffre arrondi sans provenance.",
      en: "When an exact count cannot be confirmed against an official source, the platform shows the last verified value with its date and an explicit caveat. Never a smoothed estimate, never a rounded figure without provenance."
    }
  },
  {
    label: { fr: "Seuil d’entrée en vigueur", en: "Entry-into-force threshold" },
    value:{fr:"Selon le traité",en:"Treaty-specific"},
    detail: {
      fr: "Le protocole de 2018 sur la libre circulation prévoit un seuil de quinze dépôts. Chaque autre traité possède ses propres conditions et délais.",
      en: "The 2018 Free Movement Protocol requires fifteen deposits. Other treaties have their own conditions and timelines."
    }
  },
  {
    label: { fr: "Dénomination des pays", en: "Country naming" },
    value: { fr: "Variantes réconciliées", en: "Reconciled variants" },
    detail: {
      fr: "Un même État peut porter des libellés différents selon le jeu de données (« RDC » / « R.D. Congo », « Cap-Vert » / « Cabo Verde »). Les deux formes restent affichées telles quelles ; la correspondance est assurée par une table d’alias, sans renommage des sources.",
      en: "A single state may carry different labels depending on the dataset (\"DRC\" / \"D.R. Congo\", \"Cape Verde\" / \"Cabo Verde\"). Both forms remain displayed as-is; matching is handled by an alias table, without renaming the sources."
    }
  },
  {
    label: { fr: "Affirmations évaluées", en: "Assessed claims" },
    value: { fr: "Formulées par l’auteur", en: "Authored in-house" },
    detail: {
      fr: "Les affirmations examinées dans Evidence Check sont rédigées par l’auteur pour illustrer des perceptions courantes, sans reprendre les mots d’un média ou d’une institution identifiés. Seules les sections « ce que montrent les données » portent une source institutionnelle.",
      en: "The claims examined in Evidence Check are written by the author to illustrate common perceptions, without quoting any identified outlet or institution. Only the \"what the data shows\" sections carry institutional sourcing."
    }
  },
  {
    label: { fr: "Matrice d’indicateurs", en: "Indicator matrix" },
    value: { fr: "Proposition, non collecte", en: "Proposal, not collection" },
    detail: {
      fr: "Les 12 indicateurs alternatifs présentés plus bas sont une proposition méthodologique issue de la recherche doctorale, adressée aux instituts nationaux de statistique. Ils ne décrivent pas une réalité déjà mesurée à l’échelle continentale.",
      en: "The 12 alternative indicators presented below are a methodological proposal stemming from doctoral research, addressed to national statistical institutes. They do not describe a reality already measured at continental scale."
    }
  },
];
