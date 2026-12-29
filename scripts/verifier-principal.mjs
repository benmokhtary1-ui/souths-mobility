// Maintained checks of currently published data and functionality.
// Historical editorial snapshots remain available under audits/.
import { spawnSync } from 'node:child_process';
const scripts = [
  'verifier-le-fond-de-carte','verifier-les-regles','confronter-les-versions',
  'verifier-l-echelle','verifier-les-comptes','relever-les-definitions-doubles',
  'relever-les-attributions','verifier-communautes','verifier-comparaisons',
  'verifier-corridors','verifier-parcours','verifier-donnees-africaines','verifier-pdf','verifier-perimetres',
  'verifier-sejours','verifier-traites','verifier-visas','verifier-la-nuit','verifier-glossaire-interactif','verifier-corpus-differe','verifier-transferts','verifier-mesures-pairees','verifier-analyses-mobilites','verifier-harmonisation','verifier-sources-nationales','verifier-priorite-nationale','verifier-pipeline-national','verifier-synthese-nationale','verifier-national-metric-pointers','verifier-pagination-nationale','verifier-source-canonique','verifier-archives-nationales','verifier-navigation-interne','verifier-recherche-documentaire','verifier-citations','verifier-preuves-bilaterales','verifier-audience','verifier-seo','verifier-identite','verifier-couverture-atlas','verifier-coherence-stocks','verifier-profil-export','verifier-comparateur-national-export','verifier-normlex-snapshot','verifier-protection-export','verifier-clarte-editoriale','verifier-lecture-graphiques','verifier-parcours-historique','verifier-accueil-editorial','verifier-destinations','verifier-contexte-mondial','verifier-acces-note','verifier-harmonie-pdf','verifier-performance','verifier-carte-legere','verifier-couverture-documentaire','verifier-depliables','verifier-nettoyage','verifier-au-register','verifier-composition-axes','verifier-audit-national','verifier-cloture','verifier-hierarchie','verifier-lisibilite-editoriale','verifier-prelancement','verifier-resilience-lancement','verifier-coherence-diffusion','verifier-partages','verifier-decouvrabilite','verifier-filigrane','verifier-rendu-comparateur','verifier-equal-earth','verifier-transport-et-public','verifier-actualite-scientifique','verifier-independance-editoriale',
];
const failed=[];
for (const script of scripts) {
  console.log('\n── '+script);
  const result=spawnSync(process.execPath,['scripts/'+script+'.mjs'],{stdio:'inherit'});
  if(result.status!==0)failed.push(script);
}
console.log('\n'+(scripts.length-failed.length)+'/'+scripts.length+' suites réussies.');
if(failed.length){console.error('Échecs : '+failed.join(', '));process.exitCode=1;}
