import {PAIRED_LAYERS,pairedValue} from './pairedIndicators.js';
import {remittanceAt,REMITTANCE_SOURCE} from './remittances.js';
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
  cash:['Transferts reçus · % PIB','Remittances · % GDP',c=>remittanceAt(c,2024),worldBank,2024],
  refuge:['Réfugiés accueillis · personnes','Hosted refugees · people',c=>c.refugees_hosted,UNHCR_SOURCE.url,2024],
  ...Object.fromEntries(Object.entries({"cashUsd": "argent-usd", "womenCount": "femmes-effectif", "refugeRate": "refugies-taux", "conflict": "deplace", "conflictRate": "deplace-taux", "disaster": "climat", "disasterRate": "climat-taux"}).map(([k,layer])=>{const m=PAIRED_LAYERS[layer];return [k,[m.label.fr,m.label.en,c=>pairedValue(c,m.key),m.source[0].url,m.year]];}))
};
export const pairs=[
  ['support','easy','Le graphique retient les réponses « facile » et « très facile ». Le volet consacré à l’enquête présente les réponses « difficile » et « très difficile ». Les autres réponses et les arrondis peuvent laisser un écart avec 100 %. Les résultats nationaux ne disent pas qui a donné les deux réponses.','The plot uses “easy” and “very easy”. The survey panel reports “difficult” and “very difficult”. Other responses and rounding can leave a gap from 100%. National results cannot tell us which individuals gave both answers.'],
  ['support','visa','Les habitants parlent de leur région. L’indice mesure les formalités imposées aux ressortissants de 53 autres pays africains. Les populations, le sens du passage et les dates diffèrent.','Residents discuss their region. The index measures entry rules for 53 other African nationalities. Direction, populations and dates differ.'],
  ['stock','refuge','Les deux effectifs dépendent de la taille des pays. Une personne réfugiée peut aussi figurer dans le stock migratoire. Ne pas additionner ces colonnes.','Both counts depend on country size. Refugees may already be included in migrant stocks. Do not add the columns.'],
  ['share','refuge','Le passage à une part de population sur un seul axe modifie la comparaison. Les réfugiés restent en effectif brut. Il faudrait deux dénominateurs harmonisés pour comparer des taux.','Only one axis is population-adjusted. Refugees are still counted in persons. Comparing rates requires harmonised denominators.'],
  ['lot','cash','Les envois peuvent provenir de personnes établies depuis longtemps. Le ratio dépend aussi du PIB, des circuits de transfert observés et du taux de change. Seules les données de 2024 sont retenues pour les transferts.','Long-established migrants may send funds. GDP, recorded channels and exchange rates also affect this ratio. Only 2024 remittances are used.'],
  ['women','share','Les deux parts ont des dénominateurs différents. La composition des résidents ne renseigne pas à elle seule sur la liberté de partir, le travail domestique ou les conditions d’emploi.','These shares have different denominators. Resident composition alone cannot establish freedom to move, domestic work or employment conditions.'],
  ['visa','share','Un indice de 2026 ne permet pas de reconstituer les règles en vigueur lors des installations antérieures à 2024. Il faudrait suivre les changements de règles et les entrées ultérieures par nationalité.','A 2026 score cannot establish which rules applied when people settled before 2024. Follow policy changes and subsequent entries by nationality.'],
  ["cash", "cashUsd", "Le montant en dollars courants et la part du PIB décrivent respectivement le volume reçu et son poids dans l’économie.", "Current-dollar amounts describe volume; GDP shares describe economic weight."],
  ["stock", "share", "Le stock dépend aussi de la taille du pays ; la part rapporte cet effectif à la population résidente de mi-2024.", "Stock counts also depend on country size; the share divides the count by mid-2024 resident population."],
  ["women", "womenCount", "Une part féminine élevée peut correspondre à un petit stock migratoire. Le dénominateur est le stock total des migrants.", "A high female share may occur in a small migrant stock. The denominator is the total migrant stock."],
  ["refuge", "refugeRate", "Les deux axes partagent un numérateur ; la corrélation est descriptive et ne démontre pas un mécanisme causal. Population UN DESA à mi-2024.", "Both axes share a numerator; correlation is descriptive, not causal. UN DESA mid-2024 population."],
  ["conflict", "conflictRate", "Le stock de fin 2025 est rapporté à la population WDI de mi-2025. Le ratio ne mesure pas un risque individuel.", "End-2025 stock is divided by WDI mid-2025 population. The ratio is not an individual risk measure."],
  ["disaster", "disasterRate", "Le stock de fin 2025 est rapporté à la population WDI de mi-2025. Toutes les catastrophes, y compris géophysiques, sont retenues.", "End-2025 stock is divided by WDI mid-2025 population. All disasters, including geophysical hazards, are included."]
];

export const comparisonSources=Object.fromEntries(Object.entries({cashUsd:'argent-usd',womenCount:'femmes-effectif',refugeRate:'refugies-taux',conflict:'deplace',conflictRate:'deplace-taux',disaster:'climat',disasterRate:'climat-taux'}).map(([k,layer])=>[k,PAIRED_LAYERS[layer].source]));
const questions={
  'support-easy':['Soutien à la libre circulation et facilité perçue de franchissement des frontières','Support for free movement and perceived ease of crossing borders'],
  'support-visa':['Soutien à la libre circulation et ouverture des visas','Support for free movement and visa openness'],
  'stock-refuge':['Stocks de migrants internationaux et effectifs de réfugiés accueillis','International migrant stocks and hosted refugee populations'],
  'share-refuge':['Part des migrants dans la population et effectifs de réfugiés accueillis','Population share of migrants and hosted refugee populations'],
  'lot-cash':['Intentions d’émigration et poids des transferts dans le PIB','Emigration intentions and remittances as a share of GDP'],
  'women-share':['Part des femmes dans les stocks migratoires et part des migrants dans la population','Share of women in migrant stocks and share of migrants in the population'],
  'visa-share':['Ouverture des visas en 2026 et part des migrants dans la population en 2024','Visa openness in 2026 and migrant share of population in 2024'],
  "cash-cashUsd": [PAIRED_LAYERS["argent"].label.fr+" / "+PAIRED_LAYERS["argent-usd"].label.fr, PAIRED_LAYERS["argent"].label.en+" / "+PAIRED_LAYERS["argent-usd"].label.en],
  "stock-share": [PAIRED_LAYERS["effectif"].label.fr+" / "+PAIRED_LAYERS["accueil"].label.fr, PAIRED_LAYERS["effectif"].label.en+" / "+PAIRED_LAYERS["accueil"].label.en],
  "women-womenCount": [PAIRED_LAYERS["femmes"].label.fr+" / "+PAIRED_LAYERS["femmes-effectif"].label.fr, PAIRED_LAYERS["femmes"].label.en+" / "+PAIRED_LAYERS["femmes-effectif"].label.en],
  "refuge-refugeRate": [PAIRED_LAYERS["refugies"].label.fr+" / "+PAIRED_LAYERS["refugies-taux"].label.fr, PAIRED_LAYERS["refugies"].label.en+" / "+PAIRED_LAYERS["refugies-taux"].label.en],
  "conflict-conflictRate": [PAIRED_LAYERS["deplace"].label.fr+" / "+PAIRED_LAYERS["deplace-taux"].label.fr, PAIRED_LAYERS["deplace"].label.en+" / "+PAIRED_LAYERS["deplace-taux"].label.en],
  "disaster-disasterRate": [PAIRED_LAYERS["climat"].label.fr+" / "+PAIRED_LAYERS["climat-taux"].label.fr, PAIRED_LAYERS["climat"].label.en+" / "+PAIRED_LAYERS["climat-taux"].label.en]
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
  const value=(k,v)=>fmt(v)+(Object.hasOwn({"cashUsd": "argent-usd", "womenCount": "femmes-effectif", "refugeRate": "refugies-taux", "conflict": "deplace", "conflictRate": "deplace-taux", "disaster": "climat", "disasterRate": "climat-taux"},k)?'': ['stock','refuge'].includes(k)?'':k==='visa'?' / 100':L(' %','%'));
  const a=value(x,hit.x),b=value(y,hit.y);
  const phrases={
    support:v=>L(v+' des adultes interrogés soutiennent la libre circulation dans leur région',v+' of surveyed adults favour free movement in their region'),
    easy:v=>L(v+' jugent facile de passer la frontière pour travailler ou commercer',v+' describe crossing for work or trade as easy'),
    visa:v=>L('le score d’ouverture aux autres nationalités africaines est de '+v+' en 2026','the 2026 openness score for other African nationalities is '+v),
    share:v=>L('les migrants internationaux représentent '+v+' de la population en 2024','international migrants make up '+v+' of the population in 2024'),
    stock:v=>L('le pays compte '+v+' migrants internationaux en 2024','the country has '+v+' international migrants in 2024'),
    refuge:v=>L('le HCR y recense '+v+' réfugiés fin 2024','UNHCR records '+v+' refugees there at the end of 2024'),
    lot:v=>L(v+' des adultes interrogés ont beaucoup envisagé d’émigrer',v+' of surveyed adults have thought a lot about emigrating'),
    cash:v=>L('les transferts reçus représentent '+v+' du PIB en 2024','remittances received account for '+v+' of GDP in 2024'),
    women:v=>L('les femmes représentent '+v+' des migrants internationaux en 2024','women account for '+v+' of international migrants in 2024')
  };
  const describe=(k,v)=>phrases[k]?phrases[k](v):measures[k][lang==='en'?1:0]+' : '+v;
  const example=hit.name+' — '+describe(x,a)+L(' et ',' and ')+describe(y,b)+'.'+(y==='easy'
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
  return {question,example,interpretation:interpretation+(Object.hasOwn({"cash-cashUsd": true, "stock-share": true, "women-womenCount": true, "refuge-refugeRate": true, "conflict-conflictRate": true, "disaster-disasterRate": true},x+"-"+y)?L(" Les mesures sont liées par construction ; leur corrélation ne constitue pas un test causal."," The measures are mechanically related; their correlation is not a causal test."):"")};
}

// One sample and one missing-data rule for the plot, the PDF and the CSV.
export function comparison(pair,region,lang,spot){
  const [x,y,fr,en]=pairs[pair];
  const label=k=>measures[k][lang==='en'?1:0]+' · '+measures[k][4];
  const number=v=>Number.isFinite(v)?v:null;
  const rows=scopeCountries(region).map(c=>({
    iso:c.iso2,name:c.name[lang]||c.name.fr,x:number(measures[x][2](c)),y:number(measures[y][2](c))
  }));
  const {valid,rho,tests,range}=diagnostic(rows);
  const hit=valid.find(r=>r.iso===spot)||valid[0];
  const params=new URLSearchParams({comparaison:x+'-'+y,zone:region,...(hit?{pays:hit.iso}:{})});
  const path='/'+lang+'/'+(lang==='en'?'data':'donnees')+'?'+params+'#comparateur';
  return {...reading(x,y,lang,hit,valid,rho,range),x,y,fr,en,label,rows,valid,hit,path,rho:valid.length>=8?rho:null,
    tests:valid.length>=9?tests:[],range:valid.length>=9?range:null};
}
