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
