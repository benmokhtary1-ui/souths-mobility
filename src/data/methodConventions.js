// Les choix structurants qui conditionnent la lecture de tous les chiffres :
// perimetre, definitions retenues, decoupages, dates de reference.

export const methodConventions = [
  {
    label: { fr: "Périmètre et découpage", en: "Perimeter and breakdown" },
    value: { fr: "54 pays, 5 régions", en: "54 countries, 5 regions" },
    detail: {
      fr: "Les 54 pays documentés par la plateforme sont regroupés selon les cinq régions de l’Union africaine, qui compte officiellement 55 membres. Le périmètre documentaire et la convention cartographique de la plateforme sont distincts du périmètre institutionnel de l’Union africaine. Le dénominateur de chaque série dépend de sa source. Les tracés issus de Natural Earth (1:50 millions) sont projetés en Eckert IV, méridien central 16° E, pour conserver les proportions de superficie. Le Burundi relève de l’Afrique centrale, le Rwanda de l’Est et l’Angola de l’Afrique australe.",
      en: "The 54 countries covered by the platform are grouped using the five African Union regions. The African Union officially has 55 members. The platform’s data coverage and cartographic convention are distinct from the African Union’s institutional membership. Each series uses its source-specific denominator. The Natural Earth outlines (1:50 million) are projected in Eckert IV, central meridian 16° E, to preserve relative areas. Burundi is in Central Africa, Rwanda in Eastern Africa and Angola in Southern Africa."
    }
  },
  {
    label: { fr: "Appartenance aux CER", en: "REC membership" },
    value: {fr:"Adhésions multiples",en:"Overlapping memberships"},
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
    label: {fr:"Choix des définitions",en:"Choosing definitions"},
    value:{fr:"Selon le contexte",en:"Context-specific"},
    detail: {
      fr: "Le glossaire distingue la définition juridique applicable, le sens statistique et les concepts de recherche. La définition retenue pour un chiffre reste celle de son producteur.",
      en: "The glossary distinguishes legal definitions, statistical usage and research concepts. Each measure retains its producer’s definition."
    }
  },
  {
    label: { fr: "Millésimes", en: "Vintages" },
    value: {fr:"Année propre à chaque série",en:"Series-specific years"},
    detail: {
      fr: "Les séries ne partagent pas toutes la même année de référence. Les transferts portent leur année d’observation. Chaque liste de traités indique sa date de publication ou de mise à jour.",
      en: "Series do not all share a reference year. Remittances carry their observation year. Each treaty list has its own publication or revision date."
    }
  },
  {
    label: { fr: "Chiffres non vérifiables", en: "Unverifiable figures" },
    value: {fr:"Dernière valeur confirmée",en:"Last confirmed value"},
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
    value: {fr:"12 indicateurs proposés",en:"12 proposed indicators"},
    detail: {
      fr: "Dans Données, la rubrique consacrée aux sources présente douze pistes de mesure issues de la recherche doctorale. Elles décrivent les informations à recueillir pour construire de nouvelles séries.",
      en: "The sources page under Data presents twelve proposals from doctoral research. They identify the observations needed to build new series.",
    }
  },
];
