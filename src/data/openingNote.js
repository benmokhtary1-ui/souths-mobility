// Shared by the home page and its PDF. The ratio is the Hub's calculation
// on the bilateral UN DESA matrix for the 54 countries covered here.
import {INTRA_AFRICAIN_UA as intra, SOURCE_MONDE} from './mondeData.js';
import {treatyLists} from './treatyLists.js';
import {scopeCountries} from './atlasScope.js';
import {voices,labourURL,labourSeries} from './africanEvidence.js';
import {coverageCaveat,coverageReference} from './knowledgeLimits.js';
import {remittanceContext,remittanceReferences} from './remittanceContext.js';
import {estimationNote,estimateReferences} from './estimationNote.js';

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
  ghana: ['Ghana Statistical Service · 2021 census · thematic report on migration','https://census2021.statsghana.gov.gh/newspage.php?2021-PHC-Thematic-Report-on-Migration-Released=&readmorenews=MjQ1NDQwMjA5NS4wMTQ1'],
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
      lead:'Connaître les mobilités pour éclairer la décision publique. La manière dont nous les nommons, les mesurons et les représentons engage déjà la façon de les gouverner.',
      home:[
        'African Mobility Hub est une initiative indépendante de recherche et de données ouvertes. Elle documente les mobilités humaines depuis les réalités africaines. Les circulations de travail, de commerce, d’études, de famille ou de protection participent à la formation des sociétés et des territoires. Pour les étudier, le Hub rassemble des séries statistiques, des instruments africains et internationaux et des observations de terrain.',
        'Où résident les personnes qui ont quitté leur pays ? Qu’est-ce que les stocks de migrants nous apprennent sur les mobilités, et que laissent-ils hors de leur champ ? Quels besoins démographiques et économiques se dessinent à l’horizon 2050 ? Comment les droits de circuler, de travailler ou d’être protégé se traduisent-ils dans les pratiques ? Ces questions demandent de tenir compte des histoires politiques, des économies et des conditions environnementales du continent, tout autant que des inégalités, violences et vulnérabilités.',
        'Le Hub s’adresse aux décideurs publics, chercheurs, enseignants, étudiants, acteurs économiques et citoyens. Les dossiers de vérification confrontent les affirmations à leurs sources ; les cartes et comparateurs situent les données dans le temps et l’espace ; les analyses éclairent les mobilités et les besoins des territoires ; les matrices juridiques distinguent les engagements de leur application. Les séries restent téléchargeables, avec leurs unités, dates et limites, afin que chacun puisse les interroger et les réutiliser.'
      ],
      orientation:[
        'African Mobility Hub propose de documenter les réalités, les catégories et les données sur lesquelles peuvent s’appuyer les politiques publiques de mobilité en Afrique. Dans les espaces médiatiques et diplomatiques, la question migratoire est souvent ramenée à ses manifestations les plus spectaculaires, aux frontières des pays de destination ou aux rapports entre l’Afrique et l’Europe. Cette focale laisse dans l’ombre une part considérable des mobilités du continent et les réponses que les institutions africaines élaborent à leur égard.',
        'Les mobilités sont un ressort de la vie sociale. Les migrations en constituent une part que les États, le droit et la statistique cherchent à nommer et à mesurer. Circuler, s’installer, être déplacé, demander protection ou rejoindre sa famille recouvrent des pratiques et des situations juridiques différentes. Le projet accorde une attention particulière à leurs ancrages sociohistoriques, politiques, économiques et environnementaux. Une lecture continentale doit pouvoir rendre compte de ces différences sans les dissoudre dans une moyenne africaine.'
      ],
      chapters:[
        {
          id:'geography',title:'Une géographie des mobilités à restituer',
          paragraphs:[
            `La géographie fournit un premier point d’appui. En ${year}, ${within} des ${total} millions de migrants internationaux originaires des 54 pays étudiés résidaient dans un autre de ces pays, soit ${pct} %. En 2015, ils étaient ${before} millions (${priorPct} %). Ces estimations de stocks de résidents, issues de la matrice origine–destination d’UN DESA, ne renseignent ni les déplacements à l’intérieur des pays ni les passages répétés. Une part importante de la vie transfrontalière demeure donc hors de ce décompte.`,
            'La place des migrations entre pays africains invite à distinguer les enjeux de circulation, d’installation et de protection. Dans les débats publics, le terme d’« invasion » agrège des situations dont les unités de mesure, les temporalités et les implications politiques diffèrent. Les risques d’un parcours, les personnes déjà établies et les besoins de protection appellent des réponses publiques distinctes.'
          ]
        },
        {
          id:'rights',title:'Des réponses formulées depuis le continent',
          paragraphs:[
            'À cette diversité des circulations répond une histoire institutionnelle propre. Dès 1969, l’Organisation de l’unité africaine a élargi la définition du réfugié, notamment aux personnes contraintes de chercher refuge à l’étranger par des événements troublant gravement l’ordre public. La Convention de Kampala de 2009 organise la protection des personnes déplacées à l’intérieur de leur pays. Le Cadre de politique migratoire pour l’Afrique, révisé pour 2018–2030, inscrit ces questions dans un ensemble plus large qui comprend l’intégration régionale, le travail, les diasporas et les droits.',
            `Au 8 juillet 2024, ${deposits('kampala')} des 54 pays documentés avaient déposé leur instrument de ratification ou d’adhésion à Kampala. La portée d’un tel engagement se joue toutefois dans les ressources, les arbitrages et les démarches administratives qui le rendent applicable. L’existence d’un texte et l’accès effectif à un droit doivent pouvoir être documentés séparément.`
          ]
        },
        {
          id:'integration',title:'Des normes aux pratiques',
          paragraphs:[
            `L’ambition d’intégration de l’Agenda 2063 s’exprime notamment dans le protocole de libre circulation de 2018 : entrée, résidence et établissement. Au 8 août 2023, ${deposits('free_movement')} dépôts étaient recensés dans les 54 pays, en deçà du seuil continental de quinze. Des instruments régionaux peuvent déjà ouvrir certains de ces droits. Les huit communautés économiques régionales reconnues par l’Union africaine, les États et leurs administrations constituent des échelles décisives de cette mise en œuvre.`,
            `Le contraste entre l’ambition et les pratiques se lit aussi dans les réponses recueillies par Afrobarometer en 2024–2025 : dans les ${n} pays étudiés, ${support} % des adultes en moyenne défendent la liberté de vivre et de travailler dans un pays de leur région, tandis que ${difficult} % jugent difficile le passage des frontières pour travailler ou commercer. Chaque réponse est majoritaire dans ${both} pays ; ces deux résultats ne permettent pas d’identifier les individus qui partagent les deux opinions.`,
            'Cet espace de traduction entre les engagements continentaux ou régionaux et les procédures nationales, que les recherches doctorales à l’origine du Hub qualifient d’« entre-deux national », mérite une attention particulière. C’est là qu’une norme acquiert, perd ou transforme sa portée pratique : au guichet, dans une circulaire, par la délivrance d’un document ou l’exercice d’un recours.'
          ]
        },
        {
          id:'knowledge',title:'La production des savoirs',
          paragraphs:[
            'Les instituts africains de statistique produisent des recensements, enquêtes et analyses. Le registre du Hub recense ces travaux dans les 54 pays étudiés, avec leurs dates, couverture et limites. Les 7 et 8 décembre 2026, au Togo, un atelier avec l’Observatoire africain des migrations a porté sur la mise en place d’un observatoire national, alors en préparation.',
            `L’Observatoire africain des migrations, les instituts nationaux et les communautés régionales participent à la consolidation de cette connaissance. Le programme conjoint sur la migration de travail estime ainsi que la population active migrante en Afrique est passée de ${labour(2010)} millions en 2010 à ${labour(2022)} millions en 2022. Cette mesure, qui réunit personnes en emploi et au chômage, ne suffit pas à renseigner les conditions de travail ni la portabilité des droits sociaux. Les questions auxquelles les données ne répondent pas importent autant pour orienter la prochaine collecte.`,
            'Pour un ministère du travail, le nombre de travailleurs migrants doit pouvoir être rapproché des conditions de séjour et des droits sociaux ; pour une collectivité, le nombre de déplacés doit éclairer les besoins en services et en protection. Face aux changements environnementaux, il importe également de distinguer les départs contraints, les circulations d’adaptation et les situations d’immobilité. African Mobility Hub entend réunir et rendre discutables les connaissances nécessaires à ces choix, tout en prenant au sérieux la capacité d’action africaine, les asymétries internationales, les fragilités administratives et les atteintes aux droits.'
          ]
        }
      ]
    },
    en:{
      label:'Framing note',
      title:'Counting from Africa',
      lead:'Understanding mobilities to inform public decisions. How we name, measure and represent them already shapes how they are governed.',
      home:[
        'African Mobility Hub is an independent research and open-data initiative. It documents human mobility from African realities. Movement for work, trade, study, family and protection helps shape societies and territories. To study these forms of mobility, the Hub brings together statistical series, African and international instruments and field observations.',
        'Where do people who have left their country live? What can migrant stocks establish about mobility, and what lies outside their scope? What demographic and economic needs are emerging towards 2050? How do rights to move, work or receive protection translate into practice? These questions require attention to the continent’s political histories, economies and environmental conditions as well as inequalities, violence and vulnerability.',
        'The Hub serves public decision-makers, researchers, educators, students, economic actors and citizens. Verification dossiers test claims against sources; maps and comparators locate evidence in time and space; analyses contextualise mobility and territorial needs; legal matrices distinguish commitments from implementation. The series are downloadable, with their units, dates and limitations, so readers can interrogate and reuse them.'
      ],
      orientation:[
        'African Mobility Hub documents the realities, categories and evidence on which public mobility policies in Africa can draw. In media and diplomatic arenas, migration is often reduced to its most visible manifestations, destination-country borders or relations between Africa and Europe. This focus obscures much of the continent’s mobility and the responses African institutions develop.',
        'Mobility is fundamental to social life. Migration is a part of it that states, law and statistics seek to name and measure. Circulating, settling, being displaced, seeking protection and joining family describe distinct practices and legal situations. The project pays particular attention to their historical, social, political, economic and environmental foundations. A continental perspective must capture these differences without dissolving them into an African average.'
      ],
      chapters:[
        {
          id:'geography',title:'Recovering the geography of mobility',
          paragraphs:[
            `Geography offers a first point of reference. In ${year}, ${within} million of the ${total} million international migrants from the 54 countries studied lived in another of those countries: ${pct}%. In 2015, the figures were ${before} million (${priorPct}%). These resident stocks, drawn from the UN origin–destination matrix (birthplace or citizenship, depending on the series), do not measure movement within countries or repeated border crossings. A significant part of cross-border life lies outside this count.`,
            'The place of migration between African countries makes it important to distinguish circulation, settlement and protection. In public debates the term “invasion” conflates situations with different units of measure, timeframes and political implications. Risks along a journey, established residents and protection needs call for distinct public responses.'
          ]
        },
        {
          id:'rights',title:'Responses developed within Africa',
          paragraphs:[
            'This diversity of movement is matched by a distinct institutional history. In 1969, the Organisation of African Unity broadened the refugee definition to cover, among others, persons compelled to seek refuge abroad by events seriously disturbing public order. The 2009 Kampala Convention addresses protection for people displaced within their own country. The Migration Policy Framework for Africa, revised for 2018–2030, places such questions within a wider agenda of regional integration, labour, diasporas and rights.',
            `As of 8 July 2024, ${deposits('kampala')} of the 54 countries covered had deposited an instrument of ratification or accession to Kampala. The practical reach of such commitments depends on resources, decisions and administrative procedures. The existence of a legal instrument and effective access to a right must be documented separately.`
          ]
        },
        {
          id:'integration',title:'From norms to practice',
          paragraphs:[
            `Agenda 2063’s integration ambition finds expression in the 2018 Free Movement Protocol: entry, residence and establishment. As of 8 August 2023, ${deposits('free_movement')} deposits were recorded in the 54 countries, below the continental threshold of fifteen. Regional instruments may already confer some of these rights. The eight regional economic communities recognised by the African Union, states and their administrations are crucial settings for implementation.`,
            `The gap between aspiration and practice is also visible in Afrobarometer’s 2024–2025 responses: across ${n} countries, an average of ${support}% of adults support freedom to live and work elsewhere in their region, while ${difficult}% find crossing borders for work or trade difficult. Each view commanded a majority in ${both} countries; the two results do not identify individuals who share both views.`,
            'The space of translation between continental or regional commitments and national procedures, termed the “national in-between” in the doctoral research behind the Hub, deserves particular attention. It is where a norm gains, loses or changes its practical reach: at a counter, through an administrative circular, through the issuance of a document or the exercise of a right of appeal.'
          ]
        },
        {
          id:'knowledge',title:'The production of knowledge',
          paragraphs:[
            'African statistical offices produce censuses, surveys and analysis. The Hub’s register documents these publications across the 54 countries studied, recording their dates, coverage and limitations. On 7 and 8 December 2026, a workshop in Togo with the African Migration Observatory addressed the establishment of a national observatory, then still in preparation.',
            `The African Migration Observatory, national statistical offices and regional communities help consolidate this knowledge. The Joint Labour Migration Programme estimates that Africa’s international migrant labour force grew from ${labour(2010)} million in 2010 to ${labour(2022)} million in 2022. That measure includes employed and unemployed people; it does not establish working conditions or portability of social rights. The questions that data cannot answer matter just as much in guiding the next round of collection.`,
            'For a labour ministry, the number of migrant workers must be related to residence conditions and social rights; for a local authority, displacement figures should inform service and protection needs. In the context of environmental change, it also matters to distinguish forced departures, mobility as adaptation and situations of immobility. African Mobility Hub seeks to assemble knowledge relevant to these decisions and open it to scrutiny, taking seriously African agency as well as international asymmetries, administrative fragilities and rights violations.'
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
  const figureRefs={geography:['stock'],rights:['refugees','kampala','status'],integration:['survey','movement'],knowledge:['census']};
  const referenceList=refs(...new Set([...Object.values(paragraphRefs).flat(2),...Object.values(figureRefs).flat()]));
  return {...note,orientationRefs:refs('stockMethod','nationalRegister','mpfa'),chapters:note.chapters.map(c=>({...c,refs:sources[c.id]})),paragraphRefs,figureRefs,referenceList};
}
