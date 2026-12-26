// Les choix structurants qui conditionnent la lecture de tous les chiffres :
// perimetre, definitions retenues, decoupages, dates de reference.

export const methodConventions = [
  {
    label: { fr: "Périmètre géographique", en: "Geographical coverage" },
    value: { fr: "54 pays, 5 régions", en: "54 countries, 5 regions" },
    detail: {
      fr: "Le Hub documente 54 pays répartis selon les cinq régions de l’Union africaine (55 membres). Ce champ documentaire et la convention cartographique ne se confondent pas avec la composition institutionnelle de l’Union. Chaque série conserve le dénominateur de sa source. Les tracés de Natural Earth (1:50 millions) sont projetés en Eckert IV, méridien central 16° E, pour conserver les proportions de superficie. Le Burundi est rattaché à l’Afrique centrale, le Rwanda à l’Afrique de l’Est et l’Angola à l’Afrique australe.",
      en: "The Hub covers 54 countries grouped according to the five African Union regions (55 members). This data coverage and cartographic convention are distinct from the Union’s institutional membership. Each series retains its source-specific denominator. The Natural Earth outlines (1:50 million) are projected in Eckert IV, central meridian 16° E, to preserve relative areas. Burundi is grouped with Central Africa, Rwanda with Eastern Africa and Angola with Southern Africa."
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
      fr: "Les années de référence varient selon les séries. Pour les transferts, les montants en USD courants et les parts du PIB portent chacun leur dernière année d’observation disponible ; ces années peuvent différer pour un même pays. Chaque liste de traités indique sa date de publication ou de mise à jour.",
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
  {fr:"Le Hub rapproche des observations en conservant ce qui leur donne sens : le producteur, la série, la population de référence, l’unité et l’année. Les recensements dénombrent les populations selon leurs critères de résidence ou de présence, les registres administratifs renseignent des actes ou des passages et les enquêtes documentent des expériences et des intentions. Lorsqu’une publication nationale documente un indicateur, son chiffre, sa définition et sa date de référence sont conservés et attribués au producteur. Les séries internationales harmonisées offrent un éclairage comparable entre pays, mais elles peuvent retenir un concept, une date ou une méthode différente. Un écart entre un recensement et une estimation internationale mérite donc d’être expliqué avant d’être interprété comme une erreur. Ces distinctions fondent la comparaison.",en:"The Hub compares observations while retaining what gives them meaning: producer, series, reference population, unit and year. Censuses count populations according to their rules of residence or presence, administrative registers record acts or crossings, and surveys document experiences and intentions. When a national publication documents an indicator, its value, definition and reference date are retained and attributed to the producer. Harmonised international series provide a comparable view across countries, but may use different concepts, dates or methods. A difference between a census and an international estimate therefore warrants explanation before being interpreted as an error. These distinctions underpin comparison."},
  {fr:"Les séries sont comparées pour les 54 pays documentés et les cinq régions en conservant leurs années de référence. Les valeurs manquantes restent telles quelles et ne sont pas assimilées à zéro ; pour comparer deux séries, les calculs précisent les pays effectivement renseignés pour les deux et deux publications fondées sur la même observation ne constituent pas deux preuves indépendantes. Les parts, ratios et agrégats calculés par le Hub indiquent leur dénominateur. Un effectif renseigne sur un volume ; une proportion éclaire son poids dans une population ou une économie. Les deux mesures sont présentées ensemble lorsqu’une base de comparaison appropriée le permet. Quand les catégories sont exclusives et exhaustives, leur répartition complète et les compléments donnent une lecture d’ensemble ; sinon, le Hub indique le résidu non renseigné ou la limite du calcul. Un stock, un flux et un acte administratif ne forment pas les catégories d’un même total. Le millésime 2024 d’une série internationale demeure une estimation à date de référence, distincte d’une projection. Les affirmations de la rubrique Vérification sont confrontées aux données disponibles, avec les limites de chaque démonstration. Le cadre mondial, la part africaine dans ce total et la proportion au sein de la population africaine sont trois mesures distinctes. Elles ne sont rapprochées que si les années, unités, définitions et populations sont compatibles. Les instruments proprement continentaux et les inventaires nationaux conservent leur propre dénominateur. Une corrélation entre pays ne permet de conclure ni à une causalité ni à une relation identique à l’échelle individuelle.",en:"Series are compared across the 54 countries covered and five regions, retaining their reference years. Missing values remain missing rather than being treated as zero; comparisons identify the countries reporting both series, and two publications based on the same observation are not independent evidence. Shares, ratios and aggregates calculated by the Hub identify their denominator. A count describes a volume; a proportion places it in relation to a population or economy. Both appear together whenever there is a suitable basis for comparison. When categories are mutually exclusive and exhaustive, the full distribution and complements provide context; otherwise, the Hub identifies unreported residuals or the limits of calculation. Stocks, flows and administrative acts are not categories of a single total. A 2024 international series remains a reference-date estimate, distinct from a projection. Claims in Evidence Check are assessed against the available data, with the limits of each assessment. The world total, the African share of that total and a proportion within an African population are three distinct measures. They are compared only when reference years, units, definitions and populations align. Continental instruments and national inventories retain their own denominators. A cross-country correlation establishes neither causation nor an identical individual-level relationship."},
  {fr:"La lecture juridique distingue les textes, la signature, le dépôt, l’entrée en vigueur et les règles nationales documentées. La matrice ne permet d’établir ni l’accès effectif à un droit ni les formalités d’une démarche individuelle. Toute donnée décrit une situation à une date précise : l’année de référence reste visible lorsqu’elle diffère entre pays. Les sources, les limites et les calculs de chaque série doivent pouvoir être retrouvés. Les CSV reprennent les données des tableaux ; les PDF précisent leur périmètre et leurs références. Les conditions de réutilisation restent celles des producteurs.",en:"Legal analysis distinguishes instruments, signatures, deposits, entry into force and documented national rules. The matrix establishes neither effective access to a right nor the requirements of an individual application. Data describe a situation at a given date: the reference year remains visible even when it differs by country. Each series should be traceable to its sources, limitations and calculations. CSV exports contain table data; PDFs identify their scope and references. Producers’ reuse conditions continue to apply."}
];
