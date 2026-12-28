import assert from 'node:assert/strict';
import {existsSync,readdirSync,readFileSync} from 'node:fs';
import {countryData} from '../src/data/countries.js';
import {corridorCases} from '../src/data/corridorCases.js';
import {editorialAnchors} from '../src/data/editorialAnchors.js';

const files=readdirSync('src',{recursive:true}).filter(p=>/\.(?:jsx?|css)$/.test(p));
const text=files.map(p=>readFileSync('src/'+p,'utf8')).join('\n');
const jsx=files.filter(p=>/\.(?:jsx?)$/.test(p)).map(p=>readFileSync('src/'+p,'utf8')).join('\n');

// Unused logos and the template sprite must not be redeployed. Every
// retained public logo has an active source reference.
const logos=readdirSync('public/logos').sort();
assert.equal(logos.length,20);
const strip=readFileSync('src/SourceStrip.jsx','utf8');
assert.equal(new Set([...strip.matchAll(/\/logos\/([\w.-]+)/g)].map(m=>m[1])).size,12);
assert.ok(strip.includes('aria-hidden={copy===1')&&strip.includes('setPaused('));
assert.ok(readFileSync('src/source-strip.css','utf8').includes('prefers-reduced-motion:reduce'));
for(const file of logos)assert.ok(jsx.includes('/logos/'+file),'retained logo is referenced: '+file);
for(const [,file] of text.matchAll(/\/logos\/([\w.-]+\.(?:png|jpg|svg|webp))/g))assert.ok(existsSync('public/logos/'+file),'missing logo: '+file);
assert.ok(!existsSync('src/AtlasTour.jsx')&&!existsSync('public/icons.svg'));
assert.doesNotMatch(jsx,/const institutionLogos\b|const InstitutionLogo\b|const VerdictMark\b/);
assert.doesNotMatch(jsx,/className="national-batch-history"|className="project-method-return"/);
assert.equal(editorialAnchors['national-lot-history'],'national-sources');
assert.match(jsx,/report\.id==='national-map' \? tr\(\{fr:'Carte nationale et sources \(PDF\)'/);

const countries=Object.values(countryData).flat();
assert.equal(countries.length,54);
for(const c of countries)assert.ok(existsSync('public/flags/'+c.iso2.toLowerCase()+'.svg'),'missing flag: '+c.iso2);
assert.equal(corridorCases.length,7,'research cases remain archived');
const summary=JSON.parse(readFileSync('public/data/national-sources/summary.json','utf8'));
assert.equal(summary.records.length,54);
assert.equal(summary.totals.observations,107302);
assert.ok(summary.lots.length>0,'research-batch history remains in the documentary register');
console.log('Nettoyage : '+logos.length+' emblèmes utilisés, 54 drapeaux, 7 cas archivés, 54 dossiers et 107302 entrées préservés ; aucun visuel référencé ne manque.');
