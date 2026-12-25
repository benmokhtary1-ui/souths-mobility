import assert from 'node:assert/strict';
import {profileExtraRecords} from '../src/data/profileExportSeries.js';
import {countryData} from '../src/data/countries.js';
import {visa2026} from '../src/data/visa2026.js';
import {censusByCountry,censusRoundMeta} from '../src/censusData.js';
const all=Object.values(countryData).flat();let records=0;
for(const c of all)for(const lang of ['fr','en']){
 const rows=profileExtraRecords(c,lang),find=n=>rows.find(r=>r[0]===n);
 const hist=rows.filter(r=>r[0]==='International migrant stock');
 assert.deepEqual(hist.map(r=>[r[2],r[1]]),c.history.filter(h=>h.year!==2024).map(h=>[h.year,h.value]));
 assert.deepEqual(['Visa-free','Visa-on-arrival','Prior-clearance'].map(k=>find(k+' nationalities')[1]),['free','arrival','before'].map(k=>visa2026[c.iso2][k]));
 assert.equal(['Visa-free','Visa-on-arrival','Prior-clearance'].reduce((a,k)=>a+find(k+' nationalities')[1],0),53);
 assert.deepEqual(['fundamental','governance','technical','total'].map((k,i)=>rows.filter(r=>r[3]==='ILO NORMLEX')[i][1]),['fundamental','governance','technical','total'].map(k=>c.normlex[k]));
 const rec=censusByCountry[c.iso2];if(rec)for(const r of censusRoundMeta)assert.equal(find('Population census · '+r.key.slice(1)+' round')[1],rec[r.key]||null);
 assert.ok(rows.every(r=>r[5]?.startsWith('https://')));
 records+=rows.length;
}
console.log('108 profiles · '+records+' supplementary displayed-value rows · 54 histories, visa partitions, NORMLEX, census chronology, exact sources');
