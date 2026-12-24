import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const app=readFileSync('src/App.jsx','utf8'),css=readFileSync('src/harmony.css','utf8'),pdf=readFileSync('src/pdf/renderReport.js','utf8');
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
assert.equal((app.match(/<ul className="institution-sessions">/g)||[]).length,2);
assert.equal((app.match(/<li key=\{idx\} className="institution-session">/g)||[]).length,2);
assert.ok(app.includes('stcSessions.map')&&app.includes('pafomSessions.map'));
assert.match(pdf,/fonts=\['Helvetica','Helvetica-Bold','Helvetica-Bold'\]/);
assert.ok(pdf.includes('numericColumns[j]')&&pdf.includes('rect(X,y+rowHeight-.4,width,.4,line)'));
const colors=[...css.matchAll(/--amh-search-(wash|rule|ink):(#[a-f0-9]{6})/g)].map(m=>m[2]);
assert.equal(colors.length,6);
for(const i of [0,3]){
 assert.ok(contrast(colors[i],colors[i+1])>=3,'Search boundary must be distinct');
 assert.ok(contrast(colors[i],colors[i+2])>=4.5,'Search text/ink contrast');
}
console.log('Direction artistique : recherches bronze jour/nuit, 4 navigations, 2 chronologies, colonnes ouvertes, tableaux et PDF cohérents. Contrastes vérifiés.');

// The physical reading shell is distinct from the line-length preference.
assert.match(css,/--amh-shell:88rem/);
assert.match(css,/--amh-gutter:clamp\(1rem,2.35vw,2rem\)/);
assert.match(css,/main#contenu\.reader\.profile-page,[\s\S]*?footer>\.max-w-7xl,[\s\S]*?max-width:var\(--amh-shell\)/);
assert.match(css,/header\.page-bandeau:not\(\.hub-front\)[\s\S]*?min-height:0!important/);
assert.match(css,/footer>\.max-w-7xl \{padding-block:clamp\(1.4rem,2.4vw,2.15rem\)/);
assert.match(css,/nav-chrome \.marque-accueil \{transform:scale\(\.83\)\}/);
console.log('Mesure commune, bandeaux courts, pied compact et logo agrandi avec seuil mobile.');
