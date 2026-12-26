// Derived views only. Full source rows remain in the country JSON files and
// registry.json/CSV export. No numerical value is recalculated here.
import {nationalMetricMeasures} from './nationalMetrics.js';
import {nationalPrimary,nationalStockMeasure,nationalGap,nationalObservations,nationalOriginPriority,readBi} from './nationalIndicators.js';
export const NATIONAL_CATEGORIES=['census','migration_survey_report','administrative'];
export const NATIONAL_SNAPSHOT_THEMES=['labour','protection','climate','corridors','governance'];
const label=s=>readBi(s.indicator,'fr')+' '+readBi(s.indicator,'en');
const year=s=>Math.max(0,...(String(s.referenceDate||'').match(/(?:19|20)\d{2}/g)||[]).map(Number));
const relevance=s=>/migr|étranger|foreign|réfugi|refugee|asile|asylum|déplac|displac|permis|permit|remitt|transferts|remises|séjour|ressortissant|citizenship|nationalité|passages|crossings/i.test(label(s))?2:/population|emploi|employ|chômag|labou?r/i.test(label(s))?1:0;
const sample=s=>/échantillon|sample|ménages atteints|households reached|interrogés|respondents|personnes enquêtées|people interviewed/i.test(label(s));
const compare=(a,b)=>(a.sourceStatus==='verified'?0:1)-(b.sourceStatus==='verified'?0:1)||nationalOriginPriority(a)-nationalOriginPriority(b)||relevance(b)-relevance(a)||year(b)-year(a);
// Only explicit reference pointers can establish the preferred headline.
const headlineKeys=['population_total','foreign_birth_share','foreign_citizens_share','internal_migrant_stock','recent_immigration','recent_emigration','refugee_stock','idp_stock','asylum_stock','refugees_asylum_combined','border_crossings','border_entries','border_exits','worker_remittances_received','remittances_personal_received','diaspora_transfers_received','labour_force','employed','unemployment_rate','unemployment_rate_broad','labour_participation_rate','work_permits','foreign_workers_registered','urban_share'];
const subgroup=s=>/strate|stratum|région|province|district|quartier|femmes|hommes|female|male|ménages de|households of|âge de|aged|15[–-]49|parmi|among|motif|reason|cité|mentioned/i.test(label(s))&&!/total national|ensemble du pays|national total/i.test(label(s));
export function nationalCategorySummarySource(cat,record,category){
 if(!cat?.sources?.length)return null;
 const preferred=nationalMetricMeasures(record).filter(m=>m.category===category&&headlineKeys.includes(m.key)&&!sample(m.source)&&m.source.sourceStatus==='verified').sort((a,b)=>nationalOriginPriority(a.source)-nationalOriginPriority(b.source)||headlineKeys.indexOf(a.key)-headlineKeys.indexOf(b.key));
 if(preferred.length)return preferred[0].source;
 const numeric=cat.sources.filter(s=>Number.isFinite(s.value)&&!sample(s)).sort((a,b)=>Number(subgroup(a))-Number(subgroup(b))||compare(a,b));
 if(numeric.length)return numeric[0];
 const documentary=cat.sources.filter(s=>s.value==null).sort(compare);
 return documentary[0]||[...cat.sources].sort(compare)[0];
}
const snapshotCriteria={
 labour:/travail|labou?r|emploi|employ|chômag|unemployment|profession|occupation|main.d.œuvre|workforce|work permits?|work visas?|working.age|neet|activité économique|economic activity|salaire|wages/i,
 climate:/catastroph|disaster|climat|climate|sécheresse|drought|inondation|flood|cyclone|tempête|storm|environmental displacement|déplacement environnemental/i,
 corridors:/frontièr|border|crossings?|franchiss|corridor|bilatéral|bilateral|origine.{0,28}destination|origin.{0,28}destination|pays de (?:destination|provenance|départ|origine)|country of (?:destination|origin|departure|previous residence)|point de passage|point of entry|transit/i,
 governance:/permis|permit|visa|régularis|regularis|séjour|residence card|résident card|demande.{0,8}asile|asylum application|octroi.{0,12}statut|status grant|naturalisation|naturalization|nationalité acquise|acquired citizenship|enregistrement.{0,15}(?:réfugi|asile|étranger)|registration of (?:refugee|asylum|foreign)/i,
};
export function nationalSnapshotRows(record,theme){
 const criterion=snapshotCriteria[theme];
 return nationalObservations(record).filter(r=>theme==='protection'?r.themes.includes('protection'):criterion?.test(label(r.source))&&!(theme==='labour'&&/remittances?|transferts|remises|envois de fonds/i.test(label(r.source))));
}
export function nationalSnapshotCounts(record){
 return Object.fromEntries(NATIONAL_SNAPSHOT_THEMES.map(t=>[t,nationalSnapshotRows(record,t).length]));
}
// Do not infer how a number was produced from its category (the census
// dossier also contains population projections). Detect only stated methods.
export function nationalMethodKind(s){
 if(s?.methodKind)return s.methodKind;
 const norm=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const bi=x=>norm(readBi(x,'fr')+' '+readBi(x,'en'));
 const method=bi(s?.method),title=bi(s?.title),indicator=bi(s?.indicator);
 const rec=/\b(?:rgph[a-z0-9]*|rgp\/h|rgpl[0-9]*|gphc[0-9]*|phc[0-9]*|lphc[0-9]*|census|recensement|recensamento|censo)\b|population and housing census/;
 const survey=/\b(?:enquete|survey|sondage|encuesta|inquerito|sample|enec|enes[0-9]*|edst|lfs|ilfs|emb2|ehcvm[0-9]*|ecvam[0-9]*)\b|labour force report|labour force statistics/;
 const projection=/\b(?:projection[s]?|projecoes|proyecciones|projected population)\b/;
 const estimate=/\b(?:estimat(?:e|es|ion|ions|ed)|extrapol\w*|modelled|modeled|modelise\w*)\b/;
 const register=/\b(?:registre[s]?|register[s]?|administrative records|registres administratifs|administrative data|donnees administratives)\b/;
 // Classify the process actually producing the figure, not a word in a
 // caveat. A postcensal survey or administrative-status criterion does not
 // turn a census count into a survey or administrative register.
 // Baseline counts and revised estimates may appear in projection reports.
 if(s?.observationId?.startsWith('lr-')&&/^base rgph\b/.test(indicator)&&method.includes('donnees de base'))return 'census_data';
 if(s?.observationId?.startsWith('eg-')&&indicator.includes('estimation capmas'))return 'estimate';
 if(projection.test(method)||projection.test(title)||projection.test(indicator))return 'projection';
 if(/balance des paiements|balance of payments|balanca de pagamentos/.test(title))return 'balance_of_payments';
 // Distinguish national reports tabulating multiple data systems from an
 // identified survey or census. These explicit publication titles establish
 // the method; a generic annual statistical yearbook does not.
 if(/migra[cç][aã]o e urbaniza[cç][aã]o em mo[cç]ambique/.test(title))return 'census_data';
 if(/mid.year population estimates|population estimates? based on|estimation demographique|population estimee|estimated population/.test(title+' '+method+' '+indicator)&&!rec.test(title))return 'estimate';
 const derived=/\bcalcul amh\b|\bamh calculation\b|\bratio (?:calcule|derive)\b|\bsomme derivee\b|\bderived (?:ratio|sum)\b|\bcalculated from\b|\bvalue derived from\b|\bvaleur derivee\b/.test(method);
 if(rec.test(title)||rec.test(method)){
   // A genuinely distinct survey may use census frames or refer to a census.
   if(survey.test(title)&&!rec.test(title)&&!/(?:non|not) (?:an? )?(?:enquete|survey)/.test(method))return 'survey';
   return derived?'census_derived':'census_data';
 }
 if(survey.test(title)||survey.test(method))return 'survey';
 if(estimate.test(method)||estimate.test(title))return 'estimate';
 if(register.test(method)||register.test(title))return 'administrative';
 return derived?'derived':null;
}
// HTTP access status is not the same as verification of a statistical source.
// Use only an explicitly documented HTTPS fallback, distinct from direct URL.
export function nationalDocumentPortal(source){
 if(source?.documentAccess!=='direct_unconfirmed')return null;
 let url,direct;try{url=new URL(source.portal);direct=new URL(source.url);}catch{return null;}
 const same=url.origin===direct.origin&&url.pathname.replace(/\/$/,'')===direct.pathname.replace(/\/$/,'')&&url.search===direct.search;
 return url.protocol==='https:'&&!url.username&&!url.password&&!same?url.href:null;
}
export function nationalMethodLabel(s,lang='fr'){
 const labels={balance_of_payments:['Balance des paiements (compilation)','Balance of payments (compilation)'],projection:['Projection','Projection'],estimate:['Estimation','Estimate'],survey:['Enquête','Survey'],administrative:['Données administratives','Administrative data'],census_data:['Données de recensement','Census data'],census_derived:['Calcul à partir du recensement','Calculation from census data'],derived:['Calcul dérivé','Derived calculation']};
 return labels[nationalMethodKind(s)]?.[lang==='fr'?0:1]||'';
}
// Copy the exact display fields; no definitions, notes or rows unrelated to
// the one visible registry cell are transported on the summary route.
const compactSource=s=>s?{...Object.fromEntries(['observationId','reportKey','title','institution','url','portal','documentAccess','indicator','value','unit','referenceDate','publicationDate','pageTable','valueRelation','sourceOrigin','comparability','sourceStatus'].map(k=>[k,s[k]??null])),methodKind:nationalMethodKind(s)}:null;
// Count published rows, never people. A documentary notice has no numeric value.
export function matchesAudit(source,origin='all',quality='all'){
 if(origin!=='all'&&(source.sourceOrigin||'unknown')!==origin)return false;
 if(quality==='all')return true;
 return Number.isFinite(source.value)?source.sourceStatus===quality:quality==='notice';
}
export function nationalProvenance(record){
 const counts={numeric:0,documentary:0,national:0,joint:0,national_republication:0,international:0,research:0,unknown:0,partial:0};
 for(const cat of NATIONAL_CATEGORIES)for(const source of record[cat]?.sources||[]){
  if(!Number.isFinite(source.value)){counts.documentary++;continue;}
  counts.numeric++;
  counts[source.sourceOrigin||'unknown']++;
  if(source.sourceStatus==='partial')counts.partial++;
 }
 return counts;
}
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
   provenance:nationalProvenance(r),
   observationCount:NATIONAL_CATEGORIES.reduce((n,k)=>n+(r[k]?.sources?.length||0),0),
   hasStock:!!(nationalStockMeasure(r,'birth')||nationalStockMeasure(r,'citizenship')),gap:nationalGap(r),
   stockDetails:Object.fromEntries(['birth','citizenship'].map(basis=>{const m=nationalStockMeasure(r,basis);return [basis,m?{observationId:m.source.observationId,title:m.source.title,portal:m.source.portal??null,documentAccess:m.source.documentAccess??null,definition:m.source.definition,method:m.source.method,territorialScope:m.source.territorialScope,limitation:m.source.limitation}:null];})),
   unDesa2024:r.unDesa2024,comparison:{status:r.comparison?.status},
   categories:Object.fromEntries(NATIONAL_CATEGORIES.map(k=>[k,{status:r[k]?.status,count:r[k]?.sources?.length||0,source:compactSource(p?.category===k?p.source:nationalCategorySummarySource(r[k],r,k))}]))};
 });
 return {summaryVersion:1,checkedAt:registry.checkedAt,totals:registry.totals,lots:[...lots.values()].map(lot=>({...lot,countries:lot.countries.size})),records};
}
