import {nationalOriginPriority} from './nationalIndicators.js';
export const NATIONAL_PAGE_SIZE=100;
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
