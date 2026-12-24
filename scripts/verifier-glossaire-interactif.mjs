import assert from 'node:assert/strict';
import {glossaryMatches} from '../src/data/glossaryMatching.js';
import fs from 'node:fs';
const values=(s,lang)=>glossaryMatches(s,lang).map(m=>[m.key,m.text]);
assert.deepEqual(values('First residence permits, migrant stocks and refugee status.','en'),[['residence','residence permits'],['stock','migrant stocks']]);
assert.deepEqual(values('Les réfugiées et les titres de séjour sont concernés.','fr'),[['refugie','réfugiées'],['residence','titres de séjour']]);
assert.deepEqual(values('Une réfugiée et des réfugiés.','fr'),[['refugie','réfugiée']]);
assert.deepEqual(values('supervisa, recensementiel et diasporaïque','fr'),[]);
assert.deepEqual(values('asylum, visa; asylum and migrant stock','en'),[['asile','asylum'],['visa','visa']]);
assert.deepEqual(values('Les conventions de Kampala et données de l’OIT','fr'),[['oit','OIT']]);
assert.deepEqual(values('Les migrants bénéficient de la Convention de Kampala, puis de visas.','fr'),[['kampala','Convention de Kampala'],['visa','visas']]);
const sentence='État, résidence et titres de séjour; réfugiés.';
for(const m of glossaryMatches(sentence,'fr'))assert.equal(sentence.slice(m.index,m.index+m.text.length),m.text);
const app=fs.readFileSync('src/App.jsx','utf8');
assert.ok(app.includes('!popRef.current?.contains(e.target)'), 'pointer events must not dismiss the source link');
assert.ok(app.includes('aria-controls={open && box ? popId : undefined}'));
assert.ok(app.includes('ouvert&&searchMeta?construireIndex(lang,searchCorpus||{},searchMeta):[]'));
console.log('Glossaire : frontières de mots, pluriels, positions exactes, deux notions distinctes au maximum, accès aux sources.');
const {PLAIN_TERMS}=await import('../src/data/plainTerms.js');
for(const [key,term] of Object.entries(PLAIN_TERMS)){
  assert.ok(term.fr&&term.en&&term.label.fr&&term.label.en,key);
  if(term.source)assert.ok(/^https:\/\//.test(term.source.url),key);
}
assert.match(PLAIN_TERMS.pdi.fr,/déjà migré entre États/);
assert.match(PLAIN_TERMS.pdi.en,/previously migrated between states/);
assert.match(PLAIN_TERMS.residence.fr,/conditions et la durée/);
assert.match(PLAIN_TERMS.apd.en,/Concessional public financing/);
assert.ok(PLAIN_TERMS.cedeao.source.url.includes('treaties.un.org'));
console.log('Définitions contextuelles : cohérence bilingue et références juridiques directes.');
