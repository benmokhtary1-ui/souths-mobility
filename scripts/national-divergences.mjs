// Case selection is editorial and ID-specific, not a calculation of error or
// ranking. Build from current validated observations, never copied values.
const specs=[
 ['ma',['ma-census-0','ma-census-74'],{fr:'Le RGPH distingue nationalité étrangère et naissance à l’étranger : la seconde mesure couvre un univers rétrospectif, toutes nationalités. UN DESA utilise ici une série fondée sur la citoyenneté, estimée à mi-année avec ajustement de protection. La date et le champ doivent précéder toute comparaison.',en:'The census distinguishes foreign citizenship from birthplace: the second measure covers a retrospective universe, all citizenships. UN DESA uses a citizenship-based mid-year estimate with a protection adjustment. Compare only after checking date and scope.'}],
 ['cg',['cg-census-1'],{fr:'Le RGPH-5 décrit les personnes nées à l’étranger dans le champ des ménages ordinaires en 2023. Le stock UN DESA est une estimation de 2024 fondée sur la naissance, avec ajustement de protection. Une définition proche ne suffit pas à aligner date, champ et traitement des réfugiés.',en:'RGPH-5 describes foreign-born people in ordinary households in 2023. UN DESA is a 2024 birthplace-based estimate with a protection adjustment. Similar definitions do not establish an aligned date, scope or treatment of refugees.'}],
 ['za',['za-census-0','za-migration_survey_report-1'],{fr:'Deux sources nationales mesurent la naissance à l’étranger : le recensement à une date précise et l’enquête IES pondérée sur 2022–2023, hors cas inconnus/non spécifiés. Leurs différences existent indépendamment de l’estimation UN DESA de 2024 : vérifier la couverture et les méthodes de production.',en:'Two national sources measure foreign birth: the census at a specific date and the weighted IES household survey over 2022–2023, excluding unknown/unspecified cases. Their differences exist independently of the 2024 UN DESA estimate: examine coverage and production methods.'}],
 ['tz',['tz-census-0','tz-census-8'],{fr:'Le RGPH 2022 distingue personnes non tanzaniennes et résidents dont la dernière résidence était à l’étranger. Le second chiffre ne mesure pas la naissance à l’étranger, même si le rapport utilise le terme lifetime immigrants. Il ne peut donc être comparé comme stock de naissance à l’estimation UN DESA.',en:'The 2022 census distinguishes non-Tanzanian nationals from residents whose previous residence was abroad. The second count does not measure birthplace, despite the report using the term lifetime immigrants. It must not be compared as a foreign-born stock against the UN DESA estimate.'}]
];
export function buildNationalDivergences(records){
 return specs.map(([iso,ids,interpretation])=>{
  const record=records.find(r=>r.iso2===iso);if(!record)return null;
  const sources=ids.map(id=>{const source=['census','migration_survey_report','administrative'].flatMap(k=>record[k].sources).find(s=>s.observationId===id);return source&&Number.isFinite(source.value)?source:null;});
  if(sources.some(s=>!s))return null;
  if(iso==='tz'&&!/previous residence|dernière résidence/i.test(sources[1].indicator.en+' '+sources[1].indicator.fr))return null;
  return {iso2:iso,countryFr:record.countryFr,countryEn:record.countryEn,unDesa2024:record.unDesa2024,interpretation,sources};
 }).filter(Boolean);
}
