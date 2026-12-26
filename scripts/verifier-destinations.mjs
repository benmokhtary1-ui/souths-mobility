import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {destinationDistribution2024 as rows,destinationTotal2024 as total,DESTINATION_RECALCULATION as source,EURO_ADMIN_2024 as a,destinationDetail,europeanAdministrativeLimit} from '../src/data/destinationDistribution.js';
import {INTRA_AFRICAIN_UA as intra} from '../src/data/mondeData.js';
import {countryData} from '../src/data/countries.js';
import {openingNote} from '../src/data/openingNote.js';
import {evidenceCheckData} from '../src/narrativesData.js';
import {classifyNativeExport} from '../src/analyticsEvents.js';
assert.equal(rows.length,6);
assert.equal(rows.reduce((s,r)=>s+r.count,0),total);
assert.equal(total,intra.partants);
assert.equal(rows.find(r=>r.id==='intra').count,intra.dansUnAutreEtatUA);
assert.equal(rows.filter(r=>r.id!=='intra').reduce((s,r)=>s+r.count,0),intra.horsDuContinent);
assert.ok(Math.abs(rows.reduce((s,r)=>s+r.share,0)-100)<1e-10);
assert.equal(Object.values(source.territories).reduce((s,n)=>s+n,0),rows.find(r=>r.id==='other_africa').count);
assert.equal(Object.values(source.americas).reduce((s,n)=>s+n,0),rows.find(r=>r.id==='americas').count);
const permits=JSON.parse(readFileSync('donnees-sources/eurostat-2024-premiers-titres-ue27.json','utf8'));
const ids=Object.values(countryData).flat().map(c=>c.iso2.toUpperCase());
const idx=permits.dimension.citizen.category.index;
assert.equal(ids.length,54);assert.ok(ids.every(id=>Object.hasOwn(permits.value,idx[id])));
assert.equal(ids.reduce((s,id)=>s+permits.value[idx[id]],0),a.firstPermits);
assert.equal(permits.value[idx.TOTAL],a.allFirstPermits);
assert.equal(a.firstPermits,671106);assert.equal(a.detections,113773);assert.equal(a.allDetections,240101);
const csv=readFileSync('public/data/amh-destinations-2024.csv','utf8').trim().split(/\r?\n/);
assert.equal(csv.length,7);
for(const r of rows){const c=csv.find(l=>l.startsWith('2024,'+r.id+','));assert.ok(c);assert.ok(c.startsWith('2024,'+r.id+','+r.count+','+total+','))}
const admin=readFileSync('public/data/amh-europe-administration-2024.csv','utf8').trim().split(/\r?\n/);
assert.equal(admin.length,55);
for(const name of ['amh-destinations-2024.csv','amh-europe-administration-2024.csv'])assert.deepEqual(classifyNativeExport('https://souths-mobility.vercel.app/data/'+name),{format:'csv',scope:'section'});assert.ok(admin[0].includes('detection_revision'));
const sums=admin.slice(1).map(l=>l.split(',')).reduce((s,r)=>[s[0]+Number(r[2]),s[1]+Number(r[4])],[0,0]);
assert.deepEqual(sums,[a.firstPermits,a.detections]);
for(const lang of ['fr','en']){
 const note=openingNote(lang);assert.ok(note.chapters[0].paragraphs[0].includes(destinationDetail(lang,true)));
 assert.ok(note.paragraphRefs.geography.flat().includes('euPermits2024')&&note.paragraphRefs.geography.flat().includes('frontex2024'));
 const claim=evidenceCheckData.find(x=>x.id==='004');assert.ok(claim.reality[lang].includes(europeanAdministrativeLimit[lang]));
}
console.log('2024 : six destinations exhaustives, 45 740 765 personnes, 147 513 autres territoires africains ; 54 nationalités Eurostat/Frontex, unités et sources séparées ; CSV exacts et note bilingue.');
