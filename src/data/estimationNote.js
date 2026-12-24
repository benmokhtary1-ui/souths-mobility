// National observations and internationally harmonised estimates are not
// automatically interchangeable. Preserve each source's date and universe.
export const estimateReferences=[
  {label:'UN DESA · International Migrant Stock 2024 · methodology',url:'https://www.un.org/development/desa/pd/content/international-migrant-stock'},
  {label:'UN DESA · International Migrant Stock 2024 · destination, Table 1 & Migrant notes',url:'https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2024_ims_stock_by_sex_and_destination.xlsx'},
  {label:'HCP · Les résidents étrangers au Maroc · RGPH 2024, p. 3',url:'https://www.hcp.ma/file/246070/#page=4'},
  {label:'UN DESA · International Migrant Stock 2024 · Key facts and figures, notes 1 and 3',url:'https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2025_intlmigstock_2024_key_facts_and_figures_advance-unedited.pdf'},
];
export const moroccoComparison={
  iso2:'ma',nationalityResidents:148152,undesaStock:111069,
  censusDate:'2024-09-01',estimateDate:'2024-07-01',
  sourceCode:'504',sourceType:'C R',comparison:'partial'
};
export const estimationNote={
  fr:'Les estimations internationales permettent des comparaisons dans la durée, à partir de sources et de méthodes harmonisées. UN DESA publie un stock au 1er juillet, généralement défini par le pays de naissance ou, à défaut, la nationalité étrangère. Des ajustements peuvent intégrer des populations de protection. Dans l’édition 2024, 60 des 233 pays et territoires ont été intégralement réévalués ; les autres estimations extrapolent l’édition 2020. Le Maroc ne figure pas parmi les 60 réévaluations intégrales. Cela ne signifie pas que les résultats nationaux récents n’existent pas. Le RGPH 2024 du Maroc dénombre 148 152 résidents étrangers au 1er septembre ; UN DESA estime 111 069 migrants internationaux au 1er juillet pour le code 504 (données de citoyenneté et ajustement de protection, C R). Les dates, périmètres, ajustements et couvertures diffèrent : l’écart brut de 37 083 personnes n’est pas une mesure de sous-estimation. Les observations nationales doivent être conservées en regard de la série internationale, avec leur définition et leur méthode.',
  en:'International estimates support comparison over time through harmonised sources and methods. UN DESA publishes a stock as of 1 July, generally defined by country of birth or, where unavailable, foreign citizenship. Adjustments may incorporate populations in need of protection. In the 2024 edition, 60 of 233 countries and areas underwent full reassessment; the remaining estimates extrapolate the 2020 edition. Morocco is not among the 60 full reassessments. This does not mean recent national results do not exist. Morocco’s 2024 census enumerated 148,152 foreign residents on 1 September; UN DESA estimated 111,069 international migrants on 1 July for code 504 (citizenship data and protection-population adjustment, C R). Dates, territorial scopes, adjustments and coverage differ: the raw difference of 37,083 people does not quantify underestimation. National observations should remain alongside the international series, with definitions and methods intact.'
};
export const estimationCompact={
  fr:'UN DESA a entièrement réévalué 60 des 233 pays et territoires en 2024 ; les autres estimations extrapolent 2020. Au Maroc : 148 152 résidents étrangers (RGPH, 1er septembre) contre 111 069 migrants estimés (UN DESA, 1er juillet, code 504, C R). Les différences de date, périmètre, méthode et couverture interdisent d’interpréter cet écart comme un taux d’erreur.',
  en:'UN DESA fully reassessed 60 of 233 countries and areas in 2024; other estimates extrapolate 2020. Morocco: 148,152 foreign residents (census, 1 September) versus 111,069 estimated migrants (UN DESA, 1 July, code 504, C R). Different dates, territorial scope, methods and coverage prevent interpreting the gap as an error rate.'
};
