// Analyses éditoriales : observations comparées, littérature et implications
// pour la décision publique. Les résultats numériques viennent des mêmes
// séries que les cartes et les fiches ; les références sont communes au PDF.
import {scopeCountries} from './atlasScope.js';
import {labourSeries,labourURL} from './africanEvidence.js';
import {IMS_SOURCE,HCR_SOURCE,IDMC_SOURCE,POP_SOURCE} from './pairedIndicators.js';

const countries=scopeCountries('all');
const country=iso=>countries.find(c=>c.iso2===iso);
const ref=(label,url)=>({label,url});
const refs={
  flahaux:ref('Flahaux & de Haas (2016) · African migration: trends, patterns, drivers','https://link.springer.com/article/10.1186/s40878-015-0015-6'),
  adepoju:ref('Adepoju (2002) · Fostering Free Movement of Persons in West Africa','https://doi.org/10.1111/1468-2435.00188'),
  uganda:ref('UBOS, OPM & World Bank (2019) · Uganda Refugee and Host Communities 2018 Household Survey','https://documents.worldbank.org/en/publication/documents-reports/documentdetail/571081569598919068/informing-the-refugee-policy-response-in-uganda-results-from-the-uganda-refugee-and-host-communities-2018-household-survey'),
  jlmp:ref('AU · Labour Migration Statistics in Africa · 4th edition, fig. 3.6 & social protection',labourURL),
  ecowas:ref('AU · ECOWAS Labour Migration Strategy validation · 15 May 2025','https://www.au.int/en/pressreleases/20250515/ecowas-validates-labour-migration-strategy-strengthen-regional-mobility'),
  ipcc:ref('IPCC (2022) · AR6 WGII · Chapter 9, Box 9.8','https://www.ipcc.ch/report/ar6/wg2/chapter/chapter-9/'),
  igad:ref('IGAD · Climate Adaptation Strategy 2023–2030 · Human mobility and displacement, p. 16','https://igad.int/wp-content/uploads/2023/12/IGAD-Climate-Adaptation-Strategy-2023-2030-.pdf#page=18'),
  ifad:ref('IFAD (2026) · Sending Money Home · Africa, pp. 20–22','https://www.ifad.org/documents/48415603/51629918/SendingMoneyHome-2026_e.pdf/1573723c-230f-5d4f-3942-2fe8953f6790'),
};
export const mobilityAnalysisReferences=refs;

export function mobilityAnalysis(view,lang='fr'){
  const L=(fr,en)=>lang==='en'?en:fr;
  const num=(n,d=0)=>Number(n).toLocaleString(lang,{maximumFractionDigits:d});
  const pct=n=>num(n,1)+L(' %','%');
  const mill=n=>num(n/1e6,2)+L(Number(n)>=2e6?' millions':' million',' million');
  const ci=country('ci'),ga=country('ga'),ug=country('ug'),td=country('td'),et=country('et'),ss=country('ss');
  const first=labourSeries[0],last=labourSeries.at(-1);
  const growth=Math.round((last.total/first.total-1)*100);
  const sets={
    corridors:{
      lead:[
        L(`La géographie de l’immigration en Afrique déborde la lecture par les seuls pays de départ. À mi-2024, la Côte d’Ivoire comptait ${mill(ci.stock)} de migrants internationaux, soit ${pct(ci.evolution)} de sa population. Au Gabon, un effectif bien inférieur (${num(ga.stock)} personnes) représentait ${pct(ga.evolution)} des habitants. L’effectif renseigne sur l’échelle des services à organiser ; la proportion éclaire la place des mobilités dans la société d’accueil. Ces estimations couvrent toutes les origines.`,
          `The geography of immigration in Africa extends beyond a focus on countries of departure. In mid-2024, Côte d’Ivoire hosted ${mill(ci.stock)} international migrants, or ${pct(ci.evolution)} of its population. Gabon had a much smaller stock (${num(ga.stock)} people), yet migrants made up ${pct(ga.evolution)} of its population. Counts inform the scale of services to plan; proportions shed light on the place of mobility in receiving societies. These estimates include all origins.`),
        L('Les travaux d’Adepoju sur l’Afrique de l’Ouest (2002) documentent une intégration régionale ancienne, traversée par des contraintes politiques et administratives. Flahaux et de Haas (2016) rappellent que le développement, les transformations sociales et les politiques d’admission contribuent à modifier les destinations et les possibilités de partir. Une politique de mobilité doit donc tenir compte des marchés, des liens familiaux et des territoires frontaliers, autant que de la résidence permanente ; la matrice ci-dessous ne mesure pas ces circulations dans leur ensemble.',
          'Adepoju’s research on West Africa (2002) documents longstanding regional integration shaped by political and administrative constraints. Flahaux and de Haas (2016) show how development, social change and admission policies help reshape destinations and opportunities to move. Mobility policy must therefore consider markets, family connections and borderland economies alongside long-term residence; the matrix below does not capture all of these forms of circulation.')
      ],
      brief:L(`Côte d’Ivoire : ${mill(ci.stock)} de migrants résidents en 2024 (${pct(ci.evolution)} de la population) ; Gabon : ${num(ga.stock)} (${pct(ga.evolution)}). Les travaux d’Adepoju (2002) et de Flahaux et de Haas (2016) invitent à considérer les transformations sociales et les institutions régionales, au-delà des stocks de résidence.`,
        `Côte d’Ivoire: ${mill(ci.stock)} residents in the international migrant stock in 2024 (${pct(ci.evolution)} of the population); Gabon: ${num(ga.stock)} (${pct(ga.evolution)}). Adepoju (2002) and Flahaux and de Haas (2016) highlight social change and regional institutions beyond residence stocks.`),
      refs:[IMS_SOURCE,refs.adepoju,refs.flahaux]
    },
    travail:{
      lead:[
        L(`Dans la série révisée du JLMP, la population active migrante internationale en Afrique est passée de ${num(first.total,1)} à ${num(last.total,1)} millions entre ${first.year} et ${last.year}, soit une progression d’environ ${growth} %. Cette évolution renseigne sur la participation au marché du travail, sans isoler les personnes effectivement en emploi. Les ${num(last.female,1)} millions de femmes actives en ${last.year} justifient aussi d’examiner les secteurs d’activité, les rémunérations et l’accès à la protection sociale, au-delà d’un simple effectif.`,
          `In the revised JLMP series, Africa’s international migrant labour force grew from ${num(first.total,1)} to ${num(last.total,1)} million between ${first.year} and ${last.year}, an increase of around ${growth}%. This describes labour-force participation without isolating those actually employed. The ${num(last.female,1)} million women in the labour force in ${last.year} also warrant attention to sectors, wages and access to social protection rather than headcounts alone.`),
        L('La quatrième édition du rapport continental souligne les obstacles à la couverture sociale, notamment les conditions de séjour et d’emploi et la coordination des régimes nationaux. La stratégie de migration de travail de la CEDEAO, validée en mai 2025, fait aussi de la protection des travailleurs et de l’inclusion des femmes des priorités régionales. L’enjeu de l’intégration économique réside ainsi dans la mise en œuvre : reconnaissance des qualifications, accès au travail formel, recours en cas d’abus, et continuité des droits acquis lors du retour. Les ratifications et les stratégies ne suffisent pas à mesurer ces résultats.',
          'The fourth continental report highlights barriers to social protection, including residence and employment conditions and coordination of national schemes. ECOWAS’s labour migration strategy, validated in May 2025, likewise prioritises workers’ rights and women’s inclusion. Economic integration therefore depends on implementation: recognition of qualifications, access to formal employment, remedies for abuse and continuity of accrued rights after return. Ratifications and policy strategies alone cannot measure these outcomes.')
      ],
      brief:L(`Dans la série JLMP révisée, les actifs migrants augmentent d’environ ${growth} % entre 2010 et 2022. La couverture sociale dépend notamment des règles de séjour, des conditions d’emploi et de la coordination des régimes ; la stratégie CEDEAO validée en 2025 donne un cadre régional à ces enjeux.`,
        `In the revised JLMP series, the migrant labour force grew by around ${growth}% from 2010 to 2022. Social protection depends in part on residence, employment conditions and coordination of schemes; the ECOWAS strategy validated in 2025 provides a regional framework for these issues.`),
      refs:[refs.jlmp,refs.ecowas]
    },
    contraintes:{
      lead:[
        L(`En 2024, l’Ouganda accueillait ${mill(ug.refugees_hosted)} de réfugiés et le Tchad ${mill(td.refugees_hosted)}. Rapportés à la population à mi-2024, ces effectifs correspondent respectivement à environ ${num(ug.refugees_per100k)} et ${num(td.refugees_per100k)} réfugiés pour 100 000 habitants. Les deux mesures éclairent des enjeux différents : l’échelle de l’accueil et la présence relative. Ni l’une ni l’autre ne mesure directement les dépenses publiques ou la capacité d’accueil des territoires concernés.`,
          `In 2024, Uganda hosted ${mill(ug.refugees_hosted)} refugees and Chad ${mill(td.refugees_hosted)}. Relative to their mid-2024 populations, these correspond to around ${num(ug.refugees_per100k)} and ${num(td.refugees_per100k)} refugees per 100,000 residents, respectively. The measures illuminate different issues: the scale of reception and relative presence. Neither directly measures public expenditure or local reception capacity.`),
        L('L’enquête de 2018 conduite en Ouganda par l’institut national de statistique, le bureau du Premier ministre et la Banque mondiale, auprès de 2 200 ménages, illustre l’intérêt de documenter les conditions d’accueil. Malgré un cadre favorable à l’intégration, 48 % des réfugiés vivaient dans la pauvreté, contre 17 % de la population hôte étudiée. Ce résultat historique ne décrit pas la situation actuelle. Il montre pourquoi l’évaluation de la protection doit articuler droits reconnus, infrastructures locales, accès à l’emploi et conditions de vie des réfugiés comme des communautés d’accueil.',
          'The 2018 survey of 2,200 households in Uganda, conducted by the national statistics office, the Office of the Prime Minister and the World Bank, illustrates the value of documenting reception conditions. Despite a supportive integration framework, 48% of refugees lived in poverty compared with 17% of the host population studied. This historical result does not describe current conditions. It shows why protection assessment must relate legal rights to local infrastructure, employment and living conditions for refugees and host communities alike.')
      ],
      brief:L(`En 2024, l’Ouganda accueille davantage de réfugiés en nombre que le Tchad, mais le Tchad en compte davantage relativement à sa population. L’enquête ougandaise de 2018 (2 200 ménages) souligne que droits reconnus et conditions d’existence doivent être évalués conjointement.`,
        'In 2024, Uganda hosted more refugees in absolute terms than Chad, while Chad had more relative to its population. Uganda’s 2018 survey (2,200 households) shows why legal rights and living conditions should be assessed together.'),
      refs:[HCR_SOURCE,IMS_SOURCE,refs.uganda]
    },
    climat:{
      lead:[
        L(`L’Éthiopie comptait ${num(et.idp_disaster)} personnes encore déplacées par des catastrophes à la fin de 2025, contre ${num(ss.idp_disaster)} au Soudan du Sud. Le rapport à la population nationale inverse cependant la comparaison : environ ${num(et.idp_disaster_per100k)} pour 100 000 habitants en Éthiopie et ${num(ss.idp_disaster_per100k)} au Soudan du Sud. Il s’agit d’un stock de déplacés internes, non du nombre de départs en 2025, d’une probabilité individuelle ou d’une mesure d’attribution au changement climatique.`,
          `Ethiopia had ${num(et.idp_disaster)} people still internally displaced by disasters at the end of 2025, compared with ${num(ss.idp_disaster)} in South Sudan. Relative to national populations, the comparison reverses: around ${num(et.idp_disaster_per100k)} per 100,000 residents in Ethiopia and ${num(ss.idp_disaster_per100k)} in South Sudan. This is a stock of internally displaced people, not the number of departures in 2025, an individual probability or a measure of attribution to climate change.`),
        L('Le GIEC (2022) souligne que les effets des aléas sur les mobilités dépendent aussi des ressources, des moyens de subsistance et des institutions. Parfois la migration contribue à l’adaptation ; parfois le manque de ressources enferme les ménages dans la vulnérabilité. Dans la Corne de l’Afrique, la stratégie d’adaptation de l’IGAD (2023–2030) relie à cet égard prévention, mobilité et coopération transfrontalière. Elle invite à préparer également les territoires d’accueil : alertes précoces, accès à l’eau et aux services, et possibilités de déplacement sûr. L’adoption d’un cadre appelle une évaluation distincte de son application.',
          'The IPCC (2022) emphasises that the effects of hazards on mobility also depend on resources, livelihoods and institutions. Migration can support adaptation; a lack of resources can also leave households trapped in vulnerability. In the Horn of Africa, IGAD’s adaptation strategy (2023–2030) links prevention, mobility and cross-border cooperation. It also calls for preparedness in potential receiving areas: early warning, access to water and services, and safe options to move. Adoption of a framework calls for separate assessment of implementation.')
      ],
      brief:L(`En fin 2025, l’Éthiopie compte plus de déplacés internes par catastrophe que le Soudan du Sud, mais ce dernier en compte davantage rapportés à sa population. La stratégie d’adaptation de l’IGAD (2023–2030) relie prévention, mobilité sûre et préparation des zones d’accueil.`,
        'At end-2025, Ethiopia had more disaster-displaced people than South Sudan, but South Sudan had more relative to its population. IGAD’s adaptation strategy (2023–2030) links prevention, safe mobility and preparedness in receiving areas.'),
      refs:[IDMC_SOURCE,POP_SOURCE,refs.ipcc,refs.igad]
    },
    remittances:{
      lead:[L('Le rôle de ces ressources dépend aussi des conditions dans lesquelles elles circulent. Le rapport Sending Money Home 2026 du FIDA estime qu’au troisième trimestre 2025, envoyer 200 USD vers l’Afrique via des prestataires non bancaires coûtait en moyenne 7,2 % du montant : 4,9 % vers l’Afrique de l’Ouest et 10,4 % vers l’Afrique australe. Ces écarts invitent à examiner la concurrence, les taux de change, les réseaux de paiement et leur interopérabilité, y compris entre pays africains. Les transferts soutiennent les dépenses familiales, l’éducation, la santé et la résistance aux chocs ; ils restent des ressources privées dont la disponibilité dépend aussi des conditions de travail des migrants. Ils ne peuvent se substituer aux responsabilités publiques en matière de développement et de protection sociale.',
        'The role of these resources also depends on the conditions under which they circulate. IFAD’s Sending Money Home 2026 estimates that in the third quarter of 2025, sending USD 200 to Africa through non-bank providers cost an average 7.2% of the amount: 4.9% to Western Africa and 10.4% to Southern Africa. These differences invite examination of competition, exchange rates, payment networks and interoperability, including between African countries. Remittances help cover household expenses, education, healthcare and shocks; they remain private resources whose availability also depends on migrants’ working conditions. They cannot replace public responsibilities for development and social protection.')],
      brief:L('Au T3 2025, le FIDA estime le coût moyen d’un envoi de 200 USD par prestataire non bancaire à 4,9 % vers l’Afrique de l’Ouest, contre 10,4 % vers l’Afrique australe. Ces écarts éclairent les enjeux d’interopérabilité et d’accès aux services financiers ; les transferts privés ne remplacent pas la protection sociale.',
        'In Q3 2025, IFAD estimates the average cost of sending USD 200 through non-bank providers at 4.9% to Western Africa versus 10.4% to Southern Africa. This highlights payment interoperability and financial access; private transfers cannot replace social protection.'),
      refs:[refs.ifad]
    }
  };
  return sets[view]||sets.corridors;
}
