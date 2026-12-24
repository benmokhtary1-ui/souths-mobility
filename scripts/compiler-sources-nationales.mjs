// Compile the separately researched national sources without changing the
// harmonised estimates. Production builds require exactly 54 country records.
// Usage: node scripts/compiler-sources-nationales.mjs <research-directory> [output-directory] [--allow-partial]
import {readFileSync,writeFileSync,readdirSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {countryData} from '../src/data/countries.js';
const args=process.argv.slice(2),partial=args.includes('--allow-partial'),paths=args.filter(x=>x!=='--allow-partial');
const research=paths[0];if(!research)throw Error('Specify the research directory');
const output=paths[1]||'public/data/national-sources';
assert.ok(partial?paths[1]&&output!=='public/data/national-sources':true,'Partial previews must not replace public data');
const countries=Object.values(countryData).flat();
const input=JSON.parse(readFileSync(join(research,'countries.json'),'utf8'));
const byIso=new Map(input.map(c=>[c.iso2,c]));
assert.equal(byIso.size,54);
const categories=['census','migration_survey_report','administrative'];
const comparative=new Set(['yes','direct','directe','partial','no','uncertain']);
const statuses=new Set(['verified','partial','notLocated','inaccessible']);
const normalizeStatus=s=>s==='yes'||s==='directe'?'direct':s;
const bilingual=x=> {
  if(x===null||x===undefined)return null;
  if(typeof x==='object'&&!Array.isArray(x))return {fr:String(x.fr??x.en??''),en:String(x.en??x.fr??'')};
  const str=String(x).trim();
  // A bilingual indicator saved as FR / EN is preserved in each language.
  const parts=str.split(' / ');
  return parts.length===2?{fr:parts[0],en:parts[1]}:{fr:str,en:str};
};
const plain=x=>x==null?null:String(x);
function validatedSource(s,iso,category,index){
  assert.ok(s.title&&s.institution,iso+': source title and institution');
  const u=new URL(s.url);
  assert.ok(u.protocol==='https:'||u.protocol==='http:',iso+': invalid public URL');
  assert.ok(s.value===null||typeof s.value==='number'&&Number.isFinite(s.value)&&s.value>=0,iso+': value must be non-negative number or null');
  assert.ok(comparative.has(s.comparability),iso+': comparability required');
  const rel=s.valueRelation||s.valueQualifier||'eq';
  const relation=({greaterThan:'gt',lessThan:'lt',greaterOrEqual:'gte',lessOrEqual:'lte',approximate:'approx'})[rel]||rel;
  assert.ok(['gt','lt','gte','lte','eq','approx'].includes(relation),iso+': unrecognised bound '+relation);
  const reportUrl=new URL(u.href);reportUrl.hash='';
  const reportKey=createHash('sha256').update(reportUrl.href).digest('hex').slice(0,16);
  return {observationId:iso+'-'+category+'-'+index,reportKey,title:plain(s.title),institution:plain(s.institution),url:u.href,portal:plain(s.portal),
    referenceDate:plain(s.referenceDate),publicationDate:plain(s.publicationDate),pageTable:plain(s.pageTable),
    indicator:bilingual(s.indicator),value:s.value,valueRelation:relation,unit:bilingual(s.unit),
    definition:bilingual(s.definition),method:bilingual(s.method),territorialScope:bilingual(s.territorialScope),
    comparability:normalizeStatus(s.comparability),limitation:bilingual(s.limitation),
    sourceStatus:s.sourceStatus||'verified',category};
}
const records=[];
for(const fn of readdirSync(join(research,'records')).filter(f=>/^[a-z]{2}\.json$/.test(f)).sort()){
  const c=JSON.parse(readFileSync(join(research,'records',fn),'utf8')),iso=c.iso2;
  assert.equal(fn,iso+'.json');assert.ok(byIso.has(iso),iso);
  const base=byIso.get(iso),actual=countries.find(x=>x.iso2===iso);
  assert.equal(base.unDesa2024,Number(actual.stock));
  const count=typeof c.unDesa2024==='number'?c.unDesa2024:c.unDesa2024.value;
  assert.equal(count,base.unDesa2024,iso+': international reference stock must not be overwritten');
  assert.ok(['completed','partial','not_found'].includes(c.status),iso+': record status');
  const out={iso2:iso,countryFr:base.fr,countryEn:base.en,checkedAt:c.checkedAt,status:c.status,
    unDesa2024:{value:count,referenceDate:base.unDesaReferenceDate||'2024-07-01',sourceType:base.unDesa2024SourceType,
       destinationName:base.unDesaDestinationName,url:'https://www.un.org/development/desa/pd/content/international-migrant-stock'},
    comparison:{status:normalizeStatus(c.comparison?.status||'uncertain'),reason:bilingual(c.comparison?.reason)},
    notes:bilingual(c.notes)};
  for(const k of categories){
    assert.ok(c[k]&&statuses.has(c[k].status)&&Array.isArray(c[k].sources),iso+': missing category '+k);
    out[k]={status:c[k].status,note:bilingual(c[k].note),sources:c[k].sources.map((s,i)=>validatedSource(s,iso,k,i))};
  }
  records.push(out);
}
assert.equal(new Set(records.map(x=>x.iso2)).size,records.length);
assert.ok(partial?records.length>0:records.length===54,'All 54 records must be researched before generating public registry');
records.sort((a,b)=>a.countryFr.localeCompare(b.countryFr,'fr'));
const schemaVersion=1;
const numberOfObservations=records.reduce((n,c)=>n+categories.reduce((m,k)=>m+c[k].sources.length,0),0);
const totals={countries:records.length,complete:records.filter(c=>c.status==='completed').length,partial:records.filter(c=>c.status==='partial').length,
  notFound:records.filter(c=>c.status==='not_found').length,observations:numberOfObservations,
  categories:Object.fromEntries(categories.map(k=>[k,records.filter(c=>c[k].sources.some(s=>s.value!==null)).length]))};
const registry={schemaVersion,checkedAt:records.map(c=>c.checkedAt).sort().at(-1),totals,records};
mkdirSync(output,{recursive:true});
writeFileSync(join(output,'registry.json'),JSON.stringify(registry,null,2)+'\n');
for(const c of records)writeFileSync(join(output,c.iso2+'.json'),JSON.stringify(c,null,2)+'\n');
const fields=['iso2','country_fr','country_en','category','status','source_status','observation_id','report_key','institution','title','url','portal','reference_date','publication_date','page_table','indicator_fr','indicator_en','value','value_relation','unit_fr','unit_en','definition_fr','definition_en','method_fr','method_en','territorial_scope_fr','territorial_scope_en','comparability','limitation_fr','limitation_en','category_note_fr','category_note_en','un_desa_2024','un_desa_source_type','un_desa_reference_date','un_desa_destination_name','un_desa_url','comparison_status','comparison_reason_fr','comparison_reason_en','country_notes_fr','country_notes_en','checked_at'];
const lines=[fields];
for(const c of records)for(const k of categories){
  const cat=c[k],sources=cat.sources.length?cat.sources:[null];
  for(const s of sources)lines.push([c.iso2,c.countryFr,c.countryEn,k,cat.status,s?.sourceStatus,s?.observationId,s?.reportKey,s?.institution,s?.title,s?.url,s?.portal,s?.referenceDate,s?.publicationDate,s?.pageTable,s?.indicator?.fr,s?.indicator?.en,s?.value,s?.valueRelation,s?.unit?.fr,s?.unit?.en,s?.definition?.fr,s?.definition?.en,s?.method?.fr,s?.method?.en,s?.territorialScope?.fr,s?.territorialScope?.en,s?.comparability,s?.limitation?.fr,s?.limitation?.en,cat.note?.fr,cat.note?.en,c.unDesa2024.value,c.unDesa2024.sourceType,c.unDesa2024.referenceDate,c.unDesa2024.destinationName,c.unDesa2024.url,c.comparison.status,c.comparison.reason?.fr,c.comparison.reason?.en,c.notes?.fr,c.notes?.en,c.checkedAt]);
}
const csv=x=>{if(x==null)return '""';let t=String(x);if(typeof x==='string'&&/^[=+@-]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"'};
writeFileSync(join(output,'observations.csv'),'\ufeff'+lines.map(r=>r.map(csv).join(',')).join('\r\n')+'\r\n');
console.log(JSON.stringify(totals));
