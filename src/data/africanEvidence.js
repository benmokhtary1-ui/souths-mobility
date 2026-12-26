// Afrobarometer Round 10, African Insights 2026, figs 7–9. Published whole percentages.
// Each column is an answer category. Do not reconstruct missing answers by subtraction.
export const voicesURL = 'https://www.afrobarometer.org/wp-content/uploads/2026/08/Beyond-borders-Afrobarometer-flagship-report-English-digital.pdf';
// Afrobarometer, African Insights 2026, figures 7 and 8. Published results
// across the survey countries, not a mean of rounded national percentages.
export const surveyResults={support:56,difficult:63,period:'2024–2025'};
export const voices = {
  ao: {support:41, limit:39, difficult:46, easy:20, little:11, some:8, lot:38},
  bj: {support:74, limit:26, difficult:78, easy:21, little:13, some:10, lot:23},
  bw: {support:40, limit:57, difficult:33, easy:31, little:9, some:8, lot:19},
  cg: {support:68, limit:31, difficult:68, easy:26, little:12, some:14, lot:30},
  ci: {support:58, limit:41, difficult:79, easy:21, little:10, some:11, lot:18},
  cm: {support:56, limit:43, difficult:68, easy:21, little:13, some:14, lot:27},
  cv: {support:47, limit:46, difficult:78, easy:15, little:8, some:16, lot:40},
  ga: {support:40, limit:60, difficult:77, easy:19, little:13, some:13, lot:20},
  gh: {support:56, limit:42, difficult:76, easy:14, little:9, some:8, lot:44},
  gm: {support:44, limit:55, difficult:75, easy:22, little:10, some:5, lot:53},
  gn: {support:54, limit:45, difficult:71, easy:24, little:6, some:10, lot:28},
  gw: {support:55, limit:41, difficult:71, easy:18, little:16, some:13, lot:49},
  ke: {support:70, limit:28, difficult:63, easy:28, little:7, some:8, lot:19},
  km: {support:55, limit:41, difficult:54, easy:27, little:15, some:13, lot:32},
  lr: {support:78, limit:20, difficult:72, easy:25, little:18, some:8, lot:51},
  ls: {support:74, limit:25, difficult:76, easy:18, little:4, some:5, lot:37},
  ma: {support:63, limit:25, difficult:66, easy:21, little:18, some:11, lot:16},
  mg: {support:31, limit:69, difficult:68, easy:20, little:4, some:4, lot:5},
  ml: {support:44, limit:56, difficult:78, easy:17, little:7, some:4, lot:15},
  mr: {support:30, limit:64, difficult:61, easy:27, little:14, some:8, lot:7},
  mu: {support:41, limit:39, difficult:34, easy:18, little:15, some:20, lot:17},
  mw: {support:46, limit:52, difficult:60, easy:12, little:8, some:11, lot:25},
  mz: {support:52, limit:46, difficult:41, easy:35, little:12, some:7, lot:21},
  na: {support:56, limit:39, difficult:43, easy:37, little:16, some:7, lot:12},
  ng: {support:69, limit:29, difficult:64, easy:28, little:12, some:10, lot:33},
  sc: {support:47, limit:38, difficult:58, easy:20, little:7, some:3, lot:6},
  sl: {support:66, limit:33, difficult:82, easy:13, little:11, some:8, lot:38},
  sn: {support:53, limit:46, difficult:76, easy:19, little:12, some:7, lot:29},
  st: {support:61, limit:33, difficult:59, easy:28, little:26, some:11, lot:31},
  sz: {support:78, limit:18, difficult:42, easy:35, little:8, some:12, lot:18},
  td: {support:73, limit:25, difficult:82, easy:14, little:13, some:8, lot:17},
  tg: {support:64, limit:34, difficult:66, easy:28, little:17, some:12, lot:23},
  tn: {support:51, limit:46, difficult:53, easy:36, little:5, some:5, lot:26},
  tz: {support:53, limit:44, difficult:47, easy:26, little:3, some:2, lot:5},
  ug: {support:79, limit:20, difficult:65, easy:24, little:9, some:9, lot:24},
  za: {support:40, limit:56, difficult:51, easy:36, little:9, some:7, lot:11},
  zm: {support:52, limit:45, difficult:57, easy:21, little:7, some:3, lot:17},
  zw: {support:76, limit:21, difficult:68, easy:20, little:10, some:14, lot:34},
};
export const labourURL='https://www.au.int/sites/default/files/documents/4th_Edi_LMSRA_EN_WEB_20260626.pdf';
// Fig. 3.6, p. 47. Independently rounded estimates, millions of international migrants in the labour force.
export const labourSeries = [
  {year:2010, total:9.3, male:5.8, female:3.5},
  {year:2011, total:9.8, male:6.2, female:3.6},
  {year:2012, total:10.3, male:6.5, female:3.8},
  {year:2013, total:10.9, male:6.9, female:4},
  {year:2014, total:11.4, male:7.2, female:4.2},
  {year:2015, total:12.1, male:7.6, female:4.5},
  {year:2016, total:12.2, male:7.7, female:4.5},
  {year:2017, total:12.4, male:7.8, female:4.6},
  {year:2018, total:12.7, male:8, female:4.7},
  {year:2019, total:12.9, male:8.1, female:4.8},
  {year:2020, total:13, male:8.2, female:4.9},
  {year:2021, total:13, male:8.1, female:4.8},
  {year:2022, total:13.1, male:8.2, female:4.9},
];
export const surveyKeys = ['support','limit','easy','difficult','lot','some','little'];
export function surveyCSV(iso) {
  return Object.fromEntries(surveyKeys.map(k=>['ab10_'+k+'_pct',voices[iso]?.[k]??null]));
}

export function median(values) {
  const a=values.filter(Number.isFinite).sort((a,b)=>a-b);
  return a.length ? (a[Math.floor((a.length-1)/2)]+a[Math.floor(a.length/2)])/2 : null;
}
function ranks(values) {
  const order=values.map((_,i)=>i).sort((a,b)=>values[a]-values[b]);
  const result=[];
  for(let i=0;i<order.length;){
    let j=i+1;
    while(j<order.length && values[order[i]]===values[order[j]]) j++;
    for(let k=i;k<j;k++) result[order[k]]=(i+1+j)/2;
    i=j;
  }
  return result;
}
export function spearman(xs,ys){
  if(xs.length!==ys.length) throw new Error('Unpaired series');
  const pairs=xs.map((x,i)=>[x,ys[i]]).filter(pair=>pair.every(Number.isFinite));
  const n=pairs.length;
  if(n<3) return null;
  const a=ranks(pairs.map(p=>p[0])),b=ranks(pairs.map(p=>p[1]));
  let cross=0,xx=0,yy=0;
  for(let i=0;i<n;i++){
    const dx=a[i]-(n+1)/2,dy=b[i]-(n+1)/2;
    cross+=dx*dy; xx+=dx*dx; yy+=dy*dy;
  }
  return xx&&yy ? cross/Math.sqrt(xx*yy) : null;
}
export function diagnostic(rows) {
  const valid=rows.filter(r=>Number.isFinite(r.x)&&Number.isFinite(r.y));
  const calc=sample=>spearman(sample.map(r=>r.x),sample.map(r=>r.y));
  const rho=calc(valid);
  const tests=valid.map(row=>({iso:row.iso,value:calc(valid.filter(r=>r!==row))})).filter(d=>d.value!=null);
  const values=tests.map(d=>d.value);
  return {valid,rho,tests,range:values.length?[Math.min(...values),Math.max(...values)]:null};
}

export const ugandaURL='https://www.ubos.org/wp-content/uploads/publications/10_2026Statistical_Abstract_2025_October_2026.pdf';
// Uganda Bureau of Statistics, Statistical Abstract 2025, Table 6.3. Thousands of movements.
// Preserve the published totals separately from the independently rounded rows.
export const ugandaBorders=[
  ['Busia',86,163,249,88,162,250],['Cyanika',37,83,120,46,95,141],
  ['Entebbe',351,399,750,475,589,1063],['Kamwezi',14,30,44,10,23,32],
  ['Katuna',109,210,319,99,190,289],['Malaba',30,216,245,23,76,99],
  ['Mirama Hills',29,50,79,28,39,67],['Mpondwe',4,17,21,35,36,71],
  ['Mutukula',15,50,65,13,39,52],['Nimule',28,118,146,27,130,157],
  ['Others',3,20,23,3,26,29],['Total',705,1356,2061,846,1404,2250]
].map(([post,in_f,in_m,arrivals,out_f,out_m,departures])=>({post,in_f,in_m,arrivals,out_f,out_m,departures}));
export const statsSA='https://www.statssa.gov.za/?p=19221';
export const igadURL='https://igad.int/igad-ministerial-conference-on-transhumance-and-livestock-development/';

export const fieldSources=[
  [
    "ma",
    "HCP · RGPH 2024",
    2025,
    "https://www.hcp.ma/Migration-interne-selon-les-resultats-du-recensement-general-de-la-population-et-de-l-habitat-de-2024-Octobre-2025_a4202.html",
    "Commune de résidence antérieure et durée de résidence. Le HCP donne aussi accès au fichier Excel.",
    "Previous municipality and duration of residence, with an Excel file."
  ],
  [
    "gh",
    "Ghana Statistical Service · 2021 PHC",
    2023,
    "https://census2020.statsghana.gov.gh/newspage.php?readmorenews=MjQ1NDQwMjA5NS4wMTQ1",
    "Migrations internes et internationales selon la région, le motif de mobilité et les conditions de vie.",
    "Internal and international migration by region, reason for moving and living conditions."
  ],
  [
    "za",
    "Statistics South Africa · IES 2022/23",
    2026,
    "https://www.statssa.gov.za/publications/Report-03-04-05/Report-03-04-052023.pdf#page=37",
    "Rapport thématique issu de l’enquête sur les revenus et les dépenses des ménages de 2022/2023. Le chapitre 3 distingue les changements de province depuis la naissance et sur une période récente ; ces mesures décrivent les migrations internes, séparément de l’immigration internationale.",
    "Thematic report based on the 2022/2023 household Income and Expenditure Survey. Chapter 3 distinguishes interprovincial movement since birth and over a recent period, measuring internal mobility separately from international immigration."
  ],
  [
    "ug",
    "UBOS · Statistical Abstract 2025",
    2026,
    "https://www.ubos.org/wp-content/uploads/publications/10_2026Statistical_Abstract_2025_October_2026.pdf#page=100",
    "Passages aux points de contrôle par sexe et par direction. Tableau 6.3, observations de 2024.",
    "Border movements by sex and direction. Table 6.3, observations for 2024."
  ],
  [
    "regional",
    "IGAD · ICPALD",
    2025,
    "https://igad.int/igad-ministerial-conference-on-transhumance-and-livestock-development/",
    "Transhumance, coopération transfrontalière et santé animale dans la Corne de l’Afrique.",
    "Transhumance, cross-border cooperation and animal health in the Horn of Africa."
  ]
];
