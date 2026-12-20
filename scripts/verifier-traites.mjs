import assert from 'node:assert/strict';
import { countryData } from '../src/data/countries.js';
import { treatyLists, recordedDeposits } from '../src/data/treatyLists.js';

const countries = Object.values(countryData).flat();
const codes = countries.map(c => c.iso2).sort();
assert.equal(new Set(codes).size, 54);
const expected = { constitutive:54, abuja:49, refugees_1969:46, kampala:33, free_movement:4, zlecaf:48 };
for (const [key, total] of Object.entries(expected)) {
  const { records, asOf, url } = treatyLists[key];
  assert.equal(new URL(url).hostname, 'au.int');
  assert.deepEqual(Object.keys(records).sort(), codes);
  for (const date of Object.values(records)) {
    if (date === null || date === 'signed') continue;
    assert.equal(new Date(date).toISOString().slice(0,10), date);
    assert.ok(date <= asOf, key + ' ' + date);
  }
  assert.equal(countries.filter(c => c.au_treaties[key]).length, total, key);
}
for (const c of countries) assert.deepEqual(c.au_treaties, recordedDeposits(c.iso2));
assert.equal(treatyLists.refugees_1969.records.ly, '1981-07-17');
assert.equal(treatyLists.refugees_1969.records.na, 'signed');
for (const iso of ['gn','cd']) assert.equal(recordedDeposits(iso).abuja, true);
for (const iso of ['dj','ss']) assert.equal(treatyLists.abuja.records[iso], 'signed');
console.log('54 pays · 6 listes · 324 statuts contrôlés');
