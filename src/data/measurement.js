import {censusByCountry} from '../censusData.js';

// Count the dated records in the Hub's assigned round separately from the calendar window.
const years=Object.values(censusByCountry).map(c=>Number(c.r2010?.match(/\d{4}/)?.[0])).filter(Number.isFinite);
export const base2010=years.length;
export const strict2010=years.filter(y=>y>=2005 && y<=2014).length;
const pct=(n,base)=>Math.round(n*1000/base)/10;
export const censusQuestionDepth=[
  ['intl','Migration internationale (au moins une question)','International migration (at least one question)',46],
  ['citizenship','Citoyenneté','Citizenship',42,true],
  ['birth','Pays de naissance','Country of birth',40,true],
  ['emigration','Émigration d’un membre du ménage','Emigration of a household member',23],
  ['arrival','Année ou période d’arrivée','Year or period of arrival',7,true],
  ['reason','Motif de la migration','Reason for migration',6]
].map(([key,fr,en,states,core=false])=>({key,label:{fr,en},states,core,pctRound:pct(states,base2010),pct54:pct(states,54)}));

export const ghanaURL='https://ghin.statsghana.gov.gh/population-and-society';
// Ghana in Numbers, Population & Society. Independent marginal distributions.
export const ghanaSeries=[
  {key:'reason',fr:'Motifs de départ · 15 ans et plus',en:'Reasons for leaving · ages 15+',rows:[
    ['Emploi','Employment',73.4],
    ['Études ou formation','Education or training',14.6],
    ['Mariage ou famille','Marriage or family',9.6],
    ['Installation','Settlement',2.1],
    ['Autre ou santé','Other or health',0.4]
  ]},
  {key:'destination',fr:'Destinations · tous âges',en:'Destinations · all ages',rows:[
    ['Europe','Europe',37.6],
    ['Amériques','Americas',23.7],
    ['CEDEAO','ECOWAS',23.3],
    ['Autres pays africains','Other Africa',10],
    ['Asie','Asia',4.7],
    ['Océanie','Oceania',0.7]
  ]}
];
