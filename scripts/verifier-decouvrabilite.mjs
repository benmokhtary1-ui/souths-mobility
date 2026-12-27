import assert from 'node:assert/strict';
import {pages,langs,metadata,htmlFor,ORIGIN} from './seo-pages.mjs';
import {applyPageMetadata} from '../src/pageMetadata.js';
import {claimSearchIds} from '../src/data/claimSearchLabels.js';
import {evidenceCheckData} from '../src/narrativesData.js';
import {claimLinkedReferences} from '../src/data/claimReferences.js';
import {homeKeyFigures} from '../src/data/homeKeyFigures.js';
import {globalContext} from '../src/data/globalContext.js';
import {destinationDetail} from '../src/data/destinationDistribution.js';
import {nationalIndex} from '../src/data/nationalIndex.js';
import {nationalDocumentPortal} from '../src/data/nationalSummary.js';
import {readFileSync,existsSync} from 'node:fs';
const template='<!-- SEO_HEAD_START --><!-- SEO_HEAD_END --><!-- SEO_BODY_START --><!-- SEO_BODY_END -->';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
assert.deepEqual([...claimSearchIds].sort(),evidenceCheckData.map(c=>c.id).sort());
const nodes=new Map(),structured={dataset:{},textContent:''};
globalThis.document={title:'',createElement(tag){return {tag,attrs:{},setAttribute(k,v){this.attrs[k]=v}}},head:{
 querySelector(q){return q==='#amh-structured-data'?structured:nodes.get(q)||null;},
 append(node){const query=node.tag==='meta'?'meta['+(node.attrs.name?'name':'property')+'="'+(node.attrs.name||node.attrs.property)+'"]':'link[rel="'+node.rel+'"]'+(node.hreflang?'[hreflang="'+node.hreflang+'"]':'');nodes.set(query,node);}
}};
let count=0,refs=0,alternates=0,oldLengths=[],newLengths=[];
const staticDist=process.argv.includes('--dist');
for(const page of pages)for(const lang of langs){
 const m=metadata(page,lang),path=page.paths[lang];
 const html=staticDist?readFileSync('dist'+path+'.html','utf8'):htmlFor(template,page,lang);
 applyPageMetadata({title:m.title,description:m.desc,lang,path,alternatePath:page.paths[lang==='en'?'fr':'en']});
 assert.equal(document.title,m.title);assert.equal(nodes.get('link[rel="canonical"]').href,m.url);
 assert.equal(nodes.get('meta[property="og:description"]').attrs.content,m.desc);
 const built=JSON.parse(html.match(/id="amh-structured-data"[^>]*>([^<]*)<\/script>/)[1]);
 assert.deepEqual(JSON.parse(structured.textContent),built,'client/static JSON-LD '+path);
 const graph=built['@graph'],resource=graph[1];
 assert.equal(resource['@type'],page.type);
 assert.equal(resource.url,m.url);
 if(page.key!=='home'){
  const trail=graph.find(x=>x['@type']==='BreadcrumbList').itemListElement;
  assert.equal(trail.at(-1).item,m.url);
  assert.equal(trail[0].item,ORIGIN+pages.find(p=>p.key==='home').paths[lang]);
  trail.forEach((item,i)=>{assert.equal(item.position,i+1);assert.ok(pages.some(p=>Object.values(p.paths).some(v=>ORIGIN+v===item.item)))});
 }
 if(page.key==='sources'){assert.equal(resource.distribution.length,55);for(const item of resource.distribution)assert.ok(existsSync('public'+new URL(item.contentUrl).pathname));}
 if(page.claim||page.key==='evidence'){
  const claim=page.claim||evidenceCheckData[0];
  assert.ok(html.includes(esc(claim.narrative[lang]))&&html.includes(esc(claim.verdict[lang])));
  for(const r of claimLinkedReferences(claim,lang)){assert.ok(html.includes(esc(r.url)),claim.id+': '+r.url);refs++;}
  if(page.claim){
   oldLengths.push(claim.narrative[lang].length+(lang==='fr'?15:12)+23);
   newLengths.push(m.title.length);
   assert.ok(m.title.length<=110,m.title);
   assert.notEqual(m.title,(lang==='fr'?'Vérification : ':'Fact check: ')+claim.narrative[lang].replace(/\.$/,'')+' | African Mobility Hub');
  }
 }
 if(page.country){
  for(const pointer of [nationalIndex[page.country.iso2].primary,nationalIndex[page.country.iso2].birth,nationalIndex[page.country.iso2].citizenship].filter(Boolean)){
   const s=pointer.source,alt=nationalDocumentPortal(s);
   assert.ok(html.includes('id="national-observation-'+esc(s.observationId)+'"'));
   if(alt){assert.ok(html.includes(esc(alt)));alternates++;}
  }
 }
 if(page.key==='home'){
  assert.ok(html.includes(esc(globalContext(lang).origin))&&html.includes(esc(destinationDetail(lang,true))));
  for(const r of homeKeyFigures(lang)){assert.ok(html.includes(esc(r.value))&&html.includes(esc(r.label))&&html.includes(esc(r.source)));}
 }
 count++;
}
const claim=pages.find(p=>p.key==='claim-045'),m=metadata(claim,'fr');
applyPageMetadata({title:m.title,description:m.desc,lang:'fr',path:claim.paths.fr,alternatePath:claim.paths.en});
applyPageMetadata({title:'Vérification',description:'En cours',lang:'fr',path:claim.paths.fr,alternatePath:claim.paths.en,preserveExisting:true});
assert.equal(document.title,m.title);
const avg=xs=>Math.round(xs.reduce((a,b)=>a+b,0)/xs.length);
console.log(count+' métadonnées HTML/SPA et fil d’Ariane concordants ; '+refs+' références liées dans les affirmations FR/EN ; '+alternates+' accès alternatifs de fiches ; titres des affirmations '+avg(oldLengths)+' → '+avg(newLengths)+' caractères moyens.');
