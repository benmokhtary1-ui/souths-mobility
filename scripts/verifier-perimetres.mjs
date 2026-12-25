import {ACTIVES} from '../src/i18n/langues.js';
import assert from 'node:assert/strict';
import {scopeCountries,regionSummary,regionLabels,countryMatches} from '../src/data/atlasScope.js';
import {countryData} from '../src/data/countries.js';
import {buildReport,reportURL} from '../src/pdf/reports.js';
import {renderReport} from '../src/pdf/renderReport.js';
import {openingNote,readingGuide} from '../src/data/openingNote.js';

const all=scopeCountries('all');
assert.equal(all.length,54);
assert.deepEqual(Object.keys(regionLabels).sort(),Object.keys(countryData).sort());
assert.deepEqual(ACTIVES,['fr','en']);
for(const lang of ACTIVES){
  assert.equal(new Set(all.map(c=>c.name[lang])).size,54);
  for(const c of all){
    assert.ok(c.name[lang]);
    assert.ok(countryMatches(all,c.name[lang],lang).includes(c));
  }
}
const continental=regionSummary(all,true);
assert.equal(continental.stock,28895258);
assert.equal(continental.female,47.1);
assert.equal(continental.remittanceCoverage,41);
assert.equal(continental.history.at(-1).value,continental.stock);
assert.equal(continental.distribution.reduce((v,r)=>v+r.value,0),100);
assert.equal(countryMatches(all,'  cote d’ivoire ','en')[0].iso2,'ci');
assert.equal(countryMatches(all,'Morocco','fr')[0].iso2,'ma');
assert.equal(countryMatches(scopeCountries('af_west'),'Maroc','fr').length,0);
const partial=regionSummary([{stock:10,female:20,remittances:0,remittances_year:2024},
  {stock:20,female:null,remittances:null,remittances_year:2024}],false);
assert.equal(partial.female,null);
assert.equal(partial.remittances,0);
assert.equal(partial.remittanceCoverage,1);
assert.equal(regionSummary([{stock:null}],false).stock,null);

let maps=0;
for(const key of Object.keys(regionLabels)){
  const scope=scopeCountries(key),data=regionSummary(scope,false);
  assert.equal(data.countryCount,countryData[key].length);
  assert.equal(data.retention,null);
  assert.equal(data.distribution,null);
  assert.equal(data.history.at(-1).value,data.stock);
  assert.ok(Number.isFinite(data.female));
  for(const layer of ['accueil','effectif','ouvre','deplace','climat','refugies','argent','femmes','ratifie','compte','opinion','frontieres','aspirations']){
    for(const lang of ['en','fr']){
      const report=buildReport({id:'atlas',layer,items:scope},lang);
      assert.equal(report.map.selected,scope.length);
      assert.equal(report.map.bins.reduce((sum,b)=>sum+b.count,0),scope.length);
      assert.deepEqual(Object.keys(report.map.colors).sort(),scope.map(c=>c.id).sort());
      maps++;
    }
  }
}
const url=reportURL(new URL('https://example.test/fr/atlas/maroc?couche=ouvre&region=af_med&q=ignored#ignored'));
assert.equal(url,'https://souths-mobility.vercel.app/fr/atlas/maroc?couche=ouvre&region=af_med');
assert.equal(reportURL(new URL('https://example.test/en/atlas?region=foo')),'https://souths-mobility.vercel.app/en/atlas');
const content=await renderReport({...buildReport({id:'country',iso:'ma'},'fr'),url}).text();
assert.ok(content.includes(url));
console.log('54 pays, 2 langues, 5 régions, '+maps+' cartes régionales et lien de retour PDF vérifiés.');

assert.equal(reportURL(new URL('https://example.test/ar/atlas/maroc?couche=ouvre')),
  'https://souths-mobility.vercel.app/fr/atlas/maroc?couche=ouvre');
for(const lang of ACTIVES){
  const doc=buildReport({id:'home'},lang);
  const expected=openingNote(lang);
  const ids=expected.referenceList.map(r=>r.id);
  assert.equal(new Set(ids).size,ids.length,'unique reference list');
  const used=new Set();
  assert.equal(expected.orientationParagraphRefs.length,expected.orientation.length);
  for(const id of expected.orientationParagraphRefs.flat()){
    assert.ok(ids.includes(id),'orientation reference '+id+' resolves');
    used.add(id);
  }
  for(const chapter of expected.chapters){
    const citations=expected.paragraphRefs[chapter.id];
    assert.equal(citations.length,chapter.paragraphs.length);
    for(const id of [...citations.flat(),...expected.figureRefs[chapter.id]]){
      assert.ok(ids.includes(id),'reference '+id+' resolves');
      used.add(id);
    }
  }
  assert.deepEqual([...used].sort(),[...ids].sort(),'no orphan references');

  // The synthesis is intentionally continuous and shares the introduction
  // and original stock evidence with the web essay.
  const prose=doc.blocks.flatMap(b=>b.cards||[]).find(c=>c.paragraphs?.includes(expected.home[0]));
  // The former audience-and-navigation paragraph is now the audience
  // sentence followed by the clearer, bilingual five-module reading guide.
  const guide=readingGuide(lang);
  assert.ok(prose?.paragraphs.includes(expected.home[2].split('. ')[0]+'.'));
  for(const paragraph of guide.plainShort) assert.ok(prose.paragraphs.includes(paragraph),'reading guide in synthesis PDF');
  assert.deepEqual(guide.short.flat().filter(Array.isArray).map(x=>x[0]),['evidence','atlas','corridors','governance','method']);
  assert.ok(prose.paragraphs.includes(expected.chapters[0].paragraphs[0]));
  assert.ok(prose.paragraphs.length>=4);
  assert.equal(doc.blocks.filter(b=>b.rows?.length).length,2);
  const pdf=await renderReport(doc).text();
  assert.ok(pdf.includes('/Type /Pages /Count 2 '));
  assert.ok(doc.sources.some(r=>r[1]===doc.url));
  for(const ref of [...expected.orientationRefs,...expected.chapters.flatMap(c=>c.refs)]){
    assert.ok(doc.sources.some(r=>r[0]===ref.label&&r[1]===ref.url));
    assert.ok(pdf.includes(new URL(ref.url).href));
  }
}
