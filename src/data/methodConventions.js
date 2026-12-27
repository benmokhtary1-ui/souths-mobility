// Les choix structurants qui conditionnent la lecture de tous les chiffres :
// perimetre, definitions retenues, decoupages, dates de reference.

export const methodConventions = [
  {
    label: { fr: "Périmètre géographique", en: "Geographical coverage" },
    value: { fr: "54 pays africains, 5 régions", en: "54 African countries, 5 regions" },
    detail: {
      fr: "Le Hub documente 54 pays africains répartis selon les cinq régions de l’Union africaine (55 membres). Ce champ documentaire et la convention cartographique ne se confondent pas avec la composition institutionnelle de l’Union. Chaque série conserve le dénominateur de sa source. Les tracés de Natural Earth (1:50 millions) sont projetés en Equal Earth, méridien central 16° E, pour conserver les proportions de superficie. Le Burundi est rattaché à l’Afrique centrale, le Rwanda à l’Afrique de l’Est et l’Angola à l’Afrique australe.",
      en: "The Hub covers 54 African countries grouped according to the five African Union regions (55 members). This data coverage and cartographic convention are distinct from the Union’s institutional membership. Each series retains its source-specific denominator. The Natural Earth outlines (1:50 million) are projected in Equal Earth, central meridian 16° E, to preserve relative areas. Burundi is grouped with Central Africa, Rwanda with Eastern Africa and Angola with Southern Africa."
    }
  },
  {
    label: { fr: "Appartenance aux CER", en: "REC membership" },
    value: {fr:"Adhésions multiples",en:"Overlapping memberships"},
    detail: {
      fr: "Les appartenances à plusieurs communautés économiques régionales sont fréquentes et restent toutes visibles. Les retraits récents ou en cours sont signalés avec leur date.",
      en: "Membership of multiple regional economic communities is common; all memberships remain visible. Recent or ongoing withdrawals are identified and dated."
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
    label: { fr: "Années de référence", en: "Reference years" },
    value: {fr:"Année propre à chaque série",en:"Series-specific years"},
    detail: {
      fr: "Les années de référence varient selon les séries. Pour les transferts, les montants en USD courants et les parts du PIB portent chacun leur dernière année d’observation disponible ; ces années peuvent différer pour un même pays. Chaque liste de traités indique sa date de publication ou de mise à jour.",
      en: "Reference years vary by series. For remittances, amounts in current USD and shares of GDP each carry their latest available observation year; these years can differ for a single country. Each treaty list has its publication or revision date."
    }
  },
  {
    label: { fr: "Valeurs manquantes ou anciennes", en: "Missing or earlier values" },
    value: {fr:"Dernière valeur confirmée",en:"Last confirmed value"},
    detail: {
      fr: "Une valeur confirmée pour une année antérieure reste affichée avec cette année. Si la source ne renseigne pas l’indicateur pour la période indiquée, la cellule demeure non renseignée. Les estimations et les arrondis conservent leur attribution.",
      en: "A value confirmed for an earlier year remains identified by that year. If the source does not report the indicator for the stated period, the cell remains missing. Estimates and rounded figures retain their attribution."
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
    value: { fr: "Correspondance des noms", en: "Matching country names" },
    detail: {
      fr: "Le nom d’un État peut varier selon la source (« RDC » / « R.D. Congo », « Cap-Vert » / « Cabo Verde »). Une table de correspondance identifie le même pays sous ces variantes, sans modifier les libellés des sources.",
      en: "The same state may have different names depending on the source (\"DRC\" / \"D.R. Congo\", \"Cape Verde\" / \"Cabo Verde\"). A lookup table matches these variants without altering the names used in the source."
    }
  },
  {
    label: { fr: "Affirmations évaluées", en: "Assessed claims" },
    value: { fr: "Formulées par l’auteur", en: "Authored in-house" },
    detail: {
      fr: "Les affirmations de la rubrique Vérification sont formulées par l’auteur pour examiner des énoncés sur les mobilités. Elles ne sont ni des citations d’un média ou d’une institution identifiés ni une mesure de leur fréquence. Les sources institutionnelles documentent les résultats de la vérification.",
      en: "The claims in Evidence Check are formulated by the author to examine statements about mobility. They are neither quotations from identified outlets or institutions nor a measure of how common those statements are. Institutional sources document the findings of the assessment."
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
  {"title": {"fr": "Retrouver le producteur", "en": "Trace the source"}, "fr": "Dans une fiche pays, le filtre d’origine distingue la production nationale, la coproduction et la republication de données tierces. Une notice peut renvoyer à un document sans fournir de chiffre. La mention « vérifiée » décrit le contrôle de la ligne dans le registre. Elle ne garantit pas que la source couvre toute la population.", "en": "In a country profile, the origin filter distinguishes national production, joint work and republication of third-party data. A record may point to a document without giving a figure. The verified label describes the checks on that entry in the register. The source may still leave some people out."},
  {"title": {"fr": "Définir la population", "en": "Define the population"}, "fr": "Une personne née à l’étranger peut avoir la nationalité du pays où elle réside. Avant de rapprocher un recensement d’une estimation internationale, vérifiez le critère retenu, le territoire couvert et la date de référence. Deux publications qui reprennent la même enquête apportent une seule observation.", "en": "Someone born abroad may hold citizenship of their country of residence. Before comparing a census with an international estimate, check the definition, geographical coverage and reference date. Two publications drawing on the same survey provide a single observation."},
  {"title": {"fr": "Choisir le dénominateur", "en": "Choose the denominator"}, "fr": "Le montant des transferts reçus indique le volume des fonds. Leur part dans le PIB situe ces fonds dans l’économie du pays. Un pays peut recevoir une somme plus faible et afficher une part plus élevée si son PIB est plus petit. Pour comparer deux indicateurs, retenez les pays renseignés pour les deux à la même période et précisez combien restent dans le calcul.", "en": "The amount of money received in remittances measures the volume of transfers. Its share of GDP puts that money in the context of the national economy. A country with a smaller GDP may receive less money and still have a higher share. When comparing two indicators, use countries with data for both over the same period and report how many remain."},
  {"title": {"fr": "Interpréter les écarts", "en": "Interpret differences"}, "fr": "Dans un tableau de 54 pays africains, une case vide indique une donnée manquante. Un zéro correspond à une valeur publiée. Additionnez des catégories uniquement si elles ne se chevauchent pas et vérifiez ce qui reste hors du total. Une corrélation entre pays ne suffit à établir ni une cause ni un comportement individuel.", "en": "In a table of 54 African countries, a blank means a value is missing. A zero is a reported value. Add categories only when they do not overlap and check what the total leaves out. A correlation across countries establishes neither a cause nor a pattern of individual behaviour."},
  {"title": {"fr": "Suivre un droit dans la pratique", "en": "Follow a right into practice"}, "fr": "La signature, le dépôt d’un instrument et son entrée en vigueur sont des étapes juridiques distinctes. Pour savoir si un droit peut être exercé, il faut également étudier les règles nationales, les pièces exigées, les délais et les recours. La matrice du Hub permet d’identifier les engagements à examiner.", "en": "Signature, deposit of an instrument and entry into force are separate legal steps. To assess whether people can exercise a right, also examine domestic rules, required documents, waiting times and avenues of appeal. The Hub’s matrix helps identify which commitments to investigate."},
  {"title": {"fr": "Citer une donnée", "en": "Cite a figure"}, "fr": "Indiquez le producteur, le titre de la publication, le tableau ou la page, l’année observée et l’unité. Ajoutez le lien de l’observation, la date de consultation et, pour un calcul du Hub, le périmètre et la formule. Les conditions de réutilisation sont celles du producteur.", "en": "Give the producer, publication title, table or page, reference year and unit. Include the observation link and access date. For a Hub calculation, also give the coverage and formula. The producer’s terms of reuse apply."},
];
