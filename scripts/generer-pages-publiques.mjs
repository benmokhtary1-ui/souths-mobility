import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {pages,langs,htmlFor,sitemapXML} from './seo-pages.mjs';

const mode=process.argv.includes('--source')?'source':'dist';
const dir=mode==='source'?'.':'dist',index=join(dir,'index.html'),template=readFileSync(index,'utf8');
if(!template.includes('<!-- SEO_HEAD_START -->')||!template.includes('<!-- SEO_BODY_END -->'))throw Error('SEO template markers missing');
if(new Set(pages.flatMap(p=>Object.values(p.paths))).size!==pages.length*2)throw Error('Duplicate public routes');
const write=(path,text)=>{mkdirSync(dirname(path),{recursive:true});writeFileSync(path,text);};
const home=pages.find(x=>x.key==='home');
write(index,htmlFor(template,home,'fr'));
write(mode==='source'?'public/sitemap.xml':'dist/sitemap.xml',sitemapXML());
if(mode==='dist'){
 let bytes=0;
 for(const page of pages)for(const lang of langs){
  const html=htmlFor(template,page,lang);
  const file=join(dir,page.paths[lang].slice(1)+'.html');
  write(file,html);bytes+=Buffer.byteLength(html);
 }
 console.log(pages.length*2+' routes statiques, '+(bytes/1024/1024).toFixed(2)+' Mio HTML (un seul ensemble JS/CSS).');
}
