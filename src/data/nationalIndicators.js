// Census first, then a documented national survey/register where no census
// count exists. The pointer identifies a specific observation, not a blended
// estimate. A separate statistical universe stays separate.
const C='census', S='migration_survey_report', A='administrative';
export const NATIONAL_PRIMARY = {
 za:[C,0,'birth'], dz:null, ao:[A,0,'registered'], bj:[C,0,'citizenship'], bw:[C,0,'citizenship'],
 bf:[C,0,'birth'], bi:[C,0,'share'], cv:[C,0,'birth'], cm:[C,0,'birth'], cf:null,
 km:[C,0,'birth'], cg:null, ci:[S,0,'restricted'], dj:[C,1,'share'], eg:null,
 er:null, sz:[C,0,'birth'], et:null, ga:[C,1,'restricted'], gm:[C,0,'citizenship'],
 gh:[C,0,'citizenship'], gn:[C,1,'restricted'], gq:[C,0,'share'], gw:null, ke:[C,0,'birth'],
 ls:[C,1,'citizenship'], lr:[C,0,'uncertain'], ly:[C,0,'citizenship'], mg:[C,1,'birth'],
 mw:[C,0,'birth'], ml:[C,0,'restricted'], ma:[C,0,'citizenship'], mu:[C,0,'citizenship'],
 mr:[C,5,'restricted'], mz:[C,0,'citizenship'], na:[C,0,'birth'], ne:[C,1,'restricted'],
 ng:[C,0,'citizenship'], ug:[C,0,'census'], cd:null, rw:[C,0,'birth'], st:[C,0,'restricted'],
 sn:[C,0,'restricted'], sc:[C,0,'citizenship'], sl:[C,0,'birth'], so:null, sd:null, ss:null,
 tz:[C,0,'citizenship'], td:[C,0,'restricted'], tg:[C,1,'birth'], tn:[C,0,'citizenship'],
 zm:[C,0,'birth'], zw:[C,0,'birth']
};
export const readBi=(v,lang)=>typeof v==='string'?v:v?.[lang]??v?.fr??v?.en??'';
const relation={eq:'',gt:'> ',gte:'≥ ',lt:'< ',lte:'≤ ',approx:'≈ '};
const units={persons:['personnes','people'],people:['personnes','people'],percent:['%','%'],events:['événements','events'],acts:['actes','acts'],personnes:['personnes','people'],ménages:['ménages','households'],households:['ménages','households']};
export function nationalValue(s,lang='fr'){
 if(!s||s.value==null)return lang==='fr'?'Non renseigné':'Not reported';
 const raw=readBi(s.unit,lang).trim(),mapped=units[raw.toLowerCase()]?.[lang==='fr'?0:1]??raw;
 return (relation[s.valueRelation]||'')+new Intl.NumberFormat(lang,{maximumFractionDigits:3}).format(s.value)+(mapped?' '+mapped:'');
}
export function nationalPrimary(record){
 if(!record)return null;
 const ptr=NATIONAL_PRIMARY[record.iso2];
 if(!ptr)return null;
 const [category,index,kind]=ptr,source=record[category]?.sources?.[index];
 if(!source||!Number.isFinite(source.value))return null;
 return {category,index,kind,source};
}
// This is editorial grouping, not a statistical harmonisation; the exact
// national measure, denominator, units and limitation travel with every row.
export function nationalTheme(s){
 const label=(readBi(s.indicator,'fr')+' '+readBi(s.indicator,'en')).toLowerCase();
 if(/réfugi|refugee|asile|asylum|déplac|displac|apatrid|stateless|protection|caseload/.test(label))return 'protection';
 if(/permis|permit|visa|titre de séjour|carte de (séjour|résidence|résident)|residence (permit|card)|national identification|identification number|nni|régular|regulari|enregistrement|registration|passages|crossing|franchiss|border|entrées enregistr|registered entries|autorisation/i.test(label))return 'administration';
 if(/travail|labou?r|emploi|employ|chômag|unemployment|remitt|transferts|remises|diaspor.*invest|revenu|income|wage|salaire|profession/i.test(label))return 'economy';
 if(/femme|homme|female|male|sexe|sex|âge|age group|instruction|education|études/.test(label))return 'demography';
 if(/interne|internal migr|émigr|emigr|return|retour|rapatri|repatri|départ|departure|migration récente|recent migr|arrivées|arrivals|migration durée|lifetime migr/.test(label))return 'mobility';
 if(/part de.*population|share of.*pop|nationalit|citizenship|nationals?|ressortissant|population résidente|population recensée|resident population|foreign.born|(?:né|née|nés|nées)|born|originaire|provenance|région|region|ménage|household|urban|rural/.test(label))return 'demography';
 return 'mobility';
}
export function nationalObservations(record,{theme=null,numericOnly=true}={}){
 const rows=['census','migration_survey_report','administrative'].flatMap(category=>(record?.[category]?.sources||[]).map((source,index)=>({category,index,source,theme:nationalTheme(source)})));
 return rows.filter(r=>(!numericOnly||Number.isFinite(r.source.value))&&(!theme||r.theme===theme));
}
// Explicit, source-reviewed pointers to a birth-based or citizenship-based
// measure. A country may have both. No cross-definition fallback. Some
// observations concern households or other restricted universes; retain them
// in the table, do not treat them as precisely comparable national totals.
const BIRTH_STOCK={za:[C,0],bf:[C,0],cv:[C,0],cm:[C,0],km:[C,0],ci:[S,0],sz:[C,0],gn:[C,1],ke:[C,0],mg:[C,1],ma:[C,74],mw:[C,0],na:[C,0],ne:[C,1],rw:[C,0],sn:[C,0],sl:[C,0],tz:[C,8],td:[C,0],tg:[C,1],zm:[C,0],zw:[C,0]};
const CITIZEN_STOCK={bj:[C,0],bw:[C,0],bf:[C,1],ci:[C,0],sz:[C,1],gm:[C,0],gh:[C,0],ls:[C,1],ly:[C,0],mg:[C,0],mw:[C,1],ml:[C,0],ma:[C,0],mu:[C,0],mz:[C,0],na:[C,1],ne:[C,0],ng:[C,0],ug:[C,0],rw:[C,1],sc:[C,0],tz:[C,0],tg:[C,2],tn:[C,0],zw:[C,2]};
export const NATIONAL_STOCK_POINTERS={birth:BIRTH_STOCK,citizenship:CITIZEN_STOCK};
export function nationalStockMeasure(record,basis){
 const p=NATIONAL_STOCK_POINTERS[basis]?.[record?.iso2];if(!p)return null;
 const [category,index]=p,source=record[category]?.sources?.[index];
 return source&&Number.isFinite(source.value)?{category,index,basis,source}:null;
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
