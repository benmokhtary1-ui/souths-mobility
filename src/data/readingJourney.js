// A suggested sequence, not a prerequisite. Every destination remains directly accessible.
export const JOURNEY_STEPS=[
  {key:'evidence',tabs:['evidence','sources','data'],fr:{verb:'Vérifier',subject:'Preuves et données',action:'Vérifier les affirmations',text:'Que disent réellement les données ?',path:'/fr/verification'},en:{verb:'Verify',subject:'Evidence and data',action:'Check the claims',text:'What do the data actually show?',path:'/en/evidence'}},
  {key:'atlas',tabs:['atlas'],fr:{verb:'Situer',subject:'Atlas',action:'Explorer l’Atlas',text:'Où vivent les populations migrantes ?',path:'/fr/atlas'},en:{verb:'Locate',subject:'Atlas',action:'Explore the Atlas',text:'Where do migrant populations live?',path:'/en/atlas'}},
  {key:'mobilites',tabs:['mobilites'],fr:{verb:'Comprendre',subject:'Mobilités',action:'Comprendre les mobilités',text:'Comment se déplacent, travaillent et vivent les personnes ?',path:'/fr/mobilites/corridors'},en:{verb:'Understand',subject:'Mobilities',action:'Understand mobility',text:'How do people move, work and live?',path:'/en/mobilities/corridors'}},
  {key:'governance',tabs:['governance'],fr:{verb:'Examiner',subject:'Gouvernance',action:'Examiner les droits et les règles',text:'Quels droits reconnaissent les textes, et comment sont-ils appliqués ?',path:'/fr/gouvernance'},en:{verb:'Examine',subject:'Governance',action:'Explore rights and rules',text:'What rights do the rules recognise, and how are they implemented?',path:'/en/governance'}},
];
export function journeyStage(tab){return JOURNEY_STEPS.findIndex(s=>s.tabs.includes(tab));}
export const METHOD_STEP={fr:{verb:'Sources et méthode',text:'Retrouver les méthodes et réutiliser les données.',path:'/fr/a-propos/methode'},en:{verb:'Sources and method',text:'Find the methods and reuse the data.',path:'/en/about/method'}};

// The framing page closes the guided sequence; its method remains directly accessible.
export const ABOUT_STEP={fr:{verb:'À propos',subject:'Projet et méthode',action:'Découvrir le projet et sa méthode',path:'/fr/a-propos'},en:{verb:'About',subject:'Project and method',action:'Explore the project and its methods',path:'/en/about'}};
