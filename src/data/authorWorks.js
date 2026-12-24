import {authorThesis} from './authorThesis.js';

// Publications et interventions médiatiques de l’auteur (source : CV, août 2026).
// Links are verified at the level actually available: article, open text,
// publisher table of contents, or a clearly labelled institutional summary.
export const authorPublications = [
  authorThesis,
  {
    ref: "Ben Mokhtar, Y. « Charting New Courses in the Southern Mediterranean: Governance Approaches to Environmental and Climate-Induced Mobility ». Papier de travail, projet Go Green, septembre 2024.",
    refEn:"Ben Mokhtar, Y. “Charting New Courses in the Southern Mediterranean: Governance Approaches to Environmental and Climate-Induced Mobility”. Go Green project working paper, September 2024.",
    kind: { fr: "Papier de travail", en: "Working paper" },
    year: 2024,
    url: "https://site.unibo.it/gogreen-trans-mediterranean-challenges-climate-change/en/people/",
    linkLabel:{fr:"Projet Go Green",en:"Go Green project"},
    accessNote:{fr:"Page du projet, texte du papier non identifié en accès public.",en:"Project page; no public full-text link identified."}
  },
  {
    ref: "Ben Mokhtar, Y. « Dynamiques migratoires africaines : enjeux, défis et perspectives de gouvernance ». Afrique(s) en mouvement, 2023/2 (n° 6), p. 104–107.",
    kind: { fr: "Recension publiée dans une revue", en: "Published review article" },
    year: 2023,
    url: "https://doi.org/10.3917/aem.006.0104",
    linkLabel:{fr:"DOI",en:"DOI"},
    extraUrl:"https://www.academia.edu/144616679/Dynamiques_migratoires_africaines_Enjeux_d%C3%A9fis_et_perspectives_de_gouvernance",
    extraLabel:{fr:"Texte disponible",en:"Available text"}
  },
  {
    ref: "Ben Mokhtar, Y. « Post-August 2022 shifts: Examining the evolution of governance for the Moroccans of the world ». In Transformation Issues in Current Arab Societies, dir. M. Younes et F. Bendridi, p. 29–72. Alpha Documentation, 2025.",
    kind: { fr: "Chapitre d’ouvrage", en: "Book chapter" },
    year: 2025,
    url: "https://www.researchgate.net/publication/396865114_POST-AUGUST_2022_SHIFTS_EXAMINING_THE_EVOLUTION_OF_GOVERNANCE_FOR_THE_MOROCCANS_OF_THE_WORLD",
    linkLabel:{fr:"Chapitre intégral",en:"Full chapter"}
  },
  {
    ref: "Ben Mokhtar, Y. « Un “modèle” africain ? Gouverner les mobilités en Afrique, entre ambitions continentales et prises administratives ». In ouvrage collectif dir. Chadia Arab et Leila Bouasria. En Toutes Lettres, 2026.",
    refEn:"Ben Mokhtar, Y. « Un “modèle” africain ? Gouverner les mobilités en Afrique, entre ambitions continentales et prises administratives ». In collective volume eds. Chadia Arab and Leila Bouasria. En Toutes Lettres, 2026.",
    kind: { fr: "Chapitre d’ouvrage", en: "Book chapter" },
    year: 2026,
    url: null,
    accessNote:{fr:"Notice publique non identifiée.",en:"Public bibliographic record not identified."}
  },
  {
    ref: "Ben Mokhtar, Y. « Promises on Paper, Precarity in Practice: (Un)governing Undocumented Migrant Workers in Africa ». Chapitre 3, in Making Human Rights a Reality for Undocumented and Precarious Migrant Workers, dir. J. Dez et Y. Arbaoui. CEU Press (Amsterdam University Press), parution annoncée le 26 février 2027.",
    refEn:"Ben Mokhtar, Y. “Promises on Paper, Precarity in Practice: (Un)governing Undocumented Migrant Workers in Africa”. Chapter 3, in Making Human Rights a Reality for Undocumented and Precarious Migrant Workers, eds. J. Dez and Y. Arbaoui. CEU Press (Amsterdam University Press), scheduled for 26 February 2027.",
    kind: { fr: "Chapitre d’ouvrage (à paraître)", en: "Book chapter (forthcoming)" },
    year: 2027,
    url: "https://www.aup.nl/en/book/9789048572625/making-human-rights-a-reality-for-undocumented-and-precarious-migrant-workers#toc",
    linkLabel:{fr:"Sommaire officiel · chapitre 3",en:"Official contents · chapter 3"}
  },
  {
    ref: "Y. Ben Mokhtar, contribution à l’étude collective CCME/UIR, « Dynamiques et ressorts du retour des compétences marocaines du monde. Un focus ethnographique sur le milieu universitaire et le monde de l’entrepreneuriat ». Résumé présenté le 21 octobre 2025.",
    refEn:"Y. Ben Mokhtar, contribution to the CCME/UIR collaborative study, “Dynamiques et ressorts du retour des compétences marocaines du monde. Un focus ethnographique sur le milieu universitaire et le monde de l’entrepreneuriat”. Executive summary presented on 21 October 2025.",
    kind: { fr: "Contribution à une étude collective", en: "Contribution to a collaborative study" },
    year: 2025,
    url: "https://www.ccme.org.ma/wp-content/uploads/2025/10/CCME-UIR_Seminaire-competences-MDM-et-presentation-de-2-etudes.pdf#page=6",
    linkLabel:{fr:"Résumé exécutif officiel",en:"Official executive summary"},
    accessNote:{fr:"Résumé institutionnel ; rapport intégral non identifié en accès public.",en:"Institutional summary; no public full-report link identified."}
  },
];

export const authorMedia = [
  {
    outlet: "Medi1TV Afrique", kind: 'tv', year: 2026,
    title: { fr: "Comment les médias façonnent notre regard sur les migrations ? (Symposium ATLAS)", en: "How do the media shape our view of migration? (ATLAS symposium)" },
    date: { fr: "18 nov. 2026", en: "18 Nov. 2026" },
    role: { fr: "Expert invité", en: "Guest expert" },
    url: "https://www.youtube.com/watch?v=4cC8oc77YBA",
    extraUrl:"https://m.medi1tv.ma/fr/reportage/416312/Le-Symposium-international-ATLAS-au-c%C5%93ur-de-la-r%C3%A9novation-du-partenariat-euro-africain-en-mati%C3%A8re-de-gestion-des-flux-migratoires-retour-sur-l-approche-humaniste-du-Maroc-avec-l-expert-Yassine-Ben-Mokhtar",
    extraLabel:{fr:"Page du reportage (Medi1)",en:"Broadcaster’s report page"}
  },
  {
    outlet: "Medi1TV Afrique", kind: 'tv', year: 2026,
    title: { fr: "Le nouveau dispositif d’accueil des réfugiés au Royaume-Uni", en: "The United Kingdom’s new refugee admission scheme" },
    date: { fr: "29 sept. 2026", en: "29 Sep. 2026" },
    role: { fr: "Expert invité", en: "Guest expert" },
    url: "https://medi1tv.com/fr/reportage/410064/Le-Royaume-Uni-ouvre-un-nouveau-dispositif-d-accueil-de-r%C3%A9fugi%C3%A9s--Analyse-de-Yassine-Ben-Mokhtar"
  },
  {
    outlet: "Medi1TV Afrique", kind: 'tv', year: 2026,
    title: { fr: "L’Espagne à contre-courant de la politique migratoire de l’UE", en: "Spain against the grain of EU migration policy" },
    date: { fr: "31 janv. 2026", en: "31 Jan. 2026" },
    role: { fr: "Expert invité", en: "Guest expert" },
    url: "https://www.youtube.com/watch?v=Z0yKedfxu5o"
  },
  {
    outlet: "Medi1TV Afrique", kind: 'tv', year: 2025,
    title: { fr: "Migration dans le monde en 2025 et politique du Maroc", en: "Global migration in 2025 and Morocco’s policy" },
    date: { fr: "30 déc. 2025", en: "30 Dec. 2025" },
    role: { fr: "Expert invité", en: "Guest expert" },
    url: "https://www.youtube.com/watch?v=BJTxZdKbvYU"
  },
  {
    outlet: "Medi1TV Afrique", kind: 'tv', year: 2025,
    title: { fr: "Vers une migration sélective en Europe ?", en: "Towards selective migration in Europe?" },
    date: { fr: "22 nov. 2025", en: "22 Nov. 2025" },
    role: { fr: "Expert invité", en: "Guest expert" },
    url: "https://www.youtube.com/watch?v=JTi6NotyRkg"
  },
  {
    outlet: "Medi1TV Afrique", kind: 'tv', year: 2025,
    title: { fr: "Le Maroc, premier contributeur au Fonds de résilience de l’OIM", en: "Morocco, leading contributor to the IOM resilience fund" },
    date: { fr: "2 août 2025", en: "2 Aug. 2025" },
    role: { fr: "Expert invité", en: "Guest expert" },
    url: "https://www.youtube.com/watch?v=AnJ8Nr0zMTE"
  },
  {
    outlet: "Medi1TV Afrique", kind: 'tv', year: 2025,
    title: { fr: "La gouvernance humanisée des frontières", en: "Humanised border governance" },
    date: { fr: "31 janv. 2025", en: "31 Jan. 2025" },
    role: { fr: "Expert invité", en: "Guest expert" },
    url: "https://www.youtube.com/watch?v=8ECCp6jcd-M"
  },
  {
    outlet: "Medi1 Podcast — Destination Afrique", kind: 'podcast', year: 2025,
    title: { fr: "Retour de Donald Trump : quel impact pour le Maroc et l’Afrique ?", en: "Trump’s return: what impact for Morocco and Africa?" },
    date: { fr: "24 janv. 2025", en: "24 Jan. 2025" },
    role: { fr: "Expert invité", en: "Guest expert" },
    url: "https://www.medi1podcast.com/ar/episode.aspx?em_id=846&id=215753"
  },
  {
    outlet: "Medi1TV Afrique", kind: 'tv', year: 2025,
    title: { fr: "USA : le bilan des politiques migratoires de Trump", en: "USA: assessing Trump’s migration policies" },
    date: { fr: "20 janv. 2025", en: "20 Jan. 2025" },
    role: { fr: "Expert invité", en: "Guest expert" },
    url: "https://www.youtube.com/watch?v=3YLgawJTnyg"
  },
  {
    outlet: "Medi1TV Afrique", kind: 'tv', year: 2024,
    title: { fr: "Journée internationale des migrants : état des lieux", en: "International Migrants Day: state of play" },
    date: { fr: "18 déc. 2024", en: "18 Dec. 2024" },
    role: { fr: "Expert invité", en: "Guest expert" },
    url: "https://www.youtube.com/watch?v=iicIp8lRARE"
  },
  {
    outlet: "Medi1TV Afrique", kind: 'tv', year: 2024,
    title: { fr: "Lutte contre les migrations clandestines : la visite de Sánchez en Afrique", en: "Countering irregular migration: Sánchez’s Africa visit" },
    date: { fr: "27 août 2024", en: "27 Aug. 2024" },
    role: { fr: "Expert invité", en: "Guest expert" },
    url: "https://www.youtube.com/watch?v=mtvg7WXjvpw"
  },
  {
    outlet: "TelQuel", kind: 'press', year: 2023,
    title: { fr: "« Il ne s’agit pas d’un retour des MRE à proprement parler, plutôt d’un véritable départ vers l’étranger »", en: "\"This is not really a return of Moroccans abroad, but rather a genuine departure overseas\"" },
    date: { fr: "22 déc. 2023", en: "22 Dec. 2023" },
    role: { fr: "Entretien de presse", en: "Press interview" },
    url: "https://telquel.ma/2023/12/22/yassine-ben-mokhtar-il-ne-sagit-pas-dun-retour-des-mre-a-proprement-parler-plutot-dun-veritable-depart-vers-letranger_1847681"
  },
  {
    outlet: "Medi1TV Afrique", kind: 'tv', year: 2023,
    title: { fr: "Migrations en Afrique, défis et opportunités", en: "Migration in Africa: challenges and opportunities" },
    date: { fr: "21 déc. 2023", en: "21 Dec. 2023" },
    role: { fr: "Expert invité", en: "Guest expert" },
    url: "https://www.youtube.com/watch?v=bwjVb3sWJUI"
  },
];

