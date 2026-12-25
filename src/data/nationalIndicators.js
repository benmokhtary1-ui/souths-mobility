import {nationalMetricThemes,nationalMetricMeasure,NATIONAL_METRIC_DEFINITIONS,eligibleNationalSource} from './nationalMetrics.js';
// Census first, then a documented national survey/register where no census
// count exists. The pointer identifies a specific observation, not a blended
// estimate. A separate statistical universe stays separate.
const C='census', S='migration_survey_report', A='administrative';
export const NATIONAL_PRIMARY = {
 za:[C,0,'birth'], dz:null, ao:[C,2,'citizenship'], bj:[C,235,'citizenship'], bw:[C,6,'citizenship'],
 bf:[C,0,'birth'], bi:[C,0,'share'], cv:[C,0,'birth'], cm:[C,95,'birth'], cf:[C,101,'citizenship'],
 km:[C,0,'birth'], cg:[C,1,'birth'], ci:[S,0,'restricted'], dj:[C,3,'restricted'], eg:null,
 er:null, sz:[C,0,'birth'], et:null, ga:[C,37,'citizenship'], gm:[C,0,'citizenship'],
 gh:[C,0,'citizenship'], gn:[C,1,'restricted'], gq:[C,0,'share'], gw:[C,1,'restricted'], ke:[C,0,'birth'],
 ls:[C,1,'citizenship'], lr:[C,0,'uncertain'], ly:[C,0,'citizenship'], mg:[C,1,'birth'],
 mw:[C,0,'birth'], ml:[C,0,'restricted'], ma:[C,0,'citizenship'], mu:[C,0,'citizenship'],
 mr:[C,10,'citizenship'], mz:[C,0,'citizenship'], na:[C,0,'birth'], ne:[C,5,'restricted'],
 ng:[C,0,'citizenship'], ug:[C,0,'census'], cd:[C,1,'citizenship'], rw:[C,0,'birth'], st:[C,0,'restricted'],
 sn:[C,0,'restricted'], sc:[C,908,'citizenship'], sl:[C,0,'birth'], so:null, sd:null, ss:null,
 tz:[C,0,'citizenship'], td:[C,0,'restricted'], tg:[C,1,'birth'], tn:[C,0,'citizenship'],
 zm:[C,0,'birth'], zw:[C,0,'restricted']
};
export const readBi=(v,lang)=>typeof v==='string'?v:v?.[lang]??v?.fr??v?.en??'';
const relation={eq:'',gt:'> ',gte:'≥ ',lt:'< ',lte:'≤ ',approx:'≈ '};
const units={persons:['personnes','people'],people:['personnes','people'],percent:['%','%'],events:['événements','events'],acts:['actes','acts'],personnes:['personnes','people'],ménages:['ménages','households'],households:['ménages','households']};
export function nationalValue(s,lang='fr',precision=3){
 if(!s||s.value==null)return lang==='fr'?'Non renseigné':'Not reported';
 const raw=readBi(s.unit,lang).trim(),mapped=units[raw.toLowerCase()]?.[lang==='fr'?0:1]??raw;
 return (relation[s.valueRelation]||'')+new Intl.NumberFormat(lang,{maximumFractionDigits:precision}).format(s.value)+(mapped?' '+mapped:'');
}
export function nationalPrimary(record){
 if(!record)return null;
 const ptr=NATIONAL_PRIMARY[record.iso2];
 if(!ptr)return null;
 const [category,index,kind]=ptr,source=record[category]?.sources?.[index];
 if(!eligibleNationalSource(source)||!Number.isFinite(source.value))return null;
 return {category,index,kind,source};
}
// This is editorial grouping, not a statistical harmonisation; the exact
// national measure, denominator, units and limitation travel with every row.
export function nationalTheme(s){
 if(['protection','administration','economy','demography','mobility'].includes(s.theme))return s.theme;
 const label=(readBi(s.indicator,'fr')+' '+readBi(s.indicator,'en')).toLowerCase();
 if(/réfugi|refugee|asile|asylum|déplac|displac|apatrid|stateless|protection|caseload/.test(label))return 'protection';
 if(/permis de travail|work permits?|autorisation de travail|employment permits?|remitt|transferts|remises|envois de fonds|transfers of funds|تحويلات/i.test(label))return 'economy';
 if(/permis|permit|visa|titre de séjour|carte de (séjour|résidence|résident)|residence (permit|card)|national identification|identification number|\bnni\b|régular|regulari|enregistrement|registration|passages|crossing|franchiss|border|entrées enregistr|registered entries|autorisation/i.test(label))return 'administration';
 if(/travail|labou?r|emploi|employ|chômag|unemployment|remitt|transferts|remises|diaspor.*invest|revenu|income|wage|salaire|profession/i.test(label))return 'economy';
 if(/femme|homme|female|male|sexe|\bsex\b|âge|age group|instruction|education|études/.test(label))return 'demography';
 if(/interne|internal migr|émigr|emigr|return|retour|rapatri|repatri|départ|departure|migration récente|recent migr|arrivées|arrivals|migration durée|lifetime migr/.test(label))return 'mobility';
 if(/part de.*population|share of.*pop|nationalit|citizenship|\bnationals?\b|ressortissant|population résidente|population recensée|resident population|foreign.born|\b(?:né|née|nés|nées)\b|\bborn\b|originaire|provenance|région|region|ménage|household|urban|rural/.test(label))return 'demography';
 return 'mobility';
}
// Secondary thematic discovery is editorial, not a second observation. A
// work permit, for example, is relevant both to employment and administration.
export function nationalObservationThemes(s){
 const themes=new Set([nationalTheme(s)]);
 const label=(readBi(s.indicator,'fr')+' '+readBi(s.indicator,'en')).toLowerCase();
 if(/réfugi|refugee|asile|asylum|déplac|displac|apatrid|stateless|protection|caseload/.test(label))themes.add('protection');
 if(/permis|permit|visa|titre de séjour|carte de (séjour|résidence|résident)|residence (permit|card)|identification|régular|regulari|enregistrement|registration|passages|crossings?|franchiss|border|autorisation/i.test(label))themes.add('administration');
 if(/travail|labou?r|emploi|employ|chômag|unemployment|remitt|transferts|remises|envois de fonds|revenu|income|wage|salaire|profession/i.test(label))themes.add('economy');
 if(/femme|homme|female|male|sexe|\bsex\b|âge|age group|instruction|education|études|nationalit|citizenship|lieu de naissance|birthplace|foreign.born|population résidente|population recensée|resident population/i.test(label))themes.add('demography');
 if(/interne|internal migr|émigr|emigr|immigr|return|retour|rapatri|repatri|départ|departure|migration récente|recent migr|arrivées|arrivals|migration durée|lifetime migr|crossings?|franchiss|passages frontali|border crossing/i.test(label))themes.add('mobility');
 return [...themes];
}
export function nationalObservations(record,{theme=null,numericOnly=true}={}){
 const rows=['census','migration_survey_report','administrative'].flatMap(category=>(record?.[category]?.sources||[]).map((source,index)=>({category,index,source,theme:nationalTheme(source),themes:[...new Set([...nationalObservationThemes(source),...nationalMetricThemes(record,source.observationId)])]})));
 return rows.filter(r=>(!numericOnly||Number.isFinite(r.source.value))&&(!theme||r.themes.includes(theme)));
}
// Publisher and producing institution must stay distinguishable. Unknown is
// legacy unqualified provenance, not proof of autonomous national production.
export function nationalOriginPriority(s){return ({national:0,joint:1,unknown:2,national_republication:3,research:4,international:5})[s?.sourceOrigin]??2;}
export function nationalOriginLabel(s,lang='fr'){
 const names={national:['Production nationale','National production'],joint:['Coproduction nationale et partenaire','Joint national/partner production'],national_republication:['Republication nationale de données tierces','National republication of third-party data'],international:['Production internationale','International production'],research:['Production de recherche','Research production'],unknown:['Origine de production non qualifiée','Production origin unqualified']};
 return (names[s?.sourceOrigin]||names.unknown)[lang==='fr'?0:1];
}
// Headline alternatives when a stock pointer was not verified. These are
// explicitly separate measures; no synthetic stock or UN difference is computed.
export function nationalSummaryMeasures(record,limit=3){
 const year=s=>Math.max(0,...(String(s.referenceDate||'').match(/(?:19|20)\d{2}/g)||[]).map(Number));
 const label=s=>readBi(s.indicator,'fr')+' '+readBi(s.indicator,'en');
 const score=s=>year(s)*100+(/total|ensemble|all (?:entries|routes)|toutes (?:voies|frontières)|population (?:résidente|recensée)|resident population/i.test(label(s))?30:0)+(/femmes|hommes|male|female|région|region|province|district/i.test(label(s))?-10:0);
 const choices=nationalObservations(record).filter(({source:s})=>s.sourceStatus==='verified'
  &&!/échantillon|sample|ménages atteints|households reached|interrogés|respondents|personnes enquêtées|people interviewed/i.test(label(s))
  &&!/selon HCR|according to UNHCR|estimation ONU/i.test(label(s))
  &&!/^(UNECA|UNHCR|UNDP|UNFPA|EUI|IOM|OIM|Banque mondiale|World Bank)(?:\s*(?:\(|$))/i.test(s.institution||''))
  .sort((a,b)=>nationalOriginPriority(a.source)-nationalOriginPriority(b.source)||score(b.source)-score(a.source));
 const seen=new Set(),out=[];
 // Explicit national measures take precedence over automatically ranked
 // subgroups. Keep at most one measure per broad theme and no synthetic sum.
 const keys=['population_total','recent_immigration','recent_emigration','internal_migrant_stock','emigrant_stock_household','prior_residence_abroad','border_crossings','border_entries','refugee_stock','refugees_asylum_combined','idp_stock','idp_conflict','idp_disaster','asylum_stock','unemployment_rate','unemployment_rate_broad','employed','labour_force','worker_remittances_received','remittances_personal_received','diaspora_transfers_received','private_transfers_received','work_permits','work_visas'];
 for(const key of keys){
  const m=nationalMetricMeasure(record,key),theme=NATIONAL_METRIC_DEFINITIONS[key]?.themes[0];
  if(!m||seen.has(theme)||m.source.sourceStatus!=='verified'||nationalOriginPriority(m.source)>1)continue;
  seen.add(theme);out.push({...m,theme});if(out.length>=limit)return out;
 }
 for(const choice of choices){
  if(seen.has(choice.theme)||out.some(r=>r.source.observationId===choice.source.observationId))continue;
  seen.add(choice.theme);out.push(choice);if(out.length>=limit)break;
 }
 return out;
}
// Explicit, source-reviewed pointers to a birth-based or citizenship-based
// measure. A country may have both. No cross-definition fallback. Some
// observations concern households or other restricted universes; retain them
// in the table, do not treat them as precisely comparable national totals.
const BIRTH_STOCK={ga:[C,42],dj:[C,3],mz:[C,7],gm:[C,101],ml:[C,284],cg:[C,1],za:[C,0],bf:[C,0],cv:[C,0],cm:[C,95],km:[C,0],ci:[S,0],sz:[C,0],gn:[C,1],ke:[C,0],mg:[C,1],ma:[C,74],mw:[C,0],na:[C,0],ne:[C,5],rw:[C,0],sn:[C,0],sl:[C,0],td:[C,0],tg:[C,1],zm:[C,0],zw:[C,0]};
const CITIZEN_STOCK={cd:[C,1],cf:[C,101],st:[C,1260],lr:[C,3388],ao:[C,2],ga:[C,37],mr:[C,10],dj:[C,13],zm:[C,3967],sn:[C,175],cv:[C,166],cm:[C,2],gw:[C,1],bj:[C,235],bw:[C,6],bf:[C,242],ci:[C,0],sz:[C,1],gm:[C,0],gh:[C,0],ls:[C,1],ly:[C,0],mg:[C,0],mw:[C,1],ml:[C,0],ma:[C,0],mu:[C,0],mz:[C,0],na:[C,1],ne:[C,0],ng:[C,0],ug:[C,0],rw:[C,1],sc:[C,908],tz:[C,0],tn:[C,0],zw:[C,2]};
export const NATIONAL_STOCK_POINTERS={birth:BIRTH_STOCK,citizenship:CITIZEN_STOCK};
export function nationalStockMeasure(record,basis){
 const p=NATIONAL_STOCK_POINTERS[basis]?.[record?.iso2];if(!p)return null;
 const [category,index]=p,source=record[category]?.sources?.[index];
 return eligibleNationalSource(source)&&Number.isFinite(source.value)?{category,index,basis,source}:null;
}
export function nationalGap(record){
 const primary=nationalPrimary(record); if(!primary)return null;
 const {kind,source}=primary,types=String(record.unDesa2024?.sourceType||'').split(/\s+/);
 // Numeric contrasts only between broadly corresponding definitions. Never turn
 // citizenship, protection registrations or a share into a foreign-born total.
 const compatible=kind==='birth'&&types.includes('B')&&!types.includes('C')||kind==='citizenship'&&types.includes('C')&&!types.includes('B');
 if(!/^2024(?:\b|[-–])/.test(source.referenceDate||'')||!compatible||source.comparability!=='partial'||source.sourceStatus!=='verified'||(source.valueRelation&&source.valueRelation!=='eq')||!Number.isFinite(record.unDesa2024?.value))return null;
 return source.value-record.unDesa2024.value;
}
