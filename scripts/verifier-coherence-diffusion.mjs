import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {evidenceCheckData} from '../src/narrativesData.js';
import {evidenceExportRows,claimLinkedReferences,claimSearchFields,claimContextReferences} from '../src/data/claimReferences.js';
import {evidenceGlobalContext,evidenceGlobalSources} from '../src/data/globalContext.js';
import {documentMatches} from '../src/data/documentSearch.js';
import {buildReport} from '../src/pdf/reports.js';
import {renderReport} from '../src/pdf/renderReport.js';
import {BILATERAL_ROWS,BILATERAL_YEARS} from '../src/data/bilateralCorridors.js';
import {corridorPairCsvRows,corridorCsvRows} from '../src/data/corridorViews.js';
import {readCorridor} from '../src/data/deepLinks.js';
import {nationalDocumentPortal} from '../src/data/nationalSummary.js';
import {nationalProfileExportFields} from '../src/data/nationalExportFields.js';
import {observationCitation} from '../src/data/observationCitation.js';
import {countryData} from '../src/data/countries.js';
const rows=evidenceExportRows(evidenceCheckData);
assert.equal(rows.length,79);
for(const [i,f] of evidenceCheckData.entries()){
 const row=rows[i],urls=new Set(row.source_urls.split(' | '));
 assert.ok(urls.size&&[...urls].every(u=>/^https:\/\//.test(u)),f.id);
 assert.equal(row.claim_wording,'hub_paraphrase');
 assert.equal(new URL(f.debate.url).protocol,'https:');
 assert.equal(row.debate_url,f.debate.url);
 assert.ok(f.debate.label&&claimSearchFields(f).includes(f.debate.label));
 assert.equal(row.claim_fr,f.narrative.fr);assert.equal(row.claim_en,f.narrative.en);assert.equal(row.confidence,null);
 for(const r of [...(f.source_links||[]),...evidenceGlobalSources(f.id)])assert.ok(urls.has(r.url),f.id+' '+r.url);
 for(const r of claimContextReferences(f))assert.ok(row.contextual_source_urls.includes(r.url));
 for(const l of ['fr','en']){
  assert.equal(row['global_context_'+l],evidenceGlobalContext(f.id,l).join(' '));
  const doc=buildReport({id:'evidence',items:[f]},l);
  const pdf=await renderReport(doc).text();
  assert.ok(f.debate[l]&&f.narrative[l]);
  assert.equal(row['debate_context_'+l],f.debate[l]);
  assert.ok(pdf.includes(f.debate.url),f.id+' missing debate link '+l);
  const refs=claimLinkedReferences(f,l);
  assert.ok(refs.length,f.id);
  for(const r of refs){
   assert.ok(urls.has(r.url));
   assert.ok(pdf.includes(r.url)||pdf.includes(r.url.replace(/[()\\]/g,'\\$&')),f.id+' missing PDF reference '+r.url);
  }
  assert.equal((pdf.match(/\/Type \/Page\b/g)||[]).length,1,'single claim brief '+f.id);
 }
}
for(const [q,id] of [['Carling immobility','045'],['IGAD transhumance','075'],['El Qadim','053'],['WMR 2024','004'],['AVOI 2026','027'],['MPFA','021'],['RGPH 2024','044'],['079','079']]){
 assert.ok(evidenceCheckData.filter(f=>documentMatches(q,claimSearchFields(f))).some(f=>f.id===id),q+' '+id);
}
const allPairs=new Map(corridorCsvRows().map(r=>[r.origin_id+'-'+r.destination_id,r]));
let cases=0,missing=0,zeros=0;
for(const raw of BILATERAL_ROWS)for(const year of BILATERAL_YEARS){
 const [direct,reverse]=corridorPairCsvRows(raw,year);
 for(const r of [direct,reverse]){
  const v=allPairs.get(r.origin_id+'-'+r.destination_id);
  assert.ok(v);for(const key of Object.keys(v))assert.deepEqual(r[key],v[key]);
  assert.equal(r.stock_selected_year,v['stock_'+year]);
  assert.equal(r.selected_value_status,r.stock_selected_year==null?'not_reported':'reported');
  for(const lang of ['fr','en'])assert.deepEqual(readCorridor(new URL(r['pair_url_'+lang]).search),{pair:r.origin_id+'-'+r.destination_id,year,origin:String(r.origin_id),destination:String(r.destination_id)});
  if(r.stock_selected_year==null)missing++;if(r.stock_selected_year===0)zeros++;
 }
 cases++;
}
let alternatives=0;
for(const c of Object.values(countryData).flat()){
 const record=JSON.parse(readFileSync('public/data/national-sources/'+c.iso2+'.json','utf8'));
 for(const cat of ['census','migration_survey_report','administrative'])for(const s of record[cat].sources){
  const url=nationalDocumentPortal(s);
  const fields=nationalProfileExportFields(s);assert.equal(fields.Alternate_access_URL,url??'');assert.equal(fields.Portal,s.portal??'');
  if(url){alternatives++;const cite=observationCitation(record,s,'fr');assert.equal(cite.sourceURL,s.url);assert.equal(cite.alternateURL,url);assert.ok(cite.text.includes(url));}
 }
}
assert.ok(zeros>0&&missing>0&&alternatives>0);
assert.ok(readFileSync('src/App.jsx','utf8').includes('Corridors 2024 · fiche PDF'));
assert.ok(readFileSync('src/App.jsx','utf8').includes('Corridors 2024 · dossier PDF'));
console.log(rows.length+' affirmations FR/EN (158 PDF monopage), références d’origine et de contexte synchronisées ; '+cases+' sélections de couples/années, '+zeros+' zéros et '+missing+' absences conservés dans les deux sens ; '+alternatives+' accès institutionnels alternatifs vérifiés dans les citations/exports.');
