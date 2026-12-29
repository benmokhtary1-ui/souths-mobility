import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readingGuide} from '../src/data/projectGuide.js';
import {auCommonPositions,auProgrammeRows,auAgencyRows} from '../src/data/auGovernanceRegister.js';
import {libraryData} from '../src/data/library.js';
import {globalContext,WORLD_CONTEXT} from '../src/data/globalContext.js';
import {canonical,aliases,redirectRules,expectedVercelConfig} from './routage-public.mjs';
const read=p=>readFileSync(p,'utf8');
const conf=JSON.parse(read('vercel.json'));
assert.ok(conf.cleanUrls);
assert.equal(conf.rewrites,undefined,'Unknown URLs must not rewrite to the homepage');
assert.deepEqual(conf,expectedVercelConfig(conf),'Regenerate public redirects: node scripts/routage-public.mjs --write');
assert.ok(redirectRules.length<1024,'Keep redirects within deployment budget');
assert.ok(conf.redirects.some(r=>r.source==='/'&&r.destination==='/en/home'&&r.permanent));
assert.ok(conf.redirects.some(r=>r.has?.some(h=>h.type==='host'&&h.value==='www\\.afromobility\\.org')&&r.destination==='https://afromobility.org/:path*'&&r.permanent));
assert.ok(conf.redirects.some(r=>r.has?.some(h=>h.type==='host'&&h.value==='souths-mobility\\.vercel\\.app')&&r.destination==='https://afromobility.org/:path*'&&r.permanent));

assert.equal(canonical.size,304);
for(const [alias,destination] of aliases){assert.ok(!canonical.has(alias));assert.ok(canonical.has(destination));}
for(const [alias,destination] of Object.entries({
 '/fr/pays/tchad':'/fr/atlas/tchad','/en/countries/maroc':'/en/atlas/morocco','/fr/atlas/morocco':'/fr/atlas/maroc',
 '/fr/ressources/bibliotheque':'/fr/a-propos/bibliotheque','/en/methodology':'/en/about/method',
 '/fr/mobilites/contraintes':'/fr/mobilites','/en/governance/union-africaine':'/en/governance',
 '/fr/evidence/002':'/fr/verification/002'
}))assert.equal(aliases.get(alias),destination);
for(const unknown of ['/fr/atlas/pays-inexistant','/fr/pays/pays-inexistant','/en/evidence/058','/en/evidence/999','/fr/mobilites/inconnu','/fr/gouvernance/inconnu','/fr/a-propos/inconnu','/fr/donnees/inconnu','/data/missing.json'])
 assert.ok(!canonical.has(unknown)&&!aliases.has(unknown),unknown);
const error=read('public/404.html');
assert.ok(error.includes('name="robots" content="noindex,follow"'));
assert.ok(error.includes('href="/fr/accueil"')&&error.includes('href="/en/home"'));
assert.doesNotMatch(read('vite.config.js'),/copyFileSync.*404/);
console.log(canonical.size+' pages canoniques, '+aliases.size+' alias, '+redirectRules.length+' redirections ; 404 dédiée.');
assert.ok(conf.redirects.some(r=>r.source==='/fr/verification/001'&&r.destination==='/fr/verification'));
for(const lang of ['fr','en']){
 const g=readingGuide(lang);
 assert.equal(g.paths.about,lang==='fr'?'/fr/a-propos':'/en/about');
 assert.ok(g.short.some(parts=>Array.isArray(parts[0])&&parts[0][0]==='about'));
 assert.ok(globalContext(lang).resident.includes('732'));
 assert.ok(globalContext(lang).sex.includes(lang==='fr'?'complément masculin':'male complement'));
}
assert.equal(WORLD_CONTEXT.migration.world-WORLD_CONTEXT.migration.worldWomen,158009795);
assert.equal(WORLD_CONTEXT.migration.resident-WORLD_CONTEXT.migration.residentWomen,15296534);
const library=libraryData.flatMap(x=>x.items);
for(const row of auCommonPositions)assert.ok(library.some(d=>d.title.startsWith(row.title.en)));
assert.equal(auProgrammeRows.length,4);assert.equal(auAgencyRows.length,5);
const app=read('src/App.jsx'),profile=read('src/PageProfile.jsx'),gov=read('src/PageGovernance.jsx'),mob=read('src/PageMobility.jsx');
assert.ok(app.includes('male_complement_count_2024')&&app.includes('Male complement (% international migrants)'));
assert.ok(profile.includes('national-profile-sources--theme-demography'));
assert.ok(gov.includes('<AuImplementation lang={lang}/>')&&!gov.includes('120 diplômés formés'));
const corridor=mob.slice(mob.indexOf('id="corridor-global-context"'),mob.indexOf('function ',mob.indexOf('id="corridor-global-context"'))>0?mob.indexOf('function ',mob.indexOf('id="corridor-global-context"')):mob.length);
assert.ok(corridor.indexOf('Comparaisons internationales')<corridor.indexOf('corridor-country-chapter'));
assert.ok(corridor.indexOf('Corridors, routes et stocks bilatéraux')<corridor.indexOf('<AtlasRoutes'));
assert.ok(corridor.indexOf('<AtlasRoutes')<corridor.indexOf('corridor-field-chapter'));
assert.ok(read('src/audience.css').includes('screen and (max-width:345px), screen and (max-height:450px)'));
console.log('Clôture : parcours direct, routes anciennes bornées, dénominateurs et compléments, corpus bibliographique, programmes/export, rang de lecture et consentement mobile.');
