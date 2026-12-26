import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {auCommonPositions,auInstitutionMechanisms,auMechanismGroups,auExternalDialogues,auProcessExample} from '../src/data/auGovernanceRegister.js';
import {stcSessions,stcExtraordinarySessions,stcSessionSources,pafomSessions} from '../src/data/institutionSessions.js';
const read=f=>readFileSync(f,'utf8');
const ui=read('src/AuGovernanceRegister.jsx'),gov=read('src/PageGovernance.jsx'),css=read('src/au-register.css'),idx=read('src/RouteContents.jsx');
assert.equal(auCommonPositions.length,11);
assert.equal(auInstitutionMechanisms.length,13);
assert.equal(auExternalDialogues.length,4);
assert.equal(auProcessExample.steps.length,4);
assert.deepEqual([...auMechanismGroups.flatMap(g=>g.ids)].sort(),auInstitutionMechanisms.map(m=>m.id).sort());
assert.equal(new Set(auCommonPositions.map(m=>m.id)).size,auCommonPositions.length);
for(const row of [...auCommonPositions,...auInstitutionMechanisms,...auExternalDialogues]){
 for(const lang of ['fr','en']){
  assert.ok(row.title[lang]&&row.reading[lang]&&row.refs.length);
  for(const r of row.refs){assert.ok(r.label[lang]);const u=new URL(typeof r.url==='string'?r.url:r.url[lang]);assert.equal(u.protocol,'https:');}
 }
}
assert.equal(stcSessions.length,5);assert.equal(stcExtraordinarySessions.length,1);assert.equal(stcSessionSources.length,5);assert.equal(pafomSessions.length,9);
const stc=auInstitutionMechanisms.find(m=>m.id==='stc'),pafom=auInstitutionMechanisms.find(m=>m.id==='pafom'),pap=auInstitutionMechanisms.find(m=>m.id==='pap');
assert.match(stc.limit.fr,/sixième session ordinaire est prévue en 2027/);assert.match(pafom.role.fr,/interétatique/);assert.match(pap.role.fr,/parlementaires/);
assert.match(auCommonPositions.find(d=>d.id==='valletta').reference.fr,/avant-projet révisé/);
assert.match(auCommonPositions.find(d=>d.id==='marrakech-gcm').limit.fr,/identité mot à mot/);
assert.match(auCommonPositions.find(d=>d.id==='capmd-revised').limit.fr,/texte intégral final n’a pas été vérifié/);
for(const id of ['au-legal-reading','au-instruments','au-common-positions','au-deposit-matrix','au-institutions','au-implementation']){
 assert.ok(gov.includes('id="'+id+'"')||ui.includes('id="'+id+'"'));assert.ok(idx.includes("'"+id+"'"));
}
assert.ok(gov.includes('stcExtraordinarySessions.map')&&gov.includes('stcSessionSources[idx]'));
assert.ok(css.includes('au-chapter-heading')&&css.includes('max-width:700px'));
console.log('UA : 6 chapitres, 11 positions, 13 mécanismes classés, 4 dialogues, processus documenté, 5 sessions ordinaires et 1 extraordinaire distinctes, références FR/EN.');
