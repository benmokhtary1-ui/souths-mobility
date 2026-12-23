// Shared by the home page and its PDF. The ratio is the Hub's calculation
// on the bilateral UN DESA matrix for the 54 countries covered here.
import {INTRA_AFRICAIN_UA as intra, SOURCE_MONDE} from './mondeData.js';
import {treatyLists} from './treatyLists.js';
import {scopeCountries} from './atlasScope.js';
import {voices,labourURL,labourSeries} from './africanEvidence.js';

const references = {
  stockMethod: ['UN DESA · International Migrant Stock 2024 · methodology','https://www.un.org/development/desa/pd/content/international-migrant-stock'],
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
    return {label:Array.isArray(label)?label[index]:label,url:lang==='fr' && fr?fr:url};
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
      label:'Note d’ouverture',
      title:'Les mobilités au cœur du projet africain',
      lead:'Les mobilités africaines sont au cœur de la vie des sociétés, des économies et des institutions du continent. African Mobility Hub propose aux décideurs publics, chercheurs, étudiants, journalistes et citoyens de partir des connaissances disponibles, des réalités vécues et des textes qui structurent ces mobilités.',
      orientation:[
        'Les données africaines existent. Les instituts nationaux produisent des recensements, enquêtes et registres : au Maroc, le RGPH 2024 documente les changements de commune ; au Ghana, le recensement 2021 donne lieu à une analyse des motifs de migration, du travail et des conditions de vie. Les lacunes de couverture, de financement et d’harmonisation sont réelles, mais les estimations concernent le monde entier. Dans l’édition 2024 du stock migratoire de l’ONU, 60 des 233 pays et territoires ont fait l’objet d’une réévaluation complète ; les autres estimations extrapolent l’édition 2020.',
        'Les situations migratoires prennent forme dans des histoires, des rapports politiques, des espaces économiques, familiaux et environnementaux différents. La plupart des migrants internationaux originaires des 54 pays étudiés résident dans un autre de ces pays. Ce constat oblige à recentrer le débat sur les mobilités internes au continent, sans minorer les dangers des parcours ni les mobilités intercontinentales. Le vocabulaire de l’« invasion » ne fournit aucune grandeur mesurable : il faut distinguer effectifs résidents, départs, passages et demandes de protection.',
        'Les institutions africaines contribuent à définir les catégories, les normes et les dispositifs d’action publique, de la Convention OUA de 1969 à celle de Kampala et au Cadre de politique migratoire pour l’Afrique. Leur portée dépend des ressources, des arbitrages et des pratiques nationales. Le Hub met en regard chiffres, textes et réalités pour éclairer des réponses adaptées aux contextes : accès aux droits, reconnaissance des qualifications, protection, adaptation environnementale et collecte de données.'
      ],
      chapters:[
        {
          id:'geography',title:'Où se construit l’espace africain ?',
          paragraphs:[
            'Une famille peut vivre de part et d’autre d’une frontière, cultiver une terre dans un pays et vendre sa récolte dans l’autre. Les liens entre villes et campagnes, les itinéraires pastoraux et les solidarités des diasporas dessinent ainsi des territoires que la carte des États ne suffit pas à décrire.',
            `En ${year}, sur les ${total} millions de migrants internationaux originaires des 54 pays étudiés, ${within} millions résidaient dans un autre de ces pays, soit ${pct} %. En 2015, ils étaient ${before} millions, soit ${priorPct} %. En neuf ans, la part a peu varié au regard des millions de personnes supplémentaires que représente cette évolution.`,
            'Le Hub calcule ces parts à partir des estimations des Nations unies par origine et résidence. Une commerçante qui rentre chez elle chaque soir peut franchir la frontière des centaines de fois sans entrer dans ce décompte. Pour comprendre l’intégration de sa région, sa liberté de circuler importe autant que la possibilité de s’y établir.'
          ]
        },
        {
          id:'rights',title:'Ce que la frontière change au droit à la protection',
          paragraphs:[
            'Lorsqu’une famille fuit des violences, les uns trouvent refuge dans une autre province, les autres dans un pays voisin. Les causes du départ peuvent être les mêmes. Franchir la frontière change les règles que chacun peut invoquer et les autorités auprès desquelles demander protection.',
            'En 1969, l’Organisation de l’unité africaine a élargi la définition du réfugié aux personnes contraintes de chercher refuge hors de leur pays, notamment à la suite d’événements troublant gravement l’ordre public. En 2009, la Convention de Kampala a précisé les obligations des États parties à l’égard des personnes déplacées dans leur propre pays.',
            `Au 8 juillet 2024, ${deposits('kampala')} des 54 pays étudiés avaient déposé auprès de l’Union africaine leur instrument de ratification ou d’adhésion à la Convention de Kampala. Reste à suivre le droit jusqu’à la personne déplacée. Quelle administration peut lui délivrer de nouveaux papiers ? Peut-elle inscrire ses enfants à l’école pendant cette démarche ? C’est à cette échelle que se mesure la portée d’un engagement continental.`
          ]
        },
        {
          id:'integration',title:'Entre l’engagement continental et le guichet',
          paragraphs:[
            `L’Agenda 2063 place la libre circulation au cœur de l’intégration. Le protocole de 2018 distingue l’entrée, la résidence et l’établissement. Au 8 août 2023, seuls ${deposits('free_movement')} des 54 pays avaient déposé leur instrument auprès de l’Union africaine. Des accords régionaux peuvent déjà ouvrir certains de ces droits.`,
            `Dans les ${n} pays couverts par Afrobarometer en 2024 et 2025, ${support} % des adultes en moyenne défendent la liberté de vivre et de travailler dans un autre pays de leur région. À une autre question, ${difficult} % jugent difficile de franchir les frontières pour travailler ou commercer. D’après le calcul du Hub, chacune de ces réponses est majoritaire dans ${both} pays. Ce rapprochement des résultats nationaux ne permet pas de savoir qui a donné les deux réponses.`,
            'Nous appelons « entre-deux national » cet espace de décision où l’État traduit un engagement africain en règles, en pièces à fournir et en voies de recours. Une administration peut faciliter l’exercice d’un droit, en restreindre l’accès ou le laisser sans effet. Les désaccords peuvent conduire à des ajustements ; ils peuvent aussi suspendre durablement un engagement. Pour le comprendre, il faut confronter le texte régional aux consignes reçues au guichet et au récit des personnes concernées.'
          ]
        },
        {
          id:'knowledge',title:'Qui décide de ce que l’Afrique mesure ?',
          paragraphs:[
            `D’après le programme conjoint sur la migration de travail, le nombre de migrants internationaux actifs en Afrique est passé de ${labour(2010)} millions en 2010 à ${labour(2022)} millions en 2022. Ce chiffre comprend les personnes en emploi et celles au chômage. Pour savoir si, au retour, une travailleuse pourra faire reconnaître ses années de cotisation, il faut aussi consulter les accords de sécurité sociale et les décisions des caisses.`,
            'Les instituts nationaux de statistique, les communautés économiques régionales et l’Observatoire africain des migrations ont ici un rôle décisif. Les associations de migrants, les collectivités et les équipes de recherche peuvent faire apparaître ce qui échappe aux formulaires, y compris les projets de départ abandonnés faute de moyens.',
            'Notre ambition panafricaine est de réunir ces savoirs en accès libre. Une association doit pouvoir contester un chiffre et remonter à sa source. Une collectivité doit pouvoir comparer son expérience avec celle d’un territoire voisin. Et une question née sur le terrain doit pouvoir orienter la prochaine enquête, puis revenir dans le débat public africain.'
          ]
        }
      ]
    },
    en:{
      label:'Opening note',
      title:'Mobility at the heart of Africa’s shared future',
      lead:'African mobilities are central to the life of societies, economies and institutions across the continent. African Mobility Hub helps public decision-makers, researchers, students, journalists and citizens start from available knowledge, lived realities and the legal frameworks that shape mobility.',
      orientation:[
        'African data exist. National statistical offices produce censuses, surveys and registers: Morocco’s 2024 census documents moves between municipalities; Ghana’s 2021 census informed an analysis of migration motives, employment and living conditions. Gaps in coverage, funding and harmonisation are real, but estimation is a worldwide practice. In the UN’s 2024 migrant stock edition, 60 of 233 countries and areas received full reassessment; estimates for the remainder extrapolate the 2020 edition.',
        'Migration situations arise from different histories, political relations, family and economic networks, and environmental conditions. Most international migrants originating in the 54 countries studied live in another of those countries. This finding invites a renewed focus on intra-African mobility without diminishing the dangers along journeys or intercontinental mobility. The language of “invasion” supplies no measurable quantity: distinguish resident stocks, departures, crossings and requests for protection.',
        'African institutions contribute to defining categories, norms and public policy arrangements, from the 1969 OAU Convention to the Kampala Convention and the Migration Policy Framework for Africa. Their reach depends on resources, choices and national practices. The Hub brings figures, legal texts and lived realities together to inform context-sensitive responses on rights, skills recognition, protection, environmental adaptation and data collection.'
      ],
      chapters:[
        {
          id:'geography',title:'Where does African integration take shape?',
          paragraphs:[
            'A family may live on both sides of a border, grow crops in one country and sell them in another. Ties between towns and villages, seasonal grazing routes and diaspora networks connect places in ways that a map of national boundaries can barely convey.',
            `In ${year}, ${within} million of the ${total} million international migrants from the 54 countries studied lived in another of those countries, a share of ${pct}%. In 2015, the corresponding figures were ${before} million and ${priorPct}%. A modest shift in the share over nine years accompanied a rise of several million in the number of people.`,
            'The Hub calculates these shares from United Nations estimates by origin and residence. A trader returning home every evening may cross a border hundreds of times without appearing in this count. Her freedom to travel matters as much to regional integration as her ability to settle abroad.'
          ]
        },
        {
          id:'rights',title:'How a border changes access to protection',
          paragraphs:[
            'When a family flees violence, some members may reach safety in another province while others seek refuge in a neighbouring country. They may have left for the same reasons. Crossing the border changes which rules they can invoke and where they can turn for protection.',
            'In 1969, the Organisation of African Unity broadened the refugee definition to include people compelled to seek refuge abroad by events seriously disturbing public order, among other circumstances. In 2009, the Kampala Convention set out the duties of states parties towards people displaced within their own country.',
            `By 8 July 2024, the African Union had recorded deposits for the Kampala Convention from ${deposits('kampala')} of the 54 countries studied. What does that commitment mean to a displaced parent? Which office can replace lost identity papers? Can children enrol in school while the application is pending? These questions bring the reach of continental commitments into focus.`
          ]
        },
        {
          id:'integration',title:'From continental commitments to everyday decisions',
          paragraphs:[
            `Agenda 2063 places free movement at the heart of integration. The 2018 protocol distinguishes entry, residence and establishment. As of 8 August 2023, only ${deposits('free_movement')} of the 54 countries had deposited their instruments with the African Union. Regional agreements may already confer some of these rights.`,
            `Across the ${n} countries surveyed by Afrobarometer in 2024 and 2025, an average of ${support}% of adults favoured the freedom to live and work elsewhere in their region. Asked separately, ${difficult}% described crossing borders for work or trade as difficult. The Hub counted ${both} countries where each view commanded a majority. National percentages cannot tell us which individuals gave both answers.`,
            'We use the term “national in-between” for the space in which states translate African commitments into rules, paperwork and avenues of appeal. Authorities can make a right easier to exercise, restrict access or leave it ineffective. Disagreements can lead to adjustments; they can also suspend a commitment for a long time. Understanding which occurs means reading regional agreements alongside the instructions officials receive and the accounts of those who deal with them.'
          ]
        },
        {
          id:'knowledge',title:'Who decides what Africa measures?',
          paragraphs:[
            `The Joint Labour Migration Programme estimates that the number of international migrants in Africa’s labour force rose from ${labour(2010)} million in 2010 to ${labour(2022)} million in 2022. This includes employed and unemployed people. Whether a returning worker can claim credit for years of pension contributions requires a different investigation into social security agreements and the decisions of pension funds.`,
            'National statistical offices, regional economic communities and the African Migration Observatory have a central role to play. Migrant associations, local authorities and researchers can bring experiences that forms often miss into view, including plans to leave that people abandoned for lack of means.',
            'Our pan-African ambition is to make this knowledge freely available. An association should be able to challenge a figure and trace it to its source. A local authority should be able to compare its experience with a neighbouring community’s. A question raised in the field should help shape the next survey and return to African public debate.'
          ]
        }
      ]
    }
  };
  const sources={
    geography:refs('stock'),rights:refs('refugees','kampala','status'),
    integration:refs('survey','protocol','movement','agenda'),knowledge:refs('jlmp','observatory')
  };
  const note=texts[lang];
  return {...note,orientationRefs:refs('stockMethod','hcp','ghana','mpfa'),chapters:note.chapters.map(c=>({...c,refs:sources[c.id]}))};
}
