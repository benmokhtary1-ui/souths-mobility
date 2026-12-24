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
