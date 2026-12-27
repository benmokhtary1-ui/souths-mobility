# Modèle de données — African Mobility Hub

Ce fichier décrit **ce que contient chaque champ, d'où il vient, et ce qu'il ne
dit pas**. Il fait partie du dépôt au même titre que le code : une donnée dont on
ignore la provenance n'est pas une donnée, c'est un chiffre.

Chaque module de `src/data/` est autonome et lisible sans le reste de
l'application. On peut l'importer seul, dans Node, pour le vérifier :

```bash
node --input-type=module -e "import {countryData} from './src/data/countries.js'; console.log(Object.values(countryData).flat().length)"
```

---

## `countries.js` — la base pays

54 États, regroupés en cinq régions. **Le découpage est celui de l'Union
africaine**, pas la nomenclature M49 des Nations unies. La Mauritanie est donc au
Nord ; le Burundi au Centre, le Rwanda à l’Est, l’Angola, le Malawi, le Mozambique, la Zambie et
le Zimbabwe au Sud.

| Champ | Contenu | Source | Réserve |
|---|---|---|---|
| `id` | code numérique ONU M49 du pays, conservé comme chaîne | UN DESA | sert aussi de clé d'URL |
| `iso2` | code pays à deux lettres, minuscules | ISO 3166-1 | clé de jointure avec les autres modules |
| `name` | `{ fr, en }` | — | jamais une chaîne simple |
| `stock` | stock estimé de migrants internationaux résidant dans le pays | UN DESA, *International Migrant Stock* 2024, Destination, table 1 | une photo, pas un flux ; pays de naissance, ou citoyenneté si nécessaire |
| `female` | part des femmes parmi ces personnes, en % | UN DESA 2024 | |
| `evolution` | stock de migrants internationaux en % de la population nationale | UN DESA 2024, Destination, table 3, les deux sexes | arrondi à une décimale |
| `avoi` | ouverture des visas, note sur 100 | BAD & CUA, *Africa Visa Openness Report* 2026 | `visa2026.js`, annexe 2, score × 100. `avoi_2024` conserve la valeur historique arrondie. |
| `remittances` | transferts personnels reçus en % du PIB | Banque mondiale, WDI, BX.TRF.PWKR.DT.GD.ZS (extrait 2026-12-16) | dernière année observée depuis 2015 dans `remittances_year` ; valeur absente = null. Pour une comparaison annuelle, utiliser `remittanceAt(pays, année)` dans `remittances.js`. Série archivée 1960–2025 ; générations reproductibles via `python scripts/generer-transferts.py --check`. |
| `idp_conflict` | personnes déplacées internes par conflit/violence, stock au 31 décembre 2025 | IDMC, GIDD/GRID 2026, `1_Displacement_data`, colonne D (valeurs arrondies) | couverture : 19/54 ; case vide = null, pas zéro |
| `idp_disaster` | personnes déplacées internes par catastrophe, stock au 31 décembre 2025 | IDMC, GIDD/GRID 2026, `1_Displacement_data`, colonne J (valeurs arrondies) | couverture : 33/54 ; case vide = null, pas zéro |
| `refugees_hosted` | réfugiés accueillis | HCR, *Refugee Data Finder* 2024 | |
| `normlex` | instruments OIT ratifiés, par catégorie (protocoles inclus) | OIT, tableau comparatif NORMLEX consulté le 25/12/2026 | Date de mise à jour source non indiquée ; ne pas confondre avec les instruments actuellement en vigueur |
| `au_treaties` | dépôt enregistré pour chacun des six instruments | `treatyLists.js`, sources et dates propres à chaque liste | base du score d'ancrage |
| `history` | série `{ year, value }` | UN DESA | effectifs |

Les chiffres IDMC portent sur les stocks en fin d’année, pas sur les mouvements enregistrés durant l’année. Les totaux sont des sommes des chiffres renseignés (28 995 700 pour les conflits et 2 756 304 pour les catastrophes), non des estimations exhaustives des 54 pays, et les couvertures diffèrent. Le rapprochement de deux indicateurs doit exclure les cellules non renseignées. Vérification reproductible directement sur les deux classeurs sources : `python scripts/verifier-pays-sources.py` (dépendance openpyxl).

Les dates ISO dans `records` sont les dates de dépôt. `signed` indique une signature sans dépôt enregistré et `null` l’absence de mention dans cette édition. La situation peut avoir évolué depuis. Le champ CSV historique `au_treaties_ratified` énumère les dépôts recensés.

**Score d'ancrage.** Il n'est pas stocké : il se calcule en comptant les six
booléens de `au_treaties`. C'est une mesure construite pour cette plateforme, pas
un indicateur publié ailleurs.

---

## `glossary.js` — le lexique

7 catégories, 82 termes. **Règle de définition : l'instrument africain fait
référence** pour les notions juridiques — Convention de l'OUA de 1969 pour le
réfugié, Convention de Kampala de 2009 pour le déplacé interne. La définition
opératoire d'UN DESA n'intervient que pour les agrégats statistiques.

Chaque terme porte `term`, `en_term`, `fr`, `en` et une `source`.

---

## `library.js` — la bibliothèque

4 sections, 76 références. Une URL absente signale qu’aucun lien public stable n’a été identifié. Les sources propres aux fiches sont également conservées dans leurs modules respectifs.

## `stayNotes.js` et `recMembers.js`

Les 54 notices sont jointes par code ISO à la base pays. Chaque exemple indique son champ national ou régional, sa source, la démarche concernée et la règle décrite. Les valeurs ne constituent pas une série uniforme de durées. Le CSV de la matrice reprend la sélection et remplace les anciens champs de seuil par reference_fr, reference_en et les colonnes de contexte. Le périmètre des huit communautés suit le rapport AVOI 2026. Vérification avec `node scripts/verifier-sejours.mjs`.

---

## `methodConventions.js` — les choix structurants

10 conventions qui conditionnent la lecture de tous les chiffres : périmètre,
définitions retenues, découpages, dates de référence.

---

## `genericDesc.js` — descriptifs partagés

Les champs génériques non mesurés sont laissés vides : aucune causalité ni donnée continentale ne peut être attribuée par défaut à chacun des pays. Les repères propres à un pays portent leurs années, périmètres et références explicites dans `origDestSources` et `impactSources`.

---

## Les autres modules

| Module | Contenu | Source |
|---|---|---|
| `../censusData.js` | recensements 1970-2030, 54 pays | compilation de l'auteur d'après UNSD et UN DESA, statuts vérifiés en août 2026 sur les instituts nationaux |
| `../unhcrData.js` | réfugiés, demandeurs, déplacés, apatrides — 52 pays, 2014 et 2024 | HCR, *Refugee Data Finder* |
| `../iiagData.js` | rang ordinal de gouvernance globale 2025, 54 pays | Mo Ibrahim Foundation, IIAG 2026, *Key Findings*, p. 13 ; rangs ex æquo conservés |
| `../narrativesData.js` | 79 affirmations évaluées | synthèses éditoriales avec références et limites |
| `../africaMapPaths.js` | tracés SVG des 54 pays | — |

---

## Vérification des affirmations

Le champ historique `confidence_level` de `narrativesData.js` indique un
groupe de verdicts éditoriaux. Il ne correspond pas à un score de robustesse
des sources. Dans l’export CSV, `confidence` reste vide pour compatibilité ;
`verdict_group` porte le groupe et `evidence_confidence` indique
`not_assessed`. Les verdicts détaillés, les références et les limites restent
distincts.

## Règles qui tiennent pour tout le corpus

1. **Aucun chiffre sans source.** Un chiffre dont la provenance n'est pas
   traçable ne doit pas entrer.
2. **Une date annoncée n'est pas une donnée.** Les recensements programmés puis
   reportés ne comptent pas comme réalisés.
3. **Les définitions africaines priment** pour les notions juridiques.
4. **Quand deux sources divergent, on montre les deux** avec leur provenance,
   plutôt que d'en choisir une en silence. Exemple : les totaux de déplacés
   internes, que l'IDMC et le HCR n'établissent ni sur le même périmètre de
   suivi ni par la même méthode — les deux séries sont affichées.
5. **Les noms sont toujours bilingues** (`{ fr, en }`), jamais des chaînes
   simples — une comparaison de chaînes sur un nom de pays casse dès qu'on
   change de langue.

### Directed bilateral corridors (UN DESA, 2024 edition)

`bilateralCorridors.js` is regenerated by `node scripts/generer-corridors.mjs` from the deposited workbook `donnees-sources/undesa-2024-stock-par-origine-et-destination.xlsx` (Table 1, both sexes). Each tuple is `[origin numeric ISO ID, residence numeric ISO ID, stock1990, stock1995, stock2000, stock2005, stock2010, stock2015, stock2020, stock2024]`.
There are 2,862 directed pairs (54×53); 733 have numeric source rows (726 positive in 2024, 7 zero), while 2,129 absent pairs are represented as null, not zero. The 2024 total is 24,895,606, equal to the Hub's independently calculated intra-African stock. Area code 732 is grouped with code 504 in the Hub's documentary convention; same-country pairs are excluded. Origin is generally birthplace, otherwise citizenship. Historical series are estimates from the 2024 edition, not reconstructions of past borders or flows. Country-centre links are schematic and do not depict routes. For case studies, keep the separate indicator, period, scope and limitation in `corridorCases.js`; never aggregate the units.

### Valeurs absolues et relatives (23 décembre 2026)

- WDI `BX.TRF.PWKR.CD.DT` (USD courants) et `BX.TRF.PWKR.DT.GD.ZS` (% PIB), extractions du 16 décembre 2026. Les cartes/comparaisons utilisent 2024 (41 mêmes pays renseignés) ; les fiches utilisent la dernière observation disponible depuis 2015, chacune datée. 2025 : 31 mêmes pays. Les sommes régionales sont exclusivement celles des pays renseignés, les médianes ne sont pas des ratios régionaux.
- `female_count` et `population_2024` : UN DESA International Migrant Stock 2024, tables 1 et 2, effectifs publiés (population convertie des milliers en personnes). Les proportions ont été contrôlées contre les tables 3 et 4. Le total féminin du périmètre de 54 pays est 13 598 724.
- `population_2025` : WDI SP.POP.TOTL, même extraction (54 pays). Les ratios `refugees_per100k`, `idp_conflict_per100k`, `idp_disaster_per100k` divisent le stock humanitaire de fin d’année par la population de mi-année, multiplié par 100 000 ; description, non risque individuel, flux ou coût. Réfugiés : 2024 UN DESA / HCR ; PDI : 2025 WDI / IDMC. Null reste null, zéro publié reste zéro.
- Corridors : en 2024 uniquement, part du stock bilatéral dans le stock international du pays de résidence, toutes origines. Code 504 + 732 dans les deux termes (111 069 + 5 628 résidents pour cette convention), sans modifier les 54 fiches nationales.
- Génération reproductible : `python scripts/generer-mesures-pairees.py --check` depuis les deux extractions WDI brutes et le classeur UN DESA présent dans `donnees-sources/`. Le registre `pairedIndicators.js` alimente l’Atlas, les comparaisons et les PDF. La corrélation entre volume et proportion est liée mathématiquement et ne démontre pas de causalité.

### Protection : actualisation des millésimes internationaux

Les extraits complets de l’API Refugee Data Finder pour fin 2025 et mi-2026 sont conservés dans `donnees-sources/unhcr-2025-population.json.gz` et `donnees-sources/unhcr-2026-population.json.gz`. La génération `python scripts/calculer-protection-recente.py --write` produit `protectionRecentData.js`; sans argument elle vérifie la reproduction exacte. Les valeurs 2014/2024, la carte et les taux 2024 restent inchangés. Les nouveaux effectifs (réfugiés, asile, apatridie et IDP HCR) complètent les fiches, les classements, les PDF et les CSV avec leurs dates et sources. Ils ne sont pas comptés comme observations nationales. La couverture est de 51 des 54 pays à chacun des deux millésimes.
