import {nationalOriginPriority} from './nationalIndicators.js';
export const NATIONAL_PAGE_SIZE=25;
export const nationalReportKey=s=>s.reportKey||s.url.split('#')[0];
export function groupNationalRows(rows,lang='fr',sort=true){
 const grouped=new Map();
 const ordered=sort?[...rows].sort((a,b)=>nationalOriginPriority(a.source)-nationalOriginPriority(b.source)):rows;
 for(const row of ordered){
  const s=row.source,k=nationalReportKey(s);
  if(!grouped.has(k))grouped.set(k,{key:k,source:s,rows:[],tables:new Map()});
  const group=grouped.get(k),table=s.pageTable||(lang==='fr'?'Tableau ou section non précisée':'Unspecified table or section');
  group.rows.push(row);
  if(!group.tables.has(table))group.tables.set(table,[]);
  group.tables.get(table).push(row);
 }
 return [...grouped.values()];
}
export const flattenNationalGroups=groups=>groups.flatMap(g=>[...g.tables.values()].flat());
export function nationalPage(rows,page=0){
 const pages=Math.max(1,Math.ceil(rows.length/NATIONAL_PAGE_SIZE));
 const current=Math.max(0,Math.min(pages-1,Math.floor(page)||0)),start=current*NATIONAL_PAGE_SIZE;
 return {pages,current,start,rows:rows.slice(start,start+NATIONAL_PAGE_SIZE)};
}
export function nationalAnchorPage(rows,id){
 const index=rows.findIndex(r=>r.source.observationId===id);
 return index<0?null:Math.floor(index/NATIONAL_PAGE_SIZE);
}

// Count each option as if just its own menu were reset. A row excluded
// by two filters cannot be brought back by changing a single menu.
export function nationalFacets(rows,filters){
 const counts={theme:new Map(),category:new Map(),origin:new Map(),quality:new Map(),report:new Map()};
 const keys=Object.keys(counts),result=[];
 const add=(map,k)=>map.set(k,(map.get(k)||0)+1);
 for(const row of rows){
  const s=row.source;
  const values={theme:row.themes,category:row.category,origin:s.sourceOrigin||'unknown',
    quality:Number.isFinite(s.value)?s.sourceStatus:'notice',report:nationalReportKey(s)};
  let mismatch=null;
  for(const k of keys){
   if(filters[k]==='all'||(k==='theme'?values.theme.includes(filters[k]):values[k]===filters[k]))continue;
   if(mismatch){mismatch='multiple';break;}
   mismatch=k;
  }
  if(!mismatch)result.push(row);
  if(mismatch==='multiple')continue;
  for(const k of keys){
   if(mismatch&&mismatch!==k)continue;
   add(counts[k],'all');
   if(k==='theme')for(const theme of values.theme)add(counts[k],theme);
   else add(counts[k],values[k]);
  }
 }
 return {rows:result,counts};
}
