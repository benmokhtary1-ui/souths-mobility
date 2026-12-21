import assert from 'node:assert/strict';
import { countryData } from '../src/data/countries.js';
import { visa2026 } from '../src/data/visa2026.js';

const countries = Object.values(countryData).flat();
assert.equal(countries.length, 54);
assert.deepEqual(countries.map(c => c.iso2).sort(), Object.keys(visa2026).sort());
const rows = Object.values(visa2026);
for (const { iso2, avoi } of countries) {
  const { free, arrival, before, score, rank } = visa2026[iso2];
  assert.ok([free, arrival, before].every(n => Number.isInteger(n) && n >= 0), iso2);
  assert.equal(free + arrival + before, 53, iso2);
  assert.equal(Number(((free + 0.8 * arrival) / 53).toFixed(3)), score, iso2);
  assert.equal(rank, 1 + rows.filter(row => row.score > score).length, iso2);
  assert.equal(avoi, Number((score * 100).toFixed(1)), iso2);
}
assert.equal((100 * rows.reduce((s, r) => s + r.free, 0) / (54 * 53)).toFixed(1), '30.5');
console.log('AVOI 2026 · 54 pays, 2 862 combinaisons, scores et rangs vérifiés.');
