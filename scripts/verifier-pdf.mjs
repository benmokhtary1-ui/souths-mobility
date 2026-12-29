import {EDITORIAL_INDEPENDENCE,PROJECT_SLOGAN} from '../src/data/projectIdentity.js';
import {openingNote} from '../src/data/openingNote.js';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildReport, downloadReport } from '../src/pdf/reports.js';
import { renderReport } from '../src/pdf/renderReport.js';
import { countryData } from '../src/data/countries.js';
import {authorThesis} from '../src/data/authorThesis.js';
import { libraryData } from '../src/data/library.js';
import { glossaryData } from '../src/data/glossary.js';
import { evidenceCheckData } from '../src/narrativesData.js';
import { makeStayMatrix } from '../src/data/stayNotes.js';
import { regionalCommunities } from '../src/data/communities.js';
import { rankedCorridors } from '../src/data/corridorViews.js';
import {auCommonPositions,auInstitutionMechanisms,auExternalDialogues,auProcessExample,auProgrammeRows,auAgencyRows} from '../src/data/auGovernanceRegister.js';
import { treatyLists } from '../src/data/treatyLists.js';
import { pairs } from '../src/data/comparisons.js';

const countries=Object.values(countryData).flat();
const app=['App','PageGovernance','PageMobility','PageData','PageAtlas','PageEvidence','PageLibrary','PageGlossary','PageAbout','PageProfile'].map(n=>readFileSync(new URL('../src/'+n+'.jsx',import.meta.url),'utf8')).join('\n');
assert.equal((app.match(/<BarreSection lang=\{lang\} report=/g)||[]).length,13);
assert.equal((app.match(/<BarreSection lang=\{lang\} report=\{\{id:'home'\}\}/g)||[]).length,1);
assert.equal((app.match(/<BarreSection lang=\{lang\} report=\{\{id:'home',fullNote:true\}\}/g)||[]).length,1);
assert.ok(app.includes("<ReportButton lang={lang} report={{id:'home'}} secondary/>"));
for(const lang of ['fr','en']){
 const note=openingNote(lang),full=buildReport({id:'home',fullNote:true},lang);
 assert.ok(full.essay.length>=7&&full.blocks.filter(b=>b.rows?.length).length===5);
 assert.ok(note.chapters.every(c=>full.essay.find(s=>s.title===c.title)?.paragraphs.length===c.paragraphs.length));
 for(const chapter of note.chapters)for(const [i,h] of Object.entries(chapter.subheadings))assert.ok(full.essay.find(s=>s.title===chapter.title).paragraphs[i].startsWith(h.title));
 assert.deepEqual(full.essay.find(s=>s.title===note.conclusion.title).paragraphs,note.conclusion.paragraphs);
 for(const ref of note.referenceList)assert.ok(full.sources.some(r=>r[1]===ref.url));
 const pdf=await renderReport(full).text();
 assert.ok(Number(pdf.match(/\/Type \/Pages \/Count (\d+) /)[1])>=4);
 for(const ref of note.referenceList)assert.ok(pdf.includes(new URL(ref.url).href));
}
const samples=[
  ...['home','about','method','labour','forced','climate'].map(id=>({id})),
  ...['accueil','effectif','ouvre','deplace','climat','refugies','argent','femmes','ratifie','compte','opinion','frontieres','aspirations']
    .map(layer=>({id:'atlas',layer,items:countries})),
  ...countries.map(c=>({id:'country',iso:c.iso2})),
  {id:'glossary',items:glossaryData}, {id:'library',items:libraryData},
  {id:'evidence',items:evidenceCheckData}, {id:'matrix',items:makeStayMatrix(countryData)}
];
// Read the checked-in data literals used by the page controls. JSX icon
// placeholders are non-semantic; no external input is evaluated here.
const depositsFor=(key,effectiveDate)=>[{value:countries.filter(c=>c.au_treaties[key]).length,total:countries.length,effectiveDate,source:treatyLists[key].url,label:{fr:'pays · liste UA du '+treatyLists[key].asOf,en:'countries · AU list dated '+treatyLists[key].asOf}}];
const au=eval('('+app.slice(app.indexOf('const auFrameworks = [')+21).split('\n  ];')[0]+'\n])');
const themes=eval('('+app.slice(app.indexOf('const indicatorThemes = [')+24).split('\n];')[0].replace(/<\w+\s*\/>/g,'null')+'\n])');
const pacts=eval('('+app.slice(app.indexOf('const t = {\n    fr: {')+10).split('\n};')[0]+'\n})');
assert.equal(au.length,6);
assert.equal(themes.flatMap(t=>t.items).length,12);
const extras=lang=>[
  {id:'corridors',items:rankedCorridors(2024,30)},
  {id:'recs',items:regionalCommunities(lang)}, {id:'au',items:au},
  ...['sdgs','gcm','gcr'].map(id=>({id,pacts:pacts[lang].sdg_section})),
  {id:'data',items:themes},
  ...evidenceCheckData.map(e=>({id:'evidence',items:[e]})),
  ...pairs.flatMap((_,pair)=>['all',...Object.keys(countryData)].map(region=>({id:'comparison',pair,region}))),
  ...regionalCommunities(lang).map(community=>({id:'atlas',community,items:countries}))
];
let checked=0;
for(const lang of ['fr','en']){
  const single=buildReport({id:'matrix',items:makeStayMatrix(countryData,'maroc')},lang);
  assert.equal(single.blocks.flatMap(b=>b.cards).length,1);
  assert.throws(()=>buildReport({id:'library',items:[]},lang),/Empty report/);
  for(const input of [...samples,...extras(lang)]){
    checked++;
    const report=buildReport(input,lang);
    if(input.id==='atlas') {
      assert.equal(report.map.bins.reduce((n,b)=>n+b.count,0),54);
      assert.equal(Object.keys(report.map.colors).length,54);
    }
    const blob=renderReport(report);
    assert.equal(blob.type,'application/pdf');
    const s=await blob.text();
    assert.ok(s.startsWith('%PDF-1.4'));
    const pageCount=Number(s.match(/\/Type \/Pages \/Count (\d+) /)[1]);
    if(['home','method','about','country'].includes(input.id)) assert.ok(pageCount<=2,input.id+' '+lang+' '+pageCount+' pages');
    if(input.id==='evidence'){
      const cards=report.blocks[0].cards;
      assert.equal(cards.length,input.items.length);
      input.items.forEach((f,i)=>assert.ok(cards[i].title.startsWith(f.id+'. '),'stable claim ID'));
      if(input.items.length===1)assert.equal(pageCount,1,'individual claim remains one page');
    }
    if(input.id==='gcr')assert.equal(pageCount,1,'compact refugee compact');
    if(input.id==='sdgs')assert.ok(pageCount<=2,input.id+' compact synthesis '+lang);
    if(input.id==='gcm'){
      assert.ok(pageCount<=3,'GCM synthesis including ten principles '+lang);
      assert.equal(report.blocks[0].cards[0].paragraphs.length,10);
      assert.equal(report.blocks[1].cards.length,23);
    }
    if(input.id==='au'){
      assert.equal(report.blocks.filter(b=>b.title.startsWith(lang==='fr'?'Annexe ·':'Annex ·')).reduce((n,b)=>n+b.cards.length,0),15);
      const frameworks=report.blocks.find(b=>b.title===(lang==='fr'?'Textes et cadres':'Instruments and frameworks'));
      assert.equal(frameworks.cards.length,7);
      assert.ok(frameworks.cards.every(c=>c.paragraphs.length===2));
      const cards=report.blocks.flatMap(b=>b.cards||[]);
      for(const row of [...auCommonPositions,...auInstitutionMechanisms,...auExternalDialogues,...auProgrammeRows,...auAgencyRows]){
        const card=cards.find(c=>c.title===(row.year?row.year+" · "+row.title[lang]:row.title[lang]));
        assert.ok(card,row.id||row.title[lang]);
        for(const ref of row.refs){const url=typeof ref.url==='string'?ref.url:ref.url[lang];assert.ok(card.refs.some(r=>r.url===url),url);}
      }
      assert.ok(cards.some(c=>c.title.includes(auProcessExample.steps[0].title[lang])));
      console.log('PDF UA '+lang+' : '+pageCount+' pages, corpus de positions et mécanismes complets.');

    }
    if(input.id==='data'){
      const proposals=report.blocks.flatMap(b=>b.cards||[]).filter(c=>c.paragraphs?.length===3);
      assert.equal(proposals.length,12);
      assert.ok(proposals.every(c=>c.paragraphs[1].includes(lang==='fr'?'Méthodologie':'Methodology')&&c.paragraphs[2].includes(lang==='fr'?'Apport':'Contribution')));
    }
    if(input.id==='library'){assert.ok(pageCount<=9,'compact bibliography including recent scientific sources '+lang);assert.equal(report.blocks.flatMap(b=>b.cards||[]).length,input.items.reduce((n,x)=>n+x.items.length,0),'all bibliography entries retained');}
    if(input.id==='glossary'){
      // Seven substantive implications are now printed rather than omitted.
      assert.ok(pageCount<=9,'complete glossary '+lang);
      const records=glossaryData.flatMap(g=>g.terms),cards=report.blocks.flatMap(b=>b.cards);
      assert.equal(cards.length,records.length);
      assert.equal(cards.filter(c=>c.paragraphs.length>1).length,records.filter(c=>c.stakes).length);
    }
    if(input.id==='matrix'&&input.items.length>1)assert.ok(pageCount<=5,'compact stay register '+lang);
    if(input.id==='evidence'&&input.items.length>1){
      assert.ok(pageCount<=6,'compact claim register '+lang);
      assert.ok(report.directory&&report.blocks[0].cards.every(c=>c.url?.startsWith('https://afromobility.org/')));
      assert.ok((s.match(/\/Subtype \/Link/g)||[]).length>=input.items.length,'one permanent link per claim');
    }
    if(input.id==='evidence'&&input.items.length===1)assert.ok(report.url?.includes(input.items[0].id),'claim-specific citation');
    if(input.id==='about'||input.id==='library'){
      const thesis=report.blocks.flatMap(b=>b.cards||[]).find(c=>(c.title||'').includes(authorThesis.title)||(c.body||'').includes(authorThesis.title));
      assert.ok(thesis,'thesis bibliographic citation');
      assert.ok(thesis.note.includes(authorThesis.accessNote[lang]),'private manuscript status');
      assert.ok(!thesis.url,'no manuscript link');
    }
    if(input.id==='home') {
      assert.equal(pageCount,2);
      assert.ok(report.url.endsWith(lang==='fr'?'/fr/a-propos/note-de-projet#note':'/en/about/project-note#note'));
      const note=openingNote(lang);
      assert.equal(report.sources.length,note.summaryReferenceIds.length+1);
      for(const ref of note.referenceList.filter(r=>note.summaryReferenceIds.includes(r.id)))assert.ok(report.sources.some(x=>x[0]===ref.label&&x[1]===ref.url));
      assert.ok(report.sources.some(r=>r[1]===note.homeProof.url));
      assert.ok(report.sources.some(r=>r[1].endsWith('BX.TRF.PWKR.CD.DT')));
      assert.ok(report.sources.some(r=>r[1].endsWith('BX.TRF.PWKR.DT.GD.ZS')));
      assert.ok(report.sources.some(r=>r[1]===report.url));
      assert.ok(s.includes('/Author (Yassine Ben Mokhtar)'));
      assert.match(s,/\/Title <FEFF[0-9A-F]+>/,'Unicode PDF metadata');
    }
    assert.equal((s.match(/\/Brand Do/g)||[]).length,pageCount);
    assert.equal((s.match(/\/Subtype \/Form/g)||[]).length,1);
    if(input.id==='atlas') assert.equal(s.match(/B\*/g).length,54);
    assert.doesNotMatch(s,/\b(?:undefined|NaN)\b|\[object Object\]/);
    assert.ok(s.includes('/Subtype /Link'));
    const offset=Number(s.match(/startxref\n(\d+)\n%%EOF/)[1]);
    assert.equal(s.slice(offset,offset+4),'xref');
    const entries=s.slice(offset).split('\n');
    const n=Number(entries[1].split(' ')[1]);
    for(let i=1;i<n;i++){
      const pos=Number(entries[i+2].slice(0,10));
      assert.ok(s.startsWith(i+' 0 obj',pos));
    }
  }
}
console.log(checked+' PDF · en-têtes, objets, liens et index vérifiés.');

// The actual click handler must produce the same two-page PDF, not an older
// alternate export route. Substitute only the browser object-URL/download sink.
let clicked=false,exported;
const oldCreate=URL.createObjectURL,oldTimeout=globalThis.setTimeout;
try {
  URL.createObjectURL=blob=>{exported=blob;return 'blob:verified';};
  globalThis.setTimeout=()=>0;
  globalThis.document={createElement:()=>({click(){clicked=true;assert.match(this.download,/African-Mobility-Hub-home-fr.pdf$/);},remove(){}}),body:{appendChild(){}}};
  downloadReport({id:'home'},'fr',new URL('https://afromobility.org/fr/accueil'));
  assert.ok(clicked);
  assert.ok((await exported.text()).includes('/Type /Pages /Count 2 '));
} finally { URL.createObjectURL=oldCreate;globalThis.setTimeout=oldTimeout;delete globalThis.document; }
console.log('Téléchargement réel de la synthèse FR : nom, Blob PDF et pagination vérifiés.');

// The country footer has two distinct PDF downloads; both click paths use
// the same exact record and the preferred overview does not silently omit
// the separate integral option.
const nationalRecord=JSON.parse(readFileSync('public/data/national-sources/ma.json','utf8'));
try {
  let filename;
  URL.createObjectURL=blob=>{exported=blob;return 'blob:verified';};
  globalThis.setTimeout=()=>0;
  globalThis.document={createElement:()=>({click(){filename=this.download;},remove(){}}),body:{appendChild(){}}};
  const page=new URL('https://afromobility.org/fr/atlas/maroc');
  await downloadReport({id:'country',iso:'ma',nationalData:nationalRecord},'fr',page);
  assert.equal(filename,'African-Mobility-Hub-country-ma-synthese-fr.pdf');
  const brief=await exported.text();
  await downloadReport({id:'country',iso:'ma',nationalData:nationalRecord,fullNational:true},'fr',page);
  assert.equal(filename,'African-Mobility-Hub-country-ma-donnees-integrales-fr.pdf');
  const full=await exported.text();
  assert.ok(full.length>brief.length);
  assert.ok(full.includes('ma-census-0'));
} finally { URL.createObjectURL=oldCreate;globalThis.setTimeout=oldTimeout;delete globalThis.document; }
console.log('Téléchargements pays : synthèse et registre intégral distincts, nom et contenu vérifiés.');

for(const lang of ['fr','en']){
  const items=countries.filter(c=>Number.isFinite(c.idp_conflict)&&Number.isFinite(c.idp_disaster)&&c.idp_disaster>c.idp_conflict);
  const input={id:'climate',filter:'domine',items};
  const sheet=buildReport({...input,onePage:true},lang);
  const report=buildReport(input,lang);
  assert.ok(report.lead.includes(sheet.subtitle.split('/').at(-1).trim()));
  assert.equal(items.length,2);
  assert.equal(items.reduce((n,c)=>n+c.idp_disaster,0),102000);
}
