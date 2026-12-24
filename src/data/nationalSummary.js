// Derived views only. Full source rows remain in the country JSON files and
// registry.json/CSV export. No numerical value is recalculated here.
import {nationalPrimary,nationalStockMeasure,nationalGap,nationalObservations,nationalOriginPriority,readBi} from './nationalIndicators.js';
export const NATIONAL_CATEGORIES=['census','migration_survey_report','administrative'];
export const NATIONAL_SNAPSHOT_THEMES=['labour','protection','climate','corridors','governance'];
const label=s=>readBi(s.indicator,'fr')+' '+readBi(s.indicator,'en');
const year=s=>Math.max(0,...(String(s.referenceDate||'').match(/(?:19|20)\d{2}/g)||[]).map(Number));
const relevance=s=>/migr|étranger|foreign|réfugi|refugee|asile|asylum|déplac|displac|permis|permit|remitt|transferts|remises|séjour|ressortissant|citizenship|nationalité|passages|crossings/i.test(label(s))?2:/population|emploi|employ|chômag|labou?r/i.test(label(s))?1:0;
const sample=s=>/échantillon|sample|ménages atteints|households reached|interrogés|respondents|personnes enquêtées|people interviewed/i.test(label(s));
const compare=(a,b)=>(a.sourceStatus==='verified'?0:1)-(b.sourceStatus==='verified'?0:1)||nationalOriginPriority(a)-nationalOriginPriority(b)||relevance(b)-relevance(a)||year(b)-year(a);
export function nationalCategorySummarySource(cat){
 if(!cat?.sources?.length)return null;
 const numeric=cat.sources.filter(s=>Number.isFinite(s.value)&&!sample(s)).sort(compare);
 if(numeric.length)return numeric[0];
 const documentary=cat.sources.filter(s=>s.value==null).sort(compare);
 return documentary[0]||[...cat.sources].sort(compare)[0];
}
export function nationalSnapshotRows(record,theme){
 const criterion=theme==='climate'?s=>/catastroph|disaster|climat|climate|sécheresse|drought|inondation|flood/i.test(label(s)):null;
 const keys=theme==='climate'?['protection','mobility']:theme==='labour'?['economy']:theme==='governance'?['administration']:theme==='corridors'?['mobility']:['protection'];
 return nationalObservations(record).filter(r=>r.themes.some(t=>keys.includes(t))&&(!criterion||criterion(r.source)));
}
export function nationalSnapshotCounts(record){
 return Object.fromEntries(NATIONAL_SNAPSHOT_THEMES.map(t=>[t,nationalSnapshotRows(record,t).length]));
}
// Do not infer how a number was produced from its category (the census
// dossier also contains population projections). Detect only stated methods.
export function nationalMethodKind(s){
 if(s?.methodKind)return s.methodKind;
 const text=(readBi(s?.method,'fr')+' '+readBi(s?.method,'en')).toLowerCase();
 if(/projection|projected population/.test(text))return 'projection';
 if(/estimat|extrapol|modélis|modelled|modeled/.test(text))return 'estimate';
 if(/enquête|survey|sondage|sample/.test(text))return 'survey';
 if(/registre|register|administrati|administrative records/.test(text))return 'administrative';
 if(/recensement|census/.test(text))return 'census_data';
 return null;
}
export function nationalMethodLabel(s,lang='fr'){
 const labels={projection:['Projection','Projection'],estimate:['Estimation','Estimate'],survey:['Enquête','Survey'],administrative:['Données administratives','Administrative data'],census_data:['Données de recensement','Census data']};
 return labels[nationalMethodKind(s)]?.[lang==='fr'?0:1]||'';
}
// Copy the exact display fields; no definitions, notes or rows unrelated to
// the one visible registry cell are transported on the summary route.
const compactSource=s=>s?{...Object.fromEntries(['observationId','reportKey','title','institution','url','indicator','value','unit','referenceDate','publicationDate','pageTable','valueRelation','sourceOrigin','comparability','sourceStatus'].map(k=>[k,s[k]??null])),methodKind:nationalMethodKind(s)}:null;
export function nationalRegistrySummary(registry){
 if(!registry)return null;
 if(registry.summaryVersion===1)return registry;
 const lots=new Map();
 const records=(registry.records||[]).map(r=>{
  const p=nationalPrimary(r);
  const deepening=r.deepening?{status:r.deepening.status,lastCheckedAt:r.deepening.lastCheckedAt,lot:r.deepening.lot}:null;
  for(const review of r.deepening?.reviews||[]){
   if(!review.lot)continue;
   if(!lots.has(review.lot))lots.set(review.lot,{lot:review.lot,countries:new Set(),addedObservations:0,checkedAt:''});
   const lot=lots.get(review.lot);
   lot.countries.add(r.iso2);lot.addedObservations+=Number(review.addedObservations)||0;
   if(String(review.checkedAt||'')>lot.checkedAt)lot.checkedAt=review.checkedAt;
  }
  return {iso2:r.iso2,countryFr:r.countryFr,countryEn:r.countryEn,checkedAt:r.checkedAt,status:r.status,deepening,
   observationCount:NATIONAL_CATEGORIES.reduce((n,k)=>n+(r[k]?.sources?.length||0),0),
   hasStock:!!(nationalStockMeasure(r,'birth')||nationalStockMeasure(r,'citizenship')),gap:nationalGap(r),
   unDesa2024:r.unDesa2024,comparison:{status:r.comparison?.status},
   categories:Object.fromEntries(NATIONAL_CATEGORIES.map(k=>[k,{status:r[k]?.status,count:r[k]?.sources?.length||0,source:compactSource(p?.category===k?p.source:nationalCategorySummarySource(r[k]))}]))};
 });
 return {summaryVersion:1,checkedAt:registry.checkedAt,totals:registry.totals,lots:[...lots.values()].map(lot=>({...lot,countries:lot.countries.size})),records};
}
