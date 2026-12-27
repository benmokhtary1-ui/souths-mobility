import {PAIRED_LAYERS,pairedValue} from './pairedIndicators.js';
import {remittance2024,REMITTANCE_SOURCE} from './remittanceOverview.js';
import {voices,voicesURL,diagnostic} from './africanEvidence.js';
import {visaSource} from './visa2026.js';
import {UNHCR_SOURCE} from '../unhcrData.js';
import {SOURCE_MONDE} from './mondeData.js';
import {scopeCountries} from './atlasScope.js';

const worldBank=REMITTANCE_SOURCE.url;
export const measures={
  support:['Soutien à la libre circulation · %','Support for free movement · %',c=>voices[c.iso2]?.support,voicesURL,'2024–25'],
  easy:['Passage jugé facile · %','Crossing seen as easy · %',c=>voices[c.iso2]?.easy,voicesURL,'2024–25'],
  lot:['Ont beaucoup envisagé d’émigrer · %','Thought a lot about emigrating · %',c=>voices[c.iso2]?.lot,voicesURL,'2024–25'],
  share:['Migrants · % population','Migrants · % population',c=>parseFloat(c.evolution),SOURCE_MONDE.url,2024],
  stock:['Migrants · personnes','Migrants · people',c=>c.stock==null || c.stock===''?null:Number(c.stock),SOURCE_MONDE.url,2024],
  women:['Femmes · % des migrants','Women · % of migrants',c=>parseFloat(c.female),SOURCE_MONDE.url,2024],
  visa:['Ouverture des visas · /100','Visa openness · /100',c=>c.avoi,visaSource,2026],
  cash:['Transferts reçus · % PIB','Remittances · % GDP',c=>remittance2024(c),worldBank,2024],
  refuge:['Réfugiés accueillis · personnes','Hosted refugees · people',c=>c.refugees_hosted,UNHCR_SOURCE.url,2024],
  cashUsd:['Transferts reçus · millions USD','Remittances received · million USD',c=>pairedValue(c,'remittances_usd_m'),PAIRED_LAYERS['argent-usd'].source[0].url,2024],
  womenCount:['Femmes migrantes · personnes','Migrant women · people',c=>pairedValue(c,'female_count'),SOURCE_MONDE.url,2024],
  refugeRate:['Réfugiés · pour 100 000 habitants','Refugees · per 100,000 residents',c=>pairedValue(c,'refugees_per100k'),UNHCR_SOURCE.url,2024],
  conflict:['PDI · conflits · personnes','IDPs · conflict · people',c=>pairedValue(c,'idp_conflict'),PAIRED_LAYERS.deplace.source[0].url,2025],
  conflictRate:['PDI · conflits · pour 100 000 habitants','IDPs · conflict · per 100,000 residents',c=>pairedValue(c,'idp_conflict_per100k'),PAIRED_LAYERS.deplace.source[0].url,2025],
  disaster:['PDI · catastrophes · personnes','IDPs · disasters · people',c=>pairedValue(c,'idp_disaster'),PAIRED_LAYERS.climat.source[0].url,2025],
  disasterRate:['PDI · catastrophes · pour 100 000 habitants','IDPs · disasters · per 100,000 residents',c=>pairedValue(c,'idp_disaster_per100k'),PAIRED_LAYERS.climat.source[0].url,2025]
};
export const pairs=[
  ['support','easy','Le graphique retient les réponses « facile » et « très facile ». Le volet consacré à l’enquête présente les réponses « difficile » et « très difficile ». Les autres réponses et les arrondis peuvent laisser un écart avec 100 %. Les résultats nationaux ne disent pas qui a donné les deux réponses.','The plot uses “easy” and “very easy”. The survey panel reports “difficult” and “very difficult”. Other responses and rounding can leave a gap from 100%. National results cannot tell us which individuals gave both answers.'],
  ['support','visa','Les habitants parlent de leur région. L’indice mesure les formalités imposées aux ressortissants de 53 autres pays africains. Les populations, le sens du passage et les dates diffèrent.','Residents discuss their region. The index measures entry rules for 53 other African nationalities. Direction, populations and dates differ.'],
  ['stock','refuge','Les deux effectifs dépendent de la taille des pays. Une personne réfugiée peut aussi figurer dans le stock migratoire. Ne pas additionner ces colonnes.','Both counts depend on country size. Refugees may already be included in migrant stocks. Do not add the columns.'],
  ['share','refuge','Le passage à une part de population sur un seul axe modifie la comparaison. Les réfugiés restent en effectif brut. La comparaison « population migrante et accueil des réfugiés » présente également les deux mesures rapportées à la population.','Only one axis is population-adjusted. Refugees are still counted in persons. The population-adjusted migrant and refugee comparison uses both measures relative to population.'],
  ['lot','cash','Les envois peuvent provenir de personnes établies depuis longtemps. Le ratio dépend aussi du PIB, des circuits de transfert observés et du taux de change. Seules les données de 2024 sont retenues pour les transferts.','Long-established migrants may send funds. GDP, recorded channels and exchange rates also affect this ratio. Only 2024 remittances are used.'],
  ['women','share','Les deux parts ont des dénominateurs différents. La composition des résidents ne renseigne pas à elle seule sur la liberté de partir, le travail domestique ou les conditions d’emploi.','These shares have different denominators. Resident composition alone cannot establish freedom to move, domestic work or employment conditions.'],
  ['visa','share','Un indice de 2026 ne permet pas de reconstituer les règles en vigueur lors des installations antérieures à 2024. Il faudrait suivre les changements de règles et les entrées ultérieures par nationalité.','A 2026 score cannot establish which rules applied when people settled before 2024. Follow policy changes and subsequent entries by nationality.'],
  ["cash", "cashUsd", "Le montant en dollars courants et la part du PIB décrivent respectivement le volume reçu et son poids dans l’économie.", "Current-dollar amounts describe volume; GDP shares describe economic weight."],
  ["stock", "share", "Le stock dépend aussi de la taille du pays ; la part rapporte cet effectif à la population résidente de mi-2024.", "Stock counts also depend on country size; the share divides the count by mid-2024 resident population."],
  ["women", "womenCount", "Une part féminine élevée peut correspondre à un petit stock migratoire. Le dénominateur est le stock total des migrants.", "A high female share may occur in a small migrant stock. The denominator is the total migrant stock."],
  ["refuge", "refugeRate", "Les deux axes partagent un numérateur ; la corrélation est descriptive et ne démontre pas un mécanisme causal. Population UN DESA à mi-2024.", "Both axes share a numerator; correlation is descriptive, not causal. UN DESA mid-2024 population."],
  ["conflict", "conflictRate", "Le stock de fin 2025 est rapporté à la population WDI de mi-2025. Le ratio ne mesure pas un risque individuel.", "End-2025 stock is divided by WDI mid-2025 population. The ratio is not an individual risk measure."],
  ["disaster", "disasterRate", "Le stock de fin 2025 est rapporté à la population WDI de mi-2025. Toutes les catastrophes, y compris géophysiques, sont retenues.", "End-2025 stock is divided by WDI mid-2025 population. All disasters, including geophysical hazards, are included."],
  ["share","refugeRate","Les deux mesures utilisent la même population résidente UN DESA à mi-2024. Les réfugiés accueillis fin 2024 peuvent également figurer dans le stock migratoire ; les mesures se recoupent. L’une s’exprime en pourcentage, l’autre pour 100 000 habitants.","Both measures use the same UN DESA mid-2024 resident population. Refugees hosted at end-2024 may also be counted in migrant stocks; the measures overlap. One is expressed as a percentage, the other per 100,000 residents."]
];

export const comparisonSources=Object.fromEntries(Object.entries({cashUsd:'argent-usd',womenCount:'femmes-effectif',refugeRate:'refugies-taux',conflict:'deplace',conflictRate:'deplace-taux',disaster:'climat',disasterRate:'climat-taux'}).map(([k,layer])=>[k,PAIRED_LAYERS[layer].source]));
export const questions={
  'support-easy':['Soutien à la libre circulation et facilité perçue de franchissement des frontières','Support for free movement and perceived ease of crossing borders'],
  'support-visa':['Soutien à la libre circulation et ouverture des visas','Support for free movement and visa openness'],
  'stock-refuge':['Stocks de migrants internationaux et effectifs de réfugiés accueillis','International migrant stocks and hosted refugee populations'],
  'share-refuge':['Part des migrants dans la population et effectifs de réfugiés accueillis','Population share of migrants and hosted refugee populations'],
  'lot-cash':['Intentions d’émigration et poids des transferts dans le PIB','Emigration intentions and remittances as a share of GDP'],
  'women-share':['Part des femmes dans les stocks migratoires et part des migrants dans la population','Share of women in migrant stocks and share of migrants in the population'],
  'visa-share':['Ouverture des visas en 2026 et part des migrants dans la population en 2024','Visa openness in 2026 and migrant share of population in 2024'],
  'cash-cashUsd':['Transferts reçus : montant et poids dans le PIB','Remittances: amount and share of GDP'],
  'stock-share':['Migrants résidents : effectif et part de la population','Resident migrants: count and population share'],
  'women-womenCount':['Femmes migrantes : proportion et effectif','Migrant women: share and count'],
  'refuge-refugeRate':['Réfugiés accueillis : effectif et présence relative','Hosted refugees: count and relative presence'],
  'conflict-conflictRate':['Déplacement interne lié aux conflits : effectif et taux','Conflict displacement: count and rate'],
  'disaster-disasterRate':['Déplacement interne lié aux catastrophes : effectif et taux','Disaster displacement: count and rate'],
  'share-refugeRate':['Population migrante et accueil des réfugiés : mesures rapportées à la population','Migrant population and hosted refugees: population-adjusted measures']
};
export const producers={
  support:'Afrobarometer · Fig. 7',easy:'Afrobarometer · Fig. 8',lot:'Afrobarometer · Fig. 9',
  stock:'UN DESA',share:'UN DESA',women:'UN DESA',visa:'AfDB / AUC · AVOI',
  cash:'World Bank · BX.TRF.PWKR.DT.GD.ZS',refuge:'UNHCR · Refugee Data Finder',
  ...Object.fromEntries(Object.entries({"cashUsd": "argent-usd", "womenCount": "femmes-effectif", "refugeRate": "refugies-taux", "conflict": "deplace", "conflictRate": "deplace-taux", "disaster": "climat", "disasterRate": "climat-taux"}).map(([k,layer])=>[k,PAIRED_LAYERS[layer].source.map(s=>s.label).join(" / ")]))
};

// The example describes exactly one observation. The ranking refers to all complete pairs.
function reading(x,y,lang,hit,valid,rho,range){
  const L=(fr,en)=>lang==='en'?en:fr;
  const question=questions[x+'-'+y][lang==='en'?1:0];
  if(!hit)return {question,example:'',interpretation:''};
  const fmt=n=>n.toLocaleString(lang,{maximumFractionDigits:3});
  const value=(k,v)=>fmt(v)+(k==='visa'?' / 100':['support','easy','lot','share','women','cash'].includes(k)?L(' %','%'):'');
  const a=value(x,hit.x),b=value(y,hit.y);
  const phrases={
    support:v=>L(v+' des adultes interrogés soutiennent la libre circulation dans leur région',v+' of surveyed adults favour free movement in their region'),
    easy:v=>L(v+' jugent facile de passer la frontière pour travailler ou commercer',v+' describe crossing for work or trade as easy'),
    visa:v=>L('le score d’ouverture aux autres nationalités africaines est de '+v+' en 2026','the 2026 openness score for other African nationalities is '+v),
    share:v=>L('selon UN DESA, les migrants internationaux représentent '+v+' de la population à mi-2024','UN DESA estimates international migrants at '+v+' of the population at mid-2024'),
    stock:v=>L('UN DESA estime le stock à '+v+' migrants internationaux à mi-2024','UN DESA estimates a stock of '+v+' international migrants at mid-2024'),
    refuge:v=>L('le HCR y recense '+v+' réfugiés fin 2024','UNHCR records '+v+' refugees there at the end of 2024'),
    lot:v=>L(v+' des adultes interrogés ont beaucoup envisagé d’émigrer',v+' of surveyed adults have thought a lot about emigrating'),
    cash:v=>L('les transferts reçus représentent '+v+' du PIB en 2024','remittances received account for '+v+' of GDP in 2024'),
    women:v=>L('selon UN DESA, les femmes représentent '+v+' du stock de migrants internationaux à mi-2024','UN DESA estimates women at '+v+' of the international migrant stock at mid-2024'),
    cashUsd:v=>L('le montant reçu est de '+v+' millions USD courants','the amount received is '+v+' million current USD'),
    womenCount:v=>L('l’effectif féminin est de '+v+' personnes','the female stock is '+v+' people'),
    refugeRate:v=>L('le taux est de '+v+' réfugiés pour 100 000 habitants','the rate is '+v+' hosted refugees per 100,000 residents'),
    conflict:v=>L('le stock fin 2025 est de '+v+' déplacés internes liés aux conflits','the end-2025 conflict IDP stock is '+v),
    conflictRate:v=>L('soit '+v+' pour 100 000 habitants','or '+v+' per 100,000 residents'),
    disaster:v=>L('le stock fin 2025 est de '+v+' déplacés internes liés aux catastrophes','the end-2025 disaster IDP stock is '+v),
    disasterRate:v=>L('soit '+v+' pour 100 000 habitants','or '+v+' per 100,000 residents')
  };
  const describe=(k,v)=>phrases[k]?phrases[k](v):measures[k][lang==='en'?1:0]+' : '+v;
  const example=hit.name+' : '+describe(x,a)+(['conflictRate','disasterRate'].includes(y)?', ':L(' ; ','; '))+describe(y,b)+'.'+(y==='easy'
    ? L(' Dans ce même pays, '+voices[hit.iso].difficult+' % jugent le passage difficile.',
        ' In the same country, '+voices[hit.iso].difficult+'% describe crossing as difficult.')
    : '');
  const unstable=range && range[0]<0 && range[1]>0;
  const interpretation=valid.length<8
    ? L('Moins de huit pays ont les deux valeurs. Le Hub affiche les observations et suspend le calcul de corrélation.','Fewer than eight countries have both values. The Hub shows the observations and withholds the correlation.')
    : rho==null ? L('Une série est constante. Impossible de classer les pays sur les deux axes.','One series is constant, so the countries cannot be ranked on both axes.')
    : unstable ? L('Le sens de la relation change lorsqu’on retire certains pays. La conclusion dépend donc de la composition du groupe.','Removing individual countries can reverse the direction of the association. The conclusion depends on which countries are included.')
    : Math.abs(rho)<0.1 ? L('Les deux classements se ressemblent peu. Connaître le rang d’un pays sur le premier axe donne peu d’indications sur son rang sur le second.','The two rankings show little correspondence. A country’s rank on the first axis tells us little about its rank on the second.')
    : L('Sur les '+valid.length+' pays comparables, les rangs ont tendance à évoluer '+(rho>0?'dans le même sens':'en sens inverse')+'.','Across the '+valid.length+' comparable countries, the rankings tend to move '+(rho>0?'together':'in opposite directions')+'.');
  const shared=matchedMeasurePairs.has(x+'-'+y)
    ? L(' Le même total entre dans les deux calculs. Un écart de rang renseigne sur le poids du dénominateur.','Both measures use the same underlying total. A change in rank reflects the size of the denominator.')
    : '';
  return {question,example,interpretation:interpretation+shared};
}

export const atlasComparisonKey={
  accueil:'stock-share',effectif:'stock-share',femmes:'women-womenCount','femmes-effectif':'women-womenCount',argent:'cash-cashUsd','argent-usd':'cash-cashUsd',
  refugies:'refuge-refugeRate','refugies-taux':'refuge-refugeRate',deplace:'conflict-conflictRate','deplace-taux':'conflict-conflictRate',climat:'disaster-disasterRate','climat-taux':'disaster-disasterRate'
};
export function atlasComparisonPath(lang,layer,region,iso){
  const key=atlasComparisonKey[layer];
  if(!key)return null;
  const params=new URLSearchParams({comparaison:key,zone:region||'all',...(iso?{pays:iso}:{})});
  return '/'+lang+'/'+(lang==='en'?'data':'donnees')+'?'+params+'#comparateur';
}
export const matchedMeasurePairs=new Set(['cash-cashUsd','stock-share','women-womenCount','refuge-refugeRate','conflict-conflictRate','disaster-disasterRate']);
export const measureUnit=(key,lang)=>key==='cashUsd'?'M USD':key==='visa'?'/ 100':key.endsWith('Rate')?(lang==='en'?'per 100,000':'/ 100 000'):['support','easy','lot','share','women','cash'].includes(key)?'%':'';
export function comparisonRanks(rows){
  const rank=(row,key)=>1+rows.filter(r=>r[key]>row[key]).length+(rows.filter(r=>r[key]===row[key]).length-1)/2;
  return Object.fromEntries(rows.map(r=>[r.iso,{x:rank(r,'x'),y:rank(r,'y')}]));
}
export function pairedRanksFor(countries,layer){
  const a=PAIRED_LAYERS[layer],b=a&&PAIRED_LAYERS[a.comp];
  if(!b)return {count:0,ranks:{}};
  const rows=countries.map(c=>({iso:c.iso2,x:pairedValue(c,a.key),y:pairedValue(c,b.key)}))
    .filter(r=>Number.isFinite(r.x)&&Number.isFinite(r.y));
  return {count:rows.length,ranks:comparisonRanks(rows)};
}
// Three clean ticks on a scale starting at zero. The bounds are shared with the PDF.
export function axisExtent(values){
  const max=Math.max(0,...values);
  if(!Number.isFinite(max)||max===0)return 1;
  const step=10**Math.floor(Math.log10(max));
  return [1,2,2.5,3,4,5,6,8,10].map(n=>n*step).find(n=>n>=max)||10*step;
}

// One sample and one missing-data rule for the plot, the PDF and the CSV.
// Recompute ranks and leave-one-out tests only when the sample changes.
export function prepareComparison(pair,region,lang){
  const [x,y,fr,en]=pairs[pair];
  const label=k=>measures[k][lang==='en'?1:0]+' · '+measures[k][4];
  const number=v=>Number.isFinite(v)?v:null;
  const rows=scopeCountries(region).map(c=>({
    iso:c.iso2,name:c.name[lang]||c.name.fr,x:number(measures[x][2](c)),y:number(measures[y][2](c))
  }));
  const stats=diagnostic(rows);
  const {valid}=stats;
  const rho=valid.length>=8?stats.rho:null;
  const tests=valid.length>=9?stats.tests:[];
  const range=valid.length>=9?stats.range:null;
  const matched=matchedMeasurePairs.has(x+'-'+y);
  const ranks=comparisonRanks(valid);
  const mostDifferent=matched?[...valid].sort((a,b)=>Math.abs(ranks[b.iso].x-ranks[b.iso].y)-Math.abs(ranks[a.iso].x-ranks[a.iso].y)||a.iso.localeCompare(b.iso))[0]:null;
  const fallback=(x==='cash'&&y==='cashUsd'?valid.find(r=>r.iso==='gm'):null)||mostDifferent||valid[0];
  const extents={x:axisExtent(valid.map(r=>r.x)),y:axisExtent(valid.map(r=>r.y))};
  const leading=key=>{
    const max=Math.max(...valid.map(v=>v[key]));
    return valid.filter(r=>r[key]===max);
  };
  const leaders=matched&&valid.length?{x:leading('x'),y:leading('y')}:null;
  return spot=>{
    const selected=valid.find(r=>r.iso===spot);
    const hit=selected||fallback;
    const unavailable=spot&&!selected?rows.find(r=>r.iso===spot):null;
    const params=new URLSearchParams({comparaison:x+'-'+y,zone:region,...((unavailable||hit)?{pays:(unavailable||hit).iso}:{})});
    const path='/'+lang+'/'+(lang==='en'?'data':'donnees')+'?'+params+'#comparateur';
    return {...reading(x,y,lang,hit,valid,rho,range),x,y,fr,en,label,rows,valid,hit,path,
      ranks,matched,extents,leaders,rho,tests,range,unavailable};
  };
}

export function comparison(pair,region,lang,spot){
  return prepareComparison(pair,region,lang)(spot);
}
