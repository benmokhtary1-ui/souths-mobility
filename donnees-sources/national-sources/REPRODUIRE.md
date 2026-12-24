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

## Dossiers canoniques, mesures de référence et génération des exports

Les 54 fichiers `records/xx.json` ou `records/xx.json.gz` de ce répertoire constituent désormais les
dossiers d'entrée canoniques. Conserver l'ordre de leurs tableaux : l'identifiant
`iso2-catégorie-index` d'une observation est stable tant que l'on ajoute les
nouvelles lignes en fin de catégorie. Les dossiers de recherche historiques et
les enrichissements successifs restent conservés séparément ; ne pas renuméroter
les observations pour les classer.

Le fichier `src/data/nationalMetricPointers.json` est un registre éditorial
explicite `ISO2 → clé métrique → observationId`. Il ne contient pas de valeurs
numériques. Une clé non documentée doit être omise. Le compilateur refusera un
identifiant inexistant, le mauvais pays, une unité incompatible ou une clé non
reconnue. Les observations d'origine demeurent uniques.

La génération (Node.js seulement, sans Python sur Vercel) est automatique avant
`npm run dev`, `npm run verifier` et `npm run build`. Elle peut aussi être
lancée indépendamment :

```sh
node scripts/preparer-national.mjs
npm run verifier
npm run build
```

Les fichiers dérivés `public/data/national-sources/registry.json`,
54 fichiers pays, `observations.csv`, `summary.json`, `metric-index.json`,
`country-coverage.json` et `src/data/nationalIndex.js` sont reconstruits à
partir des dossiers canoniques et des pointeurs. Ils n'ont pas besoin d'être
versionnés si les fichiers canoniques complets et le registre de pointeurs sont
versionnés. Le CSV garde une ligne par observation, les références aux dossiers
de couverture et les définitions/limites propres à chaque valeur. Les revues et
notes documentaires détaillées figurent dans `country-coverage.json` (une
entrée par pays) ainsi que dans les dossiers pays complets. Le registre léger
ne remplace jamais l'export complet.

Pendant la transition, si le répertoire canonique est absent, le préparateur
recompile les 54 fichiers pays déjà publiés depuis une copie temporaire.
Un répertoire canonique présent mais incomplet est une erreur, et ne doit pas
déclencher de repli sur une ancienne version.

### Archives de téléchargement

Le compilateur génère `observations.zip` (CSV global et `country-coverage.json`),
`registry.json.gz` (registre intégral), les 54 fichiers `xx.csv` et un manifeste
`exports.json` des tailles et disponibilités, repris dans `summary.json`. Les
fichiers ZIP et gzip sont produits sans dépendance externe et les tests
contrôlent leur reconstruction exacte. Les CSV par pays conservent les mêmes
colonnes, identifiants et conventions que le CSV global.

Le postbuild conserve tous les fichiers dans `public` et ne retire de `dist`
que `observations.csv` ou `registry.json` si leur taille dépasse 85 000 000
octets. Les archives, CSV pays et dossiers JSON restent accessibles. Les liens
du site privilégient les archives et n'affichent les fichiers bruts que si le
manifeste confirme leur disponibilité.
