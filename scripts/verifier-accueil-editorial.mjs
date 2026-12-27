import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {INTRA_AFRICAIN_UA as intra} from '../src/data/mondeData.js';
import {nationalTotals} from '../src/data/nationalIndex.js';
import {homeEditorial} from '../src/data/homeEditorial.js';
const read=f=>readFileSync(f,'utf8'),home=read('src/HomeOpening.jsx'),figures=read('src/HomeKeyFigures.jsx'),css=read('src/home-editorial-spread.css');
const landing=home.slice(home.indexOf('export function HomeNote'));
assert.ok(landing.indexOf('home-masthead')<landing.indexOf('project-intro-teaser'));
assert.ok(landing.indexOf('project-intro-teaser')<landing.indexOf('<OpeningArt'));
assert.ok(landing.indexOf('<OpeningArt')<landing.indexOf('<HomeKeyFigures'));
assert.ok(landing.indexOf('id="note"')<landing.indexOf('<HomeKeyFigures'));
assert.ok(landing.indexOf('note.home[0]')<landing.indexOf('note.proof.text')&&landing.indexOf('note.proof.text')<landing.indexOf('note.home[1]')&&landing.indexOf('note.home[1]')<landing.indexOf('note.home[2]'));
assert.equal((landing.match(/<OpeningArt /g)||[]).length,1);
assert.match(landing,/nationalTotals\.observations/);
assert.equal(nationalTotals.observations,106813);
assert.equal(intra.serie.length,3);
assert.deepEqual(intra.serie.map(d=>[d.annee,d.part]),[[2015,51.9],[2020,53],[2024,54.4]]);
assert.match(home,/intra\.serie\.map/);assert.match(home,/style=\{\{width:d\.part\+'%'\}\}/);
assert.match(home,/aria-label=\{L\('Part résidant dans un autre des 54 pays africains, par millésime'/);
assert.match(figures,/homeKeyFigures\(lang\)\.map/);
for(const key of ['resident','national','work','transfers','refugees','conflict','disasters','kampala'])assert.ok(read('src/data/homeKeyFigures.js').includes(`id:'${key}'`),key);
assert.match(css,/grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/);
assert.match(css,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
assert.match(css,/prefers-reduced-motion:reduce/);
assert.match(css,/html\[data-theme=nuit\]/);
assert.match(landing,/\/fr\/donnees\/sources#national-sources/);
for(const lang of ['fr','en']){const note=homeEditorial(lang);assert.equal(note.home.length,3);assert.ok(note.proof.url.includes('#page=36'));}
console.log('Accueil : titre magistral, preuve quantitative et série exacte, note et huit repères, cinq accès, continuité des données et sources, mouvement réduit.');
// The first screen must be legible before JavaScript starts.
import {sectionIntro} from '../src/editorial.js';
import {htmlFor,pages} from './seo-pages.mjs';
for(const lang of ['fr','en']){
 const info=sectionIntro('home',lang);
 assert.ok(info.desc.split(/\s+/).length<=36 && info.desc.includes('54'));
 const page=htmlFor('<!-- SEO_BODY_START --><!-- SEO_BODY_END -->',pages.find(p=>p.key==='home'),lang);
 assert.equal((page.match(/<h1[ >]/g)||[]).length,1);
 assert.ok(page.includes(info.title)&&page.includes(info.highlight)&&page.includes(info.desc));
 assert.ok(page.indexOf('class="amh-cover"')>=0 && page.indexOf('class="amh-cover"')<page.indexOf('<nav'));
 assert.ok(page.includes('href="/'+lang+'/atlas"'));
}
assert.ok(landing.indexOf('<MenuSheet')<landing.indexOf('<OpeningArt'));
assert.match(landing,/className="cover-continent"[^>]+alt=""/);
