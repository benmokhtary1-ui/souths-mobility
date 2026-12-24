import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {nationalObservations} from '../src/data/nationalIndicators.js';
import {groupNationalRows,flattenNationalGroups,nationalPage,nationalAnchorPage,NATIONAL_PAGE_SIZE} from '../src/data/nationalPagination.js';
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
