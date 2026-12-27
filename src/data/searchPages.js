// The global search also leads to analyses, not only to countries,
// checked claims, definitions and references. Bilingual aliases are
// deliberate: a French query can find a page while the Hub is in English.
export const SEARCH_PAGES = [
  ['home',null,'Accueil · découvrir le projet','Home · explore the project','présentation projet parcours accueil introduction','project overview introduction journey home'],
  ['evidence',null,'Vérification des affirmations','Evidence check','preuves vérification fact check discours médias affirmation verdict infox','evidence claims facts misinformation media verdict'],
  ['sources',null,'Base de données','Database','base de données statistiques pays recensements rgph questionnaire enquête sources rapports téléchargement shasa','database country statistics census register survey source reports download datasets shasa'],
  ['data',null,'Comparer les indicateurs','Compare indicators','comparateur corrélation population graphique taux comparer indicateurs','comparison correlation population chart rates compare indicators'],
  ['atlas',null,'Atlas des mobilités africaines','Atlas of African mobility','carte cartographie atlas pays région géographie classement visa réfugiés','map cartography atlas country region geography rankings visas refugees'],
  ['mobilites','corridors','Territoires et corridors','Places and corridors','corridors routes flux stocks bilatéraux transhumance circulation mobilité interne','corridors routes flows bilateral stocks transhumance internal mobility'],
  ['mobilites','travail','Migration de travail','Labour migration','travail emploi salaire compétences travailleurs emploi portabilité transferts fonds','labour labor work employment wages skills workers portability remittances'],
  ['mobilites','contraintes','Mobilités contraintes','Forced mobility','déplacement forcé réfugiés asile protection apatridie pdi','forced displacement refugees asylum protection statelessness idps'],
  ['mobilites','climat','Climat et catastrophes','Climate and disasters','climat environnement catastrophe mobilité climatique immobilité adaptation','climate environment disasters climate mobility immobility adaptation'],
  ['governance','au','Union africaine · textes et institutions','African Union · instruments and institutions','UA gouvernance migratoire PAFoM PAFOM POFAM Forum panafricain migration MPFA CPMA cadre politique migratoire traité abuja kampala zlecaf agenda 2063 libre circulation OAM STATAFRIC JLMP ratification','AU migration governance PAFoM PAFOM Pan African Forum on Migration MPFA Migration Policy Framework for Africa treaty abuja kampala afcfta agenda 2063 free movement AMO stat africa jlmp ratification'],
  ['governance','recs','Communautés économiques régionales (CER)','Regional economic communities (RECs)','CER CEDEAO CAE COMESA SADC IGAD CEEAC UMA CEN-SAD communautés régionales visa','REC ECOWAS EAC COMESA SADC IGAD ECCAS AMU CEN-SAD regional communities visas'],
  ['governance','matrix','Entrée et séjour','Entry and stay','visa séjour résidence travail réglementation frontière droits matrice AVOI','visa stay residence work regulation border rights matrix AVOI'],
  ['governance','sdgs','Objectifs de développement durable (ODD)','Sustainable Development Goals (SDGs)','ODD agenda 2030 objectifs développement durable recrutement transferts','SDG SDGs agenda 2030 sustainable development goals recruitment remittances'],
  ['governance','gcm','Pacte mondial sur les migrations','Global Compact for Migration','GCM pacte migrations marrakech position africaine commune','GCM compact migration marrakech common african position'],
  ['governance','gcr','Pacte mondial sur les réfugiés','Global Compact on Refugees','GCR pacte réfugiés partage responsabilité protection','GCR compact refugees responsibility sharing protection'],
  ['about','about','Présentation du projet et de son auteur','Project and author overview','présentation projet auteur Yassine Ben Mokhtar recherche','overview project author Yassine Ben Mokhtar research'],
  ['about','projectNote','Compter depuis l’Afrique · note de cadrage intégrale','Counting from Africa · full framing essay','note de projet note complète cadrage essai compter depuis Afrique concept philosophie histoire projet recherche','full project note framing essay counting from Africa concept philosophy history project research'],
  ['about','methodology','Méthode et sources','Methods and sources','méthodologie méthode sources définitions indicateurs calculs limites millésimes convention','methodology methods sources definitions indicators calculations limits dates conventions'],
  ['about','library','Bibliothèque','Library','bibliothèque documentation rapports publications références sources bibliographie','library documents reports publications references sources bibliography'],
  ['about','glossary','Glossaire','Glossary','glossaire vocabulaire termes définitions concepts','glossary vocabulary terms definitions concepts'],
].map(([tab,view,fr,en,keywordsFr,keywordsEn])=>({
  tab,view,title:{fr,en},keywords:keywordsFr+' '+keywordsEn
}));

// Exact, already existing documentary passages. Keep the 20 primary views
// unchanged; these are precise destinations within the continental chapter.
export const SEARCH_ANCHORS=[
 {tab:'about',view:'methodology',anchor:'method-cartography',title:{fr:'Equal Earth · choix de projection cartographique',en:'Equal Earth · cartographic projection'},keywords:'equal earth projection cartographie correct the map corriger la carte togolaise togo 80/307 959 superficie equal area mapping area',aliases:['Equal Earth','Correct the Map','Corriger la carte']},

 {tab:'governance',view:'au',anchor:'au-common-positions',title:{fr:'Positions africaines communes sur la migration',en:'Common African positions on migration'},keywords:'position commune africaine cap capmd banjul la valette valletta marrakech pacte mondial humanitaire développement migration négociations african common position development',aliases:['capmd','position africaine commune','common african position','la valette','valletta','position africaine marrakech']},
 {tab:'governance',view:'au',anchor:'au-institutions',title:{fr:'Architecture institutionnelle des migrations à l’UA',en:'AU migration institutional architecture'},keywords:'stc cts mridp comité technique spécialisé conseil exécutif pap parlement panafricain pafom ccm alec mac lmac processus process tracing institutions au governance',aliases:['stc','cts','stc-mridp','ccm','alec','lmac','mac','parlement panafricain']},

 {tab:'governance',view:'au',anchor:'au-pafom',title:{fr:'PAFoM · Forum panafricain sur la migration',en:'PAFoM · Pan-African Forum on Migration'},keywords:'pafom pofam forum panafricain migration pan african forum on migration sessions chronologie chronology african union',aliases:['pafom','pofam','forum panafricain sur la migration','pan african forum on migration','pan-african forum on migration']},
 {tab:'governance',view:'au',anchor:'au-mpfa',title:{fr:'MPFA · Cadre de politique migratoire pour l’Afrique',en:'MPFA · Migration Policy Framework for Africa'},keywords:'mpfa cpma cadre de politique migratoire 2018 2030 migration policy framework for africa plan of action african union',aliases:['mpfa','cpma','cadre de politique migratoire pour l afrique','cadre de politique migratoire pour l’Afrique','migration policy framework for africa']}
];
