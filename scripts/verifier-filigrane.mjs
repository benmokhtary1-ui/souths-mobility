import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pages,langs,htmlFor} from './seo-pages.mjs';
const css=readFileSync('src/home-editorial-spread.css','utf8');
const watermark=readFileSync('public/filigrane-editorial.svg','utf8');
assert.match(css,/transform:scale\(1\.25\)/);
assert.match(css,/transform:scale\(1\.23\)/);
assert.match(css,/transform:scale\(1\.20\)/);
assert.ok(css.includes(':is(main#contenu,main#secours):is([data-section=home],[data-section=about])'));
assert.match(css,/@media screen\s*\{\s*html body :is\(main#contenu,main#secours\):is\(\[data-section=home\],\[data-section=about\]\)\{\s*background-image:url\('\/filigrane-editorial.svg'\)/);
assert.ok(watermark.length<2500&&watermark.includes('Tracé abstrait décoratif')&&watermark.includes('stop-opacity=".14"')&&!watermark.includes('https:')&&!watermark.includes('<use')&&!watermark.includes('landform'));
let targeted=0;
for(const p of pages)for(const lang of langs){
 const h=htmlFor('<!-- SEO_BODY_START --><!-- SEO_BODY_END -->',p,lang);
 const target=p.key==='home'?'home':['about','library','glossary','methodology','note'].includes(p.key)?'about':null;
 if(target){assert.ok(h.includes('<main id="secours" data-section="'+target+'">'),p.key);targeted++;}
 else assert.ok(h.includes('<main id="secours">'),p.key);
}
assert.equal(targeted,12);
console.log('Filigrane limité à 12 pages FR/EN (accueil et cinq lectures À propos), carte 20–25 % plus grande, actif décoratif léger, impression inchangée.');
const reading=readFileSync('src/reading-grid.css','utf8'),about=readFileSync('src/PageAbout.jsx','utf8');
assert.match(reading,/html:not\(\[data-lecture-mesure=courte\]\) body main#contenu\[data-section=about\]\{\s*--amh-composition-prose:64rem/);
assert.ok(about.includes('about-overview-cover')&&about.includes('about-overview-actions')&&about.includes('about-method-direct'));
assert.ok(about.includes('/fr/a-propos/note-de-projet')&&about.includes('/en/about/project-note')&&about.includes('/fr/a-propos/methode')&&about.includes('/en/about/method'));
console.log('À propos : axe extérieur 64 rem, mesure courte préservée, deux accès utiles dans la présentation.');
