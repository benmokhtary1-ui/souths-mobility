import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JOURNEY_STEPS,journeyStage,METHOD_STEP,ABOUT_STEP} from '../src/data/readingJourney.js';
import {readCorridor,claimPath,corridorPath} from '../src/data/deepLinks.js';
import {BILATERAL_ROWS,BILATERAL_YEARS} from '../src/data/bilateralCorridors.js';
import {evidenceCheckData} from '../src/narrativesData.js';
const sitemap=readFileSync(new URL('../public/sitemap.xml',import.meta.url),'utf8');
assert.equal(JOURNEY_STEPS.length,4);
assert.deepEqual(JOURNEY_STEPS.map(s=>s.fr.verb),['Vérifier','Situer','Comprendre','Examiner']);
assert.ok(JOURNEY_STEPS[2].fr.path.endsWith('/corridors'));
assert.ok(JOURNEY_STEPS.every(s=>s.fr.subject&&s.en.subject));
assert.deepEqual(['evidence','sources','data','atlas','mobilites','governance','about'].map(journeyStage),[0,0,0,1,2,3,-1]);
for(const lang of ['fr','en']){
  for(const s of [...JOURNEY_STEPS,METHOD_STEP,ABOUT_STEP])assert.ok(sitemap.includes('https://souths-mobility.vercel.app'+s[lang].path+'</loc>'));
  for(const f of evidenceCheckData){assert.equal(claimPath(lang,f.id).split('/').at(-1),f.id);}
  for(const row of BILATERAL_ROWS)for(const year of BILATERAL_YEARS){
    const pair=row[0]+'-'+row[1],url=new URL(corridorPath(lang,pair,year),'https://souths-mobility.vercel.app');
    assert.deepEqual(readCorridor(url.search),{pair,year,origin:String(row[0]),destination:String(row[1])});
  }
}
assert.equal(readCorridor('?pair=999-999&year=2024'),null);
assert.equal(readCorridor('?pair=12-24&year=2026'),null);
console.log('4 étapes, 79 affirmations et 2 862 couples × 8 millésimes · liens FR/EN vérifiés.');

// User-requested reading order: the evidence needed to interpret the chart
// precedes the comparison itself. No implicit reorder through rendering.
const app=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');
const dataView=app.split('const TabDataStats =')[1].split('const DispersionMillesimes =')[0];
const coverage=dataView.indexOf('<Coverage lang={lang}'),survey=dataView.indexOf('<SurveyPanel lang={lang}'),comparison=dataView.indexOf('<EvidenceLab lang={lang}');
assert.ok(coverage>=0 && coverage<survey && survey<comparison,'coverage → survey → comparator');
const media=app.split('const authorMedia = [')[1].split('const mediaKindStyle')[0];
const appearances=[...media.matchAll(/\brole: \{/g)].length;
assert.ok(appearances>=13);
assert.equal([...media.matchAll(/\burl: "https:\/\//g)].length,appearances,'all media records have a direct link');
assert.ok(media.includes('watch?v=4cC8oc77YBA')&&!media.includes('416404.html')&&!media.includes('416463.html'),'official ATLAS video rather than stale article routes');
console.log('Ordre du comparateur et treize liens médias contrôlés.');

assert.ok(app.includes('className="reader profile-page print:hidden"')&&!app.includes('reader fixed inset-0'),'country dossier has document page, no modal panel');

// Global search must expose all public reading views, in either language.
const {SEARCH_PAGES}=await import('../src/data/searchPages.js');
const pageKeys=SEARCH_PAGES.map(p=>[p.tab,p.view||''].join('/'));
assert.equal(new Set(pageKeys).size,19,'unique reading destinations');
assert.deepEqual(new Set(pageKeys),new Set(['home/','evidence/','sources/','data/','atlas/','mobilites/corridors','mobilites/travail','mobilites/contraintes','mobilites/climat','governance/au','governance/recs','governance/matrix','governance/sdgs','governance/gcm','governance/gcr','about/about','about/methodology','about/library','about/glossary']));
assert.ok(SEARCH_PAGES.every(p=>p.title.fr&&p.title.en&&p.keywords.length>10),'bilingual search');
assert.ok(app.includes('SEARCH_PAGES.forEach')&&app.includes('if(page){'),'reading pages are searchable and navigable');
console.log('19 destinations éditoriales accessibles par la recherche globale.');


// All 164 resources have distinct, language-independent fragments.
const {resourceAnchor}=await import('../src/data/deepLinks.js');
const {libraryData}=await import('../src/data/library.js');
const {glossaryData}=await import('../src/data/glossary.js');
const ids=[...libraryData.flatMap(s=>s.items.map(item=>resourceAnchor('library',item.title))),
  ...glossaryData.flatMap(s=>s.terms.map(term=>resourceAnchor('glossary',term.term)))];
assert.equal(new Set(ids).size,ids.length,'all resource fragments are unique');
assert.ok(ids.every(id=>/^(term|source)-[a-z0-9-]+$/.test(id)));
assert.equal(resourceAnchor('glossary','Convention de Kampala (2009)'),'term-convention-de-kampala-2009');
assert.ok(app.includes("id={resourceAnchor('glossary',t.term)}")&&app.includes("id={resourceAnchor('library',item.title)}"));
const navigation=readFileSync(new URL('../src/HubNavigation.jsx',import.meta.url),'utf8');
assert.ok(navigation.includes('href={hrefFor(id)}')&&navigation.includes('e.metaKey||e.ctrlKey'));
console.log(ids.length+' références et définitions : ancres partageables, navigation principale par liens natifs.');


// Author's thesis is cited in the two bibliographic surfaces, with no public
// manuscript link. The title must stay identical across the FR/EN views.
const {authorThesis}=await import('../src/data/authorThesis.js');
const thesis=libraryData.flatMap(s=>s.items).filter(item=>item.title===authorThesis.libraryTitle);
assert.equal(thesis.length,1);
assert.equal(thesis[0].url,null);
assert.deepEqual(thesis[0].accessNote,authorThesis.accessNote);
assert.ok(authorThesis.ref.includes(authorThesis.title)&&authorThesis.refEn.includes(authorThesis.title));
assert.ok(app.includes('const authorPublications = [\n  authorThesis,'));
assert.ok(app.includes('Number(Boolean(b.featured))-Number(Boolean(a.featured))'));
assert.ok(app.includes('const previousSection=useRef(readingPage)'));
console.log('Thèse non publique : notice cohérente, titre de référence et accès contrôlés.');

// The entry points use descriptive labels, not rhetorical announcement copy.
// Official media titles and the actual claims being assessed are untouched.
const {sectionIntro}=await import('../src/editorial.js');
for(const lang of ['fr','en']) {
  for(const key of ['atlas','evidence','data','forced','labour','climat','corridors','governance','library','glossary','methodology']){
    const intro=sectionIntro(key,lang);
    assert.ok(intro.title&&intro.highlight&&intro.desc);
    assert.doesNotMatch(intro.title+' '+intro.highlight,/\?/);
  }
}
const journey=readFileSync(new URL('../src/ReadingJourney.jsx',import.meta.url),'utf8');
assert.ok(!journey.includes('Quatre étapes, quatre questions')&&!journey.includes('Four steps, four questions'));
assert.ok(!app.includes('Qui elle lie')&&!app.includes('Whom it binds'));
assert.ok(app.includes('Champ d’application')&&app.includes('Scope of application'));
const {editorialAnchors}=await import('../src/data/editorialAnchors.js');
assert.equal(editorialAnchors['qui-porte-ce-projet'],'auteur-du-projet','legacy heading fragment');
assert.equal(editorialAnchors['qui-produit-les-donnees'],'producteurs-de-donnees');
console.log('Intitulés descriptifs FR/EN et compatibilité des anciens repères contrôlés.');

// No generic, standalone end-of-page interpretation panels. The evidence
// is contextualised beside the respective methods and figures.
assert.ok(!app.includes('<SectionReading')&&!app.includes('function SectionReading('));
assert.ok(app.includes('metricLabel={tr(couche.question,lang)}'));
const logo='translate(25.87444 21.12067) scale(0.04796)';
assert.ok(app.includes(logo));
assert.ok(readFileSync(new URL('../public/favicon.svg',import.meta.url),'utf8').includes(logo));
assert.ok(readFileSync(new URL('../src/pdf/renderReport.js',import.meta.url),'utf8').includes('.04796 0 0 .04796 25.87444 21.12067 cm'));
assert.ok(!readFileSync(new URL('../src/pdf/reports.js',import.meta.url),'utf8').includes("cards(l('Interprétation','Interpretation')"));
console.log('Alignement optique du logo web/favicon/PDF et analyses intégrées au développement.');
