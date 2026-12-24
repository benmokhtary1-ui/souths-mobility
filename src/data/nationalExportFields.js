// National exports keep the observation identity and provenance; never pass
// off an international-only file as a complete country profile.
import {readBi} from './nationalIndicators.js';
import {nationalMethodKind} from './nationalSummary.js';
export async function requireNationalProfileRecord(iso,record,loader){
 if(!iso)return null; // regional profiles legitimately have no national record
 const valid=r=>r?.iso2===iso&&['census','migration_survey_report','administrative'].every(k=>Array.isArray(r[k]?.sources));
 const result=valid(record)?record:await loader(iso);
 if(!valid(result))throw Error('National country dossier is unavailable or mismatched');
 return result;
}
export function nationalProfileExportFields(source){
 return {Portal:source?.portal??'',Document_access:source?.documentAccess??'',Method_kind:source?nationalMethodKind(source)??'':'',Duplicate_of:source?.duplicateOf??''};
}
export function nationalAtlasCSVRow(iso,name,entry,layer,lang){
 const measure=layer==='national-coverage'?entry?.primary:entry?.[layer.slice(9)],s=measure?.source;
 return {iso2:iso,country:name,metric:readBi(s?.indicator,lang),value:s?.value??null,unit:readBi(s?.unit,lang),value_relation:s?.valueRelation??'',reference_date:s?.referenceDate??'',scope:readBi(s?.territorialScope,lang),limitation:readBi(s?.limitation,lang),source:s?.url??'',observation_id:s?.observationId??'',report_key:s?.reportKey??'',source_origin:s?.sourceOrigin??'',method_kind:s?nationalMethodKind(s)??'':'',comparability:s?.comparability??'',un_desa_2024:entry?.unDesa2024??null,un_desa_definition:entry?.unDesaType??'',un_desa_reference_date:entry?.unDesaReferenceDate??''};
}
