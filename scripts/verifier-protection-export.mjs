import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {countryData} from '../src/data/countries.js';
import {unhcrByCountry} from '../src/unhcrData.js';
import {buildReport} from '../src/pdf/reports.js';
const all=Object.values(countryData).flat(),keys=['refugees','asylum','stateless','idps'];
const src=readFileSync('src/PageMobility.jsx','utf8');
for(const k of ['refugies','demandeurs_asile','apatrides','deplaces_internes'])assert.ok(src.includes('hcr_'+k+'_2014'));
for(const lang of ['fr','en']){
 const doc=buildReport({id:'forced',items:all},lang);
 const table=doc.blocks.filter(b=>b.rows&&b.title?.match(/(?:protection internationale|international protection).*20(?:14|24)/i));
 assert.equal(table.length,2);
 for(const [idx,year] of [2024,2014].entries()){
  assert.equal(table[idx].rows.length,54);
  for(const c of all){
   const row=table[idx].rows.find(r=>r[0]===c.name[lang]);
   assert.ok(row,c.iso2);
   const vals=keys.map(k=>unhcrByCountry[c.iso2]?.[year]?.[k]);
   for(let i=0;i<4;i++){
    const actual=row[i+1],expected=vals[i];
    if(expected==null)assert.match(String(actual),/^—$|^–$|^$/);
    else assert.equal(Number(String(actual).replace(/[\s\u202f\u00a0,]/g,'')),expected,c.iso2+' '+keys[i]+' '+year);
   }
  }
 }
}
console.log('HCR: two dated country tables per language; all 432 category values per language preserved, including true zero and missing.');
