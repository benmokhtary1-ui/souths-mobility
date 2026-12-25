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
  method:['/fr/a-propos/methode','/en/about/method'],
  library:['/fr/a-propos/bibliotheque','/en/about/library'],
  glossary:['/fr/a-propos/glossaire','/en/about/glossary']
};
const guideText={
  fr:{
    title:'Comment utiliser le Hub',
    longHeadings:['Les données et leurs définitions','Explorer et comparer','Comprendre les mobilités et leurs politiques','Approfondir, citer et télécharger'],
    short:[
      ['Les cinq rubriques permettent d’explorer les données des 54 pays, de comprendre leurs réalités et d’examiner leurs politiques.'],
      [['evidence','Preuves et données'],' : vérifier une affirmation du débat public, retrouver les publications, comparer et télécharger les données.'],
      [['atlas','Atlas'],' : situer un indicateur sur la carte et découvrir chaque pays : démographie, géographie et flux, économie et droits.'],
      [['corridors','Mobilités'],' : comprendre les corridors, le travail et les transferts de fonds, les déplacements contraints et les catastrophes.'],
      [['governance','Gouvernance'],' : examiner les institutions, les droits, la libre circulation, les règles de séjour et les engagements africains et internationaux.'],
      [['method','À propos'],' : comprendre la démarche, retrouver une publication dans la bibliothèque ou un terme dans le glossaire.'],
      ['Pour citer ou télécharger un chiffre, vérifier sa source, sa date, son unité et son champ ; une donnée absente ne vaut pas zéro.']
    ],
    long:[
      ['Le Hub rassemble les recensements, enquêtes, rapports et données administratives des 54 pays étudiés. Pour une mesure nationale, il privilégie le producteur du pays ; les séries africaines et internationales éclairent les comparaisons et les phénomènes que les sources nationales ne couvrent pas. Les valeurs sont conservées avec leur définition, leur année, leur unité et leur population de référence. Un effectif par nationalité ne se confond pas avec un effectif par lieu de naissance ; une estimation harmonisée peut différer du recensement. Une donnée non disponible ne signifie pas zéro.'],
      ['Dans ',['evidence','Preuves et données'],', partir d’une affirmation et consulter son verdict, les chiffres, les sources et les limites. Le ',['register','registre des sources'],' permet de revenir aux documents par pays ; le ',['compare','comparateur'],' rapproche les valeurs et leurs définitions. L’', ['atlas','Atlas'],' situe un indicateur sur la carte et ouvre les fiches pays en trois vues : démographie, géographie et flux, économie et droits.'],
      ['Les dossiers de ',['corridors','corridors'],' distinguent les liens entre pays des passages observés ; ceux du ',['labour','travail'],' traitent des populations actives, des économies et des droits. Les dossiers de ',['forced','déplacements contraints'],' et de ',['climate','climat'],' distinguent les personnes déplacées, les mouvements et les effets des catastrophes. La ',['governance','gouvernance'],' présente les institutions africaines, les communautés régionales, les ODD et les pactes mondiaux. La ',['matrix','matrice des dépôts'],' compare les engagements sans les assimiler à leur mise en œuvre ; les ',['stay','régimes d’entrée et de séjour'],' précisent les conditions juridiques par pays.'],
      ['Dans À propos, la ',['method','méthode'],' explicite le périmètre et les calculs, la ',['library','bibliothèque'],' donne accès aux publications et le ',['glossary','glossaire'],' précise les termes. Pour réutiliser une observation, consulter sa référence originale et, lorsqu’elle est renseignée, la page ou le tableau. Les fiches et rubriques proposent des PDF de synthèse et, selon le contenu, des tableaux ou jeux de données complets à télécharger ; distinguer une sélection du corpus intégral. Citer le producteur et la publication d’origine, et le Hub pour la compilation ou le calcul lorsqu’il y a lieu.']
    ]
  },
  en:{
    title:'How to use the Hub',
    longHeadings:['Data and definitions','Explore and compare','Understand mobility and policy','Research, cite and download'],
    short:[
      ['Five sections let readers explore data from the 54 countries, understand their realities and examine their policies.'],
      [['evidence','Evidence and data'],': check a public claim, trace publications, compare and download data.'],
      [['atlas','Atlas'],': map an indicator and explore each country profile: demography, geography and flows, economy and rights.'],
      [['corridors','Mobility'],': understand corridors, labour and remittances, forced displacement and disasters.'],
      [['governance','Governance'],': examine institutions, rights, free movement, residence rules and African and international commitments.'],
      [['method','About'],': understand the approach, find a publication in the library or a term in the glossary.'],
      ['To cite or download a figure, check its source, date, unit and scope; missing data do not mean zero.']
    ],
    long:[
      ['The Hub brings together censuses, surveys, reports and administrative data from the 54 countries studied. For a national measure, it prioritises the country’s own producer; African and international series inform comparisons and phenomena not covered by national sources. Values retain their definition, year, unit and reference population. A citizenship count differs from a birthplace count; a harmonised estimate can differ from the census. Missing data do not mean zero.'],
      ['In ',['evidence','Evidence and data'],', start with a claim and consult its verdict, figures, sources and limitations. The ',['register','source register'],' leads back to documents by country; the ',['compare','comparison tool'],' places values and their definitions side by side. The ',['atlas','Atlas'],' maps an indicator and opens three country-profile views: demography, geography and flows, economy and rights.'],
      ['The ',['corridors','corridor'],' reports distinguish links between countries from observed crossings; the ',['labour','labour'],' reports address labour forces, economies and rights. The ',['forced','forced displacement'],' and ',['climate','climate'],' reports distinguish displaced people, movements and disaster impacts. ',['governance','Governance'],' covers African institutions, regional communities, the SDGs and global compacts. The ',['matrix','deposit matrix'],' compares commitments without equating them with implementation; the ',['stay','entry and residence rules'],' document legal conditions by country.'],
      ['Under About, the ',['method','methods'],' explain scope and calculations, the ',['library','library'],' provides access to publications and the ',['glossary','glossary'],' defines terms. To reuse an observation, consult its original reference and, where recorded, its page or table. Profiles and sections offer summary PDFs and, depending on the content, full tables or datasets; distinguish a selection from the complete corpus. Cite the producer and original publication, and the Hub for its compilation or calculation where appropriate.']
    ]
  }
};
export function readingGuide(lang='fr'){
  const note=guideText[lang]||guideText.fr;
  const index=lang==='en'?1:0;
  const plain=parts=>parts.map(p=>Array.isArray(p)?p[1]:p).join('');
  return {...note,paths:Object.fromEntries(Object.entries(guidePaths).map(([k,v])=>[k,v[index]])),plainShort:[note.short.slice(0,3).map(plain).join(' '),note.short.slice(3).map(plain).join(' ')]};
}
