// Reproduce two published evidence checks from frozen primary-source observations.
// Optional: pass a directory containing the original downloaded API responses
// (unhcr_2025_bilateral.json, m49.html, wb-<indicator>.json) to verify provenance.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {scopeCountries} from '../src/data/atlasScope.js';
import {evidenceCheckData} from '../src/narrativesData.js';
import {refugeeOrigins2025,remittanceODA2023} from '../src/data/comparativeProofs.js';
import {openingNote} from '../src/data/openingNote.js';
const f=name=>JSON.parse(readFileSync(new URL('./fixtures/'+name,import.meta.url),'utf8'));
const h=f('proof-003-hcr-2025.json'), w=f('proof-025-wdi-2023.json');
const ids=scopeCountries('all').map(c=>c.iso2.toLowerCase()).sort();
assert.deepEqual(Object.keys(h.codes).sort(),ids);
assert.deepEqual(Object.values(h.codes).sort(),h.origins);
assert.deepEqual(w.countries,h.origins);
assert.equal(h.origins.length,54);assert.equal(h.europe.length,51);
assert.ok(h.europe.includes('RUS')&&!h.europe.includes('TUR')&&!h.europe.includes('CYP'));
assert.equal(h.rows.length,2544);
assert.equal(new Set(h.rows.map(r=>r.slice(0,2).join(':'))).size,h.rows.length);
assert.ok(h.rows.every(r=>h.origins.includes(r[0])&&Number.isInteger(r[2])&&r[2]>=0));
const total=h.rows.reduce((s,r)=>s+r[2],0);
const africa=h.rows.filter(r=>h.origins.includes(r[1])).reduce((s,r)=>s+r[2],0);
const europe=h.rows.filter(r=>h.europe.includes(r[1])).reduce((s,r)=>s+r[2],0);
assert.deepEqual([total,africa,europe,total-africa-europe],[11147493,10120244,841303,185946]);
assert.equal((africa/total*100).toFixed(1),'90.8');assert.equal((europe/total*100).toFixed(1),'7.5');
const a=w.series['DT.ODA.ODAT.CD'], r=w.series['BX.TRF.PWKR.CD.DT'];
for(const x of [a,r])assert.deepEqual(Object.keys(x.records).sort(),h.origins);
const both=h.origins.filter(k=>Number.isFinite(a.records[k])&&Number.isFinite(r.records[k]));
const sum=x=>both.reduce((s,k)=>s+x.records[k],0);
assert.equal(both.length,44);assert.equal(both.filter(k=>r.records[k]>a.records[k]).length,16);
assert.equal(sum(r).toFixed(2),'89014171065.20');assert.equal(sum(a).toFixed(2),'54755703796.39');
const claim=id=>evidenceCheckData.find(x=>x.id===id);
assert.ok(claim('003').reality.fr.includes('90,8 %')&&claim('003').reality.en.includes('7.5%'));
assert.equal(claim('003').confidence_level,'🔴');
assert.ok(claim('003').source_links.some(x=>x.url===h.source));
for(const id of ['025','054']){
 assert.ok(claim(id).reality.fr.includes('89,0 milliards')&&claim(id).reality.en.includes('54.8 billion'));
 assert.ok(claim(id).reality.fr.includes('44 pays'));
}
if(process.argv[2]){
 const read=n=>readFileSync(process.argv[2]+'/'+n);
 const check=(n,sha)=>{const b=read(n);assert.equal(createHash('sha256').update(b).digest('hex'),sha);return b};
 const raw=JSON.parse(check('unhcr_2025_bilateral.json',h.rawSha256));assert.equal(raw.maxPages,1);assert.equal(raw.items.length,h.rawRows);
 assert.deepEqual(raw.items.filter(x=>h.origins.includes(x.coo_iso)).map(x=>[x.coo_iso,x.coa_iso,+x.refugees]),h.rows);
 check('m49.html',h.m49RawSha256);
 for(const [k,s] of Object.entries(w.series)){const [meta,rows]=JSON.parse(check('wb-'+k+'.json',s.rawSha256));assert.equal(meta.pages,1);assert.equal(meta.lastupdated,s.lastupdated);
 assert.deepEqual(Object.fromEntries(rows.filter(x=>x.date==='2023'&&h.origins.includes(x.countryiso3code)).map(x=>[x.countryiso3code,x.value])),s.records);}
}
console.log('Preuves 003 et 025/054 : périmètre, dénominateurs, sommes, arrondis, sources et textes FR/EN vérifiés.');

assert.deepEqual([refugeeOrigins2025.total,refugeeOrigins2025.inScope,refugeeOrigins2025.europe,refugeeOrigins2025.other],[total,africa,europe,total-africa-europe]);
assert.equal(refugeeOrigins2025.source,h.source);
assert.equal(remittanceODA2023.remittances,sum(r).toFixed(2)*1);
assert.equal(remittanceODA2023.oda,sum(a).toFixed(2)*1);
assert.equal(remittanceODA2023.common,both.length);
assert.equal(remittanceODA2023.remittancesHigher,both.filter(k=>r.records[k]>a.records[k]).length);
for(const lang of ['fr','en']){
 const note=openingNote(lang), rights=note.chapters.find(c=>c.id==='rights'),geo=note.chapters.find(c=>c.id==='geography');
 assert.ok(rights.paragraphs.some(x=>x.includes(lang==='fr'?'90,8 %':'90.8%')));
 assert.ok(geo.paragraphs.some(x=>x.includes(lang==='fr'?'54,8 milliards':'54.8 billion')));
 assert.ok(note.referenceList.some(x=>x.url===h.source)&&note.referenceList.some(x=>x.url===a.source));
}
console.log('Les résultats de la note et des affirmations sont réconciliés avec les preuves gelées.');
