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
// Identical classification for the map and both documentary exports.
// This is a measure-availability category, not a quality score or a count.
export function nationalCoverage(entry){
 return entry?.birth&&entry?.citizenship?'both':entry?.birth?'birth':entry?.citizenship?'citizenship':entry?.primary?'other':'missing';
}
export const nationalCoverageLabels={
 both:{fr:'Naissance et nationalité',en:'Birthplace and citizenship'},
 birth:{fr:'Naissance / durée de vie',en:'Birthplace / lifetime'},
 citizenship:{fr:'Nationalité étrangère',en:'Foreign citizenship'},
 other:{fr:'Part ou autre champ national',en:'Share or other national scope'},
 missing:{fr:'Stock non localisé',en:'Stock not located'},
};
export function nationalCoverageMeasures(entry){
 const status=nationalCoverage(entry);
 return [...(entry?.birth?[['birth',entry.birth]]:[]),...(entry?.citizenship?[['citizenship',entry.citizenship]]:[]),...(status==='other'?[['other',entry.primary]]:[])];
}
const measureFields=(s,lang)=>({metric:readBi(s?.indicator,lang),value:s?.value??null,unit:readBi(s?.unit,lang),value_relation:s?.valueRelation??'',reference_date:s?.referenceDate??'',scope:readBi(s?.territorialScope,lang),limitation:readBi(s?.limitation,lang),source:s?.url??'',observation_id:s?.observationId??'',report_key:s?.reportKey??'',source_origin:s?.sourceOrigin??'',method_kind:s?nationalMethodKind(s)??'':'',comparability:s?.comparability??'',institution:s?.institution??''});
export function nationalAtlasCSVRow(iso,name,entry,layer,lang){
 const coverage=layer==='national-coverage',measure=coverage?entry?.primary:entry?.[layer.slice(9)],s=measure?.source;
 const row={iso2:iso,country:name,...measureFields(s,lang),un_desa_2024:entry?.unDesa2024??null,un_desa_definition:entry?.unDesaType??'',un_desa_reference_date:entry?.unDesaReferenceDate??''};
 if(coverage){
  // Preserve former columns for compatibility; identify their meaning.
  // The prefixed fields are the actual data behind the displayed category.
  row.coverage_status=nationalCoverage(entry);
  row.coverage_label=nationalCoverageLabels[row.coverage_status][lang==='en'?'en':'fr'];
  row.metric_value_role='legacy_primary_reference_not_coverage_category';
  const measured=Object.fromEntries(nationalCoverageMeasures(entry));
  for(const key of ['birth','citizenship','other']){
   for(const [field,value] of Object.entries(measureFields(measured[key]?.source,lang)))row[key+'_'+field]=value;
  }
 }
 return row;
}
