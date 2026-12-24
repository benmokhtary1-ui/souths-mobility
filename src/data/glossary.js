// Glossaire. Regle de definition : l’instrument africain fait reference pour
// les notions juridiques ; la definition operatoire d’UN DESA n’intervient que
// pour les agregats statistiques.

import { Globe, Users, ShieldAlert, MapPin, Briefcase, Brain, Landmark } from 'lucide-react';

export const glossaryData = [
  {
    category: { fr: "Typologie des mobilités", en: "Mobility Typology" },
    icon: Globe,
    terms: [
      {
        term: "Migration",
        en_term: "Migration",
        fr: "Le mouvement d’une personne ou d’un groupe de personnes d’une unité géographique à une autre à travers une frontière administrative ou politique, avec l’intention de s’installer indéfiniment ou temporairement dans un lieu autre que son lieu d’origine (Statut de l’OAM).",
        en: "The movement of a person or group of persons from one geographical unit to another across an administrative or political border, with the intention of settling indefinitely or temporarily in a place other than their place of origin (AMO Statute).",
        source: { fr: "Statut de l’Observatoire africain des migrations (UA)", en: "Statute of the African Migration Observatory (AU)", url: "https://amo.au.int/en" }
      },
      {
        term: "Migration internationale",
        en_term: "International Migration",
        fr: "Changement de pays de résidence habituelle. La durée retenue dépend du dispositif statistique. Un aller-retour quotidien pour travailler à l’étranger ne suffit donc pas.",
        en: "A change in the country of usual residence. The duration threshold depends on the statistical framework. Daily commuting across a border alone does not qualify.",
        source: {"fr": "ONU, Mesure des migrations internationales", "en": "UN, Measuring International Migration", "url": "https://unstats.un.org/unsd/demographic-social/Standards-and-Methods/files/technical-report/national-reporting/MeasuringIntMig_GE_14Jun2022_Final.pdf#page=74"}
      },
      {
        term: "Migration interne",
        en_term: "Internal Migration",
        fr: "Mouvement de personnes à l’intérieur d’un État impliquant l’établissement d’une nouvelle résidence temporaire ou permanente (ex: rural vers urbain).",
        en: "Movement of people within a State involving the establishment of a new temporary or permanent residence (e.g., rural-to-urban).",
        source: { fr: "OIM — Glossaire de la migration", en: "IOM — Glossary on Migration" }
      },
      {
        term: "Migration de travail",
        en_term: "Labor Migration",
        fr: "Mobilité motivée notamment par le travail. La migration internationale de travail implique un changement de pays, tandis que les mobilités professionnelles internes relèvent d’autres mesures.",
        en: "Mobility motivated by work, among other factors. International labour migration involves a change of country, whereas internal work-related mobility is captured by other measures."
      ,
        source: "OIM — Glossaire de la migration (2019)"
      },
      {
        term: "Migration circulaire",
        en_term: "Circular Migration",
        fr: "Mouvement temporaire et répété d’individus entre leur pays d’origine et un ou plusieurs pays d’accueil, souvent à des fins économiques, permettant le maintien de liens forts avec les communautés d’origine (OIM).",
        en: "Temporary and repeated movement of individuals between their country of origin and one or more host countries, typically for economic purposes, allowing the maintenance of strong links with home communities (IOM).",
        source: { fr: "OIM — Glossaire de la migration", en: "IOM — Glossary on Migration" }
      },
      {
        term: "Migration saisonnière",
        en_term: "Seasonal Migration (Labor)",
        fr: "Déplacement temporaire lié aux fluctuations saisonnières de secteurs spécifiques (agriculture, tourisme). En Afrique, ce type de circulation contribue aux moyens de subsistance ; des protocoles régionaux comme celui de la CEDEAO peuvent faciliter le déplacement, sans ouvrir automatiquement un droit à l’emploi.",
        en: "Temporary movement linked to seasonal fluctuations in specific industries (agriculture, tourism). In Africa, such circulation contributes to livelihoods; regional protocols such as ECOWAS may facilitate movement without automatically granting a right to employment.",
        source: { fr: "Protocole de la CEDEAO sur la libre circulation", en: "ECOWAS Protocol on Free Movement" }
      },
      {
        term: "Mobilité liée au climat",
        en_term: "Climate-related mobility",
        fr: "Déplacements, migrations ou réinstallations auxquels contribuent des aléas climatiques. Face à une sécheresse, les ressources du ménage et l’accès à la terre influencent aussi la possibilité de partir ou de rester.",
        en: "Displacement, migration or relocation shaped in part by climate hazards. During a drought, household resources and access to land also influence whether people can move or stay.",
        source: {"fr": "GIEC, AR6, groupe II, chap. 9, Afrique", "en": "IPCC, AR6, WGII, Chapter 9, Africa", "url": "https://www.ipcc.ch/report/ar6/wg2/chapter/chapter-9/"}
      },
      {
        term: "Migration régulière",
        en_term: "Regular Migration",
        fr: "Mouvement s’effectuant en conformité avec les lois et règlements des pays d’origine, de transit et de destination (OIM). Le Pacte Mondial (GCM) encourage l’expansion des voies régulières pour réduire les vulnérabilités.",
        en: "Movement that occurs in compliance with the laws and regulations of sending, transit, and receiving states (IOM). The Global Compact (GCM) encourages expanding regular pathways to reduce vulnerabilities.",
        source: { fr: "Pacte mondial pour les migrations (GCM, 2018)", en: "Global Compact for Migration (GCM, 2018)" }
      },
      {
        term: "Migration irrégulière",
        en_term: "Irregular Migration",
        fr: "Mouvement de personnes s’opérant en dehors des lois, règlements ou accords internationaux régissant l’entrée ou la sortie (OIM). Cela inclut le franchissement non autorisé des frontières ou le dépassement de la durée de validité d’un visa (overstaying).",
        en: "Movement of persons that takes place outside the laws, regulations, or international agreements governing entry or exit (IOM). This includes unauthorized border crossings or visa overstaying."
      ,
        source: "OIM — Glossaire de la migration (2019)"
      },
      {
        term: "Dépassement de séjour (Overstaying)",
        en_term: "Overstaying",
        fr: "Maintien sur le territoire après l’expiration de la durée de séjour autorisée, sans prolongation ni autre droit au séjour.",
        en: "Remaining in a country after the authorised period of stay ends, without an extension or another right to stay.",

        source: "OIM — Glossaire de la migration (2019)"
      },
      { 
        term: "Nomadisme & pastoralisme", 
        en_term: "Nomadism & Mobile Pastoralism", 
        fr: "Forme traditionnelle et adaptative de mobilité où les communautés se déplacent pour assurer leurs moyens de subsistance, étroitement liée à la gestion du bétail et aux variations climatiques. Le MPFA souligne la nécessité de sécuriser cette mobilité vitale, souvent menacée par le changement climatique et l’expansion agricole sédentaire.", 
        en: "Traditional and adaptive form of mobility where communities move to sustain their livelihoods, closely tied to livestock management and climatic variations. The MPFA highlights the need to secure this vital mobility, often threatened by climate change and sedentary agricultural expansion." 
      ,
        source: "Union africaine — Cadre de politique pour le pastoralisme en Afrique (2010)"
      },
      {
        term: "Mobilité induite par l’environnement et le climat",
        en_term: "Environmental and Climate-Induced Mobility (ECIM)",
        fr: "La mobilité environnementale englobe les déplacements, les migrations et les relocalisations associés à des modifications du milieu. Les ressources, les liens sociaux et les politiques publiques influencent la possibilité de rester ou de partir.",
        en: "Environmental mobility includes displacement, migration and relocation associated with environmental change. Resources, social ties and public policy shape the ability to move or stay."
      ,
        source: {"fr":"IPCC (2022). Climate Change 2022: Impacts, Adaptation and Vulnerability, ch. 9, Africa.","en":"IPCC (2022). Climate Change 2022: Impacts, Adaptation and Vulnerability, ch. 9, Africa."}
      },
      {
        term: "Climat et environnement",
        en_term: "Climate and Environment",
        fr: "Deux termes que les politiques publiques emploient l’un pour l’autre, et qui désignent des objets distincts. Le climat est l’état atmosphérique moyen d’une région sur le long terme — températures, précipitations, humidité. L’environnement est plus large : écosystèmes, sols, eau, qualité de l’air, l’ensemble des facteurs qui agissent sur le vivant. Une sécheresse pluriannuelle relève du climat ; l’épuisement d’une nappe par surexploitation relève de l’environnement. La distinction commande la réponse publique, puisqu’elle départage ce qui se corrige localement de ce qui se négocie mondialement.",
        en: "Two terms public policy uses interchangeably for distinct things. Climate is a region’s long-run average atmospheric state — temperature, rainfall, humidity. Environment is broader: ecosystems, soil, water, air quality, everything acting on living systems. A multi-year drought is climate; a water table drained by over-extraction is environment. The distinction drives the policy response, since it separates what can be corrected locally from what must be negotiated globally."
      ,
        source: {"fr":"Black et al. (2011). The effect of environmental change on human migration. Global Environmental Change, 21, S3–S11.","en":"Black et al. (2011). The effect of environmental change on human migration. Global Environmental Change, 21, S3–S11."}
      },
      {
        term: "Populations immobilisées",
        en_term: "Trapped Populations",
        fr: "Populations exposées à une dégradation environnementale et qui ne peuvent pas partir, faute des ressources que le départ exige. Partir coûte : transport, logement d’arrivée, réseau à destination, mois sans revenu. Les plus pauvres restent donc là où le risque est le plus fort. L’immobilité contrainte est l’angle mort des statistiques de mobilité, qui comptent les personnes qui bougent et n’ont aucun instrument pour celles que la pauvreté cloue sur place.",
        en: "Populations exposed to environmental degradation who cannot leave, lacking the resources departure demands. Leaving costs: transport, housing on arrival, a network at destination, months without income. The poorest therefore stay where the risk is greatest. Constrained immobility is the blind spot of mobility statistics, which count people who move and have no instrument for those poverty pins in place."
      ,
        source: {"fr":"Foresight (2011). Migration and Global Environmental Change. UK Government Office for Science.","en":"Foresight (2011). Migration and Global Environmental Change. UK Government Office for Science."}
      },
    ]
  },
  {
    category: { fr: "Personnes & statuts juridiques", en: "People & Legal Statuses" },
    icon: Users,
    terms: [
      {
        term: "Migrant international",
        en_term: "International Migrant",
        fr: "Dans les estimations de stock d’UN DESA, personne qui réside dans un pays autre que son pays de naissance. À défaut de données sur la naissance, la nationalité étrangère sert généralement de critère de substitution.",
        en: "In UN DESA stock estimates, a person living outside their country of birth. Where birthplace data are unavailable, foreign citizenship generally serves as a proxy.",
        source: {"fr": "UN DESA, International Migrant Stock", "en": "UN DESA, International Migrant Stock", "url": "https://www.un.org/development/desa/pd/content/international-migrant-stock"}
      },
      {
        term: "Réfugié",
        en_term: "Refugee",
        fr: "La Convention de l’OUA de 1969 reprend la définition fondée sur la crainte justifiée de persécution. Elle couvre aussi les personnes contraintes de quitter leur résidence habituelle pour chercher refuge hors de leur pays en raison d’une agression, d’une occupation extérieure, d’une domination étrangère ou de troubles graves à l’ordre public dans tout ou partie du pays.",
        en: "The 1969 OAU Convention includes the definition based on a well-founded fear of persecution. It also covers people compelled to leave their habitual residence to seek refuge outside their country because of aggression, external occupation, foreign domination or events seriously disturbing public order in part or all of the country.",
        source: {"fr": "Convention de l’OUA (1969), art. I, § 1 et 2", "en": "OAU Convention (1969), Art. I(1) and I(2)", "url": "https://achpr.au.int/en/node/890"}
      },
      {
        term: "Demandeur d’asile",
        en_term: "Asylum Seeker",
        fr: "Personne qui sollicite une protection internationale ou entend la solliciter et dont la demande n’a pas encore fait l’objet d’une décision définitive. La reconnaissance du statut de réfugié est déclaratoire.",
        en: "Person seeking or intending to seek international protection whose claim has not been finally resolved. Recognition of refugee status is declaratory.",
        source: { fr: "HCR", en: "UNHCR" }
      },
      {
        term: "Personne déplacée interne (PDI)",
        en_term: "Internally Displaced Person (IDP)",
        fr: "Selon la Convention de Kampala (2009, Art. 1) : personne ou groupe forcé de fuir son foyer (conflit, violences, catastrophes) sans avoir franchi de frontière internationale. Le déplacement interne ne constitue pas en lui-même une migration internationale ; une personne déplacée peut néanmoins figurer dans le stock de migrants internationaux en raison de son parcours antérieur.",
        en: "Under the Kampala Convention (2009, Art. 1): persons or groups forced to flee their homes (conflict, violence, disasters) without crossing an internationally recognized State border. Internal displacement is not itself international migration; a displaced person may nevertheless appear in the international migrant stock due to an earlier migration history.",
        source: { fr: "Convention de Kampala (2009), art. 1", en: "Kampala Convention (2009), Art. 1", url: "https://au.int/en/treaties/african-union-convention-protection-and-assistance-internally-displaced-persons-africa" }
      },
      {
        term: "Apatride",
        en_term: "Stateless Person",
        fr: "Personne qu’aucun État ne considère comme son ressortissant par l’application de sa législation (Convention de 1954). L’absence de nationalité peut entraver l’accès effectif à l’identité légale et aux services, sans faire disparaître les droits fondamentaux.",
        en: "A person who is not considered as a national by any State under the operation of its law (1954 Convention). Lack of nationality can hinder effective access to legal identity and services without extinguishing fundamental rights.",
        source: { fr: "Convention de 1954 relative au statut des apatrides", en: "1954 Convention relating to the Status of Stateless Persons" }
      },
      {
        term: "Mineur non accompagné",
        en_term: "Unaccompanied Migrant Minor",
        fr: "Enfant (moins de 18 ans) séparé de ses parents ou de son tuteur légal lors d’un mouvement migratoire. L’approche juridique (Charte africaine des droits et du bien-être de l’enfant) exige que « l’intérêt supérieur de l’enfant » prime sur toute décision migratoire.",
        en: "A child (under 18) separated from both parents and legally responsible caregivers during a migratory movement. The legal approach (African Charter on the Rights and Welfare of the Child) requires that the 'best interests of the child' be the primary consideration.",
        source: { fr: "Charte africaine des droits et du bien-être de l’enfant ; Convention relative aux droits de l’enfant", en: "African Charter on the Rights and Welfare of the Child; Convention on the Rights of the Child", url: "https://au.int/" }
      },
      {
        term: "Travailleur transfrontalier",
        en_term: "Cross-Border Worker",
        fr: "Individu maintenant sa résidence principale dans un pays tout en se rendant régulièrement dans un autre pour y travailler. Une pratique courante en Afrique, facilitée par les zones de libre circulation des CER (CEDEAO, CAE).",
        en: "An individual maintaining their primary residence in one country while regularly traveling to another for employment. A common practice in Africa, facilitated by REC free movement zones (ECOWAS, EAC).",
        source: { fr: "Protocoles de libre circulation des CER (CEDEAO, CAE)", en: "REC free movement protocols (ECOWAS, EAC)" }
      },
      {
        term: "Survivant de la traite",
        en_term: "Survivor of Human Trafficking",
        fr: "Personne ayant fait l’objet d’un recrutement, transport, transfert, hébergement ou accueil à des fins d’exploitation par des moyens tels que la menace, la force, la tromperie ou l’abus de vulnérabilité (Protocole de Palerme, art. 3). Ces moyens ne sont pas requis pour les enfants ; le consentement est sans pertinence lorsque ces moyens sont utilisés. L’exploitation effective n’est pas une condition de qualification.",
        en: "Person subjected to recruitment, transportation, transfer, harbouring or receipt for exploitation by means including threat, force, deception or abuse of vulnerability (Palermo Protocol, Art. 3). Such means are not required for children; consent is irrelevant where such means are used. Actual exploitation is not necessary to establish trafficking."
      ,
        source: "Protocole de Palerme (2000), art. 3 — ONUDC"
      }
    ]
  },
  {
    category: { fr: "Frontières, droits & protection", en: "Borders, Rights & Protection" },
    icon: ShieldAlert,
    terms: [
      {
        term: "Asile (droit d')",
        en_term: "Asylum (right to)",
        fr: "Le droit de chercher asile et de bénéficier de l’asile en d’autres pays, énoncé à l’article 14 de la Déclaration universelle des droits de l’homme. En Afrique, la Convention de l’OUA de 1969 va plus loin. Son article II engage les États membres à faire « tout ce qui est en leur pouvoir » pour recevoir les réfugiés et assurer leur installation. Il pose aussi l’octroi de l’asile comme un acte pacifique et humanitaire, qu’aucun État ne peut tenir pour inamical.",
        en: "The right to seek and to enjoy asylum in other countries, set out in Article 14 of the Universal Declaration of Human Rights. In Africa the 1969 OAU Convention goes further than recognising a right to seek. Its Article II commits member states to use \"their best endeavours\" to receive refugees and secure their settlement. It also establishes that granting asylum is a peaceful and humanitarian act, which no other state may regard as unfriendly.",
        source: { fr: "Convention de l’OUA (1969), art. II ; DUDH, art. 14", en: "OAU Convention (1969), Art. II; UDHR, Art. 14", url: "https://au.int/en/treaties/oau-convention-governing-specific-aspects-refugee-problems-africa" },
        stakes: { fr: "Qualifier l’asile d’acte « pacifique et humanitaire » désamorce l’argument diplomatique du pays d’origine qui reprocherait à son voisin d’accueillir ses opposants. C’est une clause de protection des États d’accueil autant que des personnes.", en: "Framing asylum as a \"peaceful and humanitarian act\" defuses the diplomatic argument of an origin state accusing its neighbour of harbouring its opponents. It protects host states as much as people." }
      },
      {
        term: "Reconnaissance prima facie",
        en_term: "Prima facie recognition",
        fr: "Reconnaissance du statut de réfugié fondée sur des circonstances objectives et manifestes dans le pays d’origine, sans examen individuel du dossier. Elle s’applique typiquement aux arrivées massives, où la détermination individuelle serait impraticable. Cette approche existe dans les cadres de 1951 et de 1969. Son usage dépend des circonstances et des procédures nationales ; certains cas peuvent nécessiter un examen individuel. Le mode de reconnaissance ne modifie pas en soi les droits attachés au statut.",
        en: "Recognition of refugee status based on readily apparent, objective circumstances in the country of origin, without individual examination. It typically applies to large-scale arrivals where individual determination would be impracticable. This approach is available under both the 1951 and 1969 frameworks. Its use depends on circumstances and national procedures; some cases may require individual determination. The means of recognition does not itself change the rights attached to status.",
        source: { fr: "HCR, Principes directeurs sur la protection internationale n° 11 (2015)", en: "UNHCR, Guidelines on International Protection No. 11 (2015)", url: "https://www.unhcr.org/media/guidelines-international-protection-no-11-prima-facie-recognition-refugee-status-5-june-2015" },
        stakes: { fr: "L’approche peut faciliter la reconnaissance dans les situations d’arrivées nombreuses. L’enregistrement, les exclusions éventuelles et l’accès effectif aux droits restent à documenter dans chaque pays.", en: "The approach can facilitate recognition in situations of large-scale arrivals. Registration, possible exclusions and effective access to rights must still be examined in each country." }
      },
      {
        term: "Détermination du statut de réfugié (DSR)",
        en_term: "Refugee Status Determination (RSD)",
        fr: "Procédure, administrative ou judiciaire, par laquelle un État ou le HCR établit si une personne relève de la définition du réfugié. En Afrique, elle est conduite tantôt par une commission nationale d’éligibilité, tantôt par le HCR agissant sous mandat lorsque l’État n’a pas encore d’appareil dédié. Cette configuration déplace vers une organisation internationale une décision de souveraineté.",
        en: "The administrative or judicial procedure by which a state or UNHCR establishes whether a person falls within the refugee definition. In Africa it is conducted sometimes by a national eligibility commission, sometimes by UNHCR acting under its mandate where the state has no dedicated apparatus. That configuration shifts a sovereign decision to an international organisation.",
        source: { fr: "HCR ; Convention de l’OUA (1969)", en: "UNHCR; OAU Convention (1969)", url: "https://au.int/en/treaties/oau-convention-governing-specific-aspects-refugee-problems-africa" }
      },
      {
        term: "Déplacement prolongé",
        en_term: "Protracted displacement",
        fr: "Situation dans laquelle des personnes déplacées se trouvent durablement sans solution — ni retour, ni intégration locale, ni réinstallation — souvent pendant des années voire des décennies. La notion déplace le regard de l’urgence vers la durée : elle décrit un régime d’attente institutionnalisé, où provisoire veut dire des années.",
        en: "A situation in which displaced people remain durably without a solution — no return, no local integration, no resettlement — often for years or decades. The notion shifts attention from emergency to duration: it describes an institutionalised regime of waiting, where temporary means years.",
        source: { fr: "HCR, Global Trends", en: "UNHCR, Global Trends", url: "https://www.unhcr.org/global-trends" },
        stakes: { fr: "Tant qu’une situation est nommée « urgence », elle appelle des financements humanitaires courts et renouvelables. La nommer « prolongée » ouvre au contraire les instruments de développement — mais suppose de reconnaître une présence durable, ce que les États d’accueil hésitent souvent à faire.", en: "As long as a situation is named an \"emergency\", it draws short, renewable humanitarian funding. Naming it \"protracted\" opens development instruments instead — but requires acknowledging a lasting presence, which host states are often reluctant to do." }
      },
      {
        term: "Externalisation des frontières",
        en_term: "Border externalisation",
        fr: "Ensemble des dispositifs par lesquels un État reporte le contrôle de ses frontières au-delà de son territoire. Financement et équipement de forces de sécurité tierces, agents de liaison, campagnes de dissuasion, conditionnement de l’aide à la coopération migratoire. Le contrôle s’exerce ainsi loin du lieu où le droit d’asile pourrait être invoqué.",
        en: "The set of arrangements by which a state pushes control of its borders beyond its own territory: funding and equipping third-country security forces, liaison officers, deterrence campaigns, tying aid to migration cooperation. Control is thereby exercised far from where a right to asylum could be invoked.",
        source: { fr: "Notion analytique consolidée dans la littérature sur les régimes de mobilité ; voir Achiume (2019) et Bakewell (2008) en Bibliothèque", en: "Analytical notion consolidated in the mobility-regimes literature; see Achiume (2019) and Bakewell (2008) in the Library" },
        stakes:{fr:"La responsabilité juridique dépend notamment du contrôle exercé et des obligations applicables à chaque acteur. Le lieu de l’interception ne suffit pas à la déterminer.",en:"Legal responsibility depends in part on control and each actor’s obligations. The location of interception alone cannot determine it."}
      },
      {
        term: "Accord de réadmission",
        en_term: "Readmission agreement",
        fr: "Instrument bilatéral ou régional par lequel un État s’engage à reprendre ses ressortissants — et parfois des ressortissants de pays tiers ayant transité par son territoire — éloignés depuis un autre État. Souvent négocié en contrepartie de facilités de visa, d’aide au développement ou de coopération commerciale.",
        en: "A bilateral or regional instrument by which a state undertakes to take back its nationals — and sometimes third-country nationals who transited its territory — removed from another state. Often negotiated in exchange for visa facilitation, development aid or trade cooperation.",
        source: { fr: "Pratique conventionnelle bilatérale ; voir Adamson & Tsourapas (2019) sur la diplomatie migratoire, en Bibliothèque", en: "Bilateral treaty practice; see Adamson & Tsourapas (2019) on migration diplomacy, in the Library" },
        stakes: { fr: "La clause « ressortissants de pays tiers » transforme un État de transit en dépositaire de personnes qui n’en sont pas originaires. Une réadmission peut entraîner des effets de séjour durables ; les droits et obligations de protection préexistants demeurent applicables.", en: "The \"third-country nationals\" clause turns a transit state into the custodian of people who are not from it. Readmission may produce lasting residence effects; pre-existing protection rights and duties continue to apply." }
      },
      {
        term: "Visa (régime de)",
        en_term: "Visa (regime)",
        fr: "Autorisation préalable d’entrée délivrée par un État. Trois régimes structurent les mobilités intra-africaines : le visa requis avant le départ, le visa à l’arrivée (délivré au poste-frontière) et l’exemption. Le visa préalable implique une décision avant le voyage, auprès d’une autorité consulaire ou en ligne. Les voies de recours dépendent du droit applicable.",
        en: "A prior entry authorisation issued by a state. Three regimes structure intra-African mobility: visa required before departure, visa on arrival (issued at the border post), and exemption. A prior visa requires a decision before travel, through a consular or online authority. Remedies depend on applicable law.",
        source: { fr: "BAD & CUA, Africa Visa Openness Report", en: "AfDB & AUC, Africa Visa Openness Report", url: "https://www.visaopenness.org/" }
      },
      {
        term: "Gestion intégrée des frontières",
        en_term: "Integrated Border Management",
        fr: "Administration globale et coordonnée visant à réguler les flux transfrontaliers, harmonisant les contrôles d’immigration, les douanes et la sécurité, tout en identifiant les personnes vulnérables nécessitant une protection (OIM, 2019).",
        en: "Comprehensive and coordinated administration to regulate cross-border flows, harmonizing immigration, customs, and security controls, while identifying vulnerable persons requiring protection (IOM, 2019).",
        source: { fr: "OIM (2019)", en: "IOM (2019)" }
      },
      {
        term: "Principe de non-refoulement",
        en_term: "Non-Refoulement Principle",
        fr: "Principe consacré par le droit international coutumier et les conventions : interdiction du renvoi vers un territoire où la vie ou la liberté seraient menacées pour les motifs visés. L’article 33(2) de la Convention de 1951 prévoit des exceptions étroites ; l’article II(3) de 1969 inclut le rejet à la frontière. L’interdiction de renvoyer vers un risque de torture est absolue (CAT, art. 3).",
        en: "Principle recognised by customary international law and treaties: prohibition of return to a territory where life or freedom would be threatened on the relevant grounds. Article 33(2) of the 1951 Convention provides narrow exceptions; Article II(3) of the 1969 Convention includes rejection at the frontier. The prohibition on return to a risk of torture is absolute (CAT, Art. 3).",
        source: { fr: "Convention de Genève (1951), art. 33 ; Convention de l’OUA (1969), art. II(3)", en: "Geneva Convention (1951), Art. 33; OAU Convention (1969), Art. II(3)", url: "https://au.int/en/treaties/oau-convention-governing-specific-aspects-refugee-problems-africa" }
      },
      {
        term: "Trafic illicite de migrants",
        en_term: "Smuggling of Migrants",
        fr: "Fait de procurer, en vue d’un avantage financier ou matériel direct ou indirect, l’entrée irrégulière d’une personne dans un État partie dont elle n’est ni ressortissante ni résidente permanente (Protocole de 2000, art. 3). Le consentement n’est pas un élément constitutif ; des abus ou une exploitation peuvent survenir, y compris après l’entrée.",
        en: "Procurement, for direct or indirect financial or other material benefit, of irregular entry into a State Party of which the person is neither a national nor a permanent resident (2000 Protocol, Art. 3). Consent is not a constituent element; abuse or exploitation may occur, including after entry.",
        source: { fr: "Protocole de Palerme (2000)", en: "Palermo Protocol (2000)" }
      },
      {
        term: "Traite des êtres humains",
        en_term: "Human Trafficking",
        fr: "Recrutement, transport, transfert, hébergement ou accueil à des fins d’exploitation, avec des moyens tels que la force, la contrainte, la tromperie ou l’abus de vulnérabilité. Pour les enfants, ces moyens ne sont pas requis ; le consentement est sans pertinence lorsque ces moyens sont utilisés. Aucun franchissement de frontière n’est requis (Protocole de Palerme, art. 3).",
        en: "Recruitment, transportation, transfer, harbouring or receipt for exploitation by means such as force, coercion, deception or abuse of vulnerability. Such means are not required for children; consent is irrelevant where such means are used. No international border crossing is required (Palermo Protocol, Art. 3).",
        source: { fr: "Protocole de Palerme (2000)", en: "Palermo Protocol (2000)" }
      },
      {
        term: "Vulnérabilités des migrants",
        en_term: "Migrant Vulnerabilities",
        fr: "Capacité diminuée d’un individu à résister ou se relever de l’exploitation, de la violence ou des violations de droits (OIM, 2019). Ces vulnérabilités naissent de l’interaction entre des facteurs personnels (âge, sexe, santé) et structurels (absence de statut légal, pauvreté, discrimination).",
        en: "The diminished capacity of an individual to resist or recover from exploitation, violence, or rights violations (IOM, 2019). These vulnerabilities arise from the interaction of personal factors (age, gender, health) and structural factors (lack of legal status, poverty, discrimination)."
      ,
        source: "OIM — Glossaire de la migration (2019)"
      },
      {
        term: "Identité légale",
        en_term: "Legal Identity",
        fr: "Reconnaissance de l’identité d’un individu par l’État (enregistrement des naissances, documents de voyage). Sans identité légale, les migrants sont exposés à l’exclusion systémique, à la détention arbitraire et au risque d’apatridie (Cible ODD 16.9).",
        en: "State recognition of an individual’s identity (birth registration, travel documents). Without legal identity, migrants face systemic exclusion, arbitrary detention, and the risk of statelessness (SDG Target 16.9).",
        source: { fr: "Cible 16.9 des Objectifs de développement durable", en: "Sustainable Development Goal target 16.9", url: "https://www.un.org/sustainabledevelopment/" }
      }
    ]
  },
  {
    category: { fr: "Retour, intégration & résidence", en: "Return, Integration & Residence" },
    icon: MapPin,
    terms: [
      {
        term: "Solutions durables",
        en_term: "Durable solutions",
        fr: "Les trois issues reconnues à une situation de déplacement : le rapatriement volontaire dans le pays d’origine, l’intégration locale dans le pays d’accueil, et la réinstallation dans un pays tiers. Une solution n’est dite durable que lorsqu’elle met fin au besoin de protection internationale — critère rarement rempli à l’échelle des effectifs déplacés.",
        en: "The three recognised outcomes of a displacement situation: voluntary repatriation to the country of origin, local integration in the host country, and resettlement in a third country. A solution counts as durable only when it ends the need for international protection — a threshold rarely met at the scale of displaced populations.",
        source: { fr: "HCR ; Pacte mondial sur les réfugiés (2018)", en: "UNHCR; Global Compact on Refugees (2018)", url: "https://globalcompactrefugees.org/" }
      },
      {
        term: "Réinstallation",
        en_term: "Resettlement",
        fr: "Transfert d’un réfugié depuis son pays d’asile vers un pays tiers qui accepte de l’admettre et de lui accorder une résidence durable. Les places de réinstallation offertes chaque année restent très inférieures aux besoins identifiés, ce qui en fait moins une solution générale qu’un dispositif de protection ciblée.",
        en: "The transfer of a refugee from their country of asylum to a third state that agrees to admit them and grant durable residence. The resettlement places offered each year remain far below identified needs, making it less a general solution than a targeted protection mechanism.",
        source: { fr: "HCR, Projected Global Resettlement Needs", en: "UNHCR, Projected Global Resettlement Needs", url: "https://www.unhcr.org/global-trends" }
      },
      {
        term: "Voies complémentaires",
        en_term: "Complementary pathways",
        fr: "Canaux d’admission légale distincts de la réinstallation — visas humanitaires, regroupement familial élargi, bourses d’études, mobilité professionnelle — mobilisés pour ouvrir des accès sûrs sans passer par le contingent de réinstallation. Complémentaires signifie qu’elles s’ajoutent à la protection, sans s’y substituer.",
        en: "Legal admission channels distinct from resettlement — humanitarian visas, extended family reunification, scholarships, labour mobility — used to open safe access outside the resettlement quota. \"Complementary\" means they add to protection rather than replace it.",
        source: { fr: "Pacte mondial sur les réfugiés (2018)", en: "Global Compact on Refugees (2018)", url: "https://globalcompactrefugees.org/" }
      },
      {
        term: "Intégration locale",
        en_term: "Local integration",
        fr: "Processus par lequel un réfugié s’installe durablement dans son pays d’asile, avec une dimension juridique (accès à un statut stable, voire à la naturalisation), économique (droit au travail et aux moyens de subsistance) et sociale. C’est la solution durable la plus fréquente en Afrique de fait, et la moins reconnue en droit.",
        en: "The process by which a refugee settles durably in the country of asylum. It has a legal dimension (access to a stable status, possibly naturalisation), an economic one (the right to work and to livelihoods), and a social one. It is the most common durable solution in Africa in practice, and the least recognised in law.",
        source: { fr: "HCR ; Convention de l’OUA (1969), art. II", en: "UNHCR; OAU Convention (1969), Art. II", url: "https://au.int/en/treaties/oau-convention-governing-specific-aspects-refugee-problems-africa" }
      },
      {
        term: "Retour (Volontaire vs Forcé)",
        en_term: "Return (Voluntary vs Forced)",
        fr: "Processus par lequel un migrant regagne son pays d’origine. Le retour est « volontaire » lorsqu’il repose sur un consentement libre et éclairé. Il est « forcé » (expulsion, déportation) lorsqu’imposé par l’État hôte, devant toutefois respecter les droits humains et le non-refoulement (MPFA 2018-2030).",
        en: "Process by which a migrant goes back to their country of origin. Return is 'voluntary' when based on free and informed consent. It is 'forced' (expulsion, deportation) when imposed by the host state, though it must respect human rights and non-refoulement (MPFA 2018-2030).",
        source: { fr: "Cadre de politique migratoire pour l’Afrique (MPFA 2018-2030)", en: "Migration Policy Framework for Africa (MPFA 2018-2030)", url: "https://au.int/" }
      },
      {
        term: "Rapatriement",
        en_term: "Repatriation",
        fr: "Droit d’un réfugié ou d’une personne déplacée à retourner dans son pays d’origine dans des conditions de sécurité et de dignité, telles que définies par le droit international (Convention de Genève, Convention de l’OUA 1969).",
        en: "The right of a refugee or displaced person to return to their country of origin in safety and dignity, as defined by international law (Geneva Convention, 1969 OAU Convention).",
        source: { fr: "Convention de Genève (1951) ; Convention de l’OUA (1969)", en: "Geneva Convention (1951); OAU Convention (1969)", url: "https://au.int/en/treaties/oau-convention-governing-specific-aspects-refugee-problems-africa" }
      },
      {
        term: "Réintégration",
        en_term: "Reintegration",
        fr: "Processus permettant aux migrants de retour de se réinsérer économiquement, socialement et psychologiquement dans leur communauté d’origine. Une réintégration durable prévient la réémigration irrégulière (MPFA 2018-2030).",
        en: "Process through which returning migrants re-establish themselves economically, socially, and psychologically in their community of origin. Sustainable reintegration prevents irregular re-migration (MPFA 2018-2030).",
        source: { fr: "Cadre de politique migratoire pour l’Afrique (MPFA 2018-2030)", en: "Migration Policy Framework for Africa (MPFA 2018-2030)", url: "https://au.int/" }
      },
      {
        term: "Résidence (Droit de)",
        en_term: "Residence",
        fr: "Statut légal accordé à un non-ressortissant pour séjourner légalement sur le territoire. Le protocole continental de l’UA (2018) promeut le droit de résidence pour l’emploi ou l’établissement commercial pour tous les citoyens africains.",
        en: "Legal status granted to a non-citizen to lawfully stay in the territory. The AU Free Movement Protocol (2018) promotes the right of residence for employment or business establishment for all African citizens.",
        source: { fr: "Protocole de l’UA sur la libre circulation (2018)", en: "AU Free Movement Protocol (2018)", url: "https://au.int/en/treaties/protocol-treaty-establishing-african-economic-community-relating-free-movement-persons" }
      },
      {
        term: "Naturalisation",
        en_term: "Naturalization",
        fr: "Processus légal (souvent discrétionnaire) par lequel un non-national acquiert la citoyenneté d’un pays d’accueil. Reconnue comme un levier d’intégration sociale et de réduction de l’apatridie (Déclaration d’Abidjan, 2015).",
        en: "Legal process (often discretionary) by which a non-national acquires the citizenship of a host country. Recognized as a tool for social integration and reducing statelessness (Abidjan Declaration, 2015).",
        source: { fr: "Déclaration d’Abidjan sur l’éradication de l’apatridie (2015)", en: "Abidjan Declaration on the Eradication of Statelessness (2015)" }
      },
      {
        term: "Résilience des migrants",
        en_term: "Resilience of Migrants",
        fr: "Capacité des migrants à s’adapter, résister et se remettre des chocs (économiques, climatiques, discriminatoires) rencontrés durant le parcours migratoire, souvent soutenue par les réseaux de la diaspora et les cadres d’inclusion locaux.",
        en: "The capacity of migrants to adapt, resist, and recover from shocks (economic, climatic, discriminatory) encountered during the migration journey, often supported by diaspora networks and local inclusion frameworks."
      ,
        source: "OIM — Glossaire de la migration (2019)"
      }
    ]
  },
  {
    category: { fr: "Économie, compétences & développement", en: "Economy, Skills & Development" },
    icon: Briefcase,
    terms: [
      {
        term: "Transferts de fonds (Remittances)",
        en_term: "Remittances",
        fr: "L’indicateur de la Banque mondiale additionne les transferts personnels entre ménages résidents et non résidents et la rémunération des salariés concernés, notamment les travailleurs frontaliers et saisonniers. Le montant en dollars courants renseigne le volume reçu ; la part du PIB rapporte ce montant à la production du pays bénéficiaire. Les deux séries peuvent avoir des millésimes différents.",
        en: "The World Bank indicator combines personal transfers between resident and non-resident households with compensation of employees, including cross-border and seasonal workers. The current-dollar amount describes the volume received; the GDP share relates it to output in the recipient country. The two series can have different reference years.",
        source: {"fr": "Banque mondiale, BX.TRF.PWKR.DT.GD.ZS", "en": "World Bank, BX.TRF.PWKR.DT.GD.ZS", "url": "https://databank.worldbank.org/metadataglossary/world-development-indicators/series/BX.TRF.PWKR.DT.GD.ZS"}
      },
      {
        term: "Fuite des cerveaux (Brain Drain)",
        en_term: "Brain Drain",
        fr: "Émigration d’individus hautement qualifiés entraînant l’épuisement du capital humain du pays d’origine, un défi critique pour les secteurs de la santé et de l’éducation en Afrique.",
        en: "Emigration of highly skilled individuals leading to the depletion of the source country’s human capital, a critical challenge for Africa’s health and education sectors."
      ,
        source: "OIM — Glossaire de la migration (2019)"
      },
      {
        term: "Gain de compétences (Brain Gain)",
        en_term: "Brain Gain",
        fr: "Bénéfice tiré par un pays grâce à l’immigration de professionnels hautement qualifiés ou au retour de ses nationaux ayant acquis une expertise à l’étranger (Réseaux de la diaspora).",
        en: "The benefit a country derives from the immigration of highly qualified professionals or the return of its nationals who acquired expertise abroad (Diaspora networks)."
      ,
        source: "OIM — Glossaire de la migration (2019)"
      },
      {
        term: "Circulation des cerveaux (Brain Circulation)",
        en_term: "Brain Circulation",
        fr: "Mouvement répété et bidirectionnel de professionnels qualifiés entre pays d’origine et de destination, par opposition à un départ ou un retour définitifs. Ce cadre déplace le débat de la « fuite » (perte nette et irréversible) vers un échange continu de compétences, de capitaux et de réseaux.",
        en: "Repeated, bidirectional movement of skilled professionals between origin and destination countries, as opposed to a one-way departure or permanent return. This framework shifts the debate from \"drain\" (a net, irreversible loss) toward a continuous exchange of skills, capital, and networks."
      ,
        source: "OIM — Glossaire de la migration (2019)"
      },
      {
        term: "Gaspillage de compétences (Brain Waste)",
        en_term: "Brain Waste",
        fr: "Situation où des migrants hautement qualifiés occupent des emplois sans rapport avec leurs diplômes, souvent en raison de la non-reconnaissance de leurs qualifications étrangères ou de barrières systémiques.",
        en: "Situation where highly skilled migrants are employed in jobs unrelated to their qualifications, often due to the non-recognition of foreign credentials or systemic barriers."
      ,
        source: "OIM — Glossaire de la migration (2019)"
      },
      {
        term: "Coût de la fuite (Brain Cost)",
        en_term: "Brain Cost",
        fr: "Pertes économiques, sociales et développementales (incluant les fonds publics investis dans l’éducation de l’individu) subies par l’État d’origine lorsque ses travailleurs qualifiés émigrent définitivement.",
        en: "The economic, social, and developmental losses (including public funds invested in the individual’s education) incurred by the origin State when its skilled workers emigrate permanently."
      ,
        source: "OIM — Glossaire de la migration (2019)"
      },
      {
        term: "Investissement des diasporas",
        en_term: "Investment by Migrants",
        fr: "Contributions économiques des migrants au-delà des simples transferts de fonds familiaux : entrepreneuriat, immobilier, « diaspora bonds », transfert de technologies et de capitaux vers les secteurs productifs.",
        en: "Economic contributions of migrants beyond basic family remittances: entrepreneurship, real estate, diaspora bonds, technology transfer, and capital investment in productive sectors."
      ,
        source: "OIM — Glossaire de la migration (2019)"
      },
      {
        term: "Partenariat de compétences (Global Skills Partnership)",
        en_term: "Global Skills Partnership",
        fr: "Accord bilatéral par lequel un pays d’origine et un pays de destination financent ensemble la formation de travailleurs avant leur départ, dans des compétences utiles aux deux économies. L’idée est de faire de la mobilité de main-d’œuvre un investissement partagé, plutôt qu’un prélèvement de capital humain déjà formé.",
        en: "A bilateral agreement in which an origin country and a destination country jointly fund worker training before departure, in skills useful to both economies. The aim is to turn labour mobility into a shared investment, instead of a simple draw on already-trained human capital.",
        source: { fr: "Objectif 18 du Pacte mondial pour les migrations", en: "Objective 18 of the Global Compact for Migration" }
      }
    ]
  },
  {
    category: { fr: "Gouvernance, données & concepts théoriques", en: "Governance, Data & Theoretical Concepts" },
    icon: Brain,
    terms: [
      {
        term: "Corridor migratoire",
        en_term: "Migration Corridor",
        fr: "Espace relationnel de mobilités entre territoires, structuré par des réseaux sociaux, économiques, historiques et des pratiques de circulation. Les stocks origine–résidence n’en mesurent qu’une composante ; ils ne localisent ni les routes, ni les étapes, ni les passages ou les mobilités non observées.",
        en: "A relational space of mobility between territories, shaped by social, economic and historical networks and practices of circulation. Origin–residence stocks measure only one component; they do not locate routes, stages, crossings or unobserved movements."
      ,
        source: {fr:"Définition analytique du Hub · STATAFRIC (2025), p. 57 ; UN DESA (2024)",en:"Hub analytical definition · STATAFRIC (2025), p. 57; UN DESA (2024)",url:"https://statafric.au.int/sites/default/files/2025-12/statafric_guidelines_migration_statistics_en_20251215_0.pdf#page=57"}
      },
      {
        term: "Régime (de gouvernance migratoire)",
        en_term: "Regime (of migration governance)",
        fr: "En relations internationales, un régime désigne un ensemble de principes, de normes, de règles et de procédures de décision autour desquels convergent les attentes des acteurs dans un domaine donné.",
        en: "In international relations, a regime consists of principles, norms, rules and decision-making procedures around which actors’ expectations converge in a given area.",
        source: {"fr":"Krasner, S. D. (1982). Structural causes and regime consequences. International Organization, 36(2), 185–205.","en":"Krasner, S. D. (1982). Structural causes and regime consequences. International Organization, 36(2), 185–205."}
      },
      {
        term: "Extraversion",
        en_term: "Extraversion",
        fr: "Stratégie par laquelle des acteurs africains convertissent leur position de dépendance en ressource, en mobilisant la relation extérieure — financements, coopération, reconnaissance — comme instrument de pouvoir interne. Appliquée aux migrations, elle éclaire pourquoi certains États négocient activement une coopération qui semble d’abord servir l’agenda de leurs partenaires.",
        en: "A strategy by which African actors convert a position of dependence into a resource, mobilising the external relationship — funding, cooperation, recognition — as an instrument of domestic power. Applied to migration, it explains why some states actively negotiate cooperation that appears to serve their partners' agenda first.",
        source: { fr: "Bayart (2000), « Africa in the World: A History of Extraversion » — voir Bibliothèque", en: "Bayart (2000), \"Africa in the World: A History of Extraversion\" — see Library" }
      },
      {
        term: "Gouvernementalité",
        en_term: "Governmentality",
        fr: "Manière dont un pouvoir gouverne des populations non par la contrainte directe mais par des dispositifs de savoir : catégories, recensements, indicateurs, procédures. Dans le champ migratoire, la notion invite à examiner les instruments de mesure eux-mêmes — compter, classer, nommer — comme des actes de gouvernement plutôt que comme des descriptions neutres.",
        en: "The way a power governs populations not through direct coercion but through knowledge devices: categories, censuses, indicators, procedures. In the migration field, the notion invites examining measurement instruments themselves — counting, classifying, naming — as acts of government rather than neutral descriptions.",
        source: {"fr":"Foucault, M. (2004). Sécurité, territoire, population. Cours au Collège de France, 1977–1978. Gallimard / Seuil.","en":"Foucault, M. (2004). Sécurité, territoire, population. Cours au Collège de France, 1977–1978. Gallimard / Seuil."}
      },
      {
        term: "Lecture décoloniale",
        en_term: "Decolonial reading",
        fr: "Approche qui rapporte les asymétries contemporaines de mobilité à l’ordre colonial qui les a instituées : le droit de circuler se distribue selon des lignes héritées, et cette inégalité a une histoire. Appliquée au droit international des migrations, elle conteste que les régimes de mobilité mondiaux soient neutres quant à l’origine.",
        en: "An approach that relates contemporary asymmetries of mobility to the colonial order that instituted them: the right to move is distributed along inherited lines, and that inequality has a history. Applied to international migration law, it contests the claim that global mobility regimes are neutral as to origin.",
        source: { fr: "Achiume (2019), « Migration as Decolonization » — voir Bibliothèque", en: "Achiume (2019), \"Migration as Decolonization\" — see Library", url: "https://ssrn.com/abstract=3330353" }
      },
      {
        term: "Communs migratoires vernaculaires",
        en_term: "Vernacular migration commons",
        fr: "Expression analytique appliquée aux ressources partagées qui facilitent des parcours migratoires, par exemple les réseaux d’hébergement et les caisses d’entraide.",
        en: "An analytical term for shared resources that facilitate mobility, such as accommodation networks and mutual aid funds.",
        source: {"fr":"Ben Mokhtar, Y. (2026), UIR · Ostrom, E. (1990). Governing the Commons.","en":"Ben Mokhtar, Y. (2026), UIR · Ostrom, E. (1990). Governing the Commons."}
      },
      {
        term: "Souveraineté épistémique",
        en_term: "Epistemic sovereignty",
        fr: "Capacité d’un ensemble politique à produire lui-même les catégories, les données et les diagnostics qui le décrivent, plutôt que de les recevoir. C’est la justification explicite des organes africains de données migratoires : sans appareil propre, le continent se lit dans les instruments de ceux qui l’observent.",
        en: "The capacity of a political entity to produce for itself the categories, data and diagnoses that describe it, rather than receiving them. It is the explicit rationale of Africa’s migration-data bodies: without its own apparatus, the continent reads itself through the instruments of those who observe it.",
        source: { fr: "Justification institutionnelle des organes de données de l’UA (OAM, STATAFRIC) ; lecture développée dans Ben Mokhtar (2026)", en: "Institutional rationale of the AU’s data bodies (AMO, STATAFRIC); reading developed in Ben Mokhtar (2026)" }
      },
      {
        term: "Conditionnalité migratoire",
        en_term: "Migration conditionality",
        fr: "Subordination d’un avantage — aide, préférence commerciale, facilitation de visa — à la coopération d’un État en matière de contrôle migratoire ou de réadmission. Elle installe la migration comme monnaie d’échange dans des négociations qui portent formellement sur autre chose.",
        en: "Making a benefit — aid, trade preference, visa facilitation — conditional on a state’s cooperation in migration control or readmission. It installs migration as a bargaining chip in negotiations formally about something else.",
        source: { fr: "Voir Adamson & Tsourapas (2019) sur la diplomatie migratoire — Bibliothèque", en: "See Adamson & Tsourapas (2019) on migration diplomacy — Library", url: "https://doi.org/10.1093/isp/eky015" }
      },
      {
        term: "Entre-deux national",
        en_term: "National In-Between",
        fr: "Concept proposé par Yassine Ben Mokhtar pour analyser la manière dont les administrations nationales interprètent et mettent en œuvre des engagements continentaux ou régionaux.",
        en: "A concept proposed by Yassine Ben Mokhtar to study how national administrations interpret and implement continental or regional commitments.",
        source: {"fr":"Ben Mokhtar, Y. (2026). E pluribus unum. Université internationale de Rabat.","en":"Ben Mokhtar, Y. (2026). E pluribus unum. Université internationale de Rabat."}
      },
      {
        term: "Capabilités de mouvement",
        en_term: "Capabilities of Movement",
        fr: "Cadre théorique (de Haas, 2021) situant mobilité et immobilité sur un même continuum d’aspirations et de capacités effectivement exerçables, dépassant la dichotomie simpliste volontaire/forcé.",
        en: "Theoretical framework (de Haas, 2021) placing mobility and immobility on the same continuum of aspirations and actually exercisable capabilities, moving beyond the simplistic voluntary/forced dichotomy.",
        source: { fr: "de Haas (2021), « A theory of migration: the aspirations–capabilities framework »", en: "de Haas (2021), 'A theory of migration: the aspirations-capabilities framework'", url: "https://doi.org/10.1186/s40878-020-00210-4" }
      },
      {
        term: "Gouvernance des migrations",
        en_term: "Migration Governance",
        fr: "Ensemble des normes juridiques, politiques, institutions et processus (du niveau local au niveau mondial) façonnant la gestion des mobilités, les droits des migrants et la coopération entre États (OIM, 2015 ; MPFA, 2018).",
        en: "The combined frameworks of legal norms, policies, institutions, and processes (from local to global levels) shaping the management of mobility, migrant rights, and inter-state cooperation (IOM, 2015; MPFA, 2018).",
        source: { fr: "OIM (2015) ; Cadre de politique migratoire pour l’Afrique (MPFA, 2018)", en: "IOM (2015); Migration Policy Framework for Africa (MPFA, 2018)", url: "https://au.int/" }
      },
      {
        term: "Sécurisation (Securitization)",
        en_term: "Securitization",
        fr: "Processus par lequel la migration est progressivement traitée comme une menace sécuritaire (contrôle des frontières, criminalisation) au détriment de ses dimensions développementales et des droits humains.",
        en: "The process by which migration is increasingly framed and governed as a security threat (border control, criminalization) at the expense of its developmental and human rights dimensions."
      ,
        source: "OIM — Glossaire de la migration (2019)"
      },
      {
        term: "Désagrégation des données",
        en_term: "Data Disaggregation",
        fr: "Processus technique consistant à ventiler des données statistiques agrégées en sous-catégories (par âge, sexe, statut migratoire) pour identifier les disparités et orienter l’élaboration de politiques basées sur des preuves (Cible ODD 17.18).",
        en: "The technical process of breaking down aggregated statistical data into subcategories (by age, gender, migration status) to identify disparities and guide evidence-based policymaking (SDG Target 17.18).",
        source: { fr: "Cible 17.18 des Objectifs de développement durable", en: "Sustainable Development Goal target 17.18", url: "https://www.un.org/sustainabledevelopment/" }
      },
      {
        term: "Facteurs Push & Pull (Causes profondes)",
        en_term: "Push & Pull Factors (Root Causes)",
        fr: "Conditions structurelles motivant le départ d’une région (Push : pauvreté, chocs climatiques, conflits) ou l’attraction vers une autre (Pull : emploi, réseaux familiaux, stabilité). Le GCM et le MPFA appellent à traiter ces causes profondes pour faire de la migration un choix et non une nécessité vitale.",
        en: "Structural conditions motivating departure from a region (Push: poverty, climate shocks, conflict) or attraction to another (Pull: jobs, family networks, stability). The GCM and MPFA call for addressing these root causes to make migration a choice rather than a necessity."
      ,
        source: "OIM — Glossaire de la migration (2019)"
      },
      {
        term: "Diplomatie migratoire",
        en_term: "Migration Diplomacy",
        fr: "Utilisation stratégique de la coopération migratoire par les États dans l’arène internationale, s’en servant comme levier de négociation pour obtenir des financements, une reconnaissance politique ou des accords commerciaux (Adamson & Tsourapas, 2019).",
        en: "The strategic use of migration cooperation by states in the international arena, utilizing it as a bargaining lever to secure funding, political recognition, or trade agreements (Adamson & Tsourapas, 2019).",
        source: { fr: "Adamson & Tsourapas (2019), « Migration Diplomacy in World Politics »", en: "Adamson & Tsourapas (2019), 'Migration Diplomacy in World Politics'", url: "https://doi.org/10.1093/isp/eky015" }
      },
      { 
        term: "Nord Global & Sud Global", 
        en_term: "Global North & Global South", 
        fr: "Dichotomie socio-économique et politique. Le Sud Global ne désigne pas une géographie stricte, mais un ensemble d’économies en développement partageant des héritages historiques de colonialisme, d’exploitation des ressources et d’inégalités structurelles dans les accords commerciaux mondiaux.", 
        en: "Socio-economic and political dichotomy. The Global South does not refer to a strict geography, but rather developing economies sharing historical legacies of colonialism, resource exploitation, and structural inequalities in global trade agreements." 
      ,
        source: "OIM — Glossaire de la migration (2019)"
      },
      { 
        term: "Numérisation de la gouvernance (Digitalization)", 
        en_term: "Digitalization of Migration Governance", 
        fr: "Intégration de technologies numériques (biométrie, e-visas, systèmes de surveillance) pour gérer les migrations. L’utilisation généralisée d’outils développés hors du continent soulève des préoccupations majeures quant à l’appropriation africaine (African ownership) et à la souveraineté épistémique des données.", 
        en: "Integration of digital technologies (biometrics, e-visas, surveillance systems) to manage migration. The widespread use of tools developed outside the continent raises major concerns regarding African ownership and the epistemic sovereignty of data." 
      ,
        source: "OIM — Glossaire de la migration (2019)"
      },
      { 
        term: "Processus Consultatifs Régionaux (RCPs)", 
        en_term: "Regional Consultative Processes (RCPs)", 
        fr: "Plateformes étatiques, informelles et non contraignantes de dialogue sur les migrations (ex: MIDWA en Afrique de l’Ouest, MIDSA en Afrique Australe). Les Processus de Rabat et de Khartoum illustrent cette dynamique en structurant la coopération entre l’Afrique et l’Europe.", 
        en: "State-led, informal, and non-binding platforms for migration dialogue (e.g., MIDWA in West Africa, MIDSA in Southern Africa). The Rabat and Khartoum Processes illustrate this dynamic by structuring cooperation between Africa and Europe." 
      ,
        source: "OIM — Glossaire de la migration (2019)"
      },
    ]
  },
  {
    category: { fr: "Instruments & institutions du régime africain", en: "Instruments & Institutions of the African Regime" },
    icon: Landmark,
    terms: [
      {
        term: "Convention de l’OUA (1969)",
        en_term: "OAU Convention (1969)",
        fr: "Convention régissant les aspects propres aux problèmes des réfugiés en Afrique, adoptée à Addis-Abeba le 10 septembre 1969, en vigueur depuis le 20 juin 1974. Son article I(2) élargit la définition du réfugié à quiconque fuit une agression extérieure, une occupation, une domination étrangère ou des événements troublant gravement l’ordre public — sans exiger de crainte de persécution individualisée. C’est la définition de référence de cette plateforme.",
        en: "Convention Governing the Specific Aspects of Refugee Problems in Africa, adopted in Addis Ababa on 10 September 1969, in force since 20 June 1974. Its Article I(2) broadens the refugee definition to anyone fleeing external aggression, occupation, foreign domination or events seriously disturbing public order — with no individualised fear of persecution required. It is this platform’s reference definition.",
        source: { fr: "Union africaine — texte du traité", en: "African Union — treaty text", url: "https://au.int/en/treaties/oau-convention-governing-specific-aspects-refugee-problems-africa" },
        stakes: { fr: "La définition élargie peut couvrir une personne fuyant une guerre généralisée lorsque les critères de l’article I(2) sont remplis. La reconnaissance demeure soumise à l’examen des conditions applicables, notamment les clauses d’exclusion.", en: "The broader definition may cover someone fleeing generalised war when the conditions of Article I(2) are met. Recognition remains subject to applicable conditions, including exclusion clauses." }
      },
      {
        term: "Convention de Kampala (2009)",
        en_term: "Kampala Convention (2009)",
        fr: "Convention de l’Union africaine sur la protection et l’assistance aux personnes déplacées en Afrique. Premier traité contraignant à l’échelle d’un continent consacré aux personnes déplacées internes. Il prolonge notamment le protocole sous-régional de la CIRGL adopté en 2006 et entré en vigueur en 2008. Son article 1 donne la définition de référence de la PDI retenue sur cette plateforme.",
        en: "African Union Convention for the Protection and Assistance of Internally Displaced Persons in Africa. The first continent-wide binding treaty devoted to internally displaced persons. It builds in particular on the 2006 ICGLR subregional protocol, in force since 2008. Its Article 1 provides the reference IDP definition used on this platform.",
        source: { fr: "Union africaine — texte du traité", en: "African Union — treaty text", url: "https://au.int/en/treaties/african-union-convention-protection-and-assistance-internally-displaced-persons-africa" }
      },
      {
        term: "Protocole sur la libre circulation (2018)",
        en_term: "Free Movement Protocol (2018)",
        fr: "Protocole au Traité d’Abuja relatif à la libre circulation des personnes, au droit de résidence et au droit d’établissement, adopté à Addis-Abeba le 29 janvier 2018. Il prévoit trois phases progressives : entrée, résidence et établissement. Son entrée en vigueur intervient 30 jours après le quinzième dépôt ; quatre dépôts sur 55 membres de l’UA figuraient dans la liste du 8 août 2023.",
        en: "Protocol to the Abuja Treaty on Free Movement of Persons, Right of Residence and Right of Establishment, adopted in Addis Ababa on 29 January 2018. It provides three progressive phases: entry, residence and establishment. Entry into force occurs 30 days after the fifteenth deposit; four deposits among 55 AU members were on the list of 8 August 2023.",
        source: { fr: "Union africaine — texte du traité", en: "African Union — treaty text", url: "https://au.int/en/treaties/protocol-treaty-establishing-african-economic-community-relating-free-movement-persons" },
        stakes: { fr: "La mise en œuvre progressive convenue à l’article 5 permet aussi une progression accélérée et des dispositions plus favorables. Le dépôt, l’entrée en vigueur et l’application restent distincts.", en: "Article 5 provides for progressive implementation, with accelerated progress and more favourable provisions possible. Deposit, entry into force and implementation remain distinct." }
      },
      {
        term: "MPFA (2018-2030)",
        en_term: "MPFA (2018-2030)",
        fr: "Cadre de politique migratoire pour l’Afrique et son plan d’action décennal, révisé et adopté en 2018. Document d’orientation non contraignant qui décline les priorités continentales — gouvernance du travail migrant, données, protection, diaspora — et sert de référence aux politiques migratoires nationales et régionales.",
        en: "Migration Policy Framework for Africa and its ten-year action plan, revised and adopted in 2018. A non-binding guidance document setting out continental priorities — labour migration governance, data, protection, diaspora — and serving as the reference for national and regional migration policies.",
        source: { fr: "Union africaine", en: "African Union", url: "https://au.int/" }
      },
      {
        term: "AVOI",
        en_term: "AVOI",
        fr: "Indice d’ouverture des visas en Afrique (Africa Visa Openness Index), publié conjointement par la Banque africaine de développement et la Commission de l’Union africaine. Il mesure, pour chaque pays, la facilité d’entrée offerte aux ressortissants des autres États africains selon la part de pays admis sans visa, avec visa à l’arrivée ou avec visa préalable.",
        en: "Africa Visa Openness Index, published jointly by the African Development Bank and the African Union Commission. For each country it measures the ease of entry offered to nationals of other African states, based on the share of countries admitted visa-free, with visa on arrival, or requiring a prior visa.",
        source: { fr: "BAD & CUA, Africa Visa Openness Report", en: "AfDB & AUC, Africa Visa Openness Report", url: "https://www.visaopenness.org/" }
      },
      {
        term: "CER",
        en_term: "REC",
        fr: "Communauté économique régionale. Huit CER sont reconnues par l’Union africaine comme les blocs constitutifs de l’intégration continentale. Plusieurs CER ont adopté des cadres de libre circulation avant le protocole continental. Leur champ d’application et leur mise en œuvre varient selon les instruments et les États.",
        en: "Regional Economic Community. Eight RECs are recognised by the African Union as the building blocs of continental integration. Several RECs adopted free movement frameworks before the continental protocol. Their scope and implementation vary according to the instruments and states concerned.",
        source: { fr: "Union africaine", en: "African Union", url: "https://au.int/" }
      },
      {
        term: "ZLECAf",
        en_term: "AfCFTA",
        fr: "Zone de libre-échange continentale africaine. Accord commercial visant la libéralisation progressive des échanges de biens et de services conformément aux concessions et règles convenues. Ses objectifs incluent la facilitation de la circulation des personnes, mais les conditions de séjour et de travail relèvent de cadres distincts.",
        en: "African Continental Free Trade Area. A trade agreement aiming at progressive liberalisation of trade in goods and services under agreed concessions and rules. Its objectives include facilitating movement of persons, while residence and employment conditions are governed by separate frameworks.",
        source: { fr: "Union africaine", en: "African Union", url: "https://au.int/en/treaties/agreement-establishing-african-continental-free-trade-area" }
      },
      {
        term: "GCR",
        en_term: "GCR",
        fr: "Pacte mondial sur les réfugiés, affirmé par l’Assemblée générale des Nations unies en 2018. Instrument non contraignant organisé autour du partage équitable des charges et des responsabilités. La Convention de l’OUA de 1969 est un traité régional contraignant pour ses États parties, dont le champ juridique est distinct de celui du Pacte.",
        en: "Global Compact on Refugees, affirmed by the UN General Assembly in 2018. A non-binding instrument organised around equitable sharing of burdens and responsibilities. The 1969 OAU Convention is a regional treaty binding on its parties, with a legal scope distinct from the Compact.",
        source: { fr: "Nations unies / HCR", en: "United Nations / UNHCR", url: "https://globalcompactrefugees.org/" }
      },
      {
        term: "CTS-MRIDP",
        en_term: "STC-MRIDPs",
        fr: "Comité technique spécialisé sur la migration, les réfugiés et les personnes déplacées. Organe ministériel de l’Union africaine institué sur la base de l’article 5 de l’Acte constitutif ; il se réunit tous les deux ans et supervise la redevabilité des organes techniques du régime, dont l’OAM.",
        en: "Specialized Technical Committee on Migration, Refugees and Displaced Persons. An African Union ministerial organ established under Article 5 of the Constitutive Act; it meets every two years and oversees the accountability of the regime’s technical bodies, including the AMO.",
        source: { fr: "Union africaine", en: "African Union", url: "https://au.int/" }
      },
      {
        term: "PAFoM",
        en_term: "PAFoM",
        fr: "Forum panafricain sur la migration. Processus consultatif continental créé par décision du Conseil exécutif en 2006, dont la première session s’est tenue à Accra en 2015. Il réunit États membres, CER, processus régionaux et agences onusiennes, sans pouvoir décisionnel propre.",
        en: "Pan-African Forum on Migration. A continental consultative process created by Executive Council decision in 2006, whose first session was held in Accra in 2015. It brings together member states, RECs, regional processes and UN agencies, with no decision-making power of its own.",
        source: { fr: "Union africaine", en: "African Union", url: "https://au.int/" }
      },
      {
        term: "JLMP",
        en_term: "JLMP",
        fr: "Programme conjoint sur la migration de travail (Joint Labour Migration Programme), porté par la Commission de l’UA avec l’OIT, l’OIM et la CEA. Il met en œuvre le cinquième domaine prioritaire de la Déclaration d’Addis-Abeba sur l’emploi (2015) autour de quatre axes : portabilité des compétences, portabilité de la protection sociale, recrutement équitable et protection des travailleurs.",
        en: "Joint Labour Migration Programme, led by the AU Commission with the ILO, IOM and ECA. It implements the fifth priority area of the 2015 Addis Ababa Declaration on Employment around four axes: skills portability, social-security portability, fair recruitment and worker protection.",
        source: { fr: "Union africaine / OIT / OIM / CEA", en: "African Union / ILO / IOM / ECA", url: "https://au.int/" }
      }
    ]
  }
];
