// Optional corresponding international references already present in AMH.
// Never substitute these into a missing national pointer or compute gaps.
import {countryData} from './countries.js';
import {PAIRED_LAYERS,POP_SOURCE,SHARE_SOURCE,USD_SOURCE} from './pairedIndicators.js';
const countries=Object.values(countryData).flat();
const numeric=v=>v===null||v===undefined||v===''?null:Number.isFinite(Number(v))?Number(v):null;
const pair=(c,key,layer,date,unit)=>{
 const value=numeric(c[key]),p=PAIRED_LAYERS[layer],source=p.source[0];
 return value===null?null:{value,date,unit,source,definition:p.plain};
};
export function nationalInternationalReference(iso,metric,desaType){
 const c=countries.find(x=>x.iso2===iso);if(!c)return null;
 if(metric==='refugee_stock')return pair(c,'refugees_hosted','refugies','2024-12-31','people');
 if(metric==='idp_conflict')return pair(c,'idp_conflict','deplace','2025-12-31','people');
 if(metric==='idp_disaster')return pair(c,'idp_disaster','climat','2025-12-31','people');
 if(metric==='population_total'){
  const value=numeric(c.population_2025);
  return value===null?null:{value,date:'2025-07-01',unit:'people',source:POP_SOURCE,definition:{fr:'Population à mi-année (WDI SP.POP.TOTL).',en:'Mid-year population (WDI SP.POP.TOTL).'}};
 }
 if(metric==='remittances_gdp'||metric==='remittances_personal_received'){
  const share=metric==='remittances_gdp',value=numeric(c[share?'remittances':'remittances_usd']),date=c[share?'remittances_year':'remittances_usd_year'];
  if(value===null||!date)return null;
  return {value,date,unit:share?'%':'USD',source:share?SHARE_SOURCE:USD_SOURCE,definition:{fr:'Transferts personnels reçus, y compris rémunération des salariés selon WDI / balance des paiements.',en:'Personal remittances received, including compensation of employees (WDI / balance of payments).'}};
 }
 const type=String(desaType||'').split(/\s+/);
 const birth=type.includes('B')&&!type.includes('C'),citizen=type.includes('C')&&!type.includes('B');
 if((metric.startsWith('foreign_birth_')&&birth)||(metric.startsWith('foreign_citizens_')&&citizen)){
  if(metric.endsWith('_female_share'))return pair(c,'female','femmes','2024-07-01','%');
  if(metric.endsWith('_female'))return pair(c,'female_count','femmes-effectif','2024-07-01','people');
  if(metric==='foreign_birth_share'||metric==='foreign_citizens_share')return pair(c,'evolution','accueil','2024-07-01','%');
 }
 return null;
}
