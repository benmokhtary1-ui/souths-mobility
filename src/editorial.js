// A descriptive heading and scope statement for each view.
// Longer interpretations stay with their evidence in the sections below.
const intros = {
  home: [
    ['African Mobility Hub','Les mobilités','vues d’Afrique','Qui peut circuler, s’installer et travailler d’un pays à l’autre ? Comparez les données et les politiques migratoires de 54 pays africains.'],
    ['African Mobility Hub','Mobility','seen from Africa','Who can cross a border, settle and work in another country? Compare migration data and policies across 54 African countries.'],
    ['African Mobility Hub']],
  atlas: [
    ['Atlas','Atlas des mobilités','africaines',"Un pays peut accueillir davantage de migrants internationaux que son voisin, tout en comptant une plus faible proportion de migrants dans sa population. Dans l’Atlas, vérifiez ce que mesure la couleur de chaque pays, puis consultez sa fiche pour retrouver les chiffres, leur date et leur source."],
    ['Atlas','Atlas of African','mobility',"A country can host more international migrants than its neighbour while migrants make up a smaller share of its population. Check what each colour on the map represents, then open a country profile to see the figures, dates and sources."]],
  evidence: [
    ['Vérification','Vérification des','affirmations',"Quand on dit que la plupart des migrations africaines ont lieu en Afrique, qui compte-t-on ? Des personnes installées à l’étranger ou des passages de frontière ? Pour chacune des {enonces} affirmations examinées, vous pouvez retrouver les sources, suivre le raisonnement et voir ce qui reste incertain."],
    ['Evidence check','Evidence','assessment',"When people say most African migration takes place within Africa, what are they counting? People living abroad or border crossings? For each of the {enonces} claims examined here, you can follow the reasoning, check the sources and see what remains uncertain."]],
  sources: [
    ['Données','Base de','données',"Dans un recensement, demander « Où êtes-vous né ? » ou « Quelle est votre nationalité ? » conduit à compter des populations différentes. Le registre des 54 pays africains réunit les chiffres publiés par les institutions nationales et les séries régionales et internationales. Avant de réutiliser une valeur, vérifiez sa définition, son année et l’organisme qui l’a produite."],
    ['Data','African mobility','database',"Censuses ask people about citizenship, birthplace or where they used to live. Each question identifies a different group. The register covers 54 African countries and brings together figures from national institutions alongside regional and international series. Before reusing a figure, check its definition, reference year and producer."]],
  data: [
    ['Données','Comparaison des','indicateurs',"Deux pays peuvent recevoir le même montant de transferts et afficher des parts du PIB très différentes. Le choix de la mesure change donc la comparaison. Sur le graphique, repérez les pays qui s’écartent de la tendance et vérifiez les années disponibles. Même une forte corrélation laisse ouverte la question des causes."],
    ['Data','Comparison of','indicators',"Two countries can receive the same amount in remittances yet record very different shares of GDP. The measure you choose changes the comparison. Look for countries that depart from the pattern in the chart and check the years available. Even a strong correlation leaves the causes open to investigation."]],
  forced: [
    ['Mobilités · Déplacements forcés','Déplacements forcés','et protection',"Une famille qui fuit un conflit peut trouver refuge dans une autre région de son pays ou franchir une frontière. Cette distinction compte pour sa protection et pour les statistiques. Les chiffres par pays permettent de situer les lieux d’accueil. Pour les interpréter, vérifiez si la source compte les personnes encore déplacées à une date donnée ou les déplacements survenus pendant l’année."],
    ['Mobility · Forced displacement','Forced displacement','and protection',"A family fleeing conflict may find safety elsewhere in the same country or cross a border. That distinction matters for protection and for the way displacement is counted. Country figures show where people find refuge. Check whether a source counts people still displaced on a given date or movements recorded over the year."]],
  labour: [
    ['Mobilités · Travail','Migration de travail','et droits sociaux',"Une personne en âge de travailler peut étudier, chercher un emploi ou en occuper un. Ces situations expliquent une partie des écarts entre les chiffres publiés sur le travail migrant en Afrique. Pour comprendre ce qu’un emploi à l’étranger change pour un ménage, il faut aussi examiner le droit de travailler, la protection sociale et l’argent envoyé aux proches."],
    ['Mobility · Work','Labour migration','and social rights',"A person of working age may be studying, looking for work or employed. These distinctions help explain why estimates of migrant labour in Africa differ. To understand what working abroad means for a household, we also need to consider the right to work, access to social protection and the money sent home."]],
  climat: [
    ['Mobilités · Climat','Mobilités, climat','et environnement',"Après une inondation, certains ménages évacuent leur logement, d’autres restent faute de moyens pour partir. Les statistiques de déplacement rendent surtout visibles les premiers. Elles peuvent aussi compter plusieurs départs d’une même personne. Les bilans des catastrophes incluent des séismes, ce qui interdit d’attribuer l’ensemble de ces déplacements au changement climatique."],
    ['Mobility · Climate','Mobility, climate','and the environment',"After a flood, some households leave their homes while others cannot afford to move. Displacement figures mainly capture the first group and may count several moves by the same person. Disaster totals also include earthquakes, so attributing every recorded movement to climate change would be misleading."]],
  corridors: [
    ['Mobilités · Corridors','Corridors migratoires','et circulations transfrontalières',"Entre son pays de naissance et son pays de résidence actuel, une personne a pu vivre plusieurs années ailleurs. Sur la carte, le lien entre origine et résidence ne révèle ni les étapes ni la date du voyage. Les registres frontaliers apportent un autre éclairage, car une même personne peut y figurer à chaque passage."],
    ['Mobility · Corridors','Migration corridors','and cross-border mobility',"People may have lived in several countries between leaving their birthplace and settling where they live today. The line between origin and residence reveals neither the route nor the date of the journey. Border records offer another perspective, since the same person can appear each time they cross."]],
  governance: [
    ['Gouvernance','Gouvernance','des mobilités',"Qui fixe les conditions d’entrée, de séjour et de travail ? Suivez une règle depuis sa négociation au sein de l’Union africaine ou d’une communauté régionale jusqu’aux démarches que les administrations nationales imposent aux voyageurs."],
    ['Governance','Mobility','governance',"Who decides which documents travellers must show at a border, how long they can stay and whether they can work? Trace a rule from negotiations in the African Union or a regional community to the procedures national authorities ask travellers to follow."]],
  au: [
    ['Gouvernance','Union africaine','et gouvernance migratoire',"Entre l’adoption d’un protocole par l’Union africaine et la délivrance d’un titre de séjour, plusieurs décisions interviennent. Quels États ont accepté d’être liés ? Quand le texte prend-il effet ? Quelles démarches une personne peut-elle engager ? La matrice des dépôts documente les engagements des États. Pour connaître les droits réellement accessibles, il faut aussi examiner les pratiques nationales."],
    ['Governance','African Union','and migration governance',"Several decisions stand between the African Union’s adoption of a protocol and the issue of a residence permit. Which states have agreed to be bound? When does the text take effect? What can an applicant do in practice? The deposit table documents state commitments. Understanding access to rights also requires evidence from national administrations."]],
  recs: [
    ['Gouvernance','Communautés économiques','régionales',"Un même pays peut appartenir à plusieurs communautés économiques régionales. Pour un voyageur, la question est de savoir quel accord s’applique entre son pays et celui où il souhaite s’installer. Comparez les États membres, puis les conditions prévues pour entrer, résider et travailler."],
    ['Governance','Regional economic','communities',"A country may belong to several regional economic communities. For someone planning a move, the question is which agreement applies between their country and the destination. Compare the membership lists, then look at the conditions for entry, residence and work."]],
  matrix: [
    ['Gouvernance','Régimes d’entrée','et de séjour',"Une dispense de visa suffit-elle pour accepter un emploi dans le pays de destination ? Pour le savoir, distinguez les conditions d’entrée, la durée du séjour autorisé et les démarches propres au travail. La matrice indique les règles documentées et les textes à consulter selon la nationalité et le motif du séjour."],
    ['Governance','Entry and','stay regulations',"Does visa-free entry allow someone to take a job in the destination country? Check the entry rules, the permitted length of stay and any separate requirements for work. The matrix brings together documented rules and legal sources by nationality and purpose of stay."]],
  sdgs: [
    ['Gouvernance','Objectifs de','développement durable',"Quelle part de l’argent envoyé à un proche sert à payer le transfert ? Le coût des envois de fonds est l’un des indicateurs qui relient mobilité et développement. Les objectifs de l’Agenda 2030 se lisent ici à la lumière des priorités que l’Union africaine a définies dans l’Agenda 2063."],
    ['Governance','Sustainable development','goals',"How much does it cost to send money home? Transfer fees are one way to measure the links between mobility and development. Here, the priorities the African Union set out in Agenda 2063 provide a starting point for reading the global goals of the 2030 Agenda."]],
  gcm: [
    ['Gouvernance','Pacte mondial','pour les migrations',"Quelles priorités les États africains ont-ils défendues dans les négociations mondiales sur les migrations ? La Position africaine commune permet de les comparer aux objectifs retenus dans le Pacte. Ce cadre de coopération est juridiquement non contraignant. Les rapports de suivi aident à repérer les mesures que les États déclarent avoir prises."],
    ['Governance','Global Compact','for Migration',"What did African states seek in global negotiations on migration? The Common African Position sets out priorities that readers can compare with the objectives adopted in the Compact. The framework is legally non-binding. Follow-up reports show which measures states say they have taken."]],
  gcr: [
    ['Gouvernance','Pacte mondial','sur les réfugiés',"Lorsqu’un pays accueille des réfugiés, qui finance la scolarisation des enfants et l’accès aux soins ? Ces questions donnent un sens concret au partage des responsabilités prévu par le Pacte mondial sur les réfugiés. Les engagements internationaux se lisent ici du point de vue des pays africains d’accueil et des personnes qui y cherchent protection."],
    ['Governance','Global Compact','on Refugees',"When a country welcomes refugees, who pays for schooling and health care? These questions give practical meaning to responsibility sharing under the Global Compact on Refugees. We examine international commitments from the perspective of African host countries and the people seeking protection there."]],
  about: [
    ['À propos','African Mobility Hub','— projet et méthode',"African Mobility Hub est un projet indépendant de recherche et de données ouvertes sur 54 pays africains. Il part des questions posées par les institutions et les populations du continent. Comment les personnes circulent-elles ? Comment les administrations les comptent-elles ? Que deviennent les engagements régionaux quand une personne demande un droit de séjour ?"],
    ['About','African Mobility Hub','— project and method',"African Mobility Hub is an independent research and open data project covering 54 African countries. It starts with questions facing people and institutions across the continent. How do people move? How do public authorities count them? What happens to regional commitments when someone applies for residence?"]],
  library: [
    ['Bibliothèque','Bibliothèque','de références',"Pour citer un chiffre, retrouvez le tableau d’origine et l’année de l’observation. Un rapport publié en 2026 peut très bien décrire une situation de 2024. La bibliothèque classe par thème les publications statistiques, les travaux de recherche et les textes juridiques utilisés dans le Hub."],
    ['Library','Reference','library',"When citing a figure, look up the original table and the year it describes. A report published in 2026 may well describe conditions in 2024. Browse by topic to find the statistical publications, research and legal texts used across the Hub."]],
  glossary: [
    ['Glossaire','Glossaire des','mobilités',"Une personne née à l’étranger peut avoir la nationalité du pays où elle vit. À l’inverse, une personne de nationalité étrangère peut y être née. Le glossaire explique comment les définitions retenues dans les recensements, les textes juridiques et les travaux de recherche changent la lecture des chiffres."],
    ['Glossary','Mobility','glossary',"Someone born abroad may hold citizenship of the country where they live. A foreign national may have been born there. The glossary explains how definitions in censuses, legal texts and research shape the way we read migration figures."]],
  methodology: [
    ['Méthode','Méthode et','conventions statistiques',"Une personne qui traverse la frontière chaque semaine peut apparaître des dizaines de fois dans un registre de passages et une seule fois dans un recensement. Pour interpréter un chiffre, il faut savoir qui l’a produit, ce qui a été compté, où et à quelle date."],
    ['Method','Method and','statistical conventions',"Someone who crosses a border every week may appear dozens of times in a border register and only once in a census. Interpreting a figure starts with identifying who produced it, what they counted, where and on what date."]],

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
