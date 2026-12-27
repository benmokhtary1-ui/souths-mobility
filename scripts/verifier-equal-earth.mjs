import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {geoEqualEarth,geoPath,geoArea} from 'd3-geo';
import {feature,merge} from 'topojson-client';
import {AFRICA_PROJECTION,AFRICA_VIEWBOX,africaCountryPaths,AFRICA_POINTS,AFRICA_CADRES_REGIONS,AFRICA_PETITS_ETATS} from '../src/africaMapPaths.js';
import {AFRICA_PREVIEW_VIEWBOX,AFRICA_DECORATIVE_PATH,AFRICA_BRAND_FIT} from '../src/africaPreview.js';
import {countryData} from '../src/data/countries.js';
import {cartographyContext,cartographyReferences} from '../src/data/cartographyContext.js';
import {coverImage,coverWidth,coverHeight} from '../src/data/homeCover.js';
import {buildReport} from '../src/pdf/reports.js';
import {renderReport} from '../src/pdf/renderReport.js';
const require=createRequire(import.meta.url),topo=require('world-atlas/countries-50m.json');
const byId=new Map(topo.objects.countries.geometries.map(g=>[Number(g.id),g]));
const countries=Object.values(countryData).flat();
const features=countries.map(c=>({type:'Feature',id:String(c.id),geometry:String(c.id)==='504'?merge(topo,[byId.get(504),byId.get(732)]):feature(topo,byId.get(Number(c.id))).geometry}));
const collection={type:'FeatureCollection',features};
const projection=geoEqualEarth().rotate([-16,0]).fitWidth(1006,collection);
const [[x0,y0]]=geoPath(projection).bounds(collection),[tx,ty]=projection.translate();
projection.translate([tx-x0,ty-y0]);
const path=geoPath(projection),bounds=path.bounds(collection);
const areaScale=projection.scale()**2;
assert.equal(AFRICA_PROJECTION,'Equal Earth');
assert.equal(AFRICA_VIEWBOX,`-8 -8 1022 ${Math.ceil(bounds[1][1]-bounds[0][1])+16}`);
assert.equal(AFRICA_PREVIEW_VIEWBOX,AFRICA_VIEWBOX);
const parse=d=>d.split('Z').filter(Boolean).map(r=>[...r.matchAll(/(?:M|L)(-?[\d.]+),(-?[\d.]+)/g)].map(m=>[+m[1],+m[2]]));
const area=d=>Math.abs(parse(d).reduce((total,r)=>total+r.reduce((s,a,i)=>{const b=r[(i+1)%r.length];return s+a[0]*b[1]-b[0]*a[1];},0)/2,0));
let big=0,worst=0;
for(const f of features){
 const full=path.area(f),raw=geoArea(f)*areaScale,drawn=area(africaCountryPaths[f.id]);
 assert.ok(Math.abs(full/raw-1)<.025,f.id+' equal-area');
 assert.ok(drawn>0,f.id);
 if(full>600){const deviation=Math.abs(drawn/full-1);worst=Math.max(worst,deviation);assert.ok(deviation<.025,f.id+' simplified area');big++;}
}
for(const [id,lonlat] of Object.entries({rabat:[-6.8416,34.0209],dakhla:[-15.9580,23.6848],dakar:[-17.4677,14.7167],addis:[38.7578,9.0192],lecap:[18.4241,-33.9249],tana:[47.5079,-18.8792]})){
 const [x,y]=projection(lonlat),[a,b]=AFRICA_POINTS[id];assert.ok(Math.hypot(x-a,y-b)<.1,id);
}
for(const [region,rows] of Object.entries(countryData)){
 const [x,y,w,h]=AFRICA_CADRES_REGIONS[region];
 for(const c of rows){
  for(const [a,b] of parse(africaCountryPaths[c.id]).flat())assert.ok(a>=x&&a<=x+w&&b>=y&&b<=y+h,region+' '+c.id);
 }
}
assert.equal(Object.keys(africaCountryPaths).length,54);
assert.ok(!africaCountryPaths['732']);
assert.equal(AFRICA_PETITS_ETATS.length,13);
const [k,bx,by]=AFRICA_BRAND_FIT;
const all= parse(AFRICA_DECORATIVE_PATH).flat().map(([x,y])=>[k*x+bx,k*y+by]);
assert.ok(all.every(([x,y])=>x>=20&&x<=80&&y>=20&&y<=88));
assert.ok(readFileSync('public/favicon.svg','utf8').includes(AFRICA_DECORATIVE_PATH));
assert.ok(decodeURIComponent(coverImage).includes(AFRICA_DECORATIVE_PATH));
assert.ok(decodeURIComponent(coverImage).includes(`viewBox="-140 -64 ${coverWidth} ${coverHeight}"`));
for(const lang of ['fr','en']){
 assert.ok(cartographyContext[lang].includes('A/RES/80/307')&&cartographyContext[lang].includes('Assembly/AU/Dec.959(XXXIX)')&&cartographyContext[lang].includes('Togo'));
 assert.equal(cartographyReferences(lang).length,4);
 const report=buildReport({id:'atlas',layer:'effectif',items:countries},lang);
 const pdf=await renderReport(report).text();
 assert.ok(pdf.includes('Equal Earth')&&!pdf.includes('Eckert IV'));
 const method=buildReport({id:'method'},lang);
 const mPDF=await renderReport(method).text();
 for(const r of cartographyReferences(lang))assert.ok(mPDF.includes(r.url),r.label);
}
console.log(`Equal Earth indépendamment recalculée : 54 formes, ${big} pays au-dessus du seuil visuel (écart maximal de simplification ${(worst*100).toFixed(2)} %), 35 repères par test associé, 5 cadrages, logo, couverture et PDF FR/EN.`);
