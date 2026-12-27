import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {SEARCH_ANCHORS,rankSearchItems} from '../src/data/searchRanking.js';
const read=p=>readFileSync(p,'utf8');
const app=read('src/App.jsx')+'\n'+read('src/PageProfile.jsx'),seal=read('src/SectionSeal.jsx'),css=read('src/identity.css'),sharing=read('src/SharePage.jsx'),pageExports=read('src/PageExports.jsx'),seo=read('scripts/seo-pages.mjs');
const originalRing='M89.84 73 A46 46 0 1 1 89.84 27';
assert.ok(app.includes(originalRing)&&seal.includes(originalRing));
assert.ok(seal.includes('cx="96" cy="50" r="6.3"')&&seal.includes('aria-hidden="true"'));
assert.ok(app.includes('amh-profile-heading')&&app.includes('amh-section-heading'));
assert.ok(css.includes('--seal-point:var(--editorial-bronze')&&![...css.matchAll(/\banimation\s*:\s*([^;}]+)/g)].some(x=>!x[1].trim().startsWith('none')));
assert.ok(app.includes('PROJECT_CONTACT_EMAIL')&&seo.includes('mailto:'+ "'" + '+PROJECT_CONTACT_EMAIL'));
assert.ok(sharing.includes('shareResourceURL(path,location.origin,location.href)')&&sharing.includes('navigator.share')&&sharing.includes('navigator.clipboard'));
const {shareResourceURL}=await import('../src/data/shareResource.js');
const {publicationYears}=await import('../src/pageMetadata.js');
const {countryChoices}=await import('../src/data/countryChoices.js');
const {pages}=await import('./seo-pages.mjs');
const base='https://souths-mobility.vercel.app';
assert.equal(publicationYears(new Date(2026,11,31)), '2026');
assert.equal(publicationYears(new Date(2027,0,1)), '2026–2027');
for(const lang of ['fr','en']){
 const list=countryChoices(lang);
 assert.equal(new Set(list.map(c=>c.key)).size,54);
 assert.equal(new Set(list.map(c=>c.hint)).size,54);
 const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 for(const c of list)assert.ok(pages.some(p=>p.paths[lang]==='/'+lang+'/atlas/'+slug(c.label)),c.label);
 const atlas='/'+lang+'/atlas';
 const rec=lang==='fr'?'/fr/gouvernance/cer':'/en/governance/recs';
 assert.equal(shareResourceURL(atlas+'?couche=argent&region=af_west&q=x&nq=y#personnel',base),base+atlas+'?couche=argent&region=af_west');
 assert.equal(shareResourceURL(rec+'?cer=cedeao&ref=foo',base),base+rec+'?cer=cedeao');
 assert.equal(shareResourceURL(atlas+'?couche=private&region=unknown#x',base),base+atlas);
 assert.equal(shareResourceURL(atlas+'/ghana?nq=private&couche=ouvre#fiche-m3',base),base+atlas+'/ghana');
}
for(const value of ['//other.invalid/path','https://user@example.net','javascript:void(0)','',null])assert.equal(shareResourceURL(value,base),null);
assert.ok(sharing.includes('closeManual')&&sharing.includes("e.key==='Escape'")&&sharing.includes('trigger.current?.focus()'));
assert.ok(pageExports.includes('sharePath')&&app.includes('<SharePage path='));
assert.ok(seo.includes("apercu-partage-en.png")&&seo.includes("apercu-partage.png"));
for(const file of ['public/apercu-partage.png','public/apercu-partage-en.png']){
 const png=readFileSync(file);assert.equal(png.readUInt32BE(16),1200);assert.equal(png.readUInt32BE(20),630);assert.ok(png.length<256*1024);
}
// Direct searches for the continental instruments must land on the exact
// chapter; the other (glossary, library) results remain accessible.
const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’‘ʼ]/g,"'");
const idx=SEARCH_ANCHORS.map(a=>({type:'page',titre:a.title.fr,cle:normalize(a.title.fr+' '+a.title.en+' '+a.keywords),aliases:a.aliases,aller:{tab:a.tab,view:a.view,page:true,anchor:a.anchor}}));
idx.push({type:'terme',titre:'PAFoM',cle:'pafom définition forum'});
for(const [query,anchor] of [['pafom','au-pafom'],['pofam','au-pafom'],['mpfa','au-mpfa'],['cpma','au-mpfa']]){
 assert.equal(rankSearchItems(idx,query,normalize)[0].aller.anchor,anchor);
}
console.log('Sceau original AMH, déclinaisons accessibles, partage des seules sélections publiques, contact et aperçus bilingues cohérents.');
