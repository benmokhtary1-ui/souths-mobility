// A descriptive heading and scope statement for each view.
// Longer interpretations stay with their evidence in the sections below.
const intros = {
  home: [
    ['African Mobility Hub','Les mobilités africaines','des réalités aux politiques','Travailler, étudier, commercer, rejoindre sa famille ou chercher une protection : les mobilités s’inscrivent dans l’histoire et la vie des sociétés africaines. Pour éclairer ces réalités, le Hub réunit les données produites en Afrique et les rapproche des cadres juridiques et des politiques publiques. Il situe ainsi les droits en jeu et les choix collectifs dans leur contexte.'],
    ['African Mobility Hub','African mobility','from realities to policy','Working, studying, trading, joining family or seeking protection: mobility is woven into the histories and lives of African societies. To illuminate these realities, the Hub brings together data produced in Africa and reads them alongside legal frameworks and public policies. It thus situates the rights at stake and collective choices in their context.'],
    ['African Mobility Hub']],
  atlas: [
    ['Atlas','Mobilités et','comparaisons nationales','Cartes des mobilités, comparaisons et fiches de données pour les 54 pays.'],
    ['Atlas','Mobility and','country comparisons','Mobility maps, country comparisons and data profiles for the 54 countries.']],
  evidence: [
    ['Vérification','Vérification des','affirmations','Pour chacune des {enonces} affirmations examinées : une conclusion, les sources et les limites de la démonstration.'],
    ['Evidence check','Evidence','assessment','For each of the {enonces} claims examined: a finding, the sources and the limits of the evidence.']],
  data: [
    ['Données','Sources et','couverture statistique','Recensements, enquêtes et registres : les mesures et les sources disponibles par pays.'],
    ['Data','Sources and','statistical coverage','Censuses, surveys and registers: available measures and sources by country.']],
  forced: [
    ['Mobilités · Déplacements forcés','Déplacements forcés','et protection','Déplacements internes, réfugiés, demandeurs d’asile et apatridie.'],
    ['Mobility · Forced displacement','Forced displacement','and protection','Internal displacement, refugees, asylum seekers and statelessness.']],
  labour: [
    ['Mobilités · Travail','Migration de travail','et droits sociaux','Population active migrante, transferts de fonds et instruments de protection des travailleurs.'],
    ['Mobility · Work','Labour migration','and social rights','Migrant labour force, remittances and instruments protecting workers.']],
  climat: [
    ['Mobilités · Climat','Mobilités, climat','et environnement','Déplacements internes liés aux catastrophes, y compris les séismes, et comparaison avec les déplacements dus aux conflits.'],
    ['Mobility · Climate','Mobility, climate','and the environment','Internal displacement associated with disasters, including earthquakes, compared with conflict displacement.']],
  corridors: [
    ['Mobilités · Corridors','Corridors migratoires','et circulations transfrontalières','Stocks bilatéraux de migrants et études documentées de circulations transfrontalières.'],
    ['Mobility · Corridors','Migration corridors','and cross-border mobility','Bilateral migrant stocks and documented studies of cross-border movement.']],
  governance: [
    ['Gouvernance','Gouvernance','des mobilités','Instruments de l’Union africaine, cadres régionaux, règles nationales et engagements internationaux.'],
    ['Governance','Mobility','governance','African Union instruments, regional frameworks, national rules and international commitments.']],
  about: [
    ['À propos','African Mobility Hub','— projet et méthode','Cadre de recherche, méthode et indépendance éditoriale.'],
    ['About','African Mobility Hub','— project and method','Research framework, method and editorial independence.']],
  library: [
    ['Bibliothèque','Bibliothèque','de références','Publications, bases de données et instruments juridiques utilisés dans les analyses.'],
    ['Library','Reference','library','Publications, datasets and legal instruments used in the analyses.']],
  glossary: [
    ['Glossaire','Glossaire des','mobilités','Définitions juridiques, statistiques et théoriques, avec leurs références.'],
    ['Glossary','Mobility','glossary','Legal, statistical and theoretical definitions, with their references.']],
  methodology: [
    ['Méthode','Méthode et','conventions statistiques','Les définitions, les dates, les populations observées et les limites des mesures.'],
    ['Method','Method and','statistical conventions','Definitions, reference dates, populations observed and limitations of the measures.']],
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
