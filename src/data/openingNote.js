import {globalContext} from './globalContext.js';
// Shared by the home page and its PDF. The ratio is the Hub's calculation
// on the bilateral UN DESA matrix for the 54 countries covered here.
import {INTRA_AFRICAIN_UA as intra, SOURCE_MONDE} from './mondeData.js';
import {treatyLists} from './treatyLists.js';
import {scopeCountries} from './atlasScope.js';
import {voices,surveyResults,labourURL,labourSeries} from './africanEvidence.js';
import {coverageCaveat,coverageReference} from './knowledgeLimits.js';
import {remittanceContext,remittanceReferences} from './remittanceContext.js';
import {estimationNote,estimateReferences} from './estimationNote.js';
import {framingEnrichment} from './framingEnrichment.js';
import {refugeeOrigins2025,remittanceODA2023} from './comparativeProofs.js';
import {homeEditorial,homeEvidenceURL} from './homeEditorial.js';
import {destinationDetail,destinationScopeNote,EURO_ADMIN_2024} from './destinationDistribution.js';
export {readingGuide} from './projectGuide.js';

const references = {
  euPermits2024:[['Eurostat · premiers titres de séjour (migr_resfirst) · UE à 27, 2024','Eurostat · first residence permits (migr_resfirst) · EU-27, 2024'],EURO_ADMIN_2024.eurostatURL],
  euPermitMethod:[['Eurostat · Statistiques administratives sur la migration et l’asile · définitions','Eurostat · Managed migration statistics · definitions'],EURO_ADMIN_2024.eurostatMetadata],
  frontex2024:[['Frontex · EUROSUR · détections mensuelles 2024, révision du 2 décembre 2026','Frontex · EUROSUR · monthly detections 2024, revision of 2 December 2026'],EURO_ADMIN_2024.frontexURL],
  frontexMethod:[['Frontex · Carte migratoire · unité de compte','Frontex · Migratory map · unit of observation'],EURO_ADMIN_2024.frontexMetadata],

  humanOrigins: ['C. B. Stringer & P. Andrews (1988) · Genetic and fossil evidence for the origin of modern humans · Science, 239(4845), 1263–1268','https://doi.org/10.1126/science.3125610'],
  humanDispersals: [['Smithsonian Institution · Human Origins Program · Homo sapiens et dispersions humaines','Smithsonian Institution · Human Origins Program · Homo sapiens and human dispersals'],'https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens'],
  caravanHistory: ['G. Lydon (2009) · On Trans-Saharan Trails: Islamic Law, Trade Networks, and Cross-Cultural Exchange in Nineteenth-Century Western Africa · Cambridge University Press, chap. 2, 5–7','https://doi.org/10.1017/CBO9780511575457'],
  landMobility: ['C. Lentz (2013) · Land, Mobility, and Belonging in West Africa · Indiana University Press','https://iupress.org/9780253009531/land-mobility-and-belonging-in-west-africa/'],
  colonialStatus: ['M. Mamdani (1996) · Citizen and Subject: Contemporary Africa and the Legacy of Late Colonialism · Princeton University Press','https://press.princeton.edu/books/paperback/9780691180427/citizen-and-subject'],
  pastoralBorders: [['Union africaine · Cadre pour le pastoralisme en Afrique, 2010 · § 3.1, p. 12','African Union · Policy Framework for Pastoralism in Africa, 2010 · § 3.1, p. 12'],'https://au.int/sites/default/files/documents/30259-doc-pastoral_policy_framework_-_low_res.pdf#page=21'],
  cairoBorders: [['OUA · Résolution AHG/Res. 16(I) sur les différends frontaliers, Le Caire, 1964','OAU · Resolution AHG/Res. 16(I) on border disputes, Cairo, 1964'],'https://archives.au.int/handle/123456789/1092'],

  cashShare:[['Banque mondiale · WDI · Transferts reçus (% PIB), 2024','World Bank · WDI · Remittances received (% GDP), 2024'],remittanceReferences[0].url],
  cashAmount:[['Banque mondiale · WDI · Transferts reçus (USD courants), 2024','World Bank · WDI · Remittances received (current USD), 2024'],remittanceReferences[1].url],
  coverage:[coverageReference.label,coverageReference.url],
  stockMethod: ['UN DESA · International Migrant Stock 2024 · methodology','https://www.un.org/development/desa/pd/content/international-migrant-stock'],
  stockDestination:[estimateReferences[1].label,estimateReferences[1].url],
  hcpForeign:[estimateReferences[2].label,estimateReferences[2].url],
  stockFacts:[estimateReferences[3].label,estimateReferences[3].url],
  hcpLifetime:[estimateReferences[4].label,estimateReferences[4].url],
  nationalRegister:[['AMH · Registre des sources nationales','AMH · National sources register'],'https://souths-mobility.vercel.app/en/data/sources#national-sources','https://souths-mobility.vercel.app/fr/donnees/sources#national-sources'],
  tanzaniaLabour:[['Tanzanie · NBS/OCGS · RGPH 2022, Migration and Urbanization, tableau 4.1, p. 94','Tanzania · NBS/OCGS · 2022 PHC, Migration and Urbanization, Table 4.1, p. 94'],'https://www.nbs.go.tz/uploads/statistics/documents/en-1769966854-Migration%20and%20Urbanization%20in%20Tanzania.pdf#page=122'],
  ecowas1979:[['CEDEAO · Protocole A/P.1/5/79 sur la libre circulation · art. 2–4','ECOWAS · Protocol A/P.1/5/79 on Free Movement · Arts 2–4'],'https://old.comm.ecowas.int/sec/index.php?id=ap010579&lang=en'],
  kampalaClimate:[['UA · Convention de Kampala · art. V, § 4 (PDF, p. 13)','AU · Kampala Convention · Art. V(4) (PDF, p. 13)'],'https://au.int/sites/default/files/treaties/36846-treaty-kampala_convention.pdf#page=13'],
  statisticsCharter:[['UA · Charte africaine de la statistique · 2009 · art. 3, principes 1 et 4','AU · African Charter on Statistics · 2009 · Art. 3, principles 1 and 4'],'https://au.int/sites/default/files/treaties/36412-treaty-african_charter_on_satistics_eng.pdf#page=10','https://au.int/sites/default/files/treaties/36412-treaty-african_charter_on_satistics_fre.pdf#page=10'],
  lesothoWork:[['Lesotho · Bureau of Statistics · Enquête emploi 2024, figure 12.6, p. 123','Lesotho · Bureau of Statistics · Labour Force Survey 2024, Fig. 12.6, p. 123'],'https://www.finance.gov.ls/PDFDocuments/2024%20LFS%20REPORT%2002_JULY%202025%20608-638874863136847407.pdf#page=146'],
  ugandaTrade:[['Ouganda · UBOS/Banque d’Ouganda · Commerce transfrontalier informel 2023, tableau 2','Uganda · UBOS/Bank of Uganda · Informal Cross-Border Trade 2023, Table 2'],'https://www.ubos.org/wp-content/uploads/2025/03/ICBT-REPORT-2024-RELEASE.pdf#page=19'],
  inclusion565:[['CADHP · Résolution 565 (2023) · Inclusion socioéconomique des personnes en situation de protection','ACHPR · Resolution 565 (2023) · Socio-economic inclusion of persons in need of protection'],'https://achpr.au.int/en/adopted-resolutions/565-resolution-inclusion-refugees-asylum-seekers-internally-displaced'],
  external645:[['CADHP · Résolution 645 (2025) · Externalisation de la gouvernance migratoire','ACHPR · Resolution 645 (2025) · Externalization of migration governance'],'https://achpr.au.int/index.php/en/adopted-resolutions/645-achprres645-lxxxv-2025'],
  flahauxDeHaas:['M.-L. Flahaux & H. de Haas (2016) · African migration: trends, patterns, drivers · Comparative Migration Studies 4:1','https://doi.org/10.1186/s40878-015-0015-6'],
  teyeOucho:['J. K. Teye & L. Oucho (2023) · Policies towards Migration in Africa · The Palgrave Handbook of South–South Migration and Inequality, pp. 609–630','https://doi.org/10.1007/978-3-031-39814-8_28'],
  mudungwe:['P. Mudungwe (2025) · Migration Governance in Africa: Challenges and Opportunities · African Human Mobility Review 11(1)','https://doi.org/10.14426/ahmr.v11i1.2654'],
  eacjMohochi:[['Cour de justice de la CAE · Affaire Samuel Mukira Mohochi c. procureur général d’Ouganda · référence 5/2011 · arrêt du 17 mai 2013','EACJ · Samuel Mukira Mohochi v Uganda · Reference 5/2011 · judgment, 17 May 2013'],'https://www.eacj.org/?cases=samuel-mukira-mohochi-vs-the-attorney-general-of-the-republic-of-uganda'],
  achprAngola:[['CADHP · IHRDA c. Angola · communication 292/04 · décision du 22 mai 2008','ACHPR · IHRDA v Angola · Communication 292/04 · decision, 22 May 2008'],'https://achpr.au.int/en/decisions-communications/institute-human-rights-and-development-africa-angola-29204/'],
  refugeeBilateral2025:[['HCR · Données bilatérales fin 2025 (API, calcul AMH)','UNHCR · End-2025 bilateral data (API, AMH calculation)'],refugeeOrigins2025.source],
  refugeeDefinition:[['HCR · Catégories de population et méthode de l’API','UNHCR · Population categories and API methodology'],refugeeOrigins2025.definition],
  refugeeM49:[['UNSD · Classification géographique M49','UNSD · M49 geographical classification'],refugeeOrigins2025.geography],
  odaWDI2023:[['Banque mondiale · WDI · APD nette reçue, USD courants, 2023 (API)','World Bank · WDI · Net ODA received, current USD, 2023 (API)'],remittanceODA2023.odaSource],
  remittanceWDI2023:[['Banque mondiale · WDI · Transferts personnels reçus, USD courants, 2023 (API)','World Bank · WDI · Personal remittances received, current USD, 2023 (API)'],remittanceODA2023.remittancesSource],
  commonPosition2006:[['UA · Conseil exécutif · Décisions EX.CL/Dec.304–305 (IX), Banjul, juin 2006','AU · Executive Council · Decisions EX.CL/Dec.304–305 (IX), Banjul, June 2006'],'https://au.int/sites/default/files/decisions/9638-ex_cl_dec_278_-_314_ix_e.pdf#page=39'],
  commonPosition2017:[['UA · Projet de Position africaine commune sur le Pacte mondial, octobre 2017','AU · Draft Common African Position on the Global Compact, October 2017'],'https://au.int/sites/default/files/newsevents/workingdocuments/33023-wd-english_common_african_position_on_gcom.pdf#page=1'],
  hcp: [['HCP Maroc · Migration interne · RGPH 2024','Morocco HCP · Internal migration · 2024 census'],'https://www.hcp.ma/Migration-interne-selon-les-resultats-du-recensement-general-de-la-population-et-de-l-habitat-de-2024-Octobre-2025_a4202.html'],
  ghana: ['Ghana Statistical Service · 2021 PHC · Volume 3 Highlights, p. 36 (PDF)',homeEvidenceURL],
  ivoryNationality: ['INS Côte d’Ivoire · RGPH 2021 · Résultats définitifs, p. 43 (PDF)','https://www.ins.ci/RGPH2021/RESULTATS%20DEFINITIFSRP21.pdf#page=43'],
  ivoryBirth: ['ANStat Côte d’Ivoire · RGPH 2021 · Tome 2, Migration, p. 17 (PDF)','https://www.anstat.ci/assets/publications/files/Analyses_Thematiques_Tome2_Migration.pdf#page=17'],
  ugandaProtection: ['UBOS · National Population and Housing Census 2024 · Final Report, p. 130 (PDF)','https://www.ubos.org/wp-content/uploads/2024/12/National-Population-and-Housing-Census-2024-Final-Report-Volume-1-Main.pdf#page=130'],
  mpfa: [['UA · Cadre de politique migratoire pour l’Afrique 2018–2030','AU · Migration Policy Framework for Africa 2018–2030'],'https://au.int/sites/default/files/documents/35956-doc-2018_mpfa_english_version.pdf'],
  jlmp: [['UA · Statistiques sur la migration de travail · 4e édition · fig. 3.6','AU · Labour Migration Statistics · 4th edition · Fig. 3.6'],labourURL],
  status: [['UA · Kampala · État des dépôts au 8 juillet 2024','AU · Kampala · Deposits as of 8 July 2024'],treatyLists.kampala.url],
  movement: [['UA · Libre circulation · Dépôts au 8 août 2023','AU · Free movement · Deposits as of 8 August 2023'],treatyLists.free_movement.url],
  stock: ['UN DESA · International Migrant Stock '+intra.annee+' · Destination and origin',SOURCE_MONDE.url],
  refugees: [
    ['OUA · Convention sur les réfugiés · 1969 · art. I, § 2','OAU · Refugee Convention · 1969 · Art. I(2)'],
    'https://au.int/en/treaties/oau-convention-governing-specific-aspects-refugee-problems-africa',
    'https://au.int/fr/treaties/convention-de-loua-regissant-les-aspects-propres-aux-problemes-des-refugies-en-afrique'
  ],
  kampala: [
    ['Union africaine · Convention de Kampala · 2009','African Union · Kampala Convention · 2009'],
    'https://au.int/en/treaties/african-union-convention-protection-and-assistance-internally-displaced-persons-africa',
    'https://au.int/fr/treaties/convention-de-lunion-africaine-sur-la-protection-et-lassistance-aux-personnes-deplacees-en'
  ],
  agenda: [
    ['Union africaine · Agenda 2063 · Aspiration 2','African Union · Agenda 2063 · Aspiration 2'],
    'https://au.int/en/agenda2063/aspirations','https://au.int/fr/agenda2063/aspirations'
  ],
  protocol: [
    ['Union africaine · Protocole sur la libre circulation · 2018','African Union · Free Movement Protocol · 2018'],
    'https://au.int/en/treaties/protocol-treaty-establishing-african-economic-community-relating-free-movement-persons',
    'https://au.int/fr/treaties/protocole-au-traite-instituant-la-communaute-economique-africaine-relatif-la-libre'
  ],
  survey: ['Afrobarometer · African Insights 2026 · Beyond Borders · Fig. 7–8',
    'https://www.afrobarometer.org/feature/african-insights-2026-beyond-borders-citizen-perspectives-on-a-shifting-global-order/'],
  census: ['UNSD · Population and Housing Census Programme','https://unstats.un.org/unsd/demographic-social/census/'],
  observatory: [
    ['Observatoire africain des migrations · Mandat et missions','African Migration Observatory · Mandate and objectives'],
    'https://amo.au.int/index.php/en/about','https://amo.au.int/fr/node/4'
  ]
};


// Historical synthesis adapted from Yassine Ben Mokhtar’s thesis, 2026, sections 1.1 and 2.1.1, pp. 30–34 and 114–126.
const historicalOrientation = {
  fr:["Les mobilités sont d’abord un fait humain. L’émergence d’Homo sapiens en Afrique, établie par les travaux de paléoanthropologie et de génétique, puis les dispersions successives des populations humaines à partir du continent, rappellent la place de la circulation dans l’histoire de notre espèce. Si ces mouvements anciens relèvent de temporalités et de catégories différentes de celles des migrations internationales contemporaines, ils invitent néanmoins à replacer le fait de se déplacer, de s’installer et de nouer des relations à distance dans une histoire qui précède les frontières des États modernes.", "Cette profondeur historique se lit dans les mondes de circulation sahariens, sahéliens, swahilis, marchands, savants et pastoraux. Bien avant la conquête coloniale, des chefferies, des sultanats, des confréries et des réseaux commerciaux organisaient les conditions du passage, de l’accueil, de l’installation et de l’accès aux ressources. Dans l’ordre caravanier saharien, par exemple, la circulation à longue distance reposait sur des contrats, des lettres, des garanties de crédit et des procédures d’arbitrage, associés à des formes d’autorité religieuses, marchandes et locales. Ces répertoires de régulation endogènes étaient traversés par des rapports de pouvoir et des hiérarchies d’appartenance ; les circulations anciennes comprenaient également des mobilités contraintes, dont les traites esclavagistes.", "La domination coloniale a reconfiguré ces mondes de circulation préexistants. La territorialisation des juridictions, la différenciation des statuts et l’administration du mouvement par les laissez-passer, les permis et les dispositifs d’identification ont introduit de nouvelles conditions de légitimité du déplacement. Les frontières antérieures n’étaient certes pas absentes, mais elles ont été retravaillées par les rationalités impériales. Le Cadre pour le pastoralisme adopté par l’Union africaine en 2010 en donne une illustration : le tracé des frontières nationales a divisé des ensembles pastoraux, sociaux, économiques et écologiques, requalifiant des déplacements anciens en mouvements transfrontaliers.", "Les indépendances ont ouvert une autre séquence. La promesse panafricaine d’unité et de solidarité devait composer avec la construction d’États souverains. En 1964, au Caire, l’Organisation de l’unité africaine a consacré le respect des frontières existant à l’accession à l’indépendance, dans une perspective de stabilité et de règlement pacifique des différends. La tension entre les continuités sociales, les compétences nationales et l’ambition d’intégration régionale demeure ainsi au cœur des mobilités africaines. Il convient toutefois de ne pas postuler une continuité institutionnelle directe entre les ordres anciens et les institutions contemporaines. C’est à partir de cette histoire plurielle, puis de la géographie empirique des mobilités actuelles, que se précise la dimension africaine de cet enjeu humain."],
  en:["Mobility is first and foremost a human phenomenon. The emergence of Homo sapiens in Africa, established through palaeoanthropological and genetic research, and successive dispersals of human populations from the continent remind us of the place of movement in the history of our species. Although these ancient movements belong to timeframes and categories distinct from contemporary international migration, they invite us to situate movement, settlement and long-distance relations within a history that predates the borders of modern states.", "This historical depth is visible in the Saharan, Sahelian, Swahili, commercial, scholarly and pastoral worlds of circulation. Long before colonial conquest, chieftaincies, sultanates, religious brotherhoods and trading networks regulated passage, hospitality, settlement and access to resources. In Saharan caravan networks, for example, long-distance movement rested on contracts, letters, credit guarantees and arbitration procedures, alongside religious, commercial and local forms of authority. These endogenous regulatory practices were shaped by power relations and hierarchies of belonging; historical mobility also included forced movement, among them slave trades.", "Colonial domination reconfigured these pre-existing worlds of circulation. The territorialisation of jurisdictions, the differentiation of legal statuses and the administration of movement through passes, permits and identification requirements introduced new conditions governing legitimate movement. Earlier boundaries were by no means absent, but imperial systems reshaped them. The African Union’s 2010 Policy Framework for Pastoralism illustrates this process: national borders divided established pastoral, social, economic and ecological spaces, redefining longstanding movements as cross-border movement.", "Independence opened a new chapter. The Pan-African aspiration to unity and solidarity had to contend with the construction of sovereign states. In Cairo in 1964, the Organisation of African Unity affirmed respect for the borders existing at independence, in the interests of stability and the peaceful settlement of disputes. Tensions between social continuities, national powers and ambitions for regional integration therefore remain central to African mobility. This does not imply direct institutional continuity between earlier forms of governance and contemporary institutions. It is through this plural history, followed by the empirical geography of today's mobility, that the African dimension of this human phenomenon comes into focus."]
};
const historicalOrientationRefs=[['humanOrigins','humanDispersals'],['caravanHistory','landMobility'],['colonialStatus','pastoralBorders'],['cairoBorders']];

export function openingNote(language='fr') {
  const lang=['fr','en'].includes(language)?language:'fr';
  const index=['fr','en'].indexOf(lang);
  const refs=(...ids)=>ids.map(id=>{
    const [label,url,fr]=references[id];
    return {id,label:Array.isArray(label)?label[index]:label,url:lang==='fr' && fr?fr:url};
  });
  const format=new Intl.NumberFormat(lang,{maximumFractionDigits:1});
  const total=format.format(intra.partants/1e6);
  const within=format.format(intra.dansUnAutreEtatUA/1e6);
  const pct=format.format(intra.dansUnAutreEtatUA/intra.partants*100);
  const year=intra.annee;
  const n=Object.keys(voices).length;
  // Published multi-country results, not reconstructed from rounded national percentages.
  const {support,difficult}=surveyResults;
  const all=scopeCountries('all');
  const deposits=k=>all.filter(c=>c.au_treaties[k]).length;
  const both=Object.values(voices).filter(r=>r.support>50 && r.difficult>50).length;
  const first=intra.serie.find(r=>r.annee===2015);
  const before=format.format(first.intra/1e6);
  const priorPct=format.format(first.intra/first.partants*100);
  const labour=y=>format.format(labourSeries.find(r=>r.year===y).total);
  const texts={
    fr:{
      label:'Note de cadrage',
      title:homeEditorial(lang).title,
      lead:'À la fois constitutives de l’histoire humaine et profondément inscrites dans l’histoire africaine, les mobilités éclairent les rapports entre sociétés, territoires et institutions. La manière de les nommer, de les mesurer et de les représenter participe déjà à leur gouvernance. Comprendre les relations entre ces réalités, les savoirs qui les rendent visibles et les réponses qui leur sont apportées peut éclairer les choix publics.',
      home:homeEditorial(lang).home,
      homeProof:homeEditorial(lang).proof,
      orientation:[
        'À partir de quelles réalités, de quels savoirs et de quels engagements définit-on les enjeux migratoires africains ? Cette interrogation est à la fois empirique et politique : elle porte sur la géographie des mobilités, sur leur connaissance et sur la manière dont les situations qu’elles recouvrent deviennent des objets d’action publique. Une partie des débats médiatiques et diplomatiques concentre son attention sur les événements aux frontières des pays de destination et sur les relations entre l’Afrique et l’Europe. Ce point de vue a son objet propre, mais il ne suffit pas à comprendre les mobilités entre pays africains, les déplacements internes, les économies de la circulation ou les réponses élaborées par les institutions du continent. Le projet part de ces autres échelles pour réinscrire l’ensemble des mobilités africaines dans le débat public, y compris celles qui relient l’Afrique au reste du monde.',
        'Le terme de mobilités renvoie ici à une pluralité de pratiques sociales dont les migrations constituent une forme. Circuler, s’installer, être déplacé, demander protection ou rejoindre sa famille recouvrent des expériences et des situations juridiques différentes ; le droit, la statistique et les institutions les définissent à partir de leurs propres usages. Comparer ces expériences demande donc de tenir ensemble la diversité des contextes sociohistoriques, politiques, économiques et environnementaux et les relations qui les unissent à l’échelle continentale. Une moyenne africaine, si utile soit-elle, ne restitue pas à elle seule cette géographie.'
      ],
      chapters:[
        {
          id:'geography',title:'Une géographie des mobilités à restituer',
          paragraphs:[
            `${globalContext('fr').origin} ${destinationDetail('fr',true)} L’effectif intra-africain dans ce périmètre était de ${within} millions en ${year}. En 2015, il s’établissait à ${before} millions (${priorPct} %). La matrice d’UN DESA rattache généralement l’origine au lieu de naissance ou, à défaut, à la citoyenneté. Ces stocks ne mesurent ni les déplacements internes ni les passages répétés.`,
            globalContext('fr').resident+' Cette géographie des résidences invite donc à prêter attention aux formes de circulation, d’installation et de protection. Le vocabulaire d’« invasion », employé dans les débats publics, confond souvent des situations que les données permettent de distinguer par leurs unités de mesure, leurs temporalités et leurs implications politiques. Les risques encourus au cours d’un parcours, les conditions de vie des personnes établies et les besoins de protection appellent des réponses distinctes.'
          ]
        },
        {
          id:'rights',title:'Des réponses formulées depuis le continent',
          paragraphs:[
            'À cette diversité des mobilités correspond une histoire institutionnelle propre au continent. Dès 1969, l’Organisation de l’unité africaine a élargi la définition du réfugié, notamment aux personnes contraintes de chercher refuge à l’étranger par des événements troublant gravement l’ordre public. À l’échelle continentale, la Convention de Kampala de 2009 organise la protection des personnes déplacées à l’intérieur de leur pays. Le Cadre de politique migratoire pour l’Afrique, révisé pour 2018–2030, inscrit ces questions dans un ensemble plus large de huit piliers, parmi lesquels la migration interne, le travail et l’éducation, l’engagement des diasporas et les liens entre migration et commerce. Cette architecture éclaire la manière dont les institutions africaines ont formulé leurs propres priorités politiques.',
            `Selon la liste du 8 juillet 2024, ${deposits('kampala')} des 54 pays documentés avaient déposé un instrument de ratification ou d’adhésion au titre de la Convention de Kampala. La portée concrète d’un tel engagement dépend des ressources, des arbitrages et des démarches administratives qui en permettent l’application. L’existence d’un texte et l’accès effectif à un droit appellent chacun leur propre documentation.`
          ]
        },
        {
          id:'integration',title:'Des normes aux pratiques',
          paragraphs:[
            `Au-delà des instruments de protection, l’Agenda 2063 inscrit la libre circulation au cœur de l’intégration continentale. Le protocole de 2018 porte sur l’entrée, la résidence et l’établissement. Dans la liste du 8 août 2023, ${deposits('free_movement')} dépôts étaient recensés pour les 54 pays, en deçà du seuil continental de quinze. Des instruments régionaux peuvent déjà ouvrir certains de ces droits. Or, la mise en œuvre des droits se joue aussi aux échelles régionale et nationale, auprès des huit communautés économiques régionales reconnues par l’Union africaine, des États et de leurs administrations.`,
            `À cet égard, les réponses recueillies par Afrobarometer en 2024–2025 éclairent le rapport des habitants à la libre circulation et aux conditions de passage : dans les ${n} pays étudiés, ${support} % des adultes en moyenne défendent la liberté de vivre et de travailler dans un pays de leur région, tandis que ${difficult} % jugent difficile le passage des frontières pour travailler ou commercer. Chacune des deux réponses est majoritaire dans ${both} pays, sans que l’on puisse identifier les individus qui partagent les deux opinions.`,
            'C’est précisément à cette articulation que les recherches doctorales à l’origine du Hub donnent le nom d’« entre-deux national » : un espace de traduction entre engagements continentaux ou régionaux et procédures nationales. La portée d’une norme peut s’y construire, s’y réduire ou s’y transformer, au guichet, dans une circulaire, à travers la délivrance d’un document ou l’exercice d’un recours.'
          ]
        },
        {
          id:'knowledge',title:'La production des savoirs',
          paragraphs:[
            'Pour comprendre les pratiques et les enjeux qui précèdent, il faut aussi examiner les conditions dans lesquelles les données sont produites, rapprochées et rendues publiques. Les instituts africains de statistique produisent et publient notamment des recensements, des enquêtes et leurs analyses. Le registre du Hub documente ces travaux pour les 54 pays étudiés, en précisant leurs dates, leur couverture et leurs limites. Ces publications constituent un patrimoine de connaissances à rendre accessible, à mettre en relation et à examiner au regard des méthodes propres à chaque mesure.',
            `L’Observatoire africain des migrations, les instituts nationaux et les communautés régionales contribuent à mettre en commun ces connaissances. Le programme conjoint sur la migration de travail estime que la population active migrante en Afrique est passée de ${labour(2010)} millions en 2010 à ${labour(2022)} millions en 2022. Cette mesure réunit les personnes en emploi et au chômage ; elle ne renseigne ni les conditions de travail ni la continuité des droits sociaux d’un pays à l’autre. Ces questions encore ouvertes doivent orienter les prochaines collectes.`,
            'La pertinence de cette connaissance dépend également des questions auxquelles elle doit répondre. Les besoins d’un ministère du travail, chargé de concevoir des dispositifs d’emploi et de séjour, diffèrent de ceux d’une collectivité qui cherche à organiser ses services dans un territoire d’accueil. Les effectifs prennent ainsi leur sens à partir des compétences et des conditions d’intervention de ces institutions. Face aux changements environnementaux, les départs contraints, les circulations d’adaptation et les situations d’immobilité demandent également des lectures distinctes. Le Hub veut rendre ces connaissances accessibles à la décision et au débat public. Il prend au sérieux la capacité d’action africaine, sans ignorer les asymétries internationales, les fragilités administratives ni les atteintes aux droits.'
          ]
        }
      ]
    },
    en:{
      label:'Framing note',
      title:homeEditorial(lang).title,
      lead:'Fundamental to human history and deeply embedded in African history, mobility illuminates the relationships between societies, territories and institutions. The way it is named, measured and represented is already part of its governance. Understanding the connections between these realities, the knowledge that makes them visible and the responses they elicit can inform public decisions.',
      home:homeEditorial(lang).home,
      homeProof:homeEditorial(lang).proof,
      orientation:[
        'Which realities, knowledge and commitments shape the definition of African migration issues? This is both an empirical and a political question: it concerns the geography of mobility, the knowledge through which it is understood and how the situations it encompasses become matters of public action. Parts of the media and diplomatic debate focus on events at destination-country borders and relations between Africa and Europe. That perspective has its own object of inquiry but cannot fully explain movement between African countries, internal mobility, the economies of circulation or responses developed by the continent’s institutions. The project starts from these other scales to bring African mobility as a whole into public discussion, including the connections that link Africa with the wider world.',
        'Mobility here encompasses a plurality of social practices, including migration. Moving, settling, being displaced, seeking protection and joining family are distinct experiences and legal situations; law, statistics and institutions define them according to their own purposes. Comparison therefore requires attention both to the diversity of historical, social, political, economic and environmental contexts and to the relationships that connect them across the continent. An African average, however useful, cannot recover that geography on its own.'
      ],
      chapters:[
        {
          id:'geography',title:'Recovering the geography of mobility',
          paragraphs:[
            `${globalContext('en').origin} ${destinationDetail('en',true)} The intra-African stock within this scope amounted to ${within} million in ${year}. In 2015 the stock was ${before} million (${priorPct}%). UN DESA’s matrix generally defines origin through birthplace or, where unavailable, citizenship. These stocks measure neither internal movement nor repeated border crossings.`,
            globalContext('en').resident+' This geography of residence therefore draws attention to forms of movement, settlement and protection. In public debate, the language of “invasion” often conflates situations with different units of measure, timeframes and political implications. Risks encountered along a journey, the living conditions of established residents and protection needs call for distinct responses.'
          ]
        },
        {
          id:'rights',title:'Responses developed within Africa',
          paragraphs:[
            'This diversity of mobility has a corresponding institutional history within Africa. In 1969, the Organisation of African Unity broadened the refugee definition to cover, among others, persons compelled to seek refuge abroad by events seriously disturbing public order. At continental level, the 2009 Kampala Convention addresses the protection of people displaced within their own country. The Migration Policy Framework for Africa, revised for 2018–2030, places such questions within a broader architecture of eight pillars, including internal migration, labour and education, diaspora engagement and migration and trade. Its structure sheds light on the priorities articulated by African institutions.',
            `According to the list dated 8 July 2024, ${deposits('kampala')} of the 54 countries covered had deposited an instrument of ratification or accession to the Kampala Convention. The practical reach of such commitments depends on the resources, decisions and administrative procedures that enable implementation. The existence of a legal instrument and effective access to a right each require their own evidence.`
          ]
        },
        {
          id:'integration',title:'From norms to practice',
          paragraphs:[
            `Beyond the instruments of protection, Agenda 2063 places free movement at the heart of continental integration. The 2018 protocol concerns entry, residence and establishment. The list dated 8 August 2023 recorded ${deposits('free_movement')} deposits among the 54 countries, below the continental threshold of fifteen. Regional instruments may already confer some of these rights. The implementation of rights also plays out at regional and national levels, among the eight regional economic communities recognised by the African Union, states and their administrations.`,
            `In this regard, Afrobarometer’s 2024–2025 responses shed light on residents’ attitudes towards free movement and border crossing conditions: across ${n} countries, an average of ${support}% of adults support freedom to live and work elsewhere in their region, while ${difficult}% find crossing borders for work or trade difficult. Each view commanded a majority in ${both} countries, though the results cannot identify individuals who share both views.`,
            'It is this connection that the doctoral research behind the Hub describes as the “national in-between”, a space of translation between continental or regional commitments and national procedures. A norm’s practical reach may be established, diminished or transformed there, at an administrative counter, in a circular, through the issuance of a document or the exercise of a right of appeal.'
          ]
        },
        {
          id:'knowledge',title:'The production of knowledge',
          paragraphs:[
            'Understanding these practices and the issues they raise also requires examining how data are produced, connected and made public. African statistical offices produce and publish censuses, surveys and related analyses. The Hub’s register documents these publications for the 54 countries studied, recording their dates, coverage and limitations. These publications form a body of knowledge to be made accessible, connected and examined in light of the methods behind each measure.',
            `The African Migration Observatory, national statistical offices and regional communities contribute to sharing this knowledge. The Joint Labour Migration Programme estimates that Africa’s international migrant labour force grew from ${labour(2010)} million in 2010 to ${labour(2022)} million in 2022. This measure includes employed and unemployed people; it establishes neither working conditions nor continuity of social rights across countries. These open questions should guide future data collection.`,
            'The relevance of this knowledge also depends on the questions it must answer. The needs of a labour ministry designing employment and residence arrangements differ from those of a local authority seeking to organise services in a host area. Counts thus gain meaning from the responsibilities and conditions under which these institutions operate. In the context of environmental change, forced departures, mobility as adaptation and situations of immobility also require distinct readings. The Hub seeks to make this knowledge available for decisions and public scrutiny. It takes African agency seriously while recognising international asymmetries, administrative fragilities and rights violations.'
          ]
        }
      ]
    }
  };
  const sources={
    geography:refs('stock','cashShare','cashAmount'),rights:refs('refugees','kampala','status'),
    integration:refs('survey','protocol','movement','agenda'),knowledge:refs('jlmp','observatory','census','nationalRegister','statisticsCharter')
  };
  const note=texts[lang];
  const economy=remittanceContext(lang);
  // Keep the limits in the continuous essay and its short PDF, rather
  // than relegating them to an expandable methodological footnote.
  note.chapters.find(c=>c.id==='geography').paragraphs.push(economy.example);
  note.chapters.find(c=>c.id==='knowledge').paragraphs.splice(2,0,coverageCaveat[lang]);
  note.chapters.find(c=>c.id==='knowledge').paragraphs.splice(1,0,estimationNote[lang]);
  // One citation map for both languages, ordered by first use in the text.
  const paragraphRefs={
    geography:[['stock'],['stockDestination','stock'],['cashShare','cashAmount']],
    rights:[['refugees','kampala','mpfa'],['status']],
    integration:[['agenda','protocol','movement'],['survey'],[]],
    knowledge:[['nationalRegister'],['stockMethod','stockDestination','hcpForeign','stockFacts','hcpLifetime'],['observatory','jlmp'],['coverage'],[]]
  };
  const expansion=framingEnrichment[lang];
  note.researchBackground=lang==='fr'
    ? 'La notion d’« entre-deux national » est issue des recherches doctorales à l’origine du Hub. La rubrique « À propos » en donne la référence bibliographique. Les sources numérotées permettent de retrouver séparément les données et les textes mobilisés ici.'
    : 'The concept of the “national in-between” comes from the doctoral research behind the Hub. The About section gives the bibliographic reference. The numbered sources trace the data and documents used here.';
  note.orientation.push(expansion.orientation);
  note.orientation.unshift(...historicalOrientation[lang]);
  note.historyParagraphCount=historicalOrientation[lang].length;
  note.historyTitle=lang==='fr'?'Des mobilités humaines à l’histoire africaine':'From human movement to African history';
  note.orientationTitle=lang==='fr'?'De l’histoire aux enjeux contemporains':'From history to contemporary issues';
  // Preserve the original evidence, references and figure locations when
  // interleaving analytical paragraphs. Each paragraph owns its source IDs.
  // Subsections organise the existing continuous argument around its analytical
  // turns, not new cards or controls. Anchors follow the evidence even when the
  // paragraph sequence is enriched and are identical in French and English.
  const subheadingAnchors={
    geography:{tanzaniaLabour:{fr:'Les circulations à l’épreuve des données nationales',en:'Reading circulation through national evidence'},cashShare:{fr:'Les économies de la mobilité',en:'The economies of mobility'}},
    rights:{refugeeBilateral2025:{fr:'De la protection à l’inclusion',en:'From protection to inclusion'}},
    integration:{ecowas1979:{fr:'La liberté de circuler, une construction régionale',en:'Free movement as a regional construction'},survey:{fr:'Les engagements à l’épreuve des pratiques',en:'Commitments in practice'},external645:{fr:'La coopération extérieure et ses garanties',en:'External cooperation and its safeguards'}},
    knowledge:{stockMethod:{fr:'Comparer les observations et les estimations',en:'Comparing observations and estimates'},coverage:{fr:'Produire et partager une connaissance utile',en:'Producing and sharing useful knowledge'}}
  };
  const figureAfter={geography:0,rights:0,integration:1,knowledge:3};
  for(const chapter of note.chapters){
    const original=chapter.paragraphs, mapped=paragraphRefs[chapter.id], additions=expansion.chapters[chapter.id];
    const paragraphs=[], citations=[];
    let figureIndex=0;
    for(let i=0;i<original.length;i++){
      paragraphs.push(original[i]);citations.push(mapped[i]);
      if(i===figureAfter[chapter.id])figureIndex=paragraphs.length-1;
      for(const add of additions.filter(a=>a.after===i)){paragraphs.push(add.text);citations.push(add.refs);}
    }
    chapter.paragraphs=paragraphs;chapter.figureAfter=figureIndex;paragraphRefs[chapter.id]=citations;
    chapter.subheadings=Object.fromEntries(Object.entries(subheadingAnchors[chapter.id]||{}).map(([ref,title])=>{
      const paragraphIndex=citations.findIndex(ids=>ids.includes(ref));
      if(paragraphIndex<0)throw new Error('Framing subsection has no evidence anchor: '+ref);
      return [paragraphIndex,{id:'story-'+chapter.id+'-'+ref,title:title[lang]}];
    }));
  }
  note.conclusion=expansion.conclusion;
  const figureRefs={geography:['stock'],rights:['refugees','kampala','status'],integration:['survey','movement'],knowledge:['census']};
  const orientationParagraphRefs=[...historicalOrientationRefs,[],[],['nationalRegister','mpfa']];
  const referenceList=refs(...new Set([...orientationParagraphRefs.flat(),...Object.values(paragraphRefs).flat(2),...Object.values(figureRefs).flat()]));
  const summaryReferenceIds=[...new Set(['stockMethod','nationalRegister','mpfa',...Object.values(sources).flat().map(r=>r.id),'ghana','stockDestination','hcpForeign','stockFacts','hcpLifetime','coverage'])];
  return {...note,orientationRefs:refs('stockMethod','nationalRegister','mpfa'),chapters:note.chapters.map(c=>({...c,refs:sources[c.id]})),orientationParagraphRefs,paragraphRefs,figureRefs,referenceList,summaryReferenceIds};
}

