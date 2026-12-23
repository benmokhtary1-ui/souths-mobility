// A suggested sequence, not a prerequisite. Every destination remains directly accessible.
export const JOURNEY_STEPS=[
  {key:'evidence',tabs:['evidence','sources','data'],fr:{verb:'Vérifier',text:'Confronter les affirmations aux sources.',path:'/fr/verification'},en:{verb:'Verify',text:'Test claims against sources.',path:'/en/evidence'}},
  {key:'atlas',tabs:['atlas'],fr:{verb:'Situer',text:'Observer les pays et les régions.',path:'/fr/atlas'},en:{verb:'Locate',text:'Explore countries and regions.',path:'/en/atlas'}},
  {key:'mobilites',tabs:['mobilites'],fr:{verb:'Comprendre',text:'Lire les mobilités et leurs contextes.',path:'/fr/mobilites'},en:{verb:'Understand',text:'Explore mobility and its contexts.',path:'/en/mobilities'}},
  {key:'governance',tabs:['governance'],fr:{verb:'Examiner',text:'Relier les normes aux pratiques.',path:'/fr/gouvernance'},en:{verb:'Examine',text:'Connect norms with practice.',path:'/en/governance'}},
];
export function journeyStage(tab){return JOURNEY_STEPS.findIndex(s=>s.tabs.includes(tab));}
export const METHOD_STEP={fr:{verb:'Sources et méthode',text:'Retrouver les méthodes et réutiliser les données.',path:'/fr/a-propos/methode'},en:{verb:'Sources and method',text:'Find the methods and reuse the data.',path:'/en/about/method'}};
