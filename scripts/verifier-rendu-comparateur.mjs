import assert from 'node:assert/strict';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {createServer} from 'vite';
// Unlike source inspection, render the actual JSX and its supplied export
// component, so undefined references cannot escape into a deployment.
const vite=await createServer({configFile:false,server:{middlewareMode:true},appType:'custom',optimizeDeps:{noDiscovery:true,include:[]}});
try{
 const {EvidenceLab}=await vite.ssrLoadModule('/src/EvidencePanels.jsx');
 const {regionLabels}=await vite.ssrLoadModule('/src/data/atlasScope.js');
 const {pairs,prepareComparison}=await vite.ssrLoadModule('/src/data/comparisons.js');
 let checks=0,unavailable=0;
 for(const lang of ['fr','en']){
  const path=lang==='fr'?'/fr/donnees':'/en/data';
  for(const [i,[a,b]] of pairs.entries())for(const region of ['all',...Object.keys(regionLabels)]){
   const select=prepareComparison(i,region,lang),initial=select();
   for(const point of [null,initial.rows.find(r=>!initial.valid.includes(r))?.iso].filter(x=>x!==undefined)){
    const params=new URLSearchParams({comparaison:a+'-'+b,zone:region,...(point?{pays:point}:{})});
    globalThis.location=new URL('https://souths-mobility.vercel.app'+path+'?'+params);
    globalThis.window={location:globalThis.location};
    let captured;
    const Rail=({report,children})=>{captured=report;return React.createElement('div',{'data-report':report.id},children)};
    const html=renderToString(React.createElement(EvidenceLab,{lang,text:{regions:regionLabels},exportRows:()=>{},Exports:Rail}));
    assert.ok(html.includes('id="comparateur"')&&html.includes('data-report="comparison"')&&html.includes('class="barre-section-csv"'));
    assert.deepEqual(captured,{id:'comparison',pair:i,region,spot:point??initial.hit?.iso});
    if(point&&initial.hit){assert.ok(html.includes(lang==='fr'?'Données incomplètes':'Incomplete data'));unavailable++;}
    checks++;
   }
  }
  globalThis.location=new URL('https://souths-mobility.vercel.app'+path);globalThis.window={location:globalThis.location};
  const html=renderToString(React.createElement(EvidenceLab,{lang,text:{regions:regionLabels},exportRows:()=>{},Exports:({children})=>React.createElement('div',null,children)}));
  assert.ok(html.includes('id="comparateur"')&&html.includes('class="barre-section-csv"'));checks++;
 }
 console.log(checks+' rendus réels du comparateur, dont '+unavailable+' cas de données manquantes : composant d’export et pays exact transmis au PDF/CSV.');
}finally{await vite.close()}
