import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {SEARCH_PAGES} from '../src/data/searchPages.js';
const app=readFileSync('src/App.jsx','utf8'),about=readFileSync('src/PageAbout.jsx','utf8');
assert.match(app,/\['about','Présentation','Overview'\],\['projectNote','Note de cadrage','Framing essay'\],\['methodology','Méthode','Methods'\]/);
assert.match(app,/if\(topic==='about'\)return target\('projectNote'/);
assert.match(app,/data-about-view=\{id\} data-actif=\{activeResourceTab===id\}/);
assert.match(about,/about-note-direct project-analysis-link.+\/fr\/a-propos\/note-de-projet.+\/en\/about\/project-note/);
const page=SEARCH_PAGES.find(p=>p.tab==='about'&&p.view==='projectNote');assert.ok(page.title.fr.includes('note de cadrage intégrale'));assert.ok(page.title.en.includes('framing essay'));
assert.ok(!SEARCH_PAGES.find(p=>p.tab==='about'&&p.view==='about').title.fr.includes('note de cadrage'));
console.log('Note de cadrage : onglet propre, liens directs FR/EN, recherche et continuité de lecture.');

const {readingGuide}=await import("../src/data/projectGuide.js");
for(const lang of ["fr","en"]){const g=readingGuide(lang),entry=g.short.find(parts=>Array.isArray(parts[0])&&parts[0][0]==="about");assert.ok(entry);assert.equal(g.paths.about,lang==="fr"?"/fr/a-propos":"/en/about");assert.ok(g.paths.method.endsWith(lang==="fr"?"/methode":"/method"));}
