import assert from 'node:assert/strict';
import { countryData } from '../src/data/countries.js';
import { countryRecAffiliations } from '../src/data/recMembers.js';
import { visa2026 } from '../src/data/visa2026.js';
import { makeStayMatrix, stayNotes } from '../src/data/stayNotes.js';

const all = makeStayMatrix(countryData);
const codes = all.flatMap(g => g.countries.map(c => c.iso2)).sort();
assert.equal(new Set(codes).size, 54);
assert.deepEqual(all.map(g=>g.countries.length), [6,15,9,14,10]);
for (const dataset of [countryRecAffiliations, stayNotes, visa2026]) {
  assert.deepEqual(Object.keys(dataset).sort(), codes);
}
const expected = {uma:[5,181],censad:[24,479],comesa:[21,474],cedeao:[12,681],ceeac:[10,265],sadc:[16,496],cae:[8,541],igad:[7,460]};
for (const [id,[count,score]] of Object.entries(expected)) {
  const members = codes.filter(c=>countryRecAffiliations[c].includes(id));
  assert.equal(members.length,count,id);
  const sum = members.reduce((s,c)=>s+Math.round(visa2026[c].score*1000),0);
  assert.equal(Math.round(sum/count),score,id);
}
for (const c of Object.values(stayNotes)) {
  assert.equal(new URL(c.url).protocol,'https:');
  assert.ok(['national','regional'].includes(c.scope));
  for (const field of [c.threshold,c.instrument,c.tableNotes]) assert.ok(field.fr && field.en);
}
for (const [query,n] of [['',54], ['maroc',1], ['Kenya',1], ['CEMAC',6], ['ECOWAS',11], ['Afrique australe',10], ['zzzz',0]]) {
  assert.equal(makeStayMatrix(countryData,query).flatMap(g=>g.countries).length,n,query);
}
console.log('54 fiches, 8 CER, scores et filtres de la matrice vérifiés.');
