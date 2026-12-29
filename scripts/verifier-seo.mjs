import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {pages,langs,ORIGIN,metadata,sitemapXML} from './seo-pages.mjs';
import {searchMetadata} from '../src/data/searchTopics.js';
import {MPFA,PAFOM} from '../src/data/governanceTopics.js';
import {openingNote} from '../src/data/openingNote.js';
import {nationalIndex} from '../src/data/nationalIndex.js';
import {nationalValue} from '../src/data/nationalIndicators.js';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const sitemap=readFileSync('public/sitemap.xml','utf8');
assert.equal(sitemap,sitemapXML(),'regenerate the source sitemap: node scripts/generer-pages-publiques.mjs --source');
assert.equal(pages.filter(p=>p.country).length,54);
assert.equal(pages.filter(p=>p.claim).length,78);
const known=new Set(pages.flatMap(p=>langs.map(l=>p.paths[l])));
assert.equal(known.size,pages.length*2);
assert.equal([...sitemap.matchAll(/<loc>/g)].length,known.size);
// Migration: the root, all canonicals and x-default use the new domain and
// English by default. French URLs remain individually indexable.
assert.equal(ORIGIN,'https://afromobility.org');
const root=readFileSync('index.html','utf8');
assert.match(root,/<html lang="en">/);
assert.ok(root.includes('rel="canonical" href="'+ORIGIN+'/en/home"'));
assert.ok(root.includes('hreflang="x-default" href="'+ORIGIN+'/en/home"'));
assert.doesNotMatch(sitemap,/souths-mobility\.vercel\.app/);
assert.ok(readFileSync('public/robots.txt','utf8').includes('Sitemap: '+ORIGIN+'/sitemap.xml'));
for(const p of pages) assert.ok(sitemap.includes('hreflang="x-default" href="'+ORIGIN+p.paths.en+'"'));

const doBuild=process.argv.includes('--dist');
for(const file of ['apercu-partage.png','apercu-partage-en.png']){
 const png=readFileSync('public/'+file);
 assert.equal(png.readUInt32BE(16),1200);assert.equal(png.readUInt32BE(20),630);
 assert.ok(png.length<1024*1024,'share preview exceeds one MiB');
 if(doBuild)assert.deepEqual(readFileSync('dist/'+file),png);
}
if(doBuild)assert.equal(readFileSync('dist/sitemap.xml','utf8'),sitemap);
let bytes=0,scripts,css;
const titles=new Set();
for(const page of pages)for(const lang of langs){
 const m=metadata(page,lang);
 assert.ok(m.title.length>10&&m.desc.length>10);
 assert.ok(!titles.has(m.title),'duplicate search title: '+m.title);
 titles.add(m.title);
 const runtime=searchMetadata({path:page.paths[lang],lang,country:page.country?.name[lang],claim:page.claim});
 assert.equal(runtime.title,m.title,'client/search title mismatch');
 assert.equal(runtime.description,m.desc,'client/search description mismatch');
 assert.ok(sitemap.includes('<loc>'+esc(m.url)+'</loc>'));
 for(const l of langs)assert.ok(sitemap.includes('hreflang="'+l+'" href="'+ORIGIN+page.paths[l]+'"'));
 if(!doBuild)continue;
 const html=readFileSync('dist'+page.paths[lang]+'.html','utf8');
 bytes+=Buffer.byteLength(html);
 assert.match(html,new RegExp('<html lang="'+lang+'">'));
 assert.ok(html.includes('<title>'+esc(m.title)+'</title>')&&html.includes('rel="canonical" href="'+m.url+'"'));
 assert.ok(html.includes('property="og:url" content="'+m.url+'"'));
 assert.equal((html.match(/rel="canonical"/g)||[]).length,1);
 assert.ok(html.includes('name="twitter:card" content="summary_large_image"'));
 assert.ok(html.includes('og:image:width" content="1200"'));
 const share=ORIGIN+(lang==='en'?'/apercu-partage-en.png':'/apercu-partage.png');
 assert.ok(html.includes('property="og:image" content="'+share+'"')&&html.includes('name="twitter:image" content="'+share+'"'));
 for(const l of langs)assert.ok(html.includes('hreflang="'+l+'" href="'+ORIGIN+page.paths[l]+'"'));
 assert.ok(html.includes('hreflang="x-default" href="'+ORIGIN+page.paths.en+'"'));
 const data=JSON.parse(html.match(/id="amh-structured-data"[^>]*>([^<]*)<\/script>/)[1]);
 assert.ok(data['@graph'].some(n=>n.url===m.url&&n.inLanguage===lang&&n['@type']===page.type));
 const scriptTags=[...html.matchAll(/<script type="module" crossorigin src="([^"]+)"/g)].map(r=>r[1]);
 const cssTags=[...html.matchAll(/<link rel="stylesheet" crossorigin href="([^"]+)"/g)].map(r=>r[1]);
 assert.ok(scriptTags.length>0&&cssTags.length>0);
 if(scripts){assert.deepEqual(scriptTags,scripts);assert.deepEqual(cssTags,css);}
 else {scripts=scriptTags;css=cssTags;}
 for(const asset of [...scriptTags,...cssTags])assert.ok(existsSync('dist'+asset));
 assert.match(html,/<main id="secours"(?: data-section="(?:home|about)")?>/);
 for(const match of html.matchAll(/href="(\/(?:fr|en)\/[^"#?]+)"/g))assert.ok(known.has(match[1]),'Unknown internal anchor: '+match[1]);
 if(page.country){
  const entry=nationalIndex[page.country.iso2];
  for(const point of [entry.primary,entry.birth,entry.citizenship].filter(Boolean)){
   const s=point.source;
   assert.ok(html.includes(esc(nationalValue(s,lang)))&&html.includes(esc(s.referenceDate))&&html.includes(esc(s.url)));
  }
  assert.ok(html.includes('/data/national-sources/'+page.country.iso2+'.csv.gz'));
 }
 if(page.claim)assert.ok(html.includes(esc(page.claim.narrative[lang]))&&html.includes(esc(page.claim.verdict[lang]))&&html.includes(esc(page.claim.reality[lang])));
 if(page.key==='au'){
  for(const [id,doc] of [['au-mpfa',MPFA],['au-pafom',PAFOM]]){
   assert.ok(html.includes('id="'+id+'"')&&html.includes(esc(doc.title[lang]))&&html.includes(esc(doc.desc[lang]))&&html.includes(esc(doc.source[lang])));
  }
 }
 if(page.key==='note'){
  const note=openingNote(lang);
  for(const text of [...note.orientation,...note.chapters.flatMap(c=>c.paragraphs),...note.conclusion.paragraphs])assert.ok(html.includes(esc(text)));
  for(const ref of note.referenceList)assert.ok(html.includes(esc(ref.url)));
 }
}
if(doBuild){
 assert.ok(bytes<5*1024*1024,'static reading documents must remain below 5 MiB total');
 console.log(known.size+' routes HTML FR/EN · canonical/hreflang, corpus existants, article intégral, liens et mêmes assets vérifiés · '+(bytes/1024/1024).toFixed(2)+' Mio');
}else console.log(known.size+' routes et sitemap FR/EN synchronisés.');
