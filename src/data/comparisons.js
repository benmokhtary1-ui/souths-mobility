import {voices,voicesURL,diagnostic} from './africanEvidence.js';
import {visaSource} from './visa2026.js';
import {UNHCR_SOURCE} from '../unhcrData.js';
import {SOURCE_MONDE} from './mondeData.js';
import {scopeCountries} from './atlasScope.js';

const worldBank='https://data.worldbank.org/indicator/BX.TRF.PWKR.DT.GD.ZS';
export const measures={
  support:['Soutien à la libre circulation · %','Support for free movement · %',c=>voices[c.iso2]?.support,voicesURL,'2024–25'],
  easy:['Passage jugé facile · %','Crossing seen as easy · %',c=>voices[c.iso2]?.easy,voicesURL,'2024–25'],
  lot:['Ont beaucoup envisagé d’émigrer · %','Thought a lot about emigrating · %',c=>voices[c.iso2]?.lot,voicesURL,'2024–25'],
  share:['Migrants · % population','Migrants · % population',c=>parseFloat(c.evolution),SOURCE_MONDE.url,2024],
  stock:['Migrants · personnes','Migrants · people',c=>c.stock==null || c.stock===''?null:Number(c.stock),SOURCE_MONDE.url,2024],
  women:['Femmes · % des migrants','Women · % of migrants',c=>parseFloat(c.female),SOURCE_MONDE.url,2024],
  visa:['Ouverture des visas · /100','Visa openness · /100',c=>c.avoi,visaSource,2026],
  cash:['Transferts reçus · % PIB','Remittances · % GDP',c=>c.remittances_year===2024?c.remittances:null,worldBank,2024],
  refuge:['Réfugiés accueillis · personnes','Hosted refugees · people',c=>c.refugees_hosted,UNHCR_SOURCE.url,2024]
};
export const pairs=[
  ['support','easy','Le graphique retient les réponses « facile » et « très facile ». Le volet consacré à l’enquête présente les réponses « difficile » et « très difficile ». Les autres réponses et les arrondis peuvent laisser un écart avec 100 %. Les résultats nationaux ne disent pas qui a donné les deux réponses.','The plot uses “easy” and “very easy”. The survey panel reports “difficult” and “very difficult”. Other responses and rounding can leave a gap from 100%. National results cannot tell us which individuals gave both answers.'],
  ['support','visa','Les habitants parlent de leur région. L’indice mesure les formalités imposées aux ressortissants de 53 autres pays africains. Les populations, le sens du passage et les dates diffèrent.','Residents discuss their region. The index measures entry rules for 53 other African nationalities. Direction, populations and dates differ.'],
  ['stock','refuge','Les deux effectifs dépendent de la taille des pays. Une personne réfugiée peut aussi figurer dans le stock migratoire. Ne pas additionner ces colonnes.','Both counts depend on country size. Refugees may already be included in migrant stocks. Do not add the columns.'],
  ['share','refuge','Le passage à une part de population sur un seul axe modifie la comparaison. Les réfugiés restent en effectif brut. Il faudrait deux dénominateurs harmonisés pour comparer des taux.','Only one axis is population-adjusted. Refugees are still counted in persons. Comparing rates requires harmonised denominators.'],
  ['lot','cash','Les envois peuvent provenir de personnes établies depuis longtemps. Le ratio dépend aussi du PIB, des circuits de transfert observés et du taux de change. Seules les données de 2024 sont retenues pour les transferts.','Long-established migrants may send funds. GDP, recorded channels and exchange rates also affect this ratio. Only 2024 remittances are used.'],
  ['women','share','Les deux parts ont des dénominateurs différents. La composition des résidents ne renseigne pas à elle seule sur la liberté de partir, le travail domestique ou les conditions d’emploi.','These shares have different denominators. Resident composition alone cannot establish freedom to move, domestic work or employment conditions.'],
  ['visa','share','Un indice de 2026 ne permet pas de reconstituer les règles en vigueur lors des installations antérieures à 2024. Il faudrait suivre les changements de règles et les entrées ultérieures par nationalité.','A 2026 score cannot establish which rules applied when people settled before 2024. Follow policy changes and subsequent entries by nationality.']
];

const questions={
  'support-easy':['Dans les pays où la libre circulation est la plus soutenue, juge-t-on aussi le passage plus facile ?','Where support for free movement is higher, do more people say borders are easy to cross?'],
  'support-visa':['Les pays dont les habitants souhaitent circuler plus librement facilitent-ils aussi l’entrée des autres Africains ?','Do countries whose residents favour free movement also make it easier for other Africans to enter?'],
  'stock-refuge':['Les pays où vivent le plus de migrants internationaux accueillent-ils aussi le plus de réfugiés ?','Do countries with the largest international migrant populations also host the most refugees?'],
  'share-refuge':['Que devient le lien avec l’accueil de réfugiés quand on rapporte le nombre de migrants à la population ?','What changes when we compare refugees hosted with migrants as a share of the population?'],
  'lot-cash':['Pense-t-on davantage à émigrer là où les transferts pèsent plus lourd dans l’économie ?','Do more people give serious thought to leaving where remittances account for a larger share of GDP?'],
  'women-share':['La part des femmes parmi les migrants varie-t-elle avec la part des migrants dans la population ?','Does the share of women among migrants vary with the share of migrants in the population?'],
  'visa-share':['Les pays les plus ouverts en 2026 comptaient-ils déjà une forte proportion de migrants en 2024 ?','Did the most open countries in 2026 already have a high migrant share in 2024?']
};
export const producers={
  support:'Afrobarometer · Fig. 7',easy:'Afrobarometer · Fig. 8',lot:'Afrobarometer · Fig. 9',
  stock:'UN DESA',share:'UN DESA',women:'UN DESA',visa:'AfDB / AUC · AVOI',
  cash:'World Bank · BX.TRF.PWKR.DT.GD.ZS',refuge:'UNHCR · Refugee Data Finder'
};

// The example describes exactly one observation. The ranking refers to all complete pairs.
function reading(x,y,lang,hit,valid,rho,range){
  const L=(fr,en)=>lang==='en'?en:fr;
  const question=questions[x+'-'+y][lang==='en'?1:0];
  if(!hit)return {question,example:'',interpretation:''};
  const fmt=n=>n.toLocaleString(lang,{maximumFractionDigits:3});
  const value=(k,v)=>fmt(v)+(['stock','refuge'].includes(k)?'':k==='visa'?' / 100':L(' %','%'));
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
  const example=hit.name+' — '+phrases[x](a)+L(' et ',' and ')+phrases[y](b)+'.'+(y==='easy'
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
  return {question,example,interpretation};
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
