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
      fr: "Les séries ne partagent pas toutes la même année de référence. Les deux séries de transferts (USD courants et % du PIB) portent chacune leur dernière année d’observation. Un même pays peut avoir deux millésimes différents. Chaque liste de traités indique sa date de publication ou de mise à jour.",
      en: "Series do not all share a reference year. The two remittance series (current USD and % of GDP) each carry their latest observation year. A single country may have different reference years. Each treaty list has its own publication or revision date."
    }
  },
  {
    label: { fr: "Chiffres non vérifiables", en: "Unverifiable figures" },
    value: {fr:"Dernière valeur confirmée",en:"Last confirmed value"},
    detail: {
      fr: "Une valeur confirmée à une date antérieure n’est affichée comme telle qu’avec son millésime. Si la source ne renseigne pas l’indicateur pour la période indiquée, la cellule demeure manquante. Une estimation ou un arrondi doit être attribué à sa source.",
      en: "A value confirmed for an earlier reference year is shown as such with its date. If the source does not report an indicator for the stated period, the cell remains missing. Estimates and rounded figures must be traceable to their source."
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
      fr: "Les affirmations examinées dans Evidence Check sont rédigées par l’auteur à des fins d’analyse, sans mesure de leur fréquence, sans reprendre les mots d’un média ou d’une institution identifiés. Seules les sections « ce que montrent les données » portent une source institutionnelle.",
      en: "The claims examined in Evidence Check are written by the author for analysis, without measuring their prevalence, without quoting any identified outlet or institution. Only the \"what the data shows\" sections carry institutional sourcing."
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

// Shared with the downloadable methodology note.
export const methodNarrative = [
  {fr:"La démarche du Hub procède par rapprochements documentés. Chaque observation est rattachée à un producteur, à une série, à une population de référence, à une unité et à un millésime. Les recensements décrivent des populations résidentes ; les registres administratifs renseignent des actes ou des passages ; les enquêtes documentent des expériences et des intentions. Lorsque des données sont estimées, elles gardent le statut et la définition que leur donne la source. La comparaison repose sur cette distinction.",en:"The Hub works through documented comparisons. Each observation is tied to a producer, series, reference population, unit and vintage. Censuses describe resident populations; administrative registers capture acts or crossings; surveys document experiences and intentions. Estimates retain the status and definition assigned by their source. Comparison depends on these distinctions."},
  {fr:"Les séries sont rapprochées à l’échelle des 54 pays documentés et des cinq régions, en conservant leurs années propres. Les valeurs absentes restent absentes ; deux publications issues d’une même observation ne constituent pas deux preuves indépendantes. Les calculs du Hub (parts, ratios et agrégations) indiquent leur dénominateur. Effectifs et proportions répondent à des questions différentes : les premiers renseignent les volumes, les secondes leur poids au sein d’une population ou d’une économie. Les deux mesures sont présentées ensemble lorsqu’une base de comparaison appropriée existe. Les affirmations de la rubrique Vérification sont formulées à des fins d’analyse, confrontées aux données disponibles et assorties des limites de la démonstration. Une corrélation entre pays ne permet pas de conclure à une causalité, ni à une relation identique à l’échelle individuelle.",en:"Series are aligned to the 54 countries covered and five regions while retaining their own reference years. Missing values remain missing; two publications derived from the same observation are not independent evidence. Hub calculations (shares, ratios and aggregates) identify their denominator. Counts and proportions answer different questions: counts describe volumes, while proportions situate them within a population or economy. Both appear together whenever a suitable basis for comparison exists. Evidence Check claims are formulated for analysis, tested against available data and accompanied by the limits of the evidence. A cross-country correlation establishes neither causation nor an identical individual-level relationship."},
  {fr:"Le travail juridique distingue les textes, la signature, les dépôts, l’entrée en vigueur et les règles nationales documentées. La matrice n’établit pas l’effectivité d’un droit ni les formalités d’une démarche individuelle. Les données décrivent une situation datée : la comparabilité impose de préserver l’année de référence, même lorsqu’elle diffère entre pays. Pour chaque série, les sources, les réserves et les calculs doivent pouvoir être retrouvés. Les exports CSV reprennent les données des tableaux ; les PDF en indiquent le périmètre et les références. Les conditions de réutilisation demeurent celles des producteurs.",en:"Legal analysis distinguishes instruments, signatures, deposits, entry into force and documented national rules. The matrix establishes neither effective access to a right nor the requirements of an individual application. Data describe dated situations: comparison requires retaining the reference year even when it differs by country. Each series should be traceable to its sources, caveats and calculations. CSV exports contain the table data; PDFs identify their scope and references. Producers’ reuse conditions continue to apply."}
];
