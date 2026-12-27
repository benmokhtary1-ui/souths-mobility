# Audit de prélancement — découvrabilité, aperçus et version HTML

Base : lot de partage 5ef909ce. La démonstration, les 54 dossiers et les valeurs canoniques ne sont pas modifiés.

## Constats et ajustements
- Les titres de 78 fiches d'affirmations (156 pages bilingues) reproduisaient intégralement les propositions, jusqu'à 181 caractères avec la marque, parfois en donnant au lecteur une affirmation trompeuse avant qu'il ne puisse lire son verdict. Des intitulés de recherche distincts, descriptifs et neutres remplacent ces formulations dans les métadonnées. L'énoncé intégral, le verdict et la démonstration restent dans la page et les exports. Le registre général représente la première fiche et reste indexé à son adresse existante.
- Sur une navigation interne, la structure JSON-LD perdait le type Dataset ou ScholarlyArticle et les liens de distribution. Le même générateur produit désormais la structure de la page HTML et celle qui accompagne le parcours interactif. Un fil d'Ariane sémantique FR/EN référence uniquement les vraies pages du sitemap. La base de données est décrite avec ses 54 CSV nationaux et son archive ZIP. Aucune licence de tiers n'est affirmée.
- La version HTML de l'accueil n'exposait pas le principal résultat mondial/africain ni les huit repères de l'interface. La répartition des destinations (2024), les limites du stock, le nombre d'observations, les repères et leurs sources sont repris à partir des mêmes modules de données, sans téléchargement supplémentaire de corpus.
- La version HTML des affirmations ne reprenait pas tous les liens documentaires du lot précédent. Elle utilise à présent la même liste (originaux, contexte explicitement identifié, références non reliées conservées). Les fiches nationales statiques reprennent leurs identifiants d'observation et les autres accès institutionnels disponibles.
- Le plan de site reste à 304 URL canoniques, deux langues. Les archives et fichiers considérables restent hors du crawl des robots conformément à la stratégie de bande passante ; les liens restent publics.

## Contrôles
- 304 structures HTML et client concordantes, type, langue, URL, fil d'Ariane, titre et description ; 298 occurrences de références liées FR/EN, 6 accès documentaires alternatifs dans les synthèses, 8 repères de l'accueil en deux langues.
- Les titres des affirmations passent de 117 à 85 caractères en moyenne (marque incluse ; aucune limite rigide ni promesse de classement Google).
- Les 304 fichiers HTML représentent 3,69 Mio non compressés ; JS et CSS partagés. Budget JS+CSS initial gzip 350 472 octets.
- Références méthodologiques : [titres de recherche Google](https://developers.google.com/search/docs/appearance/title-link), [indexation JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [métadonnées des jeux de données](https://developers.google.com/search/docs/appearance/structured-data/dataset). Le contrôle du référencement après publication reste nécessaire ; le sitemap n'est pas une garantie d'indexation.
