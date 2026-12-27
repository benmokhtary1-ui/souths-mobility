import { africaCountryPaths, AFRICA_VIEWBOX, AFRICA_PETITS_ETATS } from '../africaMapPaths.js';
import { thresholds, interval } from '../editorial.js';
import { census2020Status, censusByCountry } from '../censusData.js';

// Resolved web Atlas colours (carte-continent, day and night), preserving
// the identical classes, cut points and missing-data distinction on paper.
const tones=['DAF7E8','99E1BC','49BC8A','18825A','075039'];
const censusColors={conducted:'2F5D46',late:'5A6C9C',started:'C8892B',planned:'8A5A16',none:'7A2E2E'};

// Reuse the screen map's continental cut points even when only one region is selected.
export function atlasMap(all,items,key,lang,unit) {
  const value=c=>{
    if(key==='census')return censusByCountry[c.iso2]?.status2020;
    if(key==='treaties')return Object.values(c.au_treaties).filter(Boolean).length;
    return c[key]==null || c[key]===''?NaN:Number(c[key]);
  };
  const cuts=thresholds(all.map(value));
  const fmt=v=>v.toLocaleString(lang,{maximumFractionDigits:3});
  const range=i=>{
    if(!i)return (lang==='fr'?'Jusqu’à ':'Up to ')+fmt(cuts[0]);
    if(i===cuts.length)return (lang==='fr'?'Plus de ':'Over ')+fmt(cuts.at(-1));
    return (lang==='fr'?'] ':'( ')+fmt(cuts[i-1])+' ; '+fmt(cuts[i])+' ]';
  };
  const bins=key==='census'?Object.keys(censusColors).map(k=>({
    color:censusColors[k],label:census2020Status[k][lang],match:v=>v===k
  })):tones.map((color,i)=>({color,label:range(i),match:v=>interval(v,cuts)===i}));
  const other={color:'A4ACB9',label:lang==='en'?'No data':'Donnée absente',match:()=>true};
  bins.push(other);
  const colors={};
  for(const c of items){
    const bin=bins.find(b=>b.match(value(c)));
    bin.count=(bin.count||0)+1;
    colors[c.id]=bin.color;
  }
  const values=items.map(value).filter(Number.isFinite).sort((a,b)=>a-b);
  const n=values.length;
  return {
    unit,colors,selected:items.length,
    median:n?fmt((values[Math.floor(n/2)]+values[Math.floor((n-1)/2)])/2):null,
    bins:bins.filter(b=>b.count).map(({color,label,count})=>({color,label,count}))
  };
}

// The generated Equal Earth paths contain only absolute M, L and Z commands.
export function paintAtlas(ops,colors,x,y,w,h,rgb) {
  const [left,top,vw,vh]=AFRICA_VIEWBOX.split(' ').map(Number);
  const k=Math.min(w/vw,h/vh);
  ops.push('q '+[k,0,0,-k,x+(w-k*vw)/2-left*k,y+top*k].join(' ')+' cm 1.8 w 1 J 1 j 1 1 1 RG');
  for(const [id,path] of Object.entries(africaCountryPaths)){
    const cmds=path.replace(/([ML])(-?[\d.]+),(-?[\d.]+)|Z/g,(_,op,a,b)=>op?a+' '+b+(op==='M'?' m ':' l '):'h ');
    if(/[^.0-9mlh -]/.test(cmds))throw new Error('Unexpected map path');
    ops.push(rgb(colors[id]||'E7EBEE')+' rg '+cmds+'B*');
  }
  // Make very small countries legible at A4 scale.
  for(const [id,cx,cy] of AFRICA_PETITS_ETATS){
    if(!colors[id])continue;
    const ring=Array.from({length:16},(_,i)=>{
      const a=i*Math.PI/8;
      return (cx+10*Math.cos(a)).toFixed(2)+' '+(cy+10*Math.sin(a)).toFixed(2)+(i?' l':' m');
    });
    ops.push(rgb(colors[id])+' rg '+ring.join(' ')+' h B');
  }
  ops.push('Q');
}