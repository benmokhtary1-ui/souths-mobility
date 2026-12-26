import {voices} from './africanEvidence.js';
export const topics=[
  ['support','Soutien à la libre circulation régionale','Support for regional free movement'],
  ['difficult','Frontières difficiles à franchir pour travailler ou commercer','Crossing borders for work or trade seen as difficult'],
  ['lot','A beaucoup envisagé d’émigrer','Considered emigrating a lot']
];
export const opinionLayers=topics.map(([key,fr,en],i)=>({
  cle:['opinion','frontieres','aspirations'][i],
  question:[
    {fr:'Soutien à la libre circulation régionale',en:'Support for regional free movement'},
    {fr:'Difficultés perçues de franchissement des frontières',en:'Perceived difficulties crossing borders'},
    {fr:'Intentions d’émigration',en:'Emigration intentions'}
  ][i],
  ind:()=>({key,label:{fr,en},unit:'%',get:c=>voices[c.iso2]?.[key]??NaN,
    hint:{fr:'Afrobarometer · 2024–2025 · 38 pays · figure '+(7+i),en:'Afrobarometer · 2024–2025 · 38 countries · Figure '+(7+i)},
    plain:[
      {fr:'Part des adultes interrogés favorables à la liberté de vivre et de travailler dans un autre pays de la région. La question porte sur un principe, indépendamment des formalités en vigueur.',en:'Adults who favour the freedom to live and work elsewhere in the region. This is a policy preference, distinct from entry rules.'},
      {fr:'Part jugeant le passage difficile ou très difficile. Le pays est celui de l’enquête. La réponse ne désigne ni un poste-frontière ni une destination.',en:'Share describing crossing as difficult or very difficult. The map locates the survey, not a destination or border post.'},
      {fr:'Part ayant beaucoup réfléchi à une installation à l’étranger. Le calendrier, la destination et la réalisation du départ restent inconnus.',en:'Share who have thought a lot about moving abroad. Timing, destination and actual departure remain unknown.'}
    ][i]})
}));

