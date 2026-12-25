import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {countryData} from '../src/data/countries.js';
import {NORMLEX_SOURCE} from '../src/data/normlexSource.js';
import {nationalProvenance} from '../src/data/exportMetadata.js';
const official=JSON.parse(readFileSync('audits/2026-12-25/normlex-comparative-counts.json','utf8'));
const links=JSON.parse(readFileSync('audits/2026-12-25/normlex-verified.json','utf8'));
const countries=Object.values(countryData).flat();
assert.equal(countries.length,54);assert.equal(official.length,54);assert.equal(links.length,54);
for (const c of countries){
 const row=official.find(x=>x.iso===c.iso2),link=links.find(x=>x.iso===c.iso2);
 assert.equal(row.values.length,1);
 const {fundamental,governance,technical,total,link:url}=c.normlex;
 assert.deepEqual([fundamental,governance,technical,total],row.values[0],c.iso2);
 assert.equal(fundamental+governance+technical,total);
 assert.equal(url,link.url,c.iso2);
 const p=nationalProvenance(c);assert.equal(p.ilo_source_as_of,NORMLEX_SOURCE.consulted);
 assert.equal(p.ilo_source_url,link.url);assert.equal(p.ilo_comparative_table_url,NORMLEX_SOURCE.url);
}
assert.equal(countries.find(x=>x.iso2==='gm').normlex.total,9);
assert.equal(countries.find(x=>x.iso2==='ci').normlex.total,49);
console.log('54 snapshots NORMLEX, 216 category counts, 54 official country sources; two corrected totals, consultation date explicit.');
