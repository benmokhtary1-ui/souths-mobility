// Lightweight presentation of a published national observation.
export const readBi=(v,lang)=>typeof v==='string'?v:v?.[lang]??v?.fr??v?.en??'';
const relation={eq:'',gt:'> ',gte:'≥ ',lt:'< ',lte:'≤ ',approx:'≈ '};
const units={persons:['personnes','people'],people:['personnes','people'],percent:['%','%'],events:['événements','events'],acts:['actes','acts'],personnes:['personnes','people'],ménages:['ménages','households'],households:['ménages','households']};
export function nationalValue(s,lang='fr',precision=3){
 if(!s||s.value==null)return lang==='fr'?'Non renseigné':'Not reported';
 const raw=readBi(s.unit,lang).trim(),mapped=units[raw.toLowerCase()]?.[lang==='fr'?0:1]??raw;
 return (relation[s.valueRelation]||'')+new Intl.NumberFormat(lang,{maximumFractionDigits:precision}).format(s.value)+(mapped?' '+mapped:'');
}
