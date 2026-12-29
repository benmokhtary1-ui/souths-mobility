import {PROJECT_SLOGAN_PARTS} from "./data/projectIdentity.js";
// A descriptive heading and scope statement for each view.
// Longer interpretations stay with their evidence in the sections below.
const intros = {
  home: [
    ['African Mobility Hub',...PROJECT_SLOGAN_PARTS.fr,"Qui peut s’installer et travailler dans un pays voisin ? Explorez les recensements, les accords régionaux et les conditions de séjour dans 54 pays africains."],
    ['African Mobility Hub',...PROJECT_SLOGAN_PARTS.en,"Who can settle and work in a neighbouring country? Explore census findings, regional agreements and residence requirements across 54 African countries."],
    ['African Mobility Hub']],
  atlas: [
    ['Atlas','Atlas des mobilités','africaines',"Un pays peut accueillir plus de migrants que son voisin alors qu’ils représentent une part plus faible de sa population. Passez des effectifs aux proportions pour voir comment la carte change. Chaque fiche précise la date et la source du chiffre."],
    ['Atlas','Atlas of African','mobility',"A country may host more migrants than its neighbour while migrants make up a smaller share of its population. Switch between counts and percentages to see how the map changes. Each country profile gives the date and source of the figure."]],
  evidence: [
    ['Vérification','Vérification des','affirmations',"On entend souvent que la plupart des migrants africains vivent en Europe. Comment le vérifier ? Pour chacune des {enonces} affirmations, le Hub distingue les propos en débat, les données qui permettent de les examiner et les questions qui restent ouvertes."],
    ['Evidence check','Evidence','assessment',"You may have heard that most African migrants live in Europe. How can we check? For each of the {enonces} claims, the Hub explains where the idea comes up in public debate, what the evidence shows and which questions remain open."]],
  sources: [
    ['Données','Base de','données',"« Où êtes-vous né ? » et « Quelle est votre nationalité ? » sont deux questions courantes dans les recensements. Pour chacun des 54 pays africains, le registre indique ce que les institutions nationales ont mesuré et quelles séries régionales ou internationales permettent une comparaison."],
    ['Data','African mobility','database',"Census forms often ask where people were born and what citizenship they hold. For each of the 54 African countries, the register identifies what national institutions measured and which regional or international series can help put their findings in context."]],
  data: [
    ['Données','Comparaison des','indicateurs',"Deux pays reçoivent autant d’argent de leurs diasporas. Dans lequel ces transferts pèsent-ils le plus dans l’économie ? Rapporter les montants au PIB change la lecture du graphique. Les écarts observés peuvent suggérer une piste de recherche, mais une corrélation seule ne permet pas d’en établir la cause."],
    ['Data','Comparison of','indicators',"Two countries receive the same amount in remittances. Where does that money carry more weight in the economy? Measuring transfers as a share of GDP changes the picture. A correlation can suggest a line of inquiry, but it cannot establish a cause on its own."]],
  forced: [
    ['Mobilités · Déplacements forcés','Déplacements forcés','et protection',"Une famille peut fuir plusieurs fois au cours d’une année et rester déplacée en décembre. Elle apparaît alors dans deux bilans différents. L’un compte les déplacements survenus dans l’année, l’autre les personnes encore déplacées à la date du relevé. Le franchissement d’une frontière change aussi les formes de protection possibles."],
    ['Mobility · Forced displacement','Forced displacement','and protection',"A family may flee several times in a year and still be displaced in December. One measure counts each move during the year. Another counts the people still displaced on a given date. Crossing an international border also affects the forms of protection available to the family."]],
  labour: [
    ['Mobilités · Travail','Migration de travail','et droits sociaux',"Parmi les personnes en âge de travailler, certaines ont un emploi, d’autres en cherchent un ou poursuivent leurs études. Ces distinctions comptent lorsqu’on compare les statistiques du travail migrant en Afrique. Pour les familles, l’accès à la protection sociale et le coût des transferts comptent aussi."],
    ['Mobility · Work','Labour migration','and social rights',"Some people of working age have jobs, others are looking for work and others are studying. The distinctions matter when comparing labour migration figures across Africa. Families also have to consider access to social protection and the cost of sending money home."]],
  climat: [
    ['Mobilités · Climat','Mobilités, climat','et environnement',"Après une inondation, certains ménages évacuent leur logement. D’autres restent faute de moyens pour partir. Les statistiques de déplacement rendent surtout visibles les premiers et peuvent enregistrer plusieurs départs par personne. Les bilans couvrent aussi des catastrophes sans lien avec le climat, comme les séismes."],
    ['Mobility · Climate','Mobility, climate','and the environment',"After a flood, some families leave their homes. Others cannot afford to leave. Displacement figures mainly capture the first group and can count several moves by the same person. Disaster statistics also cover events unrelated to climate, such as earthquakes."]],
  corridors: [
    ['Mobilités · Corridors','Corridors migratoires','et circulations transfrontalières',"Une personne née dans un pays et recensée dans un autre a pu vivre ailleurs entre les deux. Chaque trait de la carte relie une origine à un lieu de résidence. L’itinéraire et la date du voyage restent inconnus."],
    ['Mobility · Corridors','Migration corridors','and cross-border mobility',"Someone born in one country and counted in another may have lived elsewhere in between. Each line on the map links a place of origin to a place of residence. The route and date of travel remain unknown."]],
  governance: [
    ['Gouvernance','Gouvernance','des mobilités',"Lorsqu’une personne demande un titre de séjour, l’administration applique des règles négociées à plusieurs échelles. Les textes de l’Union africaine, les accords régionaux et les procédures nationales permettent de suivre le parcours d’un droit jusqu’au guichet."],
    ['Governance','Mobility','governance',"When someone applies for a residence permit, officials work with rules negotiated at several levels. African Union instruments, regional agreements and national procedures help trace how a right takes shape by the time an applicant reaches the counter."]],
  au: [
    ['Gouvernance','Union africaine','et gouvernance migratoire',"Après l’adoption d’un protocole par l’Union africaine, chaque État suit ses propres procédures. La matrice des dépôts permet de repérer les engagements documentés. Pour savoir quand une disposition produit ses effets, il faut aussi consulter les clauses d’entrée en vigueur et les mesures nationales d’application."],
    ['Governance','African Union','and migration governance',"Once the African Union adopts a protocol, each state follows its own procedures. The deposit matrix records documented commitments. To establish when a provision takes effect, readers also need to check the terms of entry into force and national implementing measures."]],
  recs: [
    ['Gouvernance','Communautés économiques','régionales',"Plusieurs communautés économiques régionales peuvent réunir les mêmes États. Pour une personne qui souhaite s’installer dans un pays voisin, tout dépend de l’accord applicable entre les deux pays et des droits qu’il prévoit pour entrer, résider ou travailler."],
    ['Governance','Regional economic','communities',"Two countries may belong to several of the same regional economic communities. Someone planning to settle across the border needs to know which agreement applies and what rights it grants to enter, take up residence or work."]],
  matrix: [
    ['Gouvernance','Régimes d’entrée','et de séjour',"Un voyageur dispensé de visa peut-il accepter un emploi sur place ? La réponse dépend de sa nationalité, du pays d’accueil et du motif du séjour. La matrice distingue les formalités d’entrée, la durée de séjour autorisée et les démarches pour travailler."],
    ['Governance','Entry and','stay regulations',"Can a visitor who enters without a visa take a job there? The answer depends on citizenship, destination and purpose of stay. The matrix separates entry requirements, permitted length of stay and the steps involved in taking up employment."]],
  sdgs: [
    ['Gouvernance','Objectifs de','développement durable',"Sur l’argent qu’une personne envoie à ses proches, combien coûte le transfert ? Les frais réduisent la somme dont dispose la famille. L’Agenda 2030 en suit le coût. Le Hub rapproche cet indicateur des priorités fixées par l’Union africaine dans son Agenda 2063."],
    ['Governance','Sustainable development','goals',"How much does it cost to send money home? This indicator from the 2030 Agenda brings a familiar concern for families living across borders into the discussion of development priorities under the African Union’s Agenda 2063."]],
  gcm: [
    ['Gouvernance','Pacte mondial','pour les migrations',"La Position africaine commune expose les priorités défendues par les États africains lors des négociations. On peut en suivre la trace dans les objectifs du Pacte mondial pour les migrations, puis dans les mesures déclarées par les États. Le Pacte est juridiquement non contraignant."],
    ['Governance','Global Compact','for Migration',"The Common African Position sets out the priorities African states brought to the negotiations. Readers can trace them through the objectives of the Global Compact for Migration and the measures states report taking. The Compact is not legally binding."]],
  gcr: [
    ['Gouvernance','Pacte mondial','sur les réfugiés',"Qui finance la scolarisation des enfants réfugiés et leur accès aux soins ? Dans les pays africains d’accueil, ces dépenses donnent une portée concrète au partage des responsabilités prévu par le Pacte mondial sur les réfugiés. Les engagements pris permettent d’examiner la contribution attendue de chaque acteur."],
    ['Governance','Global Compact','on Refugees',"Who pays for refugee children to attend school and receive health care? In African host countries, these costs give practical meaning to the idea of sharing responsibility under the Global Compact on Refugees. The pledges indicate what each participant has agreed to contribute."]],
  about: [
    ['À propos','African Mobility Hub','— projet et méthode',"African Mobility Hub est un projet indépendant de recherche et de données ouvertes consacré à 54 pays africains. Il rapproche deux questions souvent étudiées séparément. Comment les administrations comptent-elles les personnes qui se déplacent ? À quelles conditions ces personnes peuvent-elles s’installer et travailler ailleurs ?"],
    ['About','African Mobility Hub','— project and method',"African Mobility Hub is an independent research and open data project covering 54 African countries. It brings together two questions often studied separately. How do authorities count people who move? Under what conditions can those people settle and work elsewhere?"]],
  library: [
    ['Bibliothèque','Bibliothèque','de références',"Un rapport publié en 2026 peut décrire une situation observée en 2024. Pour citer un chiffre, retrouvez l’année de l’observation dans le tableau d’origine. La bibliothèque réunit par thème les publications statistiques, les travaux de recherche et les textes juridiques utilisés dans le Hub."],
    ['Library','Reference','library',"A report published in 2026 may describe conditions in 2024. When citing a figure, look for the year of observation in the original table. The library groups the statistical publications, research and legal texts used in the Hub by topic."]],
  glossary: [
    ['Glossaire','Glossaire des','mobilités',"Une personne peut être née dans le pays où elle vit et avoir la nationalité d’un autre. Le glossaire explique comment un même parcours peut relever de catégories différentes selon les termes employés dans un recensement, une enquête ou un texte de loi."],
    ['Glossary','Mobility','glossary',"Someone born in the country where they live may hold citizenship of another country. The glossary explains why the same person can fall into different categories depending on the wording of a census question, a survey or a law."]],
  methodology: [
    ['Méthode','Méthode et','conventions statistiques',"Une personne qui traverse une frontière chaque semaine peut figurer des dizaines de fois dans un registre de passages et une seule fois dans un recensement. La méthode précise comment retrouver l’unité de compte, la population couverte et la date de chaque mesure."],
    ['Method','Method and','statistical conventions',"Someone who crosses a border every week may appear dozens of times in border records and once in a census. This guide explains how to identify the counting unit, the population covered and the reference date for each measure."]],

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
