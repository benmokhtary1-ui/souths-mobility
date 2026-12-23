// A suggested sequence, not a prerequisite. Every destination remains directly accessible.
export const JOURNEY_STEPS=[
  {key:'evidence',tabs:['evidence','sources','data'],fr:{verb:'Vérifier',subject:'Preuves et données',text:'Confronter les affirmations aux données et à leurs limites.',path:'/fr/verification'},en:{verb:'Verify',subject:'Evidence and data',text:'Test claims against data and their limitations.',path:'/en/evidence'}},
  {key:'atlas',tabs:['atlas'],fr:{verb:'Situer',subject:'Atlas',text:'Cartographier les populations et les écarts de couverture.',path:'/fr/atlas'},en:{verb:'Locate',subject:'Atlas',text:'Locate populations and differences in coverage.',path:'/en/atlas'}},
  {key:'mobilites',tabs:['mobilites'],fr:{verb:'Comprendre',subject:'Mobilités',text:'Étudier les circulations, le travail et les déplacements.',path:'/fr/mobilites/corridors'},en:{verb:'Understand',subject:'Mobilities',text:'Explore circulation, labour and displacement.',path:'/en/mobilities/corridors'}},
  {key:'governance',tabs:['governance'],fr:{verb:'Examiner',subject:'Gouvernance',text:'Relier les normes, procédures et pratiques.',path:'/fr/gouvernance'},en:{verb:'Examine',subject:'Governance',text:'Connect norms, procedures and practice.',path:'/en/governance'}},
];
export function journeyStage(tab){return JOURNEY_STEPS.findIndex(s=>s.tabs.includes(tab));}
export const METHOD_STEP={fr:{verb:'Sources et méthode',text:'Retrouver les méthodes et réutiliser les données.',path:'/fr/a-propos/methode'},en:{verb:'Sources and method',text:'Find the methods and reuse the data.',path:'/en/about/method'}};

// The framing page closes the guided sequence; its method remains directly accessible.
export const ABOUT_STEP={fr:{verb:'À propos',subject:'Projet et méthode',path:'/fr/a-propos'},en:{verb:'About',subject:'Project and method',path:'/en/about'}};
