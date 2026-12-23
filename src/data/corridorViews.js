import {countryData} from './countries.js';
import {BILATERAL_ROWS,BILATERAL_YEARS,BILATERAL_META} from './bilateralCorridors.js';

const countries=Object.fromEntries(Object.entries(countryData).flatMap(([region,rows])=>rows.map(c=>[Number(c.id),{...c,region}])));
const label=(r,lang)=>countries[r[0]].name[lang]+' → '+countries[r[1]].name[lang];
const at=year=>BILATERAL_YEARS.indexOf(year)+2;
export function rankedCorridors(year=2024,limit=30){
  const i=at(year);
  if(i<2)return [];
  return BILATERAL_ROWS.filter(r=>Number.isFinite(r[i])&&r[i]>0)
    .sort((a,b)=>b[i]-a[i]).slice(0,limit).map(row=>({
      origin:row[0],destination:row[1],note:{fr:label(row,'fr'),en:label(row,'en')},
      poids:row[i],series:Object.fromEntries(BILATERAL_YEARS.map((y,j)=>[y,row[j+2]]))
    }));
}
export function corridorCsvRows(){
  return BILATERAL_ROWS.map(r=>({
    origin_id:r[0],origin_fr:countries[r[0]].name.fr,origin_en:countries[r[0]].name.en,
    destination_id:r[1],destination_fr:countries[r[1]].name.fr,destination_en:countries[r[1]].name.en,
    ...Object.fromEntries(BILATERAL_YEARS.map((y,i)=>['stock_'+y,r[i+2]])),
    source:BILATERAL_META.source,unit:'estimated persons; mid-year stock; not flows',
    note:'blank = not reported in source; 0 = numeric zero'
  }));
}

// Continental matrix of directed regional groups; diagonal cells include only different countries.
export function regionalCorridors(year=2024){
  const index=at(year);
  const regions=Object.keys(countryData);
  const cells=Object.fromEntries(regions.flatMap(o=>regions.map(d=>[o+':'+d,{origin:o,destination:d,pairs:0,reported:0,total:null}])));
  if(index<2)return [];
  for(const r of BILATERAL_ROWS){
    const cell=cells[countries[r[0]].region+':'+countries[r[1]].region];
    cell.pairs++;
    if(Number.isFinite(r[index])){cell.reported++;cell.total=(cell.total??0)+r[index];}
  }
  return Object.values(cells);
}
