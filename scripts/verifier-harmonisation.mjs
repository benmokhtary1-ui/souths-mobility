import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const app=['App','PageGovernance','PageMobility','PageData','PageAtlas','PageEvidence','PageLibrary','PageGlossary','PageAbout','PageProfile'].map(n=>readFileSync('src/'+n+'.jsx','utf8')).join('\n'),css=readFileSync('src/harmony.css','utf8'),pdf=readFileSync('src/pdf/renderReport.js','utf8');
const lum=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,n,i)=>s+n*[.2126,.7152,.0722][i],0);
const contrast=(x,y)=>(Math.max(lum(x),lum(y))+.05)/(Math.min(lum(x),lum(y))+.05);
for(const token of ['--amh-control-height','--amh-control-radius','--amh-search-wash','--amh-search-rule','--amh-h2','--amh-h3','--amh-h4','--amh-section-gap']) assert.ok(css.includes(token),token);
assert.ok(app.indexOf("import './harmony.css'")>app.indexOf("import './flow.css'"));
assert.equal((app.match(/<nav[^>]*className="[^"]*section-switch/g)||[]).length,4);
assert.match(css,/main#contenu\[data-section\] input\[type=search\]/);
for(const id of ['library-search-input','glossary-search-input','atlas-country','claim-query'])assert.ok(app.includes(id));
assert.match(css,/\.nav-chrome \.search-bar,html body \.mobility-sheet \.sheet-search/);
assert.match(css,/nav\.section-switch\.governance-subnav \{--amh-tabs:6/);
assert.match(css,/nav\.section-switch\.mobility-subnav \{--amh-tabs:4/);
assert.match(css,/max-width:640px/);
assert.match(css,/editorial-columns \{grid-template-columns:minmax\(0,1fr\)/);
assert.equal((app.match(/<ul className="institution-sessions">/g)||[]).length,3);
assert.equal((app.match(/<li key=\{idx\} className="institution-session">/g)||[]).length,2);
assert.ok(app.includes('stcSessions.map')&&app.includes('pafomSessions.map')&&app.includes('stcExtraordinarySessions.map'));
assert.match(pdf,/fonts=\['Helvetica','Helvetica-Bold','Helvetica-Bold'\]/);
assert.ok(pdf.includes('numericColumns[j]')&&pdf.includes('rect(X,y+actualHeight-.4,width,.4,line)')&&pdf.includes('const actualHeight=wrapped?Math.max(rowHeight,'));
const colors=[...css.matchAll(/--amh-search-(wash|rule|ink):(#[a-f0-9]{6})/g)].map(m=>m[2]);
assert.equal(colors.length,6);
for(const i of [0,3]){
 assert.ok(contrast(colors[i],colors[i+1])>=3,'Search boundary must be distinct');
 assert.ok(contrast(colors[i],colors[i+2])>=4.5,'Search text/ink contrast');
}
console.log('Direction artistique : recherches bronze jour/nuit, 4 navigations, 2 chronologies et session extraordinaire distincte, colonnes ouvertes, tableaux et PDF cohérents. Contrastes vérifiés.');

// The physical reading shell is distinct from the line-length preference.
assert.match(css,/--amh-shell:88rem/);
assert.match(css,/--amh-gutter:clamp\(1rem,2.35vw,2rem\)/);
assert.match(css,/main#contenu\.reader\.profile-page,[\s\S]*?footer>\.max-w-7xl,[\s\S]*?max-width:var\(--amh-shell\)/);
assert.match(css,/header\.page-bandeau:not\(\.hub-front\)[\s\S]*?min-height:0!important/);
assert.match(css,/footer>\.max-w-7xl \{padding-block:clamp\(1.4rem,2.4vw,2.15rem\)/);
assert.match(css,/nav-chrome \.marque-accueil \{transform:scale\(\.83\)\}/);
console.log('Mesure commune, bandeaux courts, pied compact et logo agrandi avec seuil mobile.');

// Opening order and navigation identity are shared, without an extra step.
const home=readFileSync('src/HomeOpening.jsx','utf8'),essay=readFileSync('src/ProjectAnalysis.jsx','utf8'),journey=readFileSync('src/ReadingJourney.jsx','utf8'),nav=readFileSync('src/HubNavigation.jsx','utf8');
const homeComponent=home.slice(home.indexOf('export function HomeNote'));
assert.equal((homeComponent.match(/<OpeningArt /g)||[]).length,1);
assert.ok(homeComponent.indexOf('project-intro-teaser')<homeComponent.indexOf('<OpeningArt'));
assert.ok(homeComponent.indexOf('<OpeningArt')<homeComponent.indexOf('project-intro-text'));
assert.ok(homeComponent.includes('intro.desc')&&homeComponent.includes('note.home[0]')&&homeComponent.includes('note.home[1]')&&essay.includes('note.lead'));
assert.ok(homeComponent.includes('id="home-title"')&&homeComponent.includes('id="note"'));
assert.ok(homeComponent.indexOf('href="#reading-guide"')<homeComponent.indexOf('<OpeningArt'));
assert.match(homeComponent,/<ReadingGuide lang=\{lang\}\/>/);
assert.match(essay,/<ReadingGuide lang=\{lang\} long\/>/);
assert.ok(homeComponent.includes('className="home-primary"')&&home.includes('opening-proof-link'));
assert.ok(!app.includes('function AtlasPreview'));
assert.ok(app.includes('<HomeNote lang={lang}')&&!app.includes('<ReadingJourney lang={lang}'));
assert.ok(home.includes('id="parcours"')&&home.includes('id="reading-guide"'));
assert.ok(essay.includes("<div id={id==='geography'?'framing-evidence-title':undefined}")&&!essay.includes('className="framing-evidence-block"'));
assert.ok(journey.includes('step.subject')&&nav.includes("items.filter(({id})=>id!=='home')")&&nav.includes('{tr(label,lang)}'));
assert.ok(!nav.includes('JourneyIdentity')&&!nav.includes('nav-stage-number')&&!app.includes('<JourneyMarker'));
const wayfinding=readFileSync('src/wayfinding.css','utf8');
assert.match(css,/home-proof \.opening-data-focus/);
assert.match(wayfinding,/reading-journey ul\{grid-template-columns:minmax\(0,1fr\)\}/);
const {openingNote,readingGuide}=await import('../src/data/openingNote.js');
const {JOURNEY_STEPS}=await import('../src/data/readingJourney.js');
const {moroccoComparison,estimationNote,estimateReferences}=await import('../src/data/estimationNote.js');
assert.equal(JOURNEY_STEPS.length,4);
for(const lang of ['fr','en']){
 const note=openingNote(lang);
 // The current editorial opening starts with a census-definition question,
 // then explains the project, comparisons and regional governance.
 assert.match(note.home[0],lang==='fr'?/recensement.*lieu de naissance.*nationalité/:/census.*birthplace.*citizenship/);
 assert.match(note.home[1],lang==='fr'?/Projet indépendant.*publications nationales.*estimations internationales.*accords régionaux/:/independent project.*national publications.*international estimates.*regional agreements/);
 assert.match(note.home[2],lang==='fr'?/date.*définition.*source/:/date.*definition.*source/);
 const historyIds=['humanOrigins','humanDispersals','caravanHistory','landMobility','colonialStatus','pastoralBorders','cairoBorders'];
 const adminIds=['euPermits2024','euPermitMethod','frontex2024','frontexMethod','euPermits2025'];
 const updateIds=['refugeeBilateral2026','cashIFAD','shasa2026','shasaEvaluation'];
 assert.ok(updateIds.every(id=>note.referenceList.some(r=>r.id===id)&&Object.values(note.paragraphRefs).flat(2).includes(id)));
 assert.equal(note.referenceList.length,45+historyIds.length+adminIds.length+updateIds.length);
 assert.ok(adminIds.every(id=>note.referenceList.some(r=>r.id===id)&&note.paragraphRefs.geography.flat().includes(id)));
 assert.equal(note.historyParagraphCount,4);
 assert.deepEqual(note.orientationParagraphRefs.slice(0,note.historyParagraphCount).flat(),historyIds);
 assert.ok(historyIds.every(id=>note.referenceList.some(r=>r.id===id&&r.url.startsWith('https://'))));
 assert.ok(essay.includes('id="story-title-history"')&&essay.includes('id="story-title-context"'));
 assert.ok(!note.referenceList.some(r=>r.id==='togoObservatory'));
 assert.doesNotMatch([...note.orientation,...note.chapters.flatMap(c=>c.paragraphs),...note.conclusion.paragraphs].join(' '),/atelier au Togo|workshop in Togo|Lomé/i);
 for(const id of ['tanzaniaLabour','ecowas1979','kampalaClimate','statisticsCharter','lesothoWork','ugandaTrade','inclusion565','external645','flahauxDeHaas','teyeOucho','mudungwe','eacjMohochi','achprAngola']){
  assert.ok(note.referenceList.some(r=>r.id===id));
  assert.ok(Object.values(note.paragraphRefs).flat(2).includes(id));
 }
 assert.equal(note.homeProof.url,note.referenceList.find(r=>r.id==='ghana').url);
 assert.match(note.homeProof.text,/92 ?%/);
 assert.ok(['refugeeBilateral2025','refugeeDefinition','refugeeM49','remittanceWDI2023','odaWDI2023'].every(id=>note.referenceList.some(r=>r.id===id)));
 assert.ok(note.orientationParagraphRefs.flat().every(id=>note.referenceList.some(r=>r.id===id)));
 const tz=JSON.parse(readFileSync('public/data/national-sources/tz.json','utf8')).census.sources.find(s=>s.observationId==='tz-census-1');
 assert.equal(tz.value,3280551);
 assert.equal(new URL(tz.url).pathname,new URL(note.referenceList.find(r=>r.id==='tanzaniaLabour').url).pathname);
 assert.equal(note.conclusion.paragraphs.length,3);
 const subsections=note.chapters.flatMap(c=>Object.entries(c.subheadings).map(([i,h])=>({i:+i,id:h.id,title:h.title,chapter:c})));
 assert.equal(subsections.length,8);
 assert.equal(new Set(subsections.map(h=>h.id)).size,8);
 for(const h of subsections)assert.ok(h.i>=0&&h.i<h.chapter.paragraphs.length&&h.title.length>5);
 assert.deepEqual(note.chapters.map(c=>Object.values(c.subheadings).map(h=>h.id)),openingNote('fr').chapters.map(c=>Object.values(c.subheadings).map(h=>h.id)));
 assert.ok(note.chapters.every(c=>c.paragraphs.length>=5&&c.figureAfter>=0&&c.figureAfter<c.paragraphs.length));
 assert.ok(['ghana','ivoryNationality','ivoryBirth','ugandaProtection'].every(id=>note.referenceList.some(r=>r.id===id)));
 // Every new example is tied to its original official national observation.
 for(const [iso,id,value] of [['gh','ghana',294341],['ci','ivoryNationality',6460062],['ci','ivoryBirth',2234800],['ug','ugandaProtection',805589]]){
   const ref=note.referenceList.find(r=>r.id===id);
   const record=JSON.parse(readFileSync('public/data/national-sources/'+iso+'.json','utf8'));
   const rows=['census','migration_survey_report','administrative'].flatMap(k=>record[k].sources);
   assert.ok(rows.some(r=>r.value===value&&r.url===ref.url),id+' : exact national observation');
   const paragraph=note.chapters.flatMap(c=>c.paragraphs).find(p=>p.replace(/[ ,\u202f\xa0]/g,'').includes(String(value)));
   assert.ok(paragraph,id+' : figure present');
 }

 const guide=readingGuide(lang), keys=rows=>rows.flat().filter(Array.isArray).map(x=>x[0]);
 assert.equal(guide.short.length,7);assert.equal(guide.long.length,4);assert.equal(guide.longHeadings.length,4);
 assert.match(home,/homeEditorial\(lang\)/);assert.doesNotMatch(home,/openingNote\.js/);assert.match(app,/React\.lazy\(\(\)=>import\('.\/ProjectAnalysis\.jsx'\)\)/);
 const required=['evidence','register','compare','atlas','corridors','labour','forced','climate','governance','method','library','glossary'];
 assert.ok(home.includes('reading-guide-lines'));
 assert.deepEqual(keys(guide.short),['evidence','atlas','corridors','governance','about']);
 for(const k of required){assert.ok(keys(guide.long).includes(k));assert.ok(guide.paths[k].startsWith('/'+lang+'/'));}
 for(const k of ['matrix','stay'])assert.ok(keys(guide.long).includes(k));
 assert.match(guide.plainShort.join(' '),lang==='fr'?/54 pays africains.*zéro/:/54 African countries.*zero/);

 assert.ok(note.chapters.find(c=>c.id==='knowledge').paragraphs.includes(estimationNote[lang]));
 assert.ok(estimateReferences.slice(1).every(r=>note.referenceList.some(x=>x.url===r.url)));
 assert.ok(JOURNEY_STEPS.every(s=>s[lang].text.endsWith('?')));
}
assert.equal(moroccoComparison.nationalityResidents-moroccoComparison.undesaStock,37083);
assert.equal(moroccoComparison.comparison,'partial');
console.log('Accueil : récit avant preuve unique, cinq rubriques directes sans doublon numérique, estimations et exemple Maroc traçables.');
