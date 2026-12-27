// Each interpretation names the observation, scope and source separately from
// the question it raises. Counts are calculated on the same records as the UI.
import {scopeCountries} from './atlasScope.js';
import {countryRecAffiliations} from './recMembers.js';
import {treatyLists} from './treatyLists.js';
import {voices,voicesURL,labourURL,labourSeries,ugandaURL,ugandaBorders} from './africanEvidence.js';
import {visa2026} from './visa2026.js';
import {SOURCE_MONDE} from './mondeData.js';
import {UNHCR_SOURCE} from '../unhcrData.js';
import {base2010,strict2010,censusQuestionDepth} from './measurement.js';

const all=scopeCountries('all');
const stock=['UN DESA · International Migrant Stock 2024',SOURCE_MONDE.url];
const hcr=['UNHCR · Refugee Data Finder · 2024',UNHCR_SOURCE.url];
const survey=['Afrobarometer · African Insights 2026 · Fig. 7–9',voicesURL];
const visa=['AfDB / AUC · Africa Visa Openness Index · 2026','https://www.afdb.org/en/news-and-events/press-releases/visa-free-travel-africans-reaches-historic-high-99343'];
const labour=['AU · JLMP · 4th edition · Fig. 3.6',labourURL];
const grid=['IDMC · GRID 2026','https://www.internal-displacement.org/global-report/grid2026/'];
const uganda=['UBOS · Statistical Abstract 2025 · Table 6.3',ugandaURL+'#page=100'];
const sum=values=>values.reduce((a,v)=>a+v,0);
const refugees=all.map(c=>c.refugees_hosted).filter(Number.isFinite);
const bilateral=Object.values(visa2026);
const free=sum(bilateral.map(v=>v.free));
const scenarios=sum(bilateral.map(v=>v.free+v.arrival+v.before));
const memberships=all.map(c=>countryRecAffiliations[c.iso2].length);
const surveys=Object.values(voices);
const posts=ugandaBorders.find(r=>r.post==='Total');
const deposits=k=>all.filter(c=>c.au_treaties[k]).length;
const depth=key=>censusQuestionDepth.find(c=>c.key===key).states;
const pct=(a,b)=>100*a/b;

export function countryReading(c,lang,compact=false){
  // A missing endpoint must never read as a fall to zero.
  const valueAt=year=>{
    const raw=c.history?.find(row=>row.year===year)?.value;
    if(typeof raw!=='number' && (typeof raw!=='string'||!raw.trim()))return null;
    const n=Number(raw);
    return Number.isFinite(n)&&n>=0?n:null;
  };
  const start=valueAt(1990),end=valueAt(2024);
  if(start===null||end===null)return '';
  const change=end-start;
  const count=Math.abs(change).toLocaleString(lang);
  const english=lang==='en';
  const unit=english?(Math.abs(change)===1?'person':'people'):(Math.abs(change)===1?'personne':'personnes');
  const pctChange=start>0&&change!==0&&!compact
    ? ' ('+pct(change,start).toLocaleString(lang,{maximumSignificantDigits:3,signDisplay:'always'})+(english?'%)':' %)'):'';
  const line=english
    ? change===0?'The estimates for 1990 and 2024 are identical.':'The estimated number of international migrants living in the country '+(change>0?'rose':'fell')+' by '+count+' '+unit+pctChange+' between 1990 and 2024.'
    : change===0?'Les estimations de 1990 et de 2024 sont identiques.':'Entre 1990 et 2024, le nombre estimé de migrants internationaux résidant dans le pays '+(change>0?'a augmenté':'a diminué')+' de '+count+' '+unit+pctChange+'.';
  if(compact)return line+(english?' These two estimates alone cannot tell us how many people arrived.':' Ces deux estimations ne permettent pas de connaître le nombre d’arrivées.');
  return line+(english
    ? 'Arrivals, departures, deaths and changes in how people are counted can all affect these estimates. Isolating the effect of a border policy requires further evidence.'
    : 'Les arrivées, les départs, les décès et les changements de méthode de comptage peuvent tous modifier ces estimations. Il faut d’autres observations pour isoler l’effet d’une politique frontalière.');
}

export function readingFor(key,lang,scope=all){
  const L=(fr,en)=>lang==='en'?en:fr;
  const f=n=>n.toLocaleString(lang,{maximumFractionDigits:1});
  const read=(title,body,question,...refs)=>({title,body,question,refs:refs.map(([label,url])=>({label,url}))});
  switch(key){
    case 'atlas': {
      const n=scope.filter(c=>voices[c.iso2]).length;
      const residents=sum(scope.map(c=>Number(c.stock)));
      return read(L('Couverture et limites des données cartographiques','Coverage and limitations of map data'),
        L('Dans cette sélection de '+scope.length+' pays, les Nations unies estiment à '+f(residents)+' le nombre de migrants internationaux résidents en 2024, toutes origines confondues. Afrobarometer couvre '+n+' de ces pays en 2024–2025.'+(n<scope.length?' Les pays non enquêtés restent hors du champ de cette comparaison.':''),
          'The UN estimates that '+f(residents)+' international migrants of all origins lived in the '+scope.length+' selected countries in 2024. Afrobarometer surveyed '+n+' of these countries in 2024–2025.'+(n<scope.length?' Countries outside the survey are excluded from this comparison.':'')),
        L('Pour comparer deux cartes, commencez par les pays présents sur les deux, puis regardez quels territoires manquent.','Start with countries covered by both maps, then look at which territories are missing.'),stock,survey);
    }
    case 'contraintes':
      return read(L('Accueil des réfugiés et accès aux services','Refugee reception and access to services'),
        L('En 2024, les données du HCR disponibles pour '+refugees.length+' des '+all.length+' pays étudiés font état de '+f(sum(refugees))+' réfugiés accueillis. Ce total ne permet pas de savoir de quels moyens disposent les communes d’accueil.',
          'UNHCR figures for 2024 cover '+refugees.length+' of the '+all.length+' countries studied. Together they hosted '+f(sum(refugees))+' refugees. The total tells us little about the resources available to the municipalities where people settled.'),
        L('Pour évaluer la protection, il faut aussi documenter le délai d’enregistrement et l’accès à l’école ou aux soins dans les localités d’accueil.','Assessing protection also requires local evidence on registration delays and access to schools and health care.'),hcr);
    case 'travail': {
      const first=labourSeries[0],last=labourSeries.at(-1);
      const a=f(first.female),b=f(last.female);
      return read(L('Portabilité des droits sociaux au retour','Portability of social rights upon return'),
        L('En Afrique, le nombre de femmes migrantes internationales dans la population active est passé de '+a+' millions en 2010 à '+b+' millions en 2022. Cette série inclut les chômeuses et renseigne peu sur la protection sociale des travailleuses informelles.',
          'The number of international migrant women in Africa’s labour force grew from '+a+' million in 2010 to '+b+' million in 2022. The series includes unemployed women and reveals little about social protection for informal workers.'),
        L('La portabilité des droits se vérifie en suivant une demande de pension, depuis la preuve des cotisations dans le pays d’emploi jusqu’au paiement dans le pays de retour.','To test whether a pension is portable, follow a claim from proof of contributions in the country of work to payment in the country of return.'),labour);
    }
    case 'climat': {
      const n=all.filter(c=>c.idp_conflict>0 && c.idp_disaster>0).length;
      return read(L('Chevauchement des déplacements liés aux conflits et aux catastrophes','Overlap of conflict and disaster displacement'),
        L('Fin 2025, dans '+n+' des 54 pays africains étudiés, l’IDMC indique à la fois des personnes encore déplacées par des conflits et d’autres par des catastrophes. Ce constat national ne permet pas de savoir si les mêmes ménages ont subi les deux événements.',
          'At the end of 2025, IDMC recorded people still displaced by conflict and people still displaced by disasters in '+n+' of the 54 African countries. These national figures cannot establish whether the same households experienced both events.'),
        L('Pour comprendre le rôle du climat, il faut identifier l’aléa, dater les départs et documenter aussi les familles qui n’avaient aucun moyen de partir. Les séismes font partie des catastrophes recensées.','To study the role of climate, identify the hazard, date the moves and include households that lacked the means to leave. Disaster counts include earthquakes.'),grid);
    }
    case 'corridors':
      return read(L('Passages frontaliers et changements de résidence','Border crossings and changes of residence'),
        L('En 2024, les services ougandais ont enregistré environ '+f((posts.arrivals+posts.departures)*1000)+' passages, entrées et sorties confondues. Une même personne qui fait dix allers-retours peut donner lieu à vingt enregistrements sans avoir déménagé.',
          'In 2024, Ugandan authorities recorded about '+f((posts.arrivals+posts.departures)*1000)+' crossings in both directions combined. One person making ten round trips can generate twenty records without moving home.'),
        L('Une liaison commerciale dense peut donc apparaître discrète dans un tableau de résidents. Pour comprendre ce que la frontière coûte aux commerçants, il faut encore mesurer le temps d’attente et les frais de chaque trajet.','A busy trading route may barely register in residence statistics. To understand the cost of the border for traders, we also need to know how much time and money each trip takes.'),uganda,stock);
    case 'au':
      return read(L('Application nationale des engagements juridiques','National implementation of legal commitments'),
        L('Sur les 54 pays africains du Hub, '+deposits('free_movement')+' dépôts figurent dans la liste du protocole de libre circulation du 8 août 2023, contre '+deposits('kampala')+' dans celle de Kampala du 8 juillet 2024. Les textes et les dates diffèrent. Ces décomptes décrivent deux étapes documentées de la construction du droit africain.',
          'Among the 54 African countries, the free movement list dated 8 August 2023 records '+deposits('free_movement')+' deposits. The Kampala list dated 8 July 2024 records '+deposits('kampala')+'. The two instruments and dates differ. Each count documents a stage in the making of African law.'),
        L('Pour suivre l’« entre-deux national », on peut partir du principe de protection, identifier la norme qui oblige l’État, puis la règle qui désigne le service compétent. La procédure précise enfin les preuves à fournir et les recours en cas de refus. Cette démarche permet d’étudier les conditions d’accès effectif au droit.','To trace the “national in-between”, start with the principle of protection, identify the norm binding the state, then find the rule designating the agency in charge. Procedures specify the evidence needed and the avenues of appeal. This approach helps examine the conditions of effective access to rights.'),
        [L('UA · Libre circulation · 2023','AU · Free movement · 2023'),treatyLists.free_movement.url],[L('UA · Kampala · 2024','AU · Kampala · 2024'),treatyLists.kampala.url]);
    case 'recs':
      return read(L('Appartenances régionales multiples','Multiple regional memberships'),
        L('Dans le découpage utilisé pour les comparaisons de visas de 2026, '+memberships.filter(n=>n>1).length+' des 54 pays africains figurent dans plusieurs communautés. Additionner les effectifs des huit groupes donnerait '+sum(memberships)+' appartenances. Le même pays pèserait plusieurs fois.',
          'In the groupings used for the 2026 visa comparison, '+memberships.filter(n=>n>1).length+' of the 54 African countries belong to several communities. Adding up all eight groups yields '+sum(memberships)+' memberships. Some countries would count more than once.'),
        L('Pour une personne qui voyage, l’enjeu est de savoir quel accord couvre sa nationalité, sa destination et le motif de son séjour.','For a traveller, the practical question is which agreement covers their nationality, destination and purpose of stay.'),
        ['AfDB / AUC · AVOI 2026 · '+L('regroupement du Hub','Hub grouping'),'https://www.visaopenness.org/']);
    case 'matrix':
      return read(L('Entrée, séjour et droit au travail','Entry, residence and employment rights'),
        L('Le Hub compte '+free+' possibilités d’entrée sans visa sur '+f(scenarios)+' couples nationalité–destination en 2026, soit '+f(pct(free,scenarios))+' %. Chaque direction compte séparément. Une dispense accordée dans un sens peut ne pas être réciproque.',
          'The Hub counts '+free+' visa-free cases among '+f(scenarios)+' nationality–destination pairs in 2026, or '+f(pct(free,scenarios))+'%. Each direction counts separately. A waiver in one direction need not be reciprocal.'),
        L('Le droit d’exercer une activité dépend aussi des règles de séjour et de travail. Il faut vérifier la durée autorisée, les pièces exigées et le service compétent.','Working rights also depend on residence and employment rules. Check the permitted duration, required documents and responsible authority.'),visa);
    case 'sdgs':
      return read(L('Coûts de recrutement supportés par les travailleurs','Recruitment costs borne by workers'),
        L('L’indicateur 10.7.1 rapporte les frais de recrutement assumés par le salarié à son revenu mensuel dans le pays de destination. À titre illustratif, payer 600 pour gagner 300 par mois revient à engager deux mois de salaire.',
          'Indicator 10.7.1 divides recruitment costs borne by a worker by monthly income at destination. In a hypothetical case, paying 600 to earn 300 per month costs two months of wages.'),
        L('Même avec un contrat identique, le recours à un intermédiaire ou à l’emprunt peut modifier les conditions dans lesquelles une personne peut partir.','Even with identical contracts, reliance on a broker or a loan can change who can afford to leave.'),
        ['UNSD / ILO · SDG 10.7.1','https://unstats.un.org/sdgs/metadata/files/Metadata-10-07-01.pdf']);
    case 'gcm':
      return read(L('Ventilation des données migratoires','Disaggregation of migration data'),
        L('L’objectif 1 du Pacte appelle à produire des données détaillées. Dans le cycle de recensements de 2010 compilé par le Hub, '+depth('birth')+' pays sur '+base2010+' ont demandé le pays de naissance et '+depth('reason')+' le motif de la migration.',
          'Objective 1 calls for disaggregated data. In the Hub’s compilation of the 2010 census round, '+depth('birth')+' of '+base2010+' countries asked about country of birth and '+depth('reason')+' about reasons for moving.'),
        L('Ces recensements précèdent le Pacte de 2018. Ils montrent pourquoi une comparaison des motifs exige souvent une enquête complémentaire.','These censuses predate the 2018 Compact. They illustrate why comparing reasons for moving often requires a separate survey.'),
        ['ONU / UN · A/RES/73/195 · 1','https://migrationnetwork.un.org/sites/g/files/tmzbdl416/files/docs/gcm-n1845199.pdf#page=7'],censusRef(lang));
    case 'gcr':
      return read(L('Partage des responsabilités en matière de protection','Responsibility sharing in refugee protection'),
        L('Parmi les quatre objectifs du Pacte figurent l’allègement des pressions sur les pays d’accueil et l’autonomie des réfugiés. Le nombre de réfugiés accueillis, disponible pour '+refugees.length+' pays en 2024, donne un ordre de grandeur des populations concernées.',
          'Two of the Compact’s four objectives concern easing pressure on host countries and enhancing refugee self-reliance. The refugee counts available for '+refugees.length+' host countries in 2024 indicate the scale of the populations concerned.'),
        L('Pour apprécier le partage, il faudrait rapprocher les financements reçus par les collectivités, le coût des services et la possibilité effective de travailler.','Assessing responsibility sharing requires local funding and service costs alongside evidence of refugees’ ability to work.'),
        ['UNHCR · Global Compact on Refugees','https://www.unhcr.org/global-compact-refugees'],hcr);
    case 'sources':
      return read(L('Périmètres temporels des recensements','Time coverage of census rounds'),
        L('Le Hub rattache '+base2010+' pays au cycle 2010. La fenêtre stricte de 2005 à 2014 en retient '+strict2010+'. L’écart vient du classement des opérations en dehors de cette fenêtre.',
          'The Hub assigns '+base2010+' countries to the 2010 round. The strict 2005–2014 window includes '+strict2010+'. The difference comes from operations assigned to the round outside that window.'),
        L('Pour étudier les motifs de départ, le dénominateur change encore. Seuls '+depth('reason')+' questionnaires de la compilation abordent cette question.','For reasons for leaving, the denominator changes again. Only '+depth('reason')+' questionnaires in the compilation address that topic.'),censusRef(lang));
    case 'evidence':
      return read(L('Indépendance des sources','Independence of sources'),
        L('Le rapport Afrobarometer et la carte du Hub sur la libre circulation exploitent les mêmes enquêtes dans '+surveys.length+' pays. Leur concordance montre que la transcription est cohérente. Elle ne constitue pas une confirmation indépendante.',
          'Afrobarometer’s report and the Hub’s free movement map use the same surveys in '+surveys.length+' countries. Agreement checks the transcription. It provides no independent confirmation.'),
        L('Pour examiner un obstacle invoqué par des voyageurs, on peut confronter leurs récits aux formalités publiées et observer ce qui se passe au poste concerné.','To examine a barrier reported by travellers, compare their accounts with published requirements and observe practice at the border post.'),survey);
    case 'library':
      return read(L('Citation et attribution des données','Citation and attribution of data'),
        L('La quatrième édition du rapport africain sur la migration de travail publie une série de 2010 à 2022. Pour les '+f(labourSeries.at(-1).total)+' millions de migrants internationaux actifs, citez l’année observée, 2022, et la figure 3.6.',
          'The fourth African labour migration report publishes a series from 2010 to 2022. For the '+f(labourSeries.at(-1).total)+' million international migrants in the labour force, cite the observation year, 2022, and Figure 3.6.'),
        L('Si vous calculez une évolution à partir du tableau, indiquez les deux années retenues et précisez qui a fait le calcul.','When deriving a change from the table, state both years and credit the calculation separately.'),labour);
    case 'glossary':
      return read(L('Une personne peut relever de plusieurs catégories','One person may belong to several categories'),
        L('Une personne née à l’étranger et reconnue réfugiée peut figurer dans les estimations de migrants internationaux et dans les statistiques du HCR. Additionner les deux effectifs de 2024 conduirait à des doubles comptes.',
          'A foreign-born person recognised as a refugee may appear in both international migrant estimates and UNHCR statistics. Adding the two 2024 counts risks double counting.'),
        L('Le pays de naissance renseigne une trajectoire géographique. La reconnaissance du statut de réfugié ouvre des droits.','Country of birth describes a geographical trajectory. Recognition of refugee status carries legal rights.'),stock,hcr);
    case 'methodology':
      return read(L('Choix du dénominateur statistique','Choice of statistical denominator'),
        L('Sur les '+base2010+' recensements rattachés au cycle de 2010, '+depth('arrival')+' renseignent l’arrivée, soit '+f(pct(depth('arrival'),base2010))+' %. Rapportés aux 54 pays africains, ces mêmes cas représentent '+f(pct(depth('arrival'),54))+' %.',
          'Of '+base2010+' censuses assigned to the 2010 round, '+depth('arrival')+' cover time of arrival, or '+f(pct(depth('arrival'),base2010))+'%. The same cases represent '+f(pct(depth('arrival'),54))+'% of all 54 African countries.'),
        L('La première part décrit les questionnaires étudiés. La seconde mesure la couverture géographique documentée par le Hub.','The first share describes the questionnaires studied. The second measures geographical coverage documented by the Hub.'),censusRef(lang));
    case 'about':
      return read(L('Recherche de terrain et coopération scientifique','Field research and scientific cooperation'),
        L('Dans les '+surveys.length+' pays interrogés par Afrobarometer, les questions sur le passage aux frontières portent sur l’expérience perçue. Le travail commence lorsqu’une association veut comprendre pourquoi ce passage paraît difficile.',
          'In the '+surveys.length+' countries surveyed by Afrobarometer, questions about crossing borders capture perceptions. A local association may want to know why crossing seems difficult.'),
        L('La même question peut alors réunir voyageurs, administrations et chercheurs autour d’un itinéraire précis. Comparer leurs réponses, conserver les désaccords et rendre les résultats accessibles fait partie du projet.','Travellers, officials and researchers can investigate one route together. Comparing their accounts, recording disagreement and sharing the findings are central to the project.'),survey);
    default:return null;
  }
}

function censusRef(lang){
  return [lang==='en'?'Hub · Census compilation · 2010 round':'Hub · Compilation des recensements · cycle 2010',
    'https://souths-mobility.vercel.app/'+(lang==='en'?'en/data/sources':'fr/donnees/sources')+'#census-coverage'];
}
