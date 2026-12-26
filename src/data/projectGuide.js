// A single bilingual reading guide, shared by the landing page, long note
// and printable synthesis. Internal links point to the actual live sections.
const guidePaths={
  evidence:['/fr/verification','/en/evidence'],
  register:['/fr/donnees/sources#national-sources','/en/data/sources#national-sources'],
  compare:['/fr/donnees#comparateur','/en/data#comparateur'],
  atlas:['/fr/atlas','/en/atlas'],
  corridors:['/fr/mobilites/corridors','/en/mobilities/corridors'],
  labour:['/fr/mobilites/travail','/en/mobilities/labour'],
  forced:['/fr/mobilites','/en/mobilities'],
  climate:['/fr/mobilites/climat','/en/mobilities/climate'],
  governance:['/fr/gouvernance','/en/governance'],
  matrix:['/fr/gouvernance#au-deposit-matrix','/en/governance#au-deposit-matrix'],
  stay:['/fr/gouvernance/matrice','/en/governance/matrix'],
  about:['/fr/a-propos','/en/about'],
  method:['/fr/a-propos/methode','/en/about/method'],
  library:['/fr/a-propos/bibliotheque','/en/about/library'],
  glossary:['/fr/a-propos/glossaire','/en/about/glossary']
};
const guideText={
  fr:{
    title:'Comment utiliser le Hub',
    longHeadings:['Les données et leurs définitions','Explorer et comparer','Comprendre les mobilités et leurs politiques','Approfondir, citer et télécharger'],
    short:[
      ['Les cinq rubriques articulent l’étude des données des 54 pays, l’analyse des mobilités africaines et celle des politiques qui les encadrent.'],
      [['evidence','Preuves et données'],' : Cette rubrique confronte les affirmations du débat public aux sources et donne accès aux données comparables et téléchargeables.'],
      [['atlas','Atlas'],' : Les cartes situent les indicateurs dans l’espace, tandis que les fiches nationales en précisent les dimensions démographiques, géographiques, économiques et juridiques.'],
      [['corridors','Mobilités'],' : Les dossiers thématiques étudient les corridors, la migration de travail, les transferts, les déplacements contraints et les mobilités environnementales.'],
      [['governance','Gouvernance'],' : Cette rubrique examine les institutions, les engagements juridiques, les droits de circulation et les règles de séjour.'],
      [['about','À propos'],' : La présentation introduit le projet. La note de cadrage intégrale, la méthode, la bibliothèque et le glossaire sont accessibles directement.'],
      ['Avant de citer ou de télécharger un chiffre, il convient de vérifier sa source, sa date, son unité et son champ. Une donnée absente ne vaut pas zéro.']
    ],
    long:[
      ['Le Hub rassemble les recensements, enquêtes, rapports et données administratives des 54 pays étudiés. Pour une mesure nationale, il privilégie le producteur du pays ; les séries africaines et internationales éclairent les comparaisons et les phénomènes que les sources nationales ne couvrent pas. Les valeurs sont conservées avec leur définition, leur année, leur unité et leur population de référence. Un effectif par nationalité ne se confond pas avec un effectif par lieu de naissance ; une estimation harmonisée peut différer du recensement. Une donnée non disponible ne signifie pas zéro. Le stock migratoire mondial ne mesure que les migrants internationaux à une date donnée, et non l’ensemble des mobilités humaines. Les comparaisons mondiales et africaines précisent toujours le périmètre retenu.'],
      ['La rubrique ',['evidence','Preuves et données'],' propose un examen des affirmations du débat public, en explicitant les éléments qui fondent chaque conclusion ainsi que leurs limites. Cet examen peut être prolongé par la consultation du ',['register','registre des sources'],' qui rassemble les documents par pays, et par le ',['compare','comparateur'],' qui confronte les mesures selon leur définition. L’', ['atlas','Atlas'],' restitue leur distribution géographique et approfondit les situations nationales à travers trois vues : démographie, géographie et flux, économie et droits.'],
      ['Une fois les principales mesures situées, les dossiers de ',['corridors','corridors'],' distinguent les liens entre pays des passages observés ; ceux du ',['labour','travail'],' traitent des populations actives, des économies et des droits. Les dossiers de ',['forced','déplacements contraints'],' et de ',['climate','climat'],' distinguent les personnes déplacées, les mouvements et les effets des catastrophes. La ',['governance','gouvernance'],' présente les institutions africaines, les communautés régionales, les ODD et les pactes mondiaux. La ',['matrix','matrice des dépôts'],' compare les engagements sans les assimiler à leur mise en œuvre ; les ',['stay','régimes d’entrée et de séjour'],' précisent les conditions juridiques par pays.'],
      ['Dans À propos, la ',['method','méthode'],' explicite le périmètre et les calculs, la ',['library','bibliothèque'],' donne accès aux publications et le ',['glossary','glossaire'],' précise les termes. La réutilisation d’une observation suppose le retour à la référence originale et, lorsqu’elle est documentée, à la page ou au tableau. Les fiches et rubriques proposent des synthèses PDF et, selon le contenu, des tableaux ou jeux de données complets ; il convient de distinguer une sélection du corpus intégral. La citation doit identifier le producteur, la publication et le millésime d’origine ; le Hub est à citer séparément lorsqu’il réalise une compilation ou un calcul.']
    ]
  },
  en:{
    title:'How to use the Hub',
    longHeadings:['Data and definitions','Explore and compare','Understand mobility and policy','Research, cite and download'],
    short:[
      ['Five sections connect evidence from the 54 countries with the analysis of African mobility and the policies governing it.'],
      [['evidence','Evidence and data'],': This section examines public claims against their sources and provides access to comparable, downloadable data.'],
      [['atlas','Atlas'],': Maps situate indicators geographically, while country profiles clarify demographic, geographical, economic and legal dimensions.'],
      [['corridors','Mobility'],': The thematic studies examine corridors, labour migration, remittances, forced displacement and environmental mobility.'],
      [['governance','Governance'],': This section examines institutions, legal commitments, movement rights and residence rules.'],
      [['about','About'],': The overview introduces the project. The full framing essay, methodology, library and glossary are directly accessible.'],
      ['Before citing or downloading a figure, check its source, date, unit and scope. Missing data do not mean zero.']
    ],
    long:[
      ['The Hub brings together censuses, surveys, reports and administrative data from the 54 countries studied. For a national measure, it prioritises the country’s own producer; African and international series inform comparisons and phenomena not covered by national sources. Values retain their definition, year, unit and reference population. A citizenship count differs from a birthplace count; a harmonised estimate can differ from the census. Missing data do not mean zero. The world migrant stock measures international migrants at a reference date, not human mobility as a whole. Global and African comparisons always specify the scope used.'],
      ['The ',['evidence','Evidence and data'],' section examines claims in public debate, setting out the evidence underpinning each conclusion and its limitations. This examination can be extended through the ',['register','source register'],', which gathers documents by country, and the ',['compare','comparison tool'],', which compares measures in light of their definitions. The ',['atlas','Atlas'],' situates their geographical distribution and explores national situations through three profile views: demography, geography and flows, economy and rights.'],
      ['Once the main measures are understood, the ',['corridors','corridor'],' reports distinguish links between countries from observed crossings; the ',['labour','labour'],' reports address labour forces, economies and rights. The ',['forced','forced displacement'],' and ',['climate','climate'],' reports distinguish displaced people, movements and disaster impacts. ',['governance','Governance'],' covers African institutions, regional communities, the SDGs and global compacts. The ',['matrix','deposit matrix'],' compares commitments without equating them with implementation; the ',['stay','entry and residence rules'],' document legal conditions by country.'],
      ['Under About, the ',['method','methods'],' explain scope and calculations, the ',['library','library'],' provides access to publications and the ',['glossary','glossary'],' defines terms. Reusing an observation requires reference to its original source and, where documented, its page or table. Profiles and sections offer summary PDFs and, depending on the content, complete tables or datasets; a selection should be distinguished from the full corpus. Citations should identify the original producer, publication and reference year; the Hub should be credited separately when it performs a compilation or calculation.']
    ]
  }
};
export function readingGuide(lang='fr'){
  const note=guideText[lang]||guideText.fr;
  const index=lang==='en'?1:0;
  const plain=parts=>parts.map(p=>Array.isArray(p)?p[1]:p).join('');
  return {...note,paths:Object.fromEntries(Object.entries(guidePaths).map(([k,v])=>[k,v[index]])),plainShort:[note.short.slice(0,3).map(plain).join(' '),note.short.slice(3).map(plain).join(' ')]};
}
