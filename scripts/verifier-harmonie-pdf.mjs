// Geometry and typography checks for the shared PDF compositor. These
// assertions complement the complete, bilingual report suite.
import assert from 'node:assert/strict';
import {buildReport} from '../src/pdf/reports.js';
import {renderReport} from '../src/pdf/renderReport.js';
import {countryData} from '../src/data/countries.js';
import {regionalCommunities} from '../src/data/communities.js';

const countries=Object.values(countryData).flat();
const langList=['fr','en'];
const pages=pdf=>Number(pdf.match(/\/Type \/Pages \/Count (\d+) /)[1]);
const textOps=pdf=>[...pdf.matchAll(/BT \/F(\d+) ([\d.]+) Tf (\d+) Tz ([\d.]+) Tw .*? Tj ET/g)];
let checked=0;
for(const lang of langList){
 for(const id of ['accueil','effectif','deplace','climat','refugies','femmes']){
  const report=buildReport({id:'atlas',layer:id,items:countries},lang);
  const pdf=await renderReport(report).text();
  const ops=textOps(pdf);
  assert.ok(ops.length>50);
  assert.ok(ops.every(o=>Number(o[3])>=76),lang+' '+id+' avoids narrow lettering');
  assert.equal(pdf.match(/B\*/g).length,54);
  assert.equal(pdf.match(/\/Brand Do/g).length,pages(pdf));
  for(const [,url] of report.sources)if(url)assert.ok(pdf.includes(new URL(url).href));
  checked++;
 }
 for(const community of regionalCommunities(lang)){
  const report=buildReport({id:'atlas',community,items:countries},lang);
  const pdf=await renderReport(report).text();
  assert.ok(textOps(pdf).every(o=>Number(o[3])>=76),'REC header must not be squeezed');
  assert.equal(pdf.match(/B\*/g).length,54);
  checked++;
 }
 for(const doc of [
  buildReport({id:'home'},lang),
  buildReport({id:'home',fullNote:true},lang),
  buildReport({id:'method'},lang)
 ]){
  const pdf=await renderReport(doc).text();
  const ops=textOps(pdf);
  assert.ok(ops.some(o=>Number(o[4])>0),'prose is justified when readable');
  assert.ok(ops.filter(o=>Number(o[1])!==1).every(o=>Number(o[4])===0),'headings/numbers keep native spacing');
  assert.ok(ops.every(o=>Number(o[4])<=Number(o[2])*.23+.001),'word gaps capped');
  if(doc.brief)assert.ok(pages(pdf)<=2,'brief pagination retained');
  checked++;
 }
}
console.log(checked+' PDF FR/EN · title/column wraps, prose spacing, emblem, maps, citations and compact pagination checked.');
