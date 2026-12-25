import assert from 'node:assert/strict';
import {countryData} from '../src/data/countries.js';
import {nationalIndex} from '../src/data/nationalIndex.js';
import {nationalCoverage,nationalCoverageMeasures,nationalAtlasCSVRow} from '../src/data/nationalExportFields.js';
import {nationalValue} from '../src/data/nationalIndicators.js';
import {buildReport} from '../src/pdf/reports.js';
import {renderReport} from '../src/pdf/renderReport.js';
const all=Object.values(countryData).flat();
const counts={};
for(const c of all){
 const n=nationalIndex[c.iso2];
 const cat=n.birth&&n.citizenship?'both':n.birth?'birth':n.citizenship?'citizenship':n.primary?'other':'missing';
 counts[cat]=(counts[cat]||0)+1;
 assert.equal(nationalCoverage(n),cat);
 for(const lang of ['en','fr']){
  const row=nationalAtlasCSVRow(c.iso2,c.name[lang],n,'national-coverage',lang);
  assert.equal(row.coverage_status,cat);
  assert.equal(row.value,n.primary?.source.value??null); // legacy field
  assert.equal(row.un_desa_2024,n.unDesa2024);
  for(const k of ['birth','citizenship','other']){
   const m=k==='other'&&cat==='other'?n.primary:n[k];
   assert.equal(row[k+'_value'],m?.source.value??null);
   assert.equal(row[k+'_source'],m?.source.url??'');
   assert.equal(row[k+'_observation_id'],m?.source.observationId??'');
   assert.equal(row[k+'_reference_date'],m?.source.referenceDate??'');
   assert.equal(row[k+'_unit'],m?.source.unit[lang]??'');
  }
 }
}
assert.deepEqual(counts,{birth:8,missing:7,citizenship:18,both:19,other:2});
for(const lang of ['fr','en']){
 for(const layer of ['national-coverage','national-birth','national-citizenship']){
  const doc=buildReport({id:'national-map',layer,items:all},lang);
  assert.equal(doc.blocks[0].rows.length,54);
  const pdf=await renderReport(doc);
  assert.ok((await pdf.text()).startsWith('%PDF-1.4'));
  assert.doesNotMatch(await pdf.text(),/\b(?:undefined|NaN|Infinity)\b/);
  if(layer==='national-coverage'){
   const details=all.flatMap(c=>nationalCoverageMeasures(nationalIndex[c.iso2]).map(([k,m])=>m.source));
   assert.equal(doc.blocks[1].rows.length,66);
   for(const s of details){assert.ok(doc.blocks[1].rowLinks.includes(s.url));assert.ok(doc.blocks[1].observationLinks.some(u=>u.endsWith(s.observationId)));assert.ok(doc.blocks[1].rows.some(row=>row[0].includes(s.observationId)&&row[2]===nationalValue(s,lang,20)&&row[3]===s.referenceDate&&row[4]===s.institution))}
  }else{
   for(const c of all){const m=nationalIndex[c.iso2][layer.slice(9)];if(m)assert.ok(doc.blocks[0].rowLinks.includes(m.source.url))}
  }
  console.log(lang,layer,doc.blocks.map(b=>b.rows.length),pdf.size);
 }
}
console.log('54 countries; 19 both; 66 distinct measures with exact source and observation links; six bilingual PDFs; legacy CSV fields retained');
