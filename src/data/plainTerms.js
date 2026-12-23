// Définitions contextuelles de lecture, indépendantes du glossaire exhaustif.
export const PLAIN_TERMS = {
  avoi: {
    label: { fr: 'AVOI', en: 'AVOI' },
    fr: "Indice sur 100 fondé sur les formalités d’entrée appliquées aux 53 autres nationalités africaines : absence de visa, visa à l’arrivée ou formalité préalable. Il ne mesure pas les droits de séjour ou de travail.",
    en: 'Index scaled to 100, based on entry requirements for the other 53 African nationalities: visa-free, visa on arrival or prior authorisation. It does not measure residence or employment rights.',
  },
  zlecaf: {
    label: { fr: 'ZLECAf', en: 'AfCFTA' },
    fr: "Zone de libre-échange continentale africaine : accord de libéralisation progressive du commerce selon les concessions tarifaires, règles d’origine et autres conditions convenues.",
    en: 'The African Continental Free Trade Area: an agreement for progressive trade liberalisation under agreed tariff concessions, rules of origin and other conditions.',
  },
  ancrage: {
    label: { fr: "score d’ancrage", en: 'anchoring score' },
    fr: "Nombre de dépôts enregistrés pour les six instruments suivis. Ce décompte ne mesure pas leur application.",
    en: 'Number of deposits recorded for the six instruments tracked. This count does not measure implementation.',
  },
  iiag: {
    label: { fr: 'IIAG', en: 'IIAG' },
    fr: "Indice biennal évaluant la gouvernance publique dans 54 pays africains ; rang 1 = score le plus élevé pour l’édition présentée.",
    en: 'Biennial index assessing public governance in 54 African countries; rank 1 = highest score in the edition displayed.',
  },
  kampala: {
    label: { fr: 'Convention de Kampala', en: 'Kampala Convention' },
    fr: "Le premier traité contraignant à l’échelle d’un continent consacré à la protection des personnes déplacées internes. Adopté en 2009, il s’inscrit notamment dans le prolongement du protocole sous-régional de la CIRGL de 2006.",
    en: 'The first continent-wide binding treaty dedicated to protecting internally displaced people. Adopted in 2009, it builds in particular on the ICGLR subregional protocol of 2006.',
  },
  retention: {
    label: { fr: 'maintien en Afrique (estimation régionale)', en: 'Staying in Africa (regional estimate)' },
    fr: 'Part des personnes parties à l’étranger qui vivent dans un autre pays africain. La carte utilise une approximation régionale pour chaque pays.',
    en: 'Share of emigrants living in another African country. The map uses a regional proxy for each country.',
  },
  capabilites: {
    label: { fr: 'capabilités de mouvement', en: 'movement capabilities' },
    fr: "Dans le cadre des aspirations et capabilités (de Haas, 2021), les ressources, les droits et les contraintes structurent la possibilité de choisir son lieu de vie, y compris de rester.",
    en: "In the aspirations–capabilities framework (de Haas, 2021), resources, rights and constraints shape the ability to choose where to live, including the ability to stay.",
    source: { label: 'de Haas (2021), A theory of migration: the aspirations–capabilities framework',
              url: 'https://doi.org/10.1186/s40878-020-00210-4' },
  },
  apatridie: {
    label: { fr: 'apatridie', en: 'statelessness' },
    fr: "Situation d’une personne qu’aucun État ne reconnaît comme son ressortissant au regard de sa législation. Elle peut limiter l’accès effectif aux services et à la mobilité, sans supprimer les droits fondamentaux.",
    en: "The situation of a person whom no state recognises as its national under its law. Statelessness can restrict access to services and mobility without extinguishing fundamental rights.",
    source: {label:"HCR / UNHCR · Convention de 1954 / 1954 Convention · Art. 1",url:"https://www.unhcr.org/sites/default/files/2025-02/1954-statelessness-convention.pdf#page=8"},
  },
  gcm: {
    label: { fr: 'Pacte mondial (GCM)', en: 'Global Compact (GCM)' },
    fr: "Le Pacte mondial des Nations unies sur les migrations, adopté en 2018. Il fixe des objectifs communs sans créer en lui-même de nouvelles obligations conventionnelles ; les obligations internationales existantes continuent de s’appliquer.",
    en: 'The United Nations Global Compact for Migration, adopted in 2018. It sets shared objectives without itself creating new treaty obligations; existing international obligations continue to apply.',
  },
  stock: {
    label: { fr: 'stock de migrants', en: 'migrant stock' },
    fr: "Nombre de migrants internationaux résidant dans un pays à une date donnée. Les estimations reposent généralement sur le pays de naissance ou, à défaut, la nationalité.",
    en: "Number of international migrants living in a country on a given date. Estimates generally use country of birth or, when unavailable, citizenship.",
  },
  cer: {
    label: { fr: 'CER', en: 'REC' },
    fr: "Les communautés économiques régionales : les blocs qui regroupent les pays africains par région, comme la CEDEAO en Afrique de l’Ouest. Elles élaborent des règles régionales de circulation ; leur mise en œuvre dépend aussi des États et des administrations nationales.",
    en: 'Regional Economic Communities: the blocs grouping African countries by region, such as ECOWAS in West Africa. They establish regional mobility rules; implementation also depends on states and national administrations.',
  },
  oam: {
    label: { fr: 'OAM', en: 'AMO' },
    fr: "L’Observatoire africain des migrations, créé par l’Union africaine et installé à Rabat. Il contribue à la collecte, à l’harmonisation, à l’analyse et à la diffusion de connaissances sur les mobilités africaines en collaboration avec les acteurs continentaux, régionaux et nationaux.",
    en: 'The African Migration Observatory, created by the African Union and based in Rabat. It contributes to collecting, harmonising, analysing and disseminating knowledge on African mobility in collaboration with continental, regional and national actors.',
  },
  spearman: {
    label: { fr: 'corrélation de rang', en: 'rank correlation' },
    fr: "Le coefficient de Spearman compare les rangs. Une valeur proche de +1 indique un ordre semblable, −1 un ordre inverse. Une valeur proche de zéro peut masquer une relation non monotone.",
    en: "Spearman’s coefficient compares ranks. Values near +1 indicate a similar order and −1 an inverse order. Values near zero can conceal a non-monotonic relationship.",
  },
  cycle: {
    label: { fr: 'cycle de recensement', en: 'census round' },
    fr: "La fenêtre de dix ans pendant laquelle l’ONU recommande à chaque pays de compter sa population. Le cycle 2020 couvre les années 2015 à 2024.",
    en: 'The ten-year window in which the UN recommends every country count its population. The 2020 round covers the years 2015 to 2024.',
  },
  pdi: {
    label: { fr: 'personne déplacée interne', en: 'internally displaced person' },
    fr: "Personne contrainte de quitter son foyer ou sa résidence habituelle sans franchir de frontière internationale lors de ce déplacement. Un déplacement interne peut concerner une personne ayant déjà migré entre États.",
    en: "A person compelled to leave their home or habitual residence without crossing an international border during that displacement. An internally displaced person may have previously migrated between states.",
    source: {label:"UA / AU · Convention de Kampala (2009) · Art. 1",url:"https://au.int/en/treaties/african-union-convention-protection-and-assistance-internally-displaced-persons-africa"},
  },
  refugie: {
    label: { fr: 'réfugié', en: 'refugee' },
    fr: "Personne qui répond aux critères de protection du droit des réfugiés. En Afrique, la Convention de l’OUA de 1969 couvre aussi certaines situations de violence collective qui contraignent à chercher refuge à l’étranger.",
    en: "A person who meets the legal criteria for refugee status. The 1969 OAU Convention also covers certain situations of collective violence that force people to seek refuge abroad.",
  },
  remises: {
    label: { fr: 'transferts de fonds', en: 'remittances' },
    fr:"Les transferts personnels reçus comprennent les transferts entre ménages et la rémunération des salariés selon la définition de la Banque mondiale.",
    en:"The World Bank’s personal remittances measure combines personal transfers and compensation of employees.",
  },
  ratification: {
    label: { fr: 'ratification', en: 'ratification' },
    fr:"Pour un traité soumis à ratification, l’État exprime son consentement à être lié selon la procédure prévue. Le dépositaire enregistre le dépôt de l’instrument.",
    en:"For a treaty subject to ratification, a state expresses consent to be bound under the prescribed procedure. The depositary records the deposit of the instrument.",

  },
  entree_vigueur: {
    label: { fr: 'entrée en vigueur', en: 'entry into force' },
    fr:"Date à laquelle le traité prend effet selon ses clauses finales. Elle peut différer selon l’État concerné.",
    en:"The date on which a treaty takes effect under its final clauses. It may differ between states.",

  },
  libre_circulation: {
    label: { fr: 'libre circulation', en: 'free movement' },
    fr: "Les accords de libre circulation précisent qui peut entrer, résider ou s’établir dans un autre État. Une dispense de visa ne confère pas à elle seule le droit de travailler.",
    en: "Free movement agreements specify who can enter, reside or settle in another state. A visa waiver alone does not grant permission to work.",
  },
  recensement: {
    label: { fr: 'recensement', en: 'census' },
    fr: "Opération statistique destinée à dénombrer la population et à documenter ses caractéristiques à une date de référence. Sa couverture et ses méthodes varient selon les pays et les cycles.",
    en: "A statistical operation designed to enumerate the population and document its characteristics at a reference date. Coverage and methods vary across countries and rounds.",
  },
  dejure: {
    label: { fr: 'population de jure', en: 'de jure population' },
    fr: "Compter les résidents habituels (de jure) ou toutes les personnes présentes le jour du recensement (de facto) ne donne pas le même total. Le choix change le nombre de migrants comptés, et il n’est pas le même d’un pays à l’autre.",
    en: 'Counting usual residents (de jure) or everyone present on census day (de facto) does not give the same total. The choice changes how many migrants are counted, and it differs from country to country.',
  },
  externalisation: {
    label: { fr: 'externalisation des frontières', en: 'border externalisation' },
    fr: "Quand un État fait contrôler sa frontière loin de chez lui : en finançant et équipant les forces d’un pays tiers, en y postant des agents de liaison, ou en liant son aide à la coopération migratoire.",
    en: 'When a state has its border policed far from home: by funding and equipping a third country’s forces, posting liaison officers there, or tying its aid to migration cooperation.',
  },
  diaspora: {
    label: { fr: 'diaspora', en: 'diaspora' },
    fr: "L’ensemble des personnes originaires d’un pays qui vivent ailleurs, et qui gardent un lien avec lui — famille, argent envoyé, allers-retours, parfois un droit de vote. L’Union africaine la considère comme sa « sixième région ».",
    en: 'Everyone originating from a country who lives elsewhere and keeps a link to it — family, money sent home, back-and-forth travel, sometimes a vote. The African Union treats it as its "sixth region".',
  },
  cedeao: {
    label: { fr: 'CEDEAO', en: 'ECOWAS' },
    fr: "Communauté économique des États de l’Afrique de l’Ouest. Son protocole de 1979 organise la libre circulation, la résidence et l’établissement selon des phases et des conditions distinctes. Les règles applicables dépendent du pays et de la date.",
    en: "Economic Community of West African States. Its 1979 protocol establishes free movement, residence and establishment in distinct phases and under specified conditions. Applicable rules depend on the country and date.",
    source: {label:"CEDEAO / ECOWAS · Protocole / Protocol (1979)",url:"https://treaties.un.org/Pages/showDetails.aspx?objid=08000002800b8bac"},
  },
  protocole: {
    label: { fr: 'protocole', en: 'protocol' },
    fr: "Un instrument qui complète ou précise souvent un traité existant. Sa force obligatoire et sa date d’entrée en vigueur dépendent de ses clauses et des règles applicables ; certaines obligations limitées peuvent précéder l’entrée en vigueur.",
    en: 'An instrument that often supplements or specifies an existing treaty. Its binding force and entry-into-force date depend on its provisions and the applicable rules; limited obligations may arise before entry into force.',
  },
  mpfa: {
    label: { fr: 'MPFA', en: 'MPFA' },
    fr: "Le Cadre de politique migratoire pour l’Afrique, adopté par l’Union africaine et révisé pour 2018-2030. Un texte d’orientation, adopté sans procédure de ratification : il propose aux États une trame commune pour écrire leurs propres politiques.",
    en: 'The Migration Policy Framework for Africa, adopted by the African Union and revised for 2018-2030. A policy orientation adopted without any ratification procedure: it offers states a shared template for writing their own policies.',
  },
  shasa: {
    label: { fr: 'SHaSA', en: 'SHaSA' },
    fr: "Stratégie continentale visant l’harmonisation des concepts, classifications, méthodes et productions statistiques afin d’améliorer la comparabilité entre pays africains.",
    en: "Continental strategy to harmonise statistical concepts, classifications, methods and outputs, improving comparability across African countries.",
    source: {label:"UA / AU · SHaSA",url:"https://au.int/en/ea/statistics/shasa"},
  },
  statafric: {
    label: { fr: 'STATAFRIC', en: 'STATAFRIC' },
    fr: "Institut de statistique de l’Union africaine, basé à Tunis. Il contribue à harmoniser les statistiques des pays africains.",
    en: "The African Union Institute for Statistics, based in Tunis. It helps harmonise statistics across African countries.",
  },
  apd: {
    label: { fr: 'aide publique au développement', en: 'official development assistance' },
    fr: "Financements publics à caractère concessionnel destinés principalement au développement économique et au bien-être des pays et territoires éligibles, au sens statistique du Comité d’aide au développement de l’OCDE.",
    en: "Concessional public financing primarily intended to support economic development and welfare in eligible countries and territories, as defined by the OECD Development Assistance Committee.",
    source: {label:"OCDE / OECD · Official development assistance – definition and coverage",url:"https://www.oecd.org/en/topics/sub-issues/oda-eligibility-and-conditions/official-development-assistance--definition-and-coverage.html"},
  },
  intraafricain: {
    label: { fr: 'intra-africain', en: 'intra-African' },
    fr: "Entre pays africains. La part intra-africaine dépend des pays inclus à l’origine et à destination.",
    en: "Between African countries. The intra-African share depends on which countries are included as origins and destinations.",
  },
  hcr: {
    label: { fr: 'HCR', en: 'UNHCR' },
    fr: "L’agence des Nations unies pour les réfugiés. C’est elle qui publie les décomptes de réfugiés, de demandeurs d’asile et d’apatrides utilisés ici, et qui, dans certains pays, examine elle-même les demandes d’asile.",
    en: 'The United Nations refugee agency. It publishes the counts of refugees, asylum seekers and stateless people used here, and in some countries it examines asylum claims itself.',
  },
  oim: {
    label: { fr: 'OIM', en: 'IOM' },
    fr: "L’Organisation internationale pour les migrations, entrée dans le système des Nations unies en 2016. Elle publie le Rapport sur les migrations dans le monde et, avec l’Union africaine, le Rapport sur les migrations en Afrique.",
    en: 'The International Organization for Migration, which joined the United Nations system in 2016. It publishes the World Migration Report and, with the African Union, the Africa Migration Report.',
  },
  oit: {
    label: { fr: 'OIT', en: 'ILO' },
    fr: "L’Organisation internationale du travail. Elle est tripartite : États, employeurs et syndicats y siègent ensemble. Ses conventions fixent le socle des droits des travailleurs, migrants compris.",
    en: 'The International Labour Organization. It is tripartite: states, employers and unions sit together. Its conventions set the floor of workers’ rights, migrant workers included.',
  },
  idmc: {
    label: { fr: 'IDMC', en: 'IDMC' },
    fr: "Centre de suivi des déplacements internes. Il produit notamment des estimations du nombre de personnes déplacées à une date donnée et du nombre de déplacements enregistrés sur une période ; ces mesures sont distinctes.",
    en: "Internal Displacement Monitoring Centre. It produces estimates of people displaced at a reference date and movements recorded over a period; these are distinct measures.",
    source: {label:"IDMC · Global Report on Internal Displacement",url:"https://www.internal-displacement.org/global-report/"},
  },
  normlex: {
    label: { fr: 'NORMLEX', en: 'NORMLEX' },
    fr: "Base de l’OIT sur les normes internationales du travail, leurs ratifications et leur suivi. La ratification ne mesure pas à elle seule l’application nationale d’un instrument.",
    en: "ILO database on international labour standards, ratifications and supervision. Ratification alone does not measure national implementation of an instrument.",
    source: {label:"OIT / ILO · NORMLEX",url:"https://normlex.ilo.org/"},
  },
  desa: {
    label: { fr: 'UN DESA', en: 'UN DESA' },
    fr: "Département des affaires économiques et sociales des Nations Unies. Sa Division de la population publie les estimations du stock de migrants internationaux.",
    en: "United Nations Department of Economic and Social Affairs. Its Population Division publishes international migrant stock estimates.",
  },
  // Quatorze notions ecrites partout et cliquables nulle part : le mot etait
  // dans le texte, sa definition dans une autre section.
  visa: {
    label: { fr: "visa", en: "visa" },
    fr: "Autorisation délivrée avant le voyage ou à l’arrivée, selon la nationalité, la destination et le motif du séjour. Les conditions d’admission restent à vérifier.",
    en: "Authorisation issued before travel or on arrival, depending on nationality, destination and travel purpose. Entry conditions still apply.",
  },
  residence: {
    label: { fr: "droit de séjour", en: "right of residence" },
    fr: "Droit ou autorisation de résider dans un État selon les conditions et la durée prévues par le droit applicable. Le titre de séjour matérialise cette autorisation ; certaines catégories bénéficient de droits de séjour en vertu d’autres dispositions.",
    en: "A right or authorisation to reside in a state under the conditions and duration provided by applicable law. A residence permit documents this authorisation; some categories have residence rights under other provisions.",
    source: {label:"Eurostat · Residence permits (périmètre statistique de l’UE / EU statistical scope)",url:"https://ec.europa.eu/eurostat/cache/metadata/en/migr_resval_esms.htm"},
  },
  regime: {
    label: { fr: "régime de gouvernance migratoire", en: "migration governance regime" },
    fr: "L’ensemble des principes, normes, règles et procédures autour desquels les attentes des États convergent en matière de migration. Le mot désigne un ordre négocié entre États, et non une administration (Ben Mokhtar, 2026).",
    en: "The set of principles, norms, rules and procedures around which states’ expectations converge on migration. The word names an order negotiated between states, not an administration (Ben Mokhtar, 2026).",
  },
  entredeux: {
    label: { fr: "entre-deux national", en: "national in-between" },
    fr: "Échelle d’analyse de la traduction des engagements continentaux et régionaux dans les règles, les procédures et les pratiques nationales (Ben Mokhtar, 2026).",
    en: "Analytical scale for examining the translation of continental and regional commitments into national rules, procedures and practices (Ben Mokhtar, 2026).",
  },
  retour: {
    label: { fr: "retour volontaire ou forcé", en: "voluntary or forced return" },
    fr: "Déplacement vers un pays d’origine ou de résidence antérieure. Le caractère volontaire ou forcé dépend des circonstances, du consentement et du cadre juridique de la décision.",
    en: "Movement to a country of origin or previous residence. Its voluntary or forced character depends on the circumstances, consent and applicable legal framework.",
  },
  asile: {
    label: { fr: "asile", en: "asylum" },
    fr: "Protection accordée par un État en vertu du droit applicable aux personnes qui en remplissent les critères. Les normes régionales africaines complètent le cadre de 1951, notamment pour certaines situations de violence collective.",
    en: "Protection granted by a state under applicable law to people who meet its criteria. African regional standards complement the 1951 framework, including for certain situations of collective violence.",
    source: {label:"OUA / OAU · Convention de 1969 / 1969 Convention · Art. I",url:"https://achpr.au.int/en/node/890"},
  },
  pafom: {
    label: { fr: "PAFoM", en: "PAFoM" },
    fr: "Le Forum panafricain sur la migration : la rencontre où les États africains, les communautés régionales et les agences discutent ensemble des politiques migratoires. Créé en 2006, il se réunit depuis 2015.",
    en: "The Pan-African Forum on Migration: where African states, regional communities and agencies discuss migration policy together. Created in 2006, convening since 2015.",
  },
  jlmp: {
    label: { fr: "JLMP", en: "JLMP" },
    fr: "Programme conjoint de l’Union africaine, de l’OIT, de l’OIM et de la CEA consacré à la gouvernance de la migration de main-d’œuvre, à la protection des travailleurs et à la coopération régionale.",
    en: "Joint programme of the African Union, ILO, IOM and ECA on labour migration governance, worker protection and regional cooperation.",
  },
  oua1969: {
    label: { fr: "Convention de l’OUA (1969)", en: "OAU Convention (1969)" },
    fr: "Le traité africain de 1969 sur les réfugiés. Il va plus loin que la Convention de Genève : il protège aussi ceux qui fuient une agression extérieure, une occupation ou des troubles graves de l’ordre public.",
    en: "The 1969 African refugee treaty. It reaches further than the Geneva Convention: it also protects those fleeing external aggression, occupation or serious disturbance of public order.",
  },
  reintegration: {
    label: { fr: "réintégration", en: "reintegration" },
    fr: "Processus de réinsertion économique, sociale et psychosociale après le retour. Son évaluation requiert des indicateurs distincts du seul nombre de retours.",
    en: "Economic, social and psychosocial reintegration after return. Its assessment requires indicators beyond the number of returns.",
  },
  irreguliere: {
    label: { fr: "migration irrégulière", en: "irregular migration" },
    fr: "Le fait d’entrer ou de rester sans les autorisations requises. Le mot qualifie une situation administrative, jamais une personne.",
    en: "Entering or staying without the required authorisations. The word describes an administrative situation, never a person.",
  },
  reinstallation: {
    label: { fr: "réinstallation", en: "resettlement" },
    fr: "Le transfert d’un réfugié vers un pays tiers qui accepte de l’accueillir durablement. Les places offertes chaque année couvrent une fraction des besoins.",
    en: "Transferring a refugee to a third country that agrees to host them long-term. The places offered each year cover a fraction of the need.",
  },
  braindrain: {
    label: { fr: "fuite des cerveaux", en: "brain drain" },
    fr: "Le départ de personnes qualifiées vers d’autres pays. L’expression suppose une perte sèche, ce que les travaux sur les retours et les transferts de fonds discutent.",
    en: "The departure of skilled people to other countries. The phrase assumes a net loss, which work on return and remittances disputes.",
  },
  identite_legale: {
    label: { fr: "identité légale", en: "legal identity" },
    fr: "Reconnaissance juridique de l’identité d’une personne, notamment par l’état civil et les documents d’identité prévus par le droit applicable. Elle facilite l’exercice des droits et l’accès aux services.",
    en: "Legal recognition of a person’s identity, including through civil registration and identification documents provided for by applicable law. It facilitates the exercise of rights and access to services.",
  },
};
