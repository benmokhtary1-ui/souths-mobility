// No historical visual restoration may alter the current scientific corpus.
// Check that the restored reading devices accompany the current navigation.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {atlasReadingQuestion,atlasQuestionKeys} from '../src/data/atlasQuestions.js';
import {PAIRED_LAYERS} from '../src/data/pairedIndicators.js';
const files=p=>readFileSync(p,'utf8');
const extra=['national-coverage','national-birth','national-citizenship','ouvre','ratifie','compte','opinion','frontieres','aspirations','corridors'];
assert.deepEqual(new Set(atlasQuestionKeys),new Set([...Object.keys(PAIRED_LAYERS),...extra]));
for(const key of [...atlasQuestionKeys,'cer-ecowas']){
 for(const lang of ['fr','en'])assert.match(atlasReadingQuestion(key,lang),/\?$/,`${lang} ${key}`);
}
assert.equal(atlasReadingQuestion('missing','fr'),'');
const atlas=files('src/PageAtlas.jsx'),evidence=files('src/PageEvidence.jsx'),data=files('src/PageData.jsx'),app=files('src/App.jsx'),css=files('src/historical-reading.css');
assert.match(atlas,/atlas-reading-question/);
assert.match(atlas,/aria-live="polite"\>\{atlasReadingQuestion/);
assert.match(atlas,/metricLabel=\{tr\(couche.question,lang\)\}/);
assert.match(evidence,/claim-neighbor-number/);
assert.match(evidence,/claim-neighbor-title/);
// The visible directional label provides the native button name. The title
// retains the full neighbouring claim without overriding the visible words.
assert.match(evidence,/title=\{fiche\?label\+/);
assert.match(evidence,/className="claim-neighbor-direction"/);
assert.doesNotMatch(evidence,/aria-label=\{fiche\?label\+/);
assert.match(evidence,/ArrowLeft:index-1,ArrowRight:index\+1,Home:0,End:items.length-1/);
assert.match(css,/prefers-reduced-motion|animation|box-shadow:none/i);
assert.match(data,/data-measurement/);
assert.match(data,/data-coverage-review/);
assert.match(data,/data-harmonisation/);
assert.ok(data.indexOf('<MethodStage index={0}')<data.indexOf('<MethodStage index={1}')&&data.indexOf('<MethodStage index={1}')<data.indexOf('<MethodStage index={2}'));
assert.match(data,/<DossierIndex lang=\{lang\} items=\{\[\.\.\.METHOD_STAGES/);
assert.match(app,/import '\.\/historical-reading\.css';/);
assert.match(app,/fallback=\{<PageLoading lang=\{lang\} id=\{id\} label=\{label\}\/>\}/);
assert.match(files('src/PagePending.jsx'),/role="status"/);
assert.match(files('src/LazyCorpus.jsx'),/<PagePending lang=\{lang\} label=\{titles\[kind\]/);
console.log('Questions bilingues de l’Atlas, cartes voisines et clavier, parcours méthodologique en trois étapes, états de chargement accessibles.');
const {countryData}=await import('../src/data/countries.js');
const {MONDE_2024}=await import('../src/data/mondeData.js');
const countries=Object.values(countryData).flat();
assert.equal(countries.length,54);
assert.ok(countries.every(c=>c.stock!==null&&c.stock!==''&&Number.isFinite(Number(c.stock))&&Number(c.population_2024)>0));
const residentShare=100*countries.reduce((s,c)=>s+Number(c.stock),0)/countries.reduce((s,c)=>s+Number(c.population_2024),0);
assert.equal(Number(residentShare.toFixed(1)),1.9);
assert.equal(MONDE_2024.partPopulation,3.7);
assert.match(atlas,/AtlasContinentalShare scope=\{scope\} lang=\{lang\}/);
const gov=files('src/PageGovernance.jsx');
assert.match(gov,/new Set\(members.map\(c=>c.id\)\)/);
assert.match(gov,/Object.entries\(africaCountryPaths\)\.map/);
assert.match(gov,/AFRICA_PETITS_ETATS.map/);
assert.match(gov,/data-member=\{memberIds.has\(id\)\?/);
assert.match(gov,/RecMembershipMap rec=\{rec\} members=\{members\}/);
const mobility=files('src/PageMobility.jsx'),reports=files('src/pdf/reports.js');
assert.ok(!mobility.includes('<CorridorCases')&&!reports.includes('corridorCases')&&!app.includes('"./CorridorCases.jsx"'));
const {editorialAnchors}=await import('../src/data/editorialAnchors.js');
assert.equal(editorialAnchors['corridor-cases'],'corridor-field-observations');
console.log('Comparaison continent/monde calculée à partir des sources actuelles ; carte CER dérivée des membres actuels ; études de cas non publiées et ancienne ancre résolue.');
