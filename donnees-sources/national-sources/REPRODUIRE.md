# Registre national — reproduction
Les 54 dossiers normalisés (public/data/national-sources/XX.json) sont les observations documentaires retenues, avec références directes, dates, définitions, limites, statuts et comparaison UN DESA. Le tableau synthétique et le CSV sont dérivés de ces dossiers. Pour régénérer sans dépendre du dossier temporaire de recherche :
```sh
mkdir -p /tmp/amh-national-sources/records
cp donnees-sources/national-sources/countries.json /tmp/amh-national-sources/
cp public/data/national-sources/??.json /tmp/amh-national-sources/records/
node scripts/compiler-sources-nationales.mjs /tmp/amh-national-sources
node scripts/verifier-sources-nationales.mjs
```
Les catégories et statuts décrivent l'état d'une recherche documentaire (pas un classement de qualité des appareils statistiques). Les indicateurs de couverture numérique comptent aussi les tailles d'échantillons, des populations spécifiques ou des valeurs historiques. Les 54 dossiers ne signifient pas 54 ensembles de chiffres comparables. Les données nationales ne remplacent pas les matrices harmonisées de l'ONU.

## Révision nationale prioritaire (24 décembre 2026, deuxième lot)
Les 54 fichiers d'enrichissement sont conservés séparément. Le registre de la première livraison (278 observations) reste intact dans le commit Git 4afde04239a56f8fbdec802722e3a35f1e1772b7. Les enrichissements ne remplacent pas les observations : ils ajoutent 391 références/mesures vérifiées ou notices de lacune, sous réserve des limites portées par chaque ligne. Pour reproduire, préparer les 54 fichiers de la première livraison comme records d'entrée, récupérer countries.json, puis :
```sh
python scripts/enrichir-sources-nationales.py /tmp/amh-base donnees-sources/national-sources/enrichments /tmp/amh-enrichi
node scripts/compiler-sources-nationales.mjs /tmp/amh-enrichi
node scripts/compiler-index-national.mjs
npm run verifier
npm run build
```
Le compilateur attribue des identifiants stables (pays, catégorie, rang d'observation) ainsi qu'une clé de document dérivée de son URL. Plusieurs mesures d'un même document ne constituent pas des preuves indépendantes ; elles ne sont sommées que si leur univers commun et leur exhaustivité sont documentés. La sélection nationale du stock repose sur des pointeurs explicitement relus, pas sur le premier chiffre non nul. Les cartes nationales séparent lieu de naissance/durée de vie et nationalité, et indiquent les années et les champs de chaque source ; elles ne constituent pas des classements à date commune. Les séries DESA, HCR, IDMC et autres restent intactes pour les comparaisons compatibles. Les écarts bruts chiffrés ne sont affichés qu'entre stocks de même base et même millésime, et pas comme une erreur de l'ONU.
