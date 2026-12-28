import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {BILATERAL_YEARS,BILATERAL_ROWS,BILATERAL_META} from '../src/data/bilateralCorridors.js';
import {rankedCorridors,corridorCsvRows,regionalCorridors} from '../src/data/corridorViews.js';
import {INTRA_AFRICAIN_UA} from '../src/data/mondeData.js';
import {africaCountryPaths} from '../src/africaMapPaths.js';
import {corridorCases} from '../src/data/corridorCases.js';
import {editorialAnchors} from '../src/data/editorialAnchors.js';
import {buildReport} from '../src/pdf/reports.js';
import {renderReport} from '../src/pdf/renderReport.js';
assert.equal(BILATERAL_ROWS.length,54*53);
assert.equal(new Set(BILATERAL_ROWS.map(r=>r[0]+'-'+r[1])).size,54*53);
for(const r of BILATERAL_ROWS){
  assert.equal(r.length,10);
  assert.notEqual(r[0],r[1]);
  assert.ok(africaCountryPaths[r[0]]&&africaCountryPaths[r[1]]);
  assert.ok(r.slice(2).every(v=>v===null||(Number.isInteger(v)&&v>=0)));
}
for(const [i,y] of BILATERAL_YEARS.entries()){
  const values=BILATERAL_ROWS.map(r=>r[i+2]);
  const cov=BILATERAL_META.coverage[y];
  assert.equal(values.filter(v=>v!==null).length,cov.observed);
  assert.equal(values.filter(v=>v===null).length,cov.missing);
  assert.equal(values.filter(v=>v===0).length,cov.zero);
  assert.equal(values.filter(v=>v>0).length,cov.positive);
  assert.equal(values.reduce((a,v)=>a+(v??0),0),cov.total);
}
assert.equal(BILATERAL_META.coverage[2024].total,INTRA_AFRICAIN_UA.dansUnAutreEtatUA);
// Resident denominator uses exactly the source codes included in the
// bilateral perimeter, not just the 54 separate country profile rows.
const {countryData}=await import('../src/data/countries.js');
const profileTotal=Object.values(countryData).flat().reduce((a,c)=>a+Number(c.stock),0);
assert.equal(profileTotal,28_895_258);
assert.equal(INTRA_AFRICAIN_UA.residentsPerimetreBilateral,profileTotal+INTRA_AFRICAIN_UA.residentsCode732);
assert.equal(INTRA_AFRICAIN_UA.residentsPerimetreBilateral,28_900_886);

assert.equal(BILATERAL_META.coverage[2024].observed,733);
assert.equal(BILATERAL_META.coverage[2024].missing,2129);
assert.equal(BILATERAL_META.coverage[2024].zero,7);
for(const y of BILATERAL_YEARS){const cells=regionalCorridors(y);assert.equal(cells.length,25);assert.equal(cells.reduce((a,c)=>a+c.pairs,0),2862);assert.equal(cells.reduce((a,c)=>a+(c.total??0),0),BILATERAL_META.coverage[y].total);}
const top=rankedCorridors(2024,30);
assert.equal(top[0].poids,1820882);
assert.equal(top[0].origin,854);
assert.equal(top[0].destination,384);
const csv=corridorCsvRows();
assert.equal(csv.length,2862);
assert.equal(csv.filter(r=>r.stock_2024===null).length,2129);
assert.equal(csv.filter(r=>r.stock_2024===0).length,7);
// The complete documentary records remain available for future analytical
// notes, but the launch UI and public corridor PDF do not publish the seven
// standalone case studies.
assert.equal(corridorCases.length,7);
assert.equal(new Set(corridorCases.map(c=>c.id)).size,7);
for(const c of corridorCases){
  assert.ok(c.countries.every(id=>africaCountryPaths[id]));
  assert.ok(c.url.startsWith('https://')&&c.citation);
  for(const field of ['tag','title','value','unit','date','body','limit','policy'])
    for(const lang of ['fr','en'])assert.equal(typeof c[field][lang],'string');
}
const app=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');
const mobility=readFileSync(new URL('../src/PageMobility.jsx',import.meta.url),'utf8');
const contents=readFileSync(new URL('../src/RouteContents.jsx',import.meta.url),'utf8');
const archived=readFileSync(new URL('../src/CorridorCases.jsx',import.meta.url),'utf8');
assert.ok(archived.includes('export function CorridorCases'));
assert.doesNotMatch(app+'\n'+mobility,/CorridorCases\.jsx|<CorridorCases\b/);
assert.match(mobility,/id="corridor-field-observations"/);
assert.match(contents,/\['corridor-field-observations','Données nationales','National data'\]/);
assert.doesNotMatch(contents,/\['corridor-cases'/);
for(const key of ['corridor-cases','etudes-de-cas','case-studies','etudes-de-cas-sur-les-mobilites-transfrontalieres','case-studies-of-cross-border-mobility','sept-realites-de-mobilite-sept-facons-de-les-documenter','seven-mobility-realities-seven-ways-to-document-them','au-dela-des-stocks','beyond-migration-stocks'])assert.equal(editorialAnchors[key],'corridor-field-observations');
for(const lang of ['fr','en']){
  const pdf=buildReport({id:'corridors',items:top},lang);
  assert.ok(pdf.blocks.some(b=>b.rows?.length===top.length));
  assert.ok(!pdf.blocks.some(b=>/Ghana|Ouganda|Uganda/.test(b.title)));
  assert.ok(pdf.sources.some(([,url])=>url?.endsWith('#national-sources')));
  const reportContent=JSON.stringify(pdf.blocks);
  for(const c of corridorCases)assert.ok(!reportContent.includes(c.title[lang]),'archived case study must not be published in the corridor report');
  const blob=renderReport(pdf);
  assert.equal(blob.type,'application/pdf');
  const body=await blob.text();
  assert.ok(body.length>10000&&body.startsWith('%PDF-1.4'));
  assert.doesNotMatch(body,/\b(?:undefined|NaN)\b|\[object Object\]/);
  assert.ok(body.includes('/Subtype /Link'));
}
console.log('2,862 directed pairs, 8 years, nulls and zeros distinguished, total reconciled, 7 archived case studies, launch navigation and 2 corridor PDFs verified.');
const {BILATERAL_META:metadata,BILATERAL_YEARS:years}=await import('../src/data/bilateralMeta.js');
assert.deepEqual(metadata,BILATERAL_META);
assert.deepEqual(years,BILATERAL_YEARS);
const {selectCorridors,reversePair,pairKey,compatibleFilters,allowedEndpoint}=await import('../src/data/corridorSelection.js');
const defaultView=selectCorridors({year:2024});
assert.equal(defaultView.selected,null);
assert.equal(defaultView.top.length,10);
const largest=defaultView.top[0];
assert.equal(pairKey(reversePair(largest)),'384-854');
assert.equal(reversePair(largest)[9],574409);
const pinned=selectCorridors({year:1990,selection:pairKey(largest)});
assert.equal(pairKey(pinned.selected),pairKey(largest));
for(const [i,year] of years.entries())for(const id of new Set(BILATERAL_ROWS.map(r=>r[0])))for(const [endpoint,col] of [['origin',0],['destination',1]]){
  const v=selectCorridors({year,[endpoint]:String(id)});
  const expected=BILATERAL_ROWS.filter(r=>r[col]===id&&Number.isFinite(r[i+2])&&r[i+2]>0).sort((a,b)=>b[i+2]-a[i+2]).slice(0,10);
  assert.deepEqual(v.top,expected);
  assert.equal(v.selected,null);
  assert.equal(v.candidates.length,53);
}
const missing=BILATERAL_ROWS.find(r=>r[9]===null);
const missingView=selectCorridors({year:2024,selection:pairKey(missing)});
assert.equal(missingView.selected[9],null);assert.ok(missingView.listed.includes(missing));
const zero=BILATERAL_ROWS.find(r=>r[9]===0);
const zeroView=selectCorridors({year:2024,selection:pairKey(zero)});
assert.equal(zeroView.selected[9],0);assert.ok(zeroView.listed.includes(zero));
assert.deepEqual(compatibleFilters('504','12','af_south'),['504','all']);
assert.equal(allowedEndpoint('12','504','af_south'),false);
assert.equal(allowedEndpoint('710','504','af_south'),true);
console.log('Métadonnées légères cohérentes, sélection maintenue et inversion exacte, filtres compatibles, zéro et absence conservés.');
