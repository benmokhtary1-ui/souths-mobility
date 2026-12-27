import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {nationalObservations} from '../src/data/nationalIndicators.js';
import {nationalFacets,groupNationalRows,flattenNationalGroups,nationalPage,nationalAnchorPage,NATIONAL_PAGE_SIZE} from '../src/data/nationalPagination.js';
import {nationalInternationalReference} from '../src/data/nationalInternationalReferences.js';
const records=JSON.parse(readFileSync('public/data/national-sources/registry.json','utf8')).records;
function verify(rows){
 const ordered=flattenNationalGroups(groupNationalRows(rows));
 assert.equal(ordered.length,rows.length);
 const pages=nationalPage(ordered).pages;
 const concatenated=[];
 for(let i=0;i<pages;i++){
  const p=nationalPage(ordered,i);assert.ok(p.rows.length<=NATIONAL_PAGE_SIZE);concatenated.push(...p.rows);
  for(const r of p.rows)assert.equal(nationalAnchorPage(ordered,r.source.observationId),i);
 }
 assert.deepEqual(concatenated,ordered);assert.equal(new Set(concatenated.map(r=>r.source.observationId)).size,rows.length);
}
for(const r of records)verify(nationalObservations(r,{numericOnly:false}));
verify(Array.from({length:5001},(_,i)=>({source:{observationId:'fixture-'+i,reportKey:'r'+(i%7),url:'https://example.org',pageTable:'t'+(i%11),sourceOrigin:'national'}})));
assert.equal(nationalInternationalReference('ma','work_permits','C'),null);
assert.equal(nationalInternationalReference('ma','foreign_birth_female','C R'),null);
assert.equal(nationalInternationalReference('ma','foreign_citizens_female','B R'),null);
assert.ok(nationalInternationalReference('ma','foreign_citizens_female','C R'));
assert.equal(nationalInternationalReference('ma','population_total','C R').date,'2025-07-01');
console.log('Pagination exacte et ancres contrôlées sur 54 dossiers et 5001 lignes synthétiques ; références internationales séparées, sans repli entre concepts.');
for(const record of records){
 const rows=nationalObservations(record,{numericOnly:false});
 const filters={theme:'all',category:'all',report:'all',quality:'partial',origin:'national'};
 const {counts,rows:selected}=nationalFacets(rows,filters);
 const national=r=>r.source.sourceOrigin==='national';
 const partial=r=>Number.isFinite(r.source.value)&&r.source.sourceStatus==='partial';
 assert.deepEqual(selected,rows.filter(r=>national(r)&&partial(r)));
 assert.equal(counts.quality.get('all')||0,rows.filter(national).length);
 assert.equal(counts.origin.get('all')||0,rows.filter(partial).length);
 assert.equal(counts.report.get('all')||0,selected.length);
 assert.equal(nationalPage(rows,Number.MAX_SAFE_INTEGER).rows.at(-1),rows.at(-1));
}
console.log('Filtres croisés, compteurs et dernière page contrôlés pour les 54 dossiers.');
