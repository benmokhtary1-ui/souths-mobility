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

// Refined user-requested order: country measures first, then paired indicators and
// transparent coverage and survey context. The comparator remains the third tab.
const main=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');
const mobility=readFileSync(new URL('../src/PageMobility.jsx',import.meta.url),'utf8');
const data=readFileSync(new URL('../src/PageData.jsx',import.meta.url),'utf8');
const governance=readFileSync(new URL('../src/PageGovernance.jsx',import.meta.url),'utf8');
const other=['PageAtlas','PageEvidence','PageLibrary','PageGlossary','PageAbout','PageProfile'].map(n=>readFileSync(new URL('../src/'+n+'.jsx',import.meta.url),'utf8'));
const app=[main,mobility,data,governance,...other].join('\n');
const dataView=data.split('const TabDataStats =')[1];
const coverage=dataView.indexOf('<Coverage lang={lang}'),survey=dataView.indexOf('<SurveyPanel lang={lang}'),comparison=dataView.indexOf('<EvidenceLab lang={lang}');
const nationalComparison=dataView.indexOf('<NationalComparisonExplorer lang={lang}');
assert.ok(nationalComparison>=0 && nationalComparison<comparison && comparison<coverage && coverage<survey,'national comparison → comparator → coverage → survey');
const {authorMedia,authorPublications}=await import('../src/data/authorWorks.js');
assert.equal(authorMedia.length,13);
assert.equal(authorPublications.length,7);
assert.ok(authorMedia.every(m=>m.role?.fr&&m.role?.en&&m.title?.fr&&m.title?.en&&/^https:\/\//.test(m.url)),'all media records have a direct link and bilingual metadata');
assert.ok(authorMedia.every(m=>!m.extraUrl||/^https:\/\//.test(m.extraUrl)),'all supplementary media links are HTTPS');
assert.ok(authorMedia[0].url.includes('watch?v=4cC8oc77YBA')&&authorMedia.every(m=>!m.url.includes('416404.html')&&!m.url.includes('416463.html')),'official ATLAS video rather than stale article routes');
const loader=readFileSync(new URL('../src/data/lazyCorpus.js',import.meta.url),'utf8');
assert.ok(loader.includes("authorWorks:()=>import('./authorWorks.js')")&&app.includes("useCorpusRecord('authorWorks',Boolean(voletAuteur))")&&!app.includes('const authorPublications = ['),'author material is fetched only when a work panel is opened');
assert.ok(app.includes('· {authorPublications.length}')&&app.includes('· {authorMedia.length}'),'visible work counts match validated arrays');
console.log('Ordre du comparateur et treize liens médias contrôlés.');

assert.ok(app.includes('className="reader profile-page print:hidden"')&&!app.includes('reader fixed inset-0'),'country dossier has document page, no modal panel');

// Global search must expose all public reading views, in either language.
const {SEARCH_PAGES}=await import('../src/data/searchPages.js');
const pageKeys=SEARCH_PAGES.map(p=>[p.tab,p.view||''].join('/'));
assert.equal(new Set(pageKeys).size,20,'unique reading destinations');
assert.deepEqual(new Set(pageKeys),new Set(['home/','evidence/','sources/','data/','atlas/','mobilites/corridors','mobilites/travail','mobilites/contraintes','mobilites/climat','governance/au','governance/recs','governance/matrix','governance/sdgs','governance/gcm','governance/gcr','about/about','about/projectNote','about/methodology','about/library','about/glossary']));
assert.ok(SEARCH_PAGES.every(p=>p.title.fr&&p.title.en&&p.keywords.length>10),'bilingual search');
assert.ok(app.includes('SEARCH_PAGES.forEach')&&app.includes('function searchResultPath')&&app.includes('href={searchResultPath(r,lang)}'),'reading pages are searchable and navigable');
console.log('20 destinations éditoriales accessibles par la recherche globale.');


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
assert.strictEqual(authorPublications[0],authorThesis);
assert.equal(authorPublications.filter(p=>p===authorThesis).length,1);
assert.equal(authorPublications[0].url,null);
assert.ok(authorPublications.every(p=>!p.url||/^https:\/\//.test(p.url)),'publication links remain secure or explicitly absent');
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
const {AFRICA_BRAND_FIT,AFRICA_DECORATIVE_PATH}=await import('../src/africaPreview.js');
const logo=`translate(${AFRICA_BRAND_FIT[1]} ${AFRICA_BRAND_FIT[2]}) scale(${AFRICA_BRAND_FIT[0]})`;
assert.ok(app.includes('AFRICA_BRAND_FIT'));
const favicon=readFileSync(new URL('../public/favicon.svg',import.meta.url),'utf8');
assert.ok(favicon.includes(logo)&&favicon.includes(AFRICA_DECORATIVE_PATH));
assert.ok(readFileSync(new URL('../src/pdf/renderReport.js',import.meta.url),'utf8').includes('[brandScale,0,0,brandScale,brandX,brandY]'));
assert.ok(!readFileSync(new URL('../src/pdf/reports.js',import.meta.url),'utf8').includes("cards(l('Interprétation','Interpretation')"));
console.log('Alignement optique du logo web/favicon/PDF et analyses intégrées au développement.');

// Latest user's no-regression checks: the method is visible and downloads
// close the reading; old anchors still resolve to the merged subjects.
const pageExports=readFileSync(new URL('../src/PageExports.jsx',import.meta.url),'utf8');
assert.ok(app.includes('afterDownloads={<NextReading lang={lang} tab={activeTab}'));
assert.ok(pageExports.indexOf('id="telechargements"')<pageExports.indexOf('{afterDownloads}'));
assert.equal((app.match(/<NextReading /g)||[]).length,1);
assert.ok(pageExports.indexOf('{children}')<pageExports.indexOf('id="telechargements"'));
const labour=mobility.split('const TabLabour =')[1].split('const TabClimat =')[0];
assert.ok(labour.indexOf('14,5 millions')>labour.indexOf('<LabourTrend')&&labour.indexOf('14,5 millions')<labour.indexOf('<EditorialDepth'),'revisions explained with series');
const corridors=mobility.split('const TabCorridors =')[1];
assert.ok(corridors.indexOf('Une personne née au Mali')<corridors.indexOf('</Reperes>'));
assert.ok(!corridors.includes('title={L("Stocks migratoires et limites de la cartographie"'));
assert.equal(editorialAnchors['stocks-migratoires-et-limites-de-la-cartographie'],'corridors-routes-et-stocks-bilateraux');
const panels=readFileSync(new URL('../src/EvidencePanels.jsx',import.meta.url),'utf8');
assert.ok(panels.indexOf('Chaque pays pèse autant')<panels.indexOf("<details className=\"comparison-values-register\"><summary data-chapter=\"\">{L('Valeurs par pays'"),'comparison method outside folded values');
assert.ok(app.includes("mot: EVIDENCE_TIERS['🟠'].label")&&app.includes('tr(EVIDENCE_TIERS[level]?.label,lang)'));
assert.ok(app.includes('{libelle} · {tr({ fr: \'rang parmi les pays renseignés\''));
assert.match(evidenceCheckData.find(f=>f.id==='015').limits.fr,/six des 47/);
const reports=readFileSync(new URL('../src/pdf/reports.js',import.meta.url),'utf8');
assert.ok(reports.includes('14,5 millions')&&reports.includes('12,9 millions'));
console.log('Non-régression : ordre des téléchargements, révisions JLMP visibles, méthode du comparateur, réserves intégrées et portée des classements.');

// Shared proof sheet: the complete selected observation appears alongside
// its claim, and the critical apparatus follows without repeating the answer.
// Printed records must still contain the full result and source references.
const carousel=app.split('function EvidenceCarousel(')[1].split('const TabEvidenceCheck')[0];
assert.ok(carousel.includes('<ClaimHeading fiche={selected} lang={lang} plate/>'));
assert.ok(carousel.includes('<ClaimResult fiche={selected} lang={lang} plate/>'));
assert.ok(carousel.includes('<ClaimSources fiche={selected} lang={lang}/>'));
assert.ok(carousel.indexOf('claim-carousel-nav')<carousel.indexOf('key={selected.id} data-direction'));
assert.ok(carousel.includes('showBack={false} withoutHeading withoutResult/>'));
assert.ok(carousel.indexOf('claim-plate-sources')<carousel.indexOf('claim-sheet-apparatus'));
assert.ok(app.includes('showBack={false} printComplete/>'));
assert.ok(app.includes('{!withoutResult&&<ClaimResult') && app.includes('{!withoutResult&&<ClaimSources'));
const flow=readFileSync(new URL('../src/flow.css',import.meta.url),'utf8');
for(const selector of ['.story-evidence','.chapter-figure','.claim-result--plate'])assert.ok(flow.includes(selector));
assert.ok(flow.includes('@media screen and (prefers-reduced-motion:no-preference)'));
assert.match(panels,/Chaque pays (?:pèse autant|a le même poids)/);
assert.match(panels,/Each country (?:has equal weight|carries the same weight)/);
console.log('Planche de preuves : énoncé, résultat, sources, défilement et impression sans doublon.');

const atlas=app.split('const AfricaChoropleth =')[1].split('const')[0];
assert.ok(app.includes('atlas-reading-scene')&&app.includes('atlas-reading-panel'));
assert.ok(app.includes('pairedRanksFor(scope')&&app.includes('compareFirst:duo[0]'));
assert.ok(app.indexOf('<ClassementCouche')<app.indexOf('Indicateurs et sources des fiches pays'));
assert.ok(flow.includes('.atlas-reading-panel>aside{display:block!important}'));
console.log('Atlas : carte stable, comparaison de pays, légende visible et classement avant méthode.');

// Country views are independent of exports; previous documentary anchors remain permanent.
assert.match(app,/const PROFILE_VIEWS=\[/);
for(const pair of [['demography','m2'],['geography','m1'],['economy','m3']])assert.ok(app.includes("key:'"+pair[0]+"',anchor:'"+pair[1]+"'"));
for(const m of ['m1','m2','m3','m4','m5'])assert.ok(app.includes('id="fiche-'+m+'"'));
assert.ok(app.indexOf('<NationalProfileSummary record={nationalRecord}')>app.indexOf('id="fiche-m2"'));
assert.ok(!app.includes('<NationalThematicSnapshot'));
assert.equal((app.match(/<NationalComparisonExplorer lang=\{lang\} exportRows=\{exportRows\}\//g)||[]).length,1,'one national comparison, with its exact export callback');
assert.ok(app.includes('id="source-methods"')&&app.includes('id="profile-downloads"'));
console.log('Three actual country views, unified measures, register and canonical comparison checked.');
