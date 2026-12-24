// A suggested sequence, not a prerequisite. Every destination remains directly accessible.
export const JOURNEY_STEPS=[
  {key:'evidence',tabs:['evidence','sources','data'],fr:{verb:'Vérifier',subject:'Preuves et données',text:'Que permettent d’établir les sources ?',path:'/fr/verification'},en:{verb:'Verify',subject:'Evidence and data',text:'What can the sources establish?',path:'/en/evidence'}},
  {key:'atlas',tabs:['atlas'],fr:{verb:'Situer',subject:'Atlas',text:'Où résident les populations et où manquent les données ?',path:'/fr/atlas'},en:{verb:'Locate',subject:'Atlas',text:'Where do populations live and where are data missing?',path:'/en/atlas'}},
  {key:'mobilites',tabs:['mobilites'],fr:{verb:'Comprendre',subject:'Mobilités',text:'Comment se déplacent, travaillent et vivent les personnes ?',path:'/fr/mobilites/corridors'},en:{verb:'Understand',subject:'Mobilities',text:'How do people move, work and live?',path:'/en/mobilities/corridors'}},
  {key:'governance',tabs:['governance'],fr:{verb:'Examiner',subject:'Gouvernance',text:'Quels droits reconnaissent les textes, et comment sont-ils appliqués ?',path:'/fr/gouvernance'},en:{verb:'Examine',subject:'Governance',text:'What rights do the rules recognise, and how are they implemented?',path:'/en/governance'}},
];
export function journeyStage(tab){return JOURNEY_STEPS.findIndex(s=>s.tabs.includes(tab));}
export const METHOD_STEP={fr:{verb:'Sources et méthode',text:'Retrouver les méthodes et réutiliser les données.',path:'/fr/a-propos/methode'},en:{verb:'Sources and method',text:'Find the methods and reuse the data.',path:'/en/about/method'}};

// The framing page closes the guided sequence; its method remains directly accessible.
export const ABOUT_STEP={fr:{verb:'À propos',subject:'Projet et méthode',path:'/fr/a-propos'},en:{verb:'About',subject:'Project and method',path:'/en/about'}};
