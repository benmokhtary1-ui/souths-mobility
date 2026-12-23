// Apply French typography only inside explicit bilingual FR values or the
// first argument of the L(fr,en) helper. Never rewrite program syntax or URLs.
import {readFileSync,writeFileSync} from 'node:fs';
import * as espree from 'espree';
const files=['src/App.jsx','src/narrativesData.js','src/data/glossary.js','src/data/library.js','src/data/methodConventions.js','src/data/openingNote.js','src/data/corridorCases.js','src/HomeOpening.jsx','src/SectionStory.jsx','src/BilateralExplorer.jsx','src/CorridorCases.jsx'];
const apply=process.argv.includes('--apply');
const name=k=>k?.type==='Identifier'?k.name:k?.value;
let total=0;
for(const file of files){
  const src=readFileSync(file,'utf8');
  const ast=espree.parse(src,{ecmaVersion:'latest',sourceType:'module',ecmaFeatures:{jsx:true},range:true});
  const changes=new Map();
  function consider(n){
    if(n.type!=='Literal'||typeof n.value!=='string'||n.value.length<8||/^https?:|^mailto:/.test(n.value))return;
    const raw=src.slice(...n.range);
    // Keep numbers separated from their unit only where present in prose.
    // The underlying natural-language value remains the same.
    const next=raw.replace(/ ([:;!?»])/g,'\u202f$1').replace(/« /g,'«\u202f').replace(/[ \u00a0\u202f]+,/g,',');
    if(next!==raw)changes.set(n.range[0],{start:n.range[0],end:n.range[1],next});
  }
  function walk(node,fr=false,skip=false){
    if(!node||typeof node!=='object')return;
    if(Array.isArray(node)){node.forEach(n=>walk(n,fr,skip));return}
    if(node.type==='Property'){
      const k=name(node.key);
      const exclude=['source','sources','source_links','url','ref','refs','citation'].includes(k);
      walk(node.value,fr||k==='fr',skip||exclude||k==='en');
      return;
    }
    if(node.type==='CallExpression'&&node.callee?.name==='L'&&node.arguments.length>=2){
      walk(node.arguments[0],true,skip);
      node.arguments.slice(1).forEach(n=>walk(n,false,skip));
      return;
    }
    if(fr&&!skip)consider(node);
    for(const [k,v] of Object.entries(node))if(!['range','loc','key','raw','value','type'].includes(k)||node.type==='JSXExpressionContainer')walk(v,fr,skip);
  }
  walk(ast);
  const edits=[...changes.values()].sort((a,b)=>b.start-a.start);
  let updated=src;
  for(const {start,end,next} of edits)updated=updated.slice(0,start)+next+updated.slice(end);
  if(apply&&edits.length)writeFileSync(file,updated);
  total+=edits.length;if(edits.length)console.log(file,edits.length);
}
console.log(total+' chaînes françaises ciblées'+(apply?' corrigées.':' à corriger (dry run).'));
