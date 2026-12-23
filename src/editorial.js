// One heading, one question and one short reading instruction per view.
// Longer interpretations stay with their evidence in the sections below.
const intros = {
  home: [
    ['African Mobility Hub','Penser les mobilités','depuis l’Afrique','Des données, des enquêtes et des textes en accès libre pour comprendre les migrations dans 54 pays africains et les liens du continent avec ses diasporas.'],
    ['African Mobility Hub','An African perspective','on mobility','Explore open data, surveys and legal texts on migration across 54 African countries and the continent’s ties with its diasporas.'],
    ['African Mobility Hub']],
  atlas: [
    ['Atlas','Comment les mobilités','varient-elles selon les pays ?','Choisissez une question, puis un pays pour consulter sa fiche.'],
    ['Atlas','How does mobility','vary across countries?','Choose a question, then select a country to explore its profile.']],
  evidence: [
    ['Vérification','Que disent','les sources ?','Comparez {enonces} affirmations aux données disponibles. Chaque fiche présente un verdict, les sources et leurs limites.'],
    ['Evidence check','What does','the evidence show?','Check {enonces} claims against the available data. Each entry presents a verdict, its sources and their limits.']],
  data: [
    ['Données','Comment mesure-t-on','les mobilités ?','Comparez les recensements, les sources et la couverture des indicateurs.'],
    ['Data','How is mobility','measured?','Compare census rounds, sources and indicator coverage.']],
  forced: [
    ['Mobilités · Déplacements forcés','Où les personnes déplacées','trouvent-elles refuge ?','Distinguez les déplacements internes des situations de refuge au-delà des frontières.'],
    ['Mobility · Forced displacement','Where do displaced people','find refuge?','Compare displacement within a country with refuge across borders.']],
  labour: [
    ['Mobilités · Travail','Quelle place occupent les migrants','sur le marché du travail ?','Examinez les taux d’activité et le rôle des transferts des diasporas.'],
    ['Mobility · Work','How do migrants participate','in labour markets?','Explore labour force participation and the role of remittances.']],
  climat: [
    ['Mobilités · Climat','Où les catastrophes','déplacent-elles le plus de personnes ?','Comparez les déplacements internes liés aux catastrophes et aux conflits. Les catastrophes incluent aussi les séismes.'],
    ['Mobility · Climate','Where do disasters','displace the most people?','Compare internal displacement associated with disasters and conflict. Disasters include earthquakes.']],
  corridors: [
    ['Mobilités · Corridors','Quels pays relient','les corridors migratoires ?','Distinguez les personnes établies à destination des passages enregistrés sur une route.'],
    ['Mobility · Corridors','Which countries do','migration corridors connect?','Distinguish people living at a destination from crossings recorded along a route.']],
  governance: [
    ['Gouvernance','Quels engagements','les États ont-ils pris ?','Examinez les instruments de l’Union africaine, les cadres régionaux et les ratifications par pays.'],
    ['Governance','What commitments','have states made?','Explore African Union instruments, regional frameworks and ratifications by country.']],
  about: [
    ['À propos','Qui porte','African Mobility Hub ?','Découvrez la recherche, les choix éditoriaux et les principes d’indépendance de la plateforme.'],
    ['About','Who is behind','African Mobility Hub?','Explore the research, editorial choices and principles of independence behind the platform.']],
  library: [
    ['Bibliothèque','D’où viennent','les données ?','Retrouvez les publications, les bases de données et les textes juridiques utilisés dans les analyses.'],
    ['Library','Where do the data','come from?','Find the publications, datasets and legal instruments used in the analyses.']],
  glossary: [
    ['Glossaire','Que recouvrent','les termes employés ?','Consultez les définitions et comparez les usages selon les institutions.'],
    ['Glossary','What do','the terms mean?','Look up definitions and compare how institutions use each term.']],
  methodology: [
    ['Méthode','Comment comparer','les indicateurs ?','Vérifiez les définitions, les périmètres, les années de référence et les limites de chaque mesure.'],
    ['Method','How can indicators','be compared?','Check definitions, coverage, reference years and the limits of each measure.']],
};

export function sectionIntro(key, lang) {
  if (!Object.hasOwn(intros,key)) return {};
  const [badge,title,highlight,desc] = intros[key][lang === 'en' ? 1 : 0];
  return {badge,title,highlight,desc};
}

// Same quintile thresholds and inclusive upper bounds on both maps.
export function thresholds(values) {
  const sorted = values.filter(Number.isFinite).sort((a,b) => a-b);
  return sorted.length ? [.2,.4,.6,.8].map(p => sorted[Math.floor(p * sorted.length)]) : [];
}
export function interval(value, cuts) {
  if (!Number.isFinite(value)) return null;
  const index = cuts.findIndex(limit => value <= limit);
  return index < 0 ? cuts.length : index;
}
export function scaleLabel(cuts, index, format) {
  if (!cuts.length) return '—';
  if (index === 0) return '≤ ' + format(cuts[0]);
  if (index === cuts.length) return '> ' + format(cuts.at(-1));
  return '> ' + format(cuts[index-1]) + ' – ≤ ' + format(cuts[index]);
}
