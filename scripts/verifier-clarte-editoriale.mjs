import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {sectionIntro} from '../src/editorial.js';
const keys=['atlas','evidence','sources','data','forced','labour','climat','corridors','governance','au','recs','matrix','sdgs','gcm','gcr','about','library','glossary','methodology'];
for(const key of keys) for(const lang of ['fr','en']){
  const {desc,title,highlight}=sectionIntro(key,lang);
  assert.ok(title && highlight, key+' '+lang);
  assert.ok(desc.split(/\s+/).length>=35, key+' '+lang);
  assert.match(desc,/[.!?]$/);
  assert.ok(!/\b(?:Choisissez|Sélectionnez|Commencez|Choose|Select|Begin with)\b/.test(desc), key+' : contextual prose rather than control instructions');
  assert.ok((desc.match(/[.!?](?=\s|$)/g)||[]).length>=2,key+' '+lang);
  assert.ok(key==='evidence'||!desc.includes('{'),key);
}
const app=readFileSync('src/App.jsx','utf8')+'\n'+readFileSync('src/PageProfile.jsx','utf8');
const about=readFileSync('src/PageAbout.jsx','utf8');
assert.match(about,/!methodOpen&&!noteOpen&&<section className="framing-essay about-project-overview"/);
assert.match(about,/noteOpen&&<DeferredPage/);
assert.match(app,/legacyProject/);
assert.match(app,/identityHash/);
assert.equal((app.match(/profile-reading-note/g)||[]).length,5);
const mobility=readFileSync('src/PageMobility.jsx','utf8');
assert.ok(mobility.indexOf('id="corridor-global-context"')<mobility.indexOf('data-reading-bridge="corridors"'));
assert.ok(mobility.indexOf('id="forced-stock"')<mobility.indexOf('data-reading-bridge="forced"'));
assert.ok(mobility.indexOf('id="climate-stock"')<mobility.indexOf('data-reading-bridge="climate"'));
const data=readFileSync('src/PageData.jsx','utf8');
assert.match(data,/data-reading-bridge="comparison"/);
console.log('19 introductions bilingues, cinq ouvertures de fiche, séparation de la note et de la présentation, transitions et anciennes ancres contrôlées.');
