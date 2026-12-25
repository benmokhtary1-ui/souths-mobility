import {nationalStockMeasure,readBi} from './nationalIndicators.js';
import {nationalMetricMeasure} from './nationalMetrics.js';
import {nationalInternationalReference} from './nationalInternationalReferences.js';
import {nationalMethodLabel} from './nationalSummary.js';
import {observationURL} from './observationCitation.js';
import {IMS_SOURCE} from './pairedIndicators.js';

const isStock=basis=>basis==='birth'||basis==='citizenship';
// Same deliberately limited contrast as the on-screen national comparator.
export function nationalComparisonGap(basis,source,desa){
 if(!source||!desa||!Number.isFinite(source.value)||!Number.isFinite(desa.value))return null;
 const sameType=basis==='birth'&&/^B(?: R)?$/.test(desa.sourceType)||basis==='citizenship'&&/^C(?: R)?$/.test(desa.sourceType);
 return sameType&&source.comparability==='partial'&&source.valueRelation==='eq'&&/^2024(?:\b|[-–])/.test(source.referenceDate||'')?source.value-desa.value:null;
}
export function nationalComparisonRows(records,basis,lang,path){
 const stock=isStock(basis);
 const observations=records.map(r=>({r,n:stock?nationalStockMeasure(r,basis):nationalMetricMeasure(r,basis),intl:stock?null:nationalInternationalReference(r.iso2,basis,r.unDesa2024?.sourceType)}));
 const showInternational=stock||observations.some(v=>v.intl);
 return observations.flatMap(({r,n,intl},index)=>{
  const s=n?.source,read=v=>readBi(v,lang),desa=r.unDesa2024;
  const common={country_slot:index===0?'first':'second',iso2:r.iso2,country:lang==='en'?r.countryEn:r.countryFr,comparison_metric:basis,comparison_url:path};
  const row=(data)=>({...common,series:'',status:'',indicator:'',value:null,unit:'',value_relation:'',reference_date:'',institution:'',source_title:'',source_url:'',source_origin:'',source_status:'',source_type:'',observation_id:'',report_key:'',publication_date:'',page_table:'',definition:'',method:'',territorial_scope:'',limitation:'',comparability:'',hub_observation_url:'',raw_national_un_difference:null,...data});
  const national=row({series:'national_measure',status:s?'available':'not_located',indicator:read(s?.indicator),value:s?.value??null,unit:read(s?.unit),value_relation:s?.valueRelation??'',reference_date:s?.referenceDate??'',institution:s?.institution??'',source_title:s?.title??'',source_url:s?.url??'',source_origin:s?.sourceOrigin??'',source_status:s?.sourceStatus??'',observation_id:s?.observationId??'',report_key:s?.reportKey??'',publication_date:s?.publicationDate??'',page_table:s?.pageTable??'',definition:read(s?.definition),method:read(s?.method)||nationalMethodLabel(s,lang),territorial_scope:read(s?.territorialScope),limitation:read(s?.limitation),comparability:s?.comparability??'',hub_observation_url:s?observationURL(r,s,lang):'',raw_national_un_difference:stock?nationalComparisonGap(basis,s,desa):null});
  if(!showInternational)return [national];
  const ref=stock?{value:desa?.value??null,date:desa?.referenceDate,unit:lang==='en'?'people':'personnes',source:{label:IMS_SOURCE.label,url:desa?.url||IMS_SOURCE.url},definition:lang==='en'?'Estimated international migrants by country of residence, all origins. Source-type code identifies the definition and adjustments.':'Migrants internationaux estimés par pays de résidence, toutes origines. Le code de source indique la définition et les ajustements.'}:intl;
  const supplementary=row({series:'supplementary_reference',status:Number.isFinite(ref?.value)?'available':'not_available',indicator:stock?(lang==='en'?'Estimated international migrants':'Migrants internationaux estimés'):ref?.source.label??'',value:ref?.value??null,unit:read(ref?.unit),value_relation:Number.isFinite(ref?.value)?'eq':'',reference_date:ref?.date??'',institution:ref?.source.label??'',source_title:ref?.source.label??'',source_url:ref?.source.url??'',source_origin:ref?'international':'',source_type:stock||basis.startsWith('foreign_')?desa?.sourceType??'':'',definition:read(ref?.definition),limitation:lang==='en'?'Supplementary reference; never substituted for missing national data. Dates, definitions and coverage may differ.':'Référence complémentaire ; ne remplace jamais une donnée nationale manquante. Dates, définitions et périmètres peuvent différer.'});
  return [national,supplementary];
 });
}
