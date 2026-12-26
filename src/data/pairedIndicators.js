import {NATIONAL_PAIRS,USD_RELEASE,POP_RELEASE,WESTERN_SAHARA_STOCK_2024} from './nationalPairsData.js';
import {remittance2024,REMITTANCE_SOURCE} from './remittanceOverview.js';
import {SOURCE_MONDE} from './mondeData.js';
import {UNHCR_SOURCE} from '../unhcrData.js';
export {NATIONAL_PAIRS,USD_RELEASE,POP_RELEASE,WESTERN_SAHARA_STOCK_2024};
export const USD_SOURCE={label:'World Bank · BX.TRF.PWKR.CD.DT · '+USD_RELEASE,url:'https://data.worldbank.org/indicator/BX.TRF.PWKR.CD.DT',asOf:USD_RELEASE};
export const POP_SOURCE={label:'World Bank · SP.POP.TOTL · '+POP_RELEASE,url:'https://data.worldbank.org/indicator/SP.POP.TOTL',asOf:POP_RELEASE};
export const IMS_SOURCE={label:'UN DESA · International Migrant Stock 2024 · Tables 1–4',url:SOURCE_MONDE.url};
export const IDMC_SOURCE={label:'IDMC · GRID 2026 · end 2025',url:'https://www.internal-displacement.org/global-report/grid2026/'};
export const HCR_SOURCE={label:'UNHCR · Refugee Data Finder · 2024',url:UNHCR_SOURCE.url};
export const SHARE_SOURCE={label:'World Bank · BX.TRF.PWKR.DT.GD.ZS · '+REMITTANCE_SOURCE.asOf,url:REMITTANCE_SOURCE.url};

export function usdAt(iso,year){return NATIONAL_PAIRS[iso]?.remittanceUSD[year]??null}
export function latestUsd(iso){
  const series=NATIONAL_PAIRS[iso]?.remittanceUSD||{};
  const years=Object.keys(series).map(Number);
  const year=years.length?Math.max(...years):null;
  return {remittances_usd:year===null?null:series[year],remittances_usd_year:year};
}
export function per100k(n,p){return Number.isFinite(n)&&Number.isFinite(p)&&p>0?n/p*100000:null}
const numeric=v=>v===null||v===undefined||v===''?null:Number.isFinite(Number(v))?Number(v):null;
export function pairedCountryFields(c){
  const data=NATIONAL_PAIRS[c.iso2];
  if(!data)return {};
  const usd=usdAt(c.iso2,2024);
  return {...latestUsd(c.iso2),remittances_usd_2024:usd,remittances_usd_m:usd===null?null:usd/1e6,
    female_count:data.femaleCount2024,population_2024:data.population2024,population_2025:data.population2025,
    refugees_per100k:per100k(c.refugees_hosted,data.population2024),
    idp_conflict_per100k:per100k(c.idp_conflict,data.population2025),
    idp_disaster_per100k:per100k(c.idp_disaster,data.population2025)};
}
const pair=(key,comp,fr,en,unit,year,source,plainFr,plainEn,extra=false)=>({
  key,comp,label:{fr,en},unit,year,source,plain:{fr:plainFr,en:plainEn},extra
});
// Explicit named denominators. The same registry is used in the menu, the
// panel, rankings and PDF; no implicit conversions from rounded shares.
export const PAIRED_LAYERS={
 accueil:pair('evolution','effectif','Migrants résidents · % de la population · 2024','Resident migrants · % of population · 2024','%',2024,[IMS_SOURCE],'Part des migrants internationaux dans la population résidente à mi-2024. Le dénominateur est la population nationale de la table 2 du même rapport.','International migrants as a share of the mid-2024 resident population, using the national population in Table 2 of the same report.'),
 effectif:pair('stock','accueil','Migrants résidents · personnes · 2024','Resident migrants · people · 2024','',2024,[IMS_SOURCE],'Nombre de migrants internationaux résidant dans le pays à mi-2024. Un effectif élevé peut correspondre à une part faible de la population.','International migrant stock at mid-2024. A large count may represent a small share of the population.'),
 femmes:pair('female','femmes-effectif','Femmes parmi les migrants · % · 2024','Women among migrants · % · 2024','%',2024,[IMS_SOURCE],'Part des femmes dans le stock de migrants internationaux résidents, non dans la population totale.','Women as a share of the resident international migrant stock, not the total population.'),
 'femmes-effectif':pair('female_count','femmes','Femmes migrantes internationales · personnes · 2024','International migrant women · people · 2024','',2024,[IMS_SOURCE],'Effectif féminin publié dans la table 1 d’UN DESA à mi-2024 ; il n’est pas reconstitué à partir d’un pourcentage arrondi.','Female migrant stock published in UN DESA Table 1 at mid-2024; not reconstructed from rounded percentages.',true),
 argent:pair('remittances','argent-usd','Transferts reçus · % du PIB · 2024','Remittances received · % of GDP · 2024','%',2024,[SHARE_SOURCE],'Poids des transferts personnels reçus dans le PIB. Une part élevée peut correspondre à un montant relativement faible ; une baisse du PIB peut aussi faire augmenter la part.','Personal remittances as a share of GDP. A high share may correspond to a modest amount; a decline in GDP can also increase the share.'),
 'argent-usd':pair('remittances_usd_m','argent','Transferts reçus · millions USD · 2024','Remittances received · million USD · 2024','M USD',2024,[USD_SOURCE],'Transferts personnels reçus selon la balance des paiements, en dollars américains courants, exprimés en millions. La série inclut transferts personnels et rémunération des salariés. Le montant n’est pas un indicateur de dépendance économique ; il n’est pas corrigé de l’inflation.','Personal remittances under the balance-of-payments definition, expressed in millions of current US dollars, including personal transfers and compensation of employees. The amount is not a measure of economic dependence or inflation-adjusted purchasing power.',true),
 refugies:pair('refugees_hosted','refugies-taux','Réfugiés accueillis · personnes · fin 2024','Hosted refugees · people · end 2024','',2024,[HCR_SOURCE],'Effectifs de réfugiés sous mandat du HCR par pays d’asile. Les pays absents de la source ne sont pas assimilés à zéro.','UNHCR-mandate refugee counts by country of asylum. Countries absent from the source are not treated as zero.'),
 'refugies-taux':pair('refugees_per100k','refugies','Réfugiés accueillis · pour 100 000 habitants · 2024','Hosted refugees · per 100,000 residents · 2024','/100 000',2024,[HCR_SOURCE,IMS_SOURCE],'Effectif de réfugiés fin 2024 rapporté à la population à mi-2024 (UN DESA, table 2), multiplié par 100 000. Mesure descriptive de présence relative ; elle ne mesure ni la charge financière ni l’accès à la protection.','End-2024 hosted refugee count divided by the mid-2024 population (UN DESA Table 2), multiplied by 100,000. This is a descriptive relative-presence measure, not financial burden or access to protection.',true),
 deplace:pair('idp_conflict','deplace-taux','Déplacés internes · conflits · personnes · fin 2025','Internally displaced · conflict · people · end 2025','',2025,[IDMC_SOURCE],'Personnes encore déplacées dans leur propre pays à la fin de 2025 du fait de conflits ou violences, et non les nouveaux déplacements de l’année.','People still internally displaced at the end of 2025 due to conflict or violence, not new displacements during the year.'),
 'deplace-taux':pair('idp_conflict_per100k','deplace','Déplacés internes · conflits · pour 100 000 habitants · 2025','Internally displaced · conflict · per 100,000 residents · 2025','/100 000',2025,[IDMC_SOURCE,POP_SOURCE],'Stock de déplacés internes pour conflit fin 2025 divisé par la population à mi-2025 (WDI SP.POP.TOTL), multiplié par 100 000. Ratio indicatif, non risque individuel ni mesure de nouveaux déplacements.','End-2025 conflict-related IDP stock divided by the mid-2025 population (WDI SP.POP.TOTL), multiplied by 100,000. Indicative ratio, not individual risk or new displacements.',true),
 climat:pair('idp_disaster','climat-taux','Déplacés internes · catastrophes · personnes · fin 2025','Internally displaced · disasters · people · end 2025','',2025,[IDMC_SOURCE],'Personnes encore déplacées à l’intérieur de leur pays fin 2025 à la suite de catastrophes, y compris géophysiques.','People still internally displaced at end 2025 by disasters, including geophysical hazards.'),
 'climat-taux':pair('idp_disaster_per100k','climat','Déplacés internes · catastrophes · pour 100 000 habitants · 2025','Internally displaced · disasters · per 100,000 residents · 2025','/100 000',2025,[IDMC_SOURCE,POP_SOURCE],'Stock de déplacés internes par catastrophe fin 2025 divisé par la population à mi-2025 (WDI SP.POP.TOTL), multiplié par 100 000. Ratio descriptif, non risque individuel et non mesure attribuable au seul changement climatique.','End-2025 disaster-related IDP stock divided by mid-2025 population (WDI SP.POP.TOTL), multiplied by 100,000. A descriptive ratio, not individual risk or a measure attributable solely to climate change.',true),
};
export function pairedValue(c,key){return key==='remittances'?remittance2024(c):numeric(c[key])}
export function pairByKey(key){const entry=Object.entries(PAIRED_LAYERS).find(([,v])=>v.key===key);return entry?{layer:entry[0],...entry[1],compInfo:PAIRED_LAYERS[entry[1].comp]}:null}
export function pairedLeader(countries,layer){
 const m=PAIRED_LAYERS[layer],o=m&&PAIRED_LAYERS[m.comp];if(!o)return null;
 const rows=countries.map(c=>({country:c,a:pairedValue(c,m.key),b:pairedValue(c,o.key)})).filter(r=>r.a!==null&&r.b!==null);
 if(!rows.length)return null;
 const a=[...rows].sort((x,y)=>y.a-x.a),b=[...rows].sort((x,y)=>y.b-x.b);
 return {n:rows.length,active:a[0],other:b[0],activeTies:a.filter(r=>r.a===a[0].a).length,otherTies:b.filter(r=>r.b===b[0].b).length};
}
