import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {protectionRecentData as series} from '../src/data/protectionRecentData.js';
import {protectionCountry,protectionLatestExport,protectionOriginsContext,protectionRecentContext} from '../src/data/protectionRecent.js';
import {EURO_ADMIN_2025 as euro} from '../src/data/europeAdministration2025.js';
import {countryData} from '../src/data/countries.js';
import {evidenceCheckData} from '../src/narrativesData.js';
import {homeKeyFigures} from '../src/data/homeKeyFigures.js';
import {openingNote} from '../src/data/openingNote.js';
import {globalContext} from '../src/data/globalContext.js';
import {profileExtraRecords} from '../src/data/profileExportSeries.js';
import {buildReport} from '../src/pdf/reports.js';
import {classifyNativeExport} from '../src/analyticsEvents.js';
const {codes,europe,origins}=JSON.parse(readFileSync('scripts/fixtures/proof-003-hcr-2025.json','utf8'));
const countries=Object.values(countryData).flat();
const afr=new Set(origins),eu=new Set(europe);
const keys={refugees:'refugees',asylum:'asylum_seekers',stateless:'stateless',idps:'idps'};
assert.equal(countries.length,54);
let checked=0;
for(const y of [2025,2026]){
 const s=series[y], raw=gunzipSync(readFileSync('donnees-sources/unhcr-'+y+'-population.json.gz'));
 assert.equal(createHash('sha256').update(raw).digest('hex'),s.rawSha256);
 const h=JSON.parse(raw);
 assert.equal(h.maxPages,1);assert.equal(h.items.length,s.rows);assert.ok(h.items.every(x=>x.year===y));
 const host={};let total=0,inScope=0,european=0;
 const world=Object.fromEntries(Object.keys(keys).map(k=>[k,0]));
 for(const r of h.items){
  host[r.coa_iso]??=Object.fromEntries(Object.keys(keys).map(k=>[k,0]));
  for(const [k,field] of Object.entries(keys)){
   const v=Number(r[field]);assert.ok(Number.isInteger(v)&&v>=0);
   host[r.coa_iso][k]+=v;world[k]+=v;
  }
  if(afr.has(r.coo_iso)){const v=Number(r.refugees);total+=v;if(afr.has(r.coa_iso))inScope+=v;if(eu.has(r.coa_iso))european+=v;}
 }
 assert.deepEqual(s.world,world);
 assert.deepEqual(s.origins,{total,inScope,europe:european,other:total-inScope-european});
 for(const c of countries){
  const iso=c.iso2, expected=host[codes[iso]];
  for(const k of Object.keys(keys)){
   const v=expected?.[k]??null;assert.equal(protectionCountry(iso,y)[k],v);assert.equal(protectionLatestExport(iso)['hcr_'+k+'_'+y],v);checked++;
  }
 }
 for(const k of Object.keys(keys)){
  const v=countries.map(c=>host[codes[c.iso2]]?.[k]).filter(Number.isFinite);
  assert.equal(s.coverage[k],v.length);assert.equal(s.africa[k],v.reduce((a,b)=>a+b,0));
 }
 assert.equal(s.date,y===2026?'2026-06-30':'2025-12-31');
 assert.deepEqual(countries.filter(c=>protectionCountry(c.iso2,y)?.refugees==null).map(c=>c.iso2).sort(),['gq','sc','st']);
}
assert.deepEqual([euro.firstPermits,euro.allFirstPermits,euro.detections,euro.allDetections],[751106,3860000,99602,179921]);
const e=JSON.parse(readFileSync('donnees-sources/eurostat-2025-premiers-titres-ue27.json','utf8'));
assert.equal(e.dimension.time.category.index['2025'],0);
const idx=e.dimension.citizen.category.index;
const vals=countries.map(c=>e.value[idx[c.iso2.toUpperCase()]]);
assert.ok(vals.every(Number.isFinite)); assert.equal(vals.reduce((a,b)=>a+b,0),euro.firstPermits);
assert.equal(e.value[idx.TOTAL],euro.allFirstPermits);
assert.equal(readFileSync('public'+euro.csv,'utf8').trim().split(/\r?\n/).length,55);
assert.deepEqual(classifyNativeExport('https://souths-mobility.vercel.app'+euro.csv),{format:'csv',scope:'section'});
for(const lang of ['fr','en']){
 const home=homeKeyFigures(lang).find(x=>x.id==='refugees');
 assert.match(home.source,/2026.*51\/54/);
 assert.ok(globalContext(lang).tiles.refugees.includes(lang==='fr'?'37,3':'37.3'));
 assert.ok(protectionRecentContext(lang).includes(lang==='fr'?'37,3':'37.3'));
 const claim=evidenceCheckData.find(x=>x.id==='003');assert.ok(claim.reality[lang].includes(protectionOriginsContext(lang)));assert.ok(claim.source_links.some(r=>r.url===series[2026].source));
 const note=openingNote(lang);assert.ok(note.chapters.find(c=>c.id==='rights').paragraphs.includes(protectionOriginsContext(lang)));
 assert.ok(note.referenceList.some(r=>r.url===series[2026].source)&&note.referenceList.some(r=>r.url===euro.eurostatURL));
 for(const c of countries){
  const latest=profileExtraRecords(c,lang).filter(r=>r[2]===series[2026].date);assert.equal(latest.length,4);for(const r of latest)assert.equal(r[5],series[2026].source);
 }
 const d=buildReport({id:'forced',items:countries},lang);
 for(const y of [2025,2026]){
  const table=d.blocks.find(b=>b.rows&&b.title?.includes(series[y].date));assert.ok(table);assert.equal(table.rows.length,54);
  for(const c of countries){
   const row=table.rows.find(r=>r[0]===c.name[lang]);assert.ok(row);
   for(const [i,k] of ['refugees','asylum','stateless','idps'].entries()){
    const v=series[y].countries[c.iso2][k],actual=row[i+1];
    if(v===null)assert.match(String(actual),/^—$|^–$|^$/);else assert.equal(Number(String(actual).replace(/[\s\u202f\u00a0,]/g,'')),v);
   }
  }
 }
}
console.log('Actualité scientifique : '+checked+' valeurs HCR vérifiées aux sources, dates, origine/destination, export, note, accueil, tableaux PDF et Eurostat 2025.');
