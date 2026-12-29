// Public contact already disclosed on the Hub's pre-launch website. Keep the
// visible collaboration link independent of the metadata format.
export const PROJECT_CONTACT_EMAIL='benmokhtary1@gmail.com';

// Editorial notices are maintained centrally so the public website and
// exported documents carry the same statement in both languages.
export const EDITORIAL_INDEPENDENCE = {
  fr: {
    short: "Initiative citoyenne indépendante, apolitique et apartisane. Les contenus éditoriaux n’engagent que leur auteur, à titre personnel.",
    full: "African Mobility Hub est une initiative citoyenne à vocation scientifique, documentaire et statistique, conduite à titre personnel, indépendante, apolitique et apartisane. Le projet n’est ni un organe officiel ni le mandataire ou le représentant d’une quelconque institution, administration, organisation, association ou formation politique. Sauf lorsqu’ils sont expressément attribués à une source tierce, les choix éditoriaux, opinions, analyses, interprétations, conclusions et éventuelles erreurs publiés sur le Hub relèvent exclusivement de la responsabilité de son auteur, à titre personnel. Ils ne sauraient engager ni être imputés à un employeur, organisme, institution, association, partenaire ou réseau auquel l’auteur a été, est ou pourrait être affilié, ou avec lequel il a collaboré, collabore ou pourrait collaborer à l’avenir. La reproduction ou la citation de données, documents, noms, emblèmes ou liens institutionnels à des fins scientifiques et documentaires n’implique ni affiliation, mandat, partenariat, soutien, validation ni caution de la part des entités citées. Les contenus de tiers demeurent attribués à leurs producteurs et auteurs respectifs.",
    link: "Indépendance et responsabilité éditoriale",
    pdf: "Projet indépendant, apolitique et apartisan. Les analyses n’engagent que leur auteur."
  },
  en: {
    short: "Independent, politically unaffiliated and non-partisan citizen initiative. Editorial content is the sole responsibility of its author, acting in a personal capacity.",
    full: "African Mobility Hub is an independent, politically unaffiliated and non-partisan citizen initiative, established in a personal capacity for scientific, documentary and statistical purposes. The project is neither an official body nor a mandated representative of any institution, public authority, organisation, association or political party. Unless expressly attributed to a third-party source, the editorial choices, opinions, analyses, interpretations, conclusions and any errors published on the Hub are solely the responsibility of its author, acting in a personal capacity. They neither bind nor may be attributed to any employer, organisation, institution, association, partner or network with which the author has been, is or may in the future be affiliated, or with which the author has collaborated, collaborates or may subsequently collaborate. The reproduction or citation of institutional data, documents, names, emblems or links for scientific and documentary purposes implies no affiliation, mandate, partnership, support, approval or endorsement by the entities cited. Third-party content remains attributed to its respective producers and authors.",
    link: "Editorial independence and responsibility",
    pdf: "Independent, politically unaffiliated and non-partisan project. Analyses are the author’s sole responsibility."
  }
};

// Approved bilingual launch slogan. The wordmark's signature is still
// “Knowledge and Data”; this is the editorial/communication tagline.
export const PROJECT_SLOGAN_PARTS = {
  fr: ['Les mobilités africaines', 'à travers les données africaines.'],
  en: ['Understanding African mobility', 'through African data.']
};
export const PROJECT_SLOGAN = Object.fromEntries(Object.entries(PROJECT_SLOGAN_PARTS).map(([lang,parts])=>[lang,parts.join(' ')]));
