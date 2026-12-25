// Shared by the home page and its PDF. The ratio is the Hub's calculation
// on the bilateral UN DESA matrix for the 54 countries covered here.
import {INTRA_AFRICAIN_UA as intra, SOURCE_MONDE} from './mondeData.js';
import {treatyLists} from './treatyLists.js';
import {scopeCountries} from './atlasScope.js';
import {voices,labourURL,labourSeries} from './africanEvidence.js';
import {coverageCaveat,coverageReference} from './knowledgeLimits.js';
import {remittanceContext,remittanceReferences} from './remittanceContext.js';
import {estimationNote,estimateReferences} from './estimationNote.js';
import {framingEnrichment} from './framingEnrichment.js';

const references = {
  cashShare:[['Banque mondiale · WDI · Transferts reçus (% PIB), 2024','World Bank · WDI · Remittances received (% GDP), 2024'],remittanceReferences[0].url],
  cashAmount:[['Banque mondiale · WDI · Transferts reçus (USD courants), 2024','World Bank · WDI · Remittances received (current USD), 2024'],remittanceReferences[1].url],
  coverage:[coverageReference.label,coverageReference.url],
  stockMethod: ['UN DESA · International Migrant Stock 2024 · methodology','https://www.un.org/development/desa/pd/content/international-migrant-stock'],
  stockDestination:[estimateReferences[1].label,estimateReferences[1].url],
  hcpForeign:[estimateReferences[2].label,estimateReferences[2].url],
  stockFacts:[estimateReferences[3].label,estimateReferences[3].url],
  hcpLifetime:[estimateReferences[4].label,estimateReferences[4].url],
  nationalRegister:[['AMH · Registre des sources nationales','AMH · National sources register'],'https://souths-mobility.vercel.app/en/data/sources#national-sources','https://souths-mobility.vercel.app/fr/donnees/sources#national-sources'],
  togoObservatory:[['Ministère togolais des Affaires étrangères · Atelier OAM, décembre 2026','Togo Ministry of Foreign Affairs · AMO workshop, December 2026'],'https://diplomatie.gouv.tg/actualites/atelier-national-sur-la-mise-en-place-et-loperationnalisation-de-lobservatoire-national-des-migrations-du-togo'],
  hcp: [['HCP Maroc · Migration interne · RGPH 2024','Morocco HCP · Internal migration · 2024 census'],'https://www.hcp.ma/Migration-interne-selon-les-resultats-du-recensement-general-de-la-population-et-de-l-habitat-de-2024-Octobre-2025_a4202.html'],
  ghana: ['Ghana Statistical Service · 2021 PHC · Volume 3 Highlights, p. 36 (PDF)','https://census2021.statsghana.gov.gh/gssmain/fileUpload/reportthemelist/Volume%203%20Highlights.pdf#page=36'],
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
  const support=56, difficult=63;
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
      title:'Compter depuis l’Afrique',
      lead:'La manière de nommer, de mesurer et de représenter les mobilités participe déjà à leur gouvernance. Une meilleure connaissance des réalités africaines, des savoirs qui les décrivent et des institutions qui les gouvernent peut éclairer les choix publics.',
      home:[
        'Les débats sur les migrations africaines se concentrent souvent sur les frontières de destination, notamment européennes. Or, circuler entre deux villes, travailler dans un pays voisin, s’installer ailleurs ou demander l’asile recouvrent des expériences et des situations juridiques différentes. Pour agir sur ces réalités, il faut en comprendre les logiques. African Mobility Hub s’inscrit dans cette perspective : issu des recherches doctorales de Yassine Ben Mokhtar, c’est un projet indépendant de recherche et de données ouvertes consacré aux mobilités et à leur gouvernance.',
        'Les recensements, enquêtes et registres nationaux sont le point de départ. Le Hub les rapproche des estimations internationales et des normes africaines, à l’échelle des pays, des communautés régionales et du continent. Encore faut-il savoir qui a été compté, quand, où et selon quelle définition : un chiffre prend son sens dans son contexte. De la même manière, les engagements juridiques s’apprécient à la lumière des conditions de leur application. Le projet met ainsi en relation des réalités mesurées, des droits et des choix publics.',
        'Le Hub s’adresse aux décideurs publics, chercheurs, enseignants, étudiants, acteurs économiques et citoyens. Ainsi, une collectivité peut apprécier les besoins en protection ou en services, un décideur examiner les enjeux du travail et du séjour, un chercheur vérifier les chiffres à la source. Quant au lecteur qui découvre le sujet, il peut commencer par une carte, une question du débat public ou une définition. Chacun accède aux mêmes données et aux mêmes références.'
      ],
      orientation:[
        'Le choix d’un point de départ africain engage le regard porté sur les migrations. Dans une partie des débats médiatiques et diplomatiques, l’attention se concentre sur les événements les plus visibles, les frontières des pays de destination et les rapports entre l’Afrique et l’Europe. Dans ce cadrage, une part considérable des mobilités sur le continent et les réponses élaborées par les institutions africaines trouvent peu de place. Le Hub documente ces réalités, ces catégories et les données qui peuvent éclairer les politiques publiques de mobilité en Afrique.',
        'Pour comprendre ces réalités, il faut d’abord rappeler que les mobilités participent à la vie sociale. Les migrations en constituent une forme que les États, le droit et la statistique cherchent à qualifier et à mesurer. Circuler, s’installer, être déplacé, demander protection ou rejoindre sa famille recouvrent des pratiques et des situations juridiques différentes. Le projet s’attache à leurs ancrages sociohistoriques, politiques, économiques et environnementaux. Une lecture à l’échelle du continent doit pouvoir restituer ces différences, que la moyenne africaine ne suffit pas à décrire.'
      ],
      chapters:[
        {
          id:'geography',title:'Une géographie des mobilités à restituer',
          paragraphs:[
            `En ${year}, ${within} des ${total} millions de migrants internationaux originaires des 54 pays étudiés résidaient dans un autre de ces pays, soit ${pct} %. En 2015, ils étaient ${before} millions (${priorPct} %). Ces effectifs à une date donnée sont estimés à partir de la matrice origine–destination d’UN DESA (origine par naissance ou, à défaut, citoyenneté). Ils ne renseignent ni les déplacements à l’intérieur des pays ni les passages répétés. Une part importante de la vie transfrontalière échappe donc à ce décompte.`,
            'Cette géographie des résidences invite donc à prêter attention aux formes de circulation, d’installation et de protection. Le vocabulaire d’« invasion », employé dans les débats publics, confond souvent des situations que les données permettent de distinguer par leurs unités de mesure, leurs temporalités et leurs implications politiques. Les risques encourus au cours d’un parcours, les conditions de vie des personnes établies et les besoins de protection appellent des réponses distinctes.'
          ]
        },
        {
          id:'rights',title:'Des réponses formulées depuis le continent',
          paragraphs:[
            'À cette diversité des mobilités correspond une histoire institutionnelle propre au continent. Dès 1969, l’Organisation de l’unité africaine a élargi la définition du réfugié, notamment aux personnes contraintes de chercher refuge à l’étranger par des événements troublant gravement l’ordre public. La Convention de Kampala de 2009 organise la protection des personnes déplacées à l’intérieur de leur pays. Le Cadre de politique migratoire pour l’Afrique, révisé pour 2018–2030, inscrit ces questions dans un ensemble plus large qui comprend l’intégration régionale, le travail, les diasporas et les droits.',
            `Selon la liste du 8 juillet 2024, ${deposits('kampala')} des 54 pays documentés avaient déposé leur instrument de ratification ou d’adhésion à Kampala. La portée concrète d’un tel engagement dépend des ressources, des arbitrages et des démarches administratives qui en permettent l’application. L’existence d’un texte et l’accès effectif à un droit appellent chacun leur propre documentation.`
          ]
        },
        {
          id:'integration',title:'Des normes aux pratiques',
          paragraphs:[
            `Au-delà des instruments de protection, l’Agenda 2063 inscrit la libre circulation au cœur de l’intégration continentale. Le protocole de 2018 porte sur l’entrée, la résidence et l’établissement. Dans la liste du 8 août 2023, ${deposits('free_movement')} dépôts étaient recensés pour les 54 pays, en deçà du seuil continental de quinze. Des instruments régionaux peuvent déjà ouvrir certains de ces droits. Les huit communautés économiques régionales reconnues par l’Union africaine, les États et leurs administrations jouent un rôle décisif dans leur mise en œuvre.`,
            `À cet égard, les réponses recueillies par Afrobarometer en 2024–2025 éclairent le rapport des habitants à la libre circulation et aux conditions de passage : dans les ${n} pays étudiés, ${support} % des adultes en moyenne défendent la liberté de vivre et de travailler dans un pays de leur région, tandis que ${difficult} % jugent difficile le passage des frontières pour travailler ou commercer. Chacune des deux réponses est majoritaire dans ${both} pays, sans que l’on puisse identifier les individus qui partagent les deux opinions.`,
            'C’est précisément à cette articulation que les recherches doctorales à l’origine du Hub donnent le nom d’« entre-deux national » : un espace de traduction entre engagements continentaux ou régionaux et procédures nationales. La portée d’une norme peut s’y construire, s’y réduire ou s’y transformer, au guichet, dans une circulaire, à travers la délivrance d’un document ou l’exercice d’un recours.'
          ]
        },
        {
          id:'knowledge',title:'La production des savoirs',
          paragraphs:[
            'L’analyse de ces pratiques suppose à son tour de disposer de données. Les instituts africains de statistique produisent des recensements, des enquêtes et des analyses. Le registre du Hub documente ces travaux pour les 54 pays étudiés, en précisant leurs dates, leur couverture et leurs limites. La construction d’outils nationaux se poursuit : les 7 et 8 décembre 2026, un atelier au Togo avec l’Observatoire africain des migrations a porté sur la mise en place d’un observatoire national, alors en préparation.',
            `L’Observatoire africain des migrations, les instituts nationaux et les communautés régionales contribuent à mettre en commun ces connaissances. Le programme conjoint sur la migration de travail estime que la population active migrante en Afrique est passée de ${labour(2010)} millions en 2010 à ${labour(2022)} millions en 2022. Cette mesure réunit les personnes en emploi et au chômage ; elle ne renseigne ni les conditions de travail ni la continuité des droits sociaux d’un pays à l’autre. Ces questions encore ouvertes doivent orienter les prochaines collectes.`,
            'C’est à l’échelle de l’action publique que ce travail prend tout son intérêt. Pour un ministère du travail, les effectifs de travailleurs migrants prennent leur sens au regard des conditions de séjour et des droits sociaux. Pour une collectivité, ceux des personnes déplacées contribuent à éclairer les besoins en services et en protection. Face aux changements environnementaux, les départs contraints, les circulations d’adaptation et les situations d’immobilité demandent également des lectures distinctes. Le Hub veut rendre ces connaissances accessibles à la décision et au débat public. Il prend au sérieux la capacité d’action africaine, sans ignorer les asymétries internationales, les fragilités administratives ni les atteintes aux droits.'
          ]
        }
      ]
    },
    en:{
      label:'Framing note',
      title:'Counting from Africa',
      lead:'The way mobility is named, measured and represented is already part of its governance. A better understanding of African realities, the knowledge that describes them and the institutions that govern them can inform public decisions.',
      home:[
        'Debates on African migration often focus on destination borders, particularly in Europe. Yet moving between cities, working in a neighbouring country, settling abroad or seeking asylum are distinct social and legal experiences. Understanding their dynamics is essential to public action. In this spirit, African Mobility Hub is an independent research and open-data project building on Yassine Ben Mokhtar’s doctoral research, devoted to mobility and its governance.',
        'The Hub starts with national censuses, surveys and registers and places them alongside international estimates and African norms at country, regional and continental levels. To understand a figure, we need to know who was counted, when, where and according to which definition. Similarly, legal commitments must be read in light of the conditions under which they are implemented. The project thus connects measured realities, rights and public choices.',
        'The Hub serves public decision-makers, researchers, teachers, students, economic actors and citizens. Local authorities, for instance, can assess protection or service needs; a policymaker can examine labour and residence conditions; a researcher can check figures at source. For someone new to the subject, a useful starting point might be a map, a question from public debate or a definition. Everyone has access to the same data and references.'
      ],
      orientation:[
        'Taking Africa as a starting point shapes how migration is understood. In parts of the media and diplomatic debate, attention centres on the most visible events, destination-country borders and relations between Africa and Europe. Within this framing, much of the continent’s mobility and the responses developed by African institutions receive less attention. The Hub documents these realities, the categories used to describe them and the evidence that can inform public mobility policies in Africa.',
        'Understanding these realities begins with recognising that mobility is part of social life. Migration is one of its forms, which states, law and statistics seek to define and measure. Moving, settling, being displaced, seeking protection and joining family describe distinct practices and legal situations. The project considers their historical, social, political, economic and environmental foundations. A continent-wide perspective needs to account for differences that an African average alone cannot describe.'
      ],
      chapters:[
        {
          id:'geography',title:'Recovering the geography of mobility',
          paragraphs:[
            `In ${year}, ${within} million of the ${total} million international migrants from the 54 countries studied lived in another of those countries: ${pct}%. In 2015, the figures were ${before} million (${priorPct}%). These headcounts at a given date are estimated from UN DESA’s origin–destination matrix (origin by birthplace or, where unavailable, citizenship). They do not measure movement within countries or repeated border crossings. A significant part of cross-border life therefore lies outside these counts.`,
            'This geography of residence therefore draws attention to forms of movement, settlement and protection. In public debate, the language of “invasion” often conflates situations with different units of measure, timeframes and political implications. Risks encountered along a journey, the living conditions of established residents and protection needs call for distinct responses.'
          ]
        },
        {
          id:'rights',title:'Responses developed within Africa',
          paragraphs:[
            'This diversity of mobility has a corresponding institutional history within Africa. In 1969, the Organisation of African Unity broadened the refugee definition to cover, among others, persons compelled to seek refuge abroad by events seriously disturbing public order. The 2009 Kampala Convention addresses protection for people displaced within their own country. The Migration Policy Framework for Africa, revised for 2018–2030, places such questions within a wider agenda of regional integration, labour, diasporas and rights.',
            `According to the list dated 8 July 2024, ${deposits('kampala')} of the 54 countries covered had deposited an instrument of ratification or accession to Kampala. The practical reach of such commitments depends on the resources, decisions and administrative procedures that enable implementation. The existence of a legal instrument and effective access to a right each require their own evidence.`
          ]
        },
        {
          id:'integration',title:'From norms to practice',
          paragraphs:[
            `Beyond the instruments of protection, Agenda 2063 places free movement at the heart of continental integration. The 2018 protocol concerns entry, residence and establishment. The list dated 8 August 2023 recorded ${deposits('free_movement')} deposits among the 54 countries, below the continental threshold of fifteen. Regional instruments may already confer some of these rights. The eight regional economic communities recognised by the African Union, states and their administrations play a decisive role in implementation.`,
            `In this regard, Afrobarometer’s 2024–2025 responses shed light on residents’ attitudes towards free movement and border crossing conditions: across ${n} countries, an average of ${support}% of adults support freedom to live and work elsewhere in their region, while ${difficult}% find crossing borders for work or trade difficult. Each view commanded a majority in ${both} countries, though the results cannot identify individuals who share both views.`,
            'It is this connection that the doctoral research behind the Hub describes as the “national in-between”, a space of translation between continental or regional commitments and national procedures. A norm’s practical reach may be established, diminished or transformed there, at an administrative counter, in a circular, through the issuance of a document or the exercise of a right of appeal.'
          ]
        },
        {
          id:'knowledge',title:'The production of knowledge',
          paragraphs:[
            'Analysing these practices in turn requires evidence. African statistical offices produce censuses, surveys and analyses. The Hub’s register documents these publications for the 54 countries studied, recording their dates, coverage and limitations. National statistical infrastructure continues to develop: on 7 and 8 December 2026, a workshop in Togo with the African Migration Observatory addressed the establishment of a national observatory, then still in preparation.',
            `The African Migration Observatory, national statistical offices and regional communities contribute to sharing this knowledge. The Joint Labour Migration Programme estimates that Africa’s international migrant labour force grew from ${labour(2010)} million in 2010 to ${labour(2022)} million in 2022. This measure includes employed and unemployed people; it establishes neither working conditions nor continuity of social rights across countries. These open questions should guide future data collection.`,
            'The value of this work becomes particularly clear in public action. For a labour ministry, migrant worker counts take on meaning in relation to residence conditions and social rights. For a local authority, figures on displaced people can inform service and protection needs. In the context of environmental change, forced departures, mobility as adaptation and situations of immobility also require distinct readings. The Hub seeks to make this knowledge available for decisions and public scrutiny. It takes African agency seriously while recognising international asymmetries, administrative fragilities and rights violations.'
          ]
        }
      ]
    }
  };
  const sources={
    geography:refs('stock','cashShare','cashAmount'),rights:refs('refugees','kampala','status'),
    integration:refs('survey','protocol','movement','agenda'),knowledge:refs('jlmp','observatory','census','nationalRegister','togoObservatory')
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
    geography:[['stock'],[],['cashShare','cashAmount']],
    rights:[['refugees','kampala','mpfa'],['status']],
    integration:[['agenda','protocol','movement'],['survey'],[]],
    knowledge:[['nationalRegister','togoObservatory'],['stockMethod','stockDestination','hcpForeign','stockFacts','hcpLifetime'],['observatory','jlmp'],['coverage'],[]]
  };
  const expansion=framingEnrichment[lang];
  note.orientation.push(expansion.orientation);
  // Preserve the original evidence, references and figure locations when
  // interleaving analytical paragraphs. Each paragraph owns its source IDs.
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
  }
  note.conclusion=expansion.conclusion;
  const figureRefs={geography:['stock'],rights:['refugees','kampala','status'],integration:['survey','movement'],knowledge:['census']};
  const referenceList=refs(...new Set([...Object.values(paragraphRefs).flat(2),...Object.values(figureRefs).flat()]));
  return {...note,orientationRefs:refs('stockMethod','nationalRegister','mpfa'),chapters:note.chapters.map(c=>({...c,refs:sources[c.id]})),paragraphRefs,figureRefs,referenceList};
}

// A single bilingual reading guide, shared by the landing page, long note
// and printable synthesis. Internal links point to the actual live sections.
const guidePaths={
  evidence:['/fr/verification','/en/evidence'],
  register:['/fr/donnees/sources#national-sources','/en/data/sources#national-sources'],
  compare:['/fr/donnees#comparateur','/en/data#comparateur'],
  atlas:['/fr/atlas','/en/atlas'],
  corridors:['/fr/mobilites/corridors','/en/mobilities/corridors'],
  labour:['/fr/mobilites/travail','/en/mobilities/labour'],
  forced:['/fr/mobilites','/en/mobilities'],
  climate:['/fr/mobilites/climat','/en/mobilities/climate'],
  governance:['/fr/gouvernance','/en/governance'],
  matrix:['/fr/gouvernance#au-deposit-matrix','/en/governance#au-deposit-matrix'],
  stay:['/fr/gouvernance/matrice','/en/governance/matrix'],
  method:['/fr/a-propos/methode','/en/about/method'],
  library:['/fr/a-propos/bibliotheque','/en/about/library'],
  glossary:['/fr/a-propos/glossaire','/en/about/glossary']
};
const guideText={
  fr:{
    title:'Comment utiliser le Hub',
    short:[
      ['Les cinq rubriques permettent d’explorer les données des 54 pays, de comprendre leurs réalités et d’examiner leurs politiques.'],
      [['evidence','Preuves et données'],' : vérifier une affirmation du débat public, retrouver les publications, comparer et télécharger les données.'],
      [['atlas','Atlas'],' : situer un indicateur sur la carte et découvrir chaque pays : démographie, géographie et flux, économie et droits.'],
      [['corridors','Mobilités'],' : comprendre les corridors, le travail et les transferts de fonds, les déplacements contraints et les catastrophes.'],
      [['governance','Gouvernance'],' : examiner les institutions, les droits, la libre circulation, les règles de séjour et les engagements africains et internationaux.'],
      [['method','À propos'],' : comprendre la démarche, retrouver une publication dans la bibliothèque ou un terme dans le glossaire.'],
      ['Pour citer ou télécharger un chiffre, vérifier sa source, sa date, son unité et son champ ; une donnée absente ne vaut pas zéro.']
    ],
    long:[
      ['Le Hub rassemble les recensements, enquêtes, rapports et données administratives des 54 pays étudiés. Pour une mesure nationale, il privilégie le producteur du pays ; les séries africaines et internationales éclairent les comparaisons et les phénomènes que les sources nationales ne couvrent pas. Les valeurs sont conservées avec leur définition, leur année, leur unité et leur population de référence. Un effectif par nationalité ne se confond pas avec un effectif par lieu de naissance ; une estimation harmonisée peut différer du recensement. Une donnée non disponible ne signifie pas zéro.'],
      ['Dans ',['evidence','Preuves et données'],', partir d’une affirmation et consulter son verdict, les chiffres, les sources et les limites. Le ',['register','registre des sources'],' permet de revenir aux documents par pays ; le ',['compare','comparateur'],' rapproche les valeurs et leurs définitions. L’', ['atlas','Atlas'],' situe un indicateur sur la carte et ouvre les fiches pays en trois vues : démographie, géographie et flux, économie et droits.'],
      ['Les dossiers de ',['corridors','corridors'],' distinguent les liens entre pays des passages observés ; ceux du ',['labour','travail'],' traitent des populations actives, des économies et des droits. Les dossiers de ',['forced','déplacements contraints'],' et de ',['climate','climat'],' distinguent les personnes déplacées, les mouvements et les effets des catastrophes. La ',['governance','gouvernance'],' présente les institutions africaines, les communautés régionales, les ODD et les pactes mondiaux. La ',['matrix','matrice des dépôts'],' compare les engagements sans les assimiler à leur mise en œuvre ; les ',['stay','régimes d’entrée et de séjour'],' précisent les conditions juridiques par pays.'],
      ['Dans À propos, la ',['method','méthode'],' explicite le périmètre et les calculs, la ',['library','bibliothèque'],' donne accès aux publications et le ',['glossary','glossaire'],' précise les termes. Pour réutiliser une observation, consulter sa référence originale et, lorsqu’elle est renseignée, la page ou le tableau. Les fiches et rubriques proposent des PDF de synthèse et, selon le contenu, des tableaux ou jeux de données complets à télécharger ; distinguer une sélection du corpus intégral. Citer le producteur et la publication d’origine, et le Hub pour la compilation ou le calcul lorsqu’il y a lieu.']
    ]
  },
  en:{
    title:'How to use the Hub',
    short:[
      ['Five sections let readers explore data from the 54 countries, understand their realities and examine their policies.'],
      [['evidence','Evidence and data'],': check a public claim, trace publications, compare and download data.'],
      [['atlas','Atlas'],': map an indicator and explore each country profile: demography, geography and flows, economy and rights.'],
      [['corridors','Mobility'],': understand corridors, labour and remittances, forced displacement and disasters.'],
      [['governance','Governance'],': examine institutions, rights, free movement, residence rules and African and international commitments.'],
      [['method','About'],': understand the approach, find a publication in the library or a term in the glossary.'],
      ['To cite or download a figure, check its source, date, unit and scope; missing data do not mean zero.']
    ],
    long:[
      ['The Hub brings together censuses, surveys, reports and administrative data from the 54 countries studied. For a national measure, it prioritises the country’s own producer; African and international series inform comparisons and phenomena not covered by national sources. Values retain their definition, year, unit and reference population. A citizenship count differs from a birthplace count; a harmonised estimate can differ from the census. Missing data do not mean zero.'],
      ['In ',['evidence','Evidence and data'],', start with a claim and consult its verdict, figures, sources and limitations. The ',['register','source register'],' leads back to documents by country; the ',['compare','comparison tool'],' places values and their definitions side by side. The ',['atlas','Atlas'],' maps an indicator and opens three country-profile views: demography, geography and flows, economy and rights.'],
      ['The ',['corridors','corridor'],' reports distinguish links between countries from observed crossings; the ',['labour','labour'],' reports address labour forces, economies and rights. The ',['forced','forced displacement'],' and ',['climate','climate'],' reports distinguish displaced people, movements and disaster impacts. ',['governance','Governance'],' covers African institutions, regional communities, the SDGs and global compacts. The ',['matrix','deposit matrix'],' compares commitments without equating them with implementation; the ',['stay','entry and residence rules'],' document legal conditions by country.'],
      ['Under About, the ',['method','methods'],' explain scope and calculations, the ',['library','library'],' provides access to publications and the ',['glossary','glossary'],' defines terms. To reuse an observation, consult its original reference and, where recorded, its page or table. Profiles and sections offer summary PDFs and, depending on the content, full tables or datasets; distinguish a selection from the complete corpus. Cite the producer and original publication, and the Hub for its compilation or calculation where appropriate.']
    ]
  }
};
export function readingGuide(lang='fr'){
  const note=guideText[lang]||guideText.fr;
  const index=lang==='en'?1:0;
  const plain=parts=>parts.map(p=>Array.isArray(p)?p[1]:p).join('');
  return {...note,paths:Object.fromEntries(Object.entries(guidePaths).map(([k,v])=>[k,v[index]])),plainShort:[note.short.slice(0,3).map(plain).join(' '),note.short.slice(3).map(plain).join(' ')]};
}
