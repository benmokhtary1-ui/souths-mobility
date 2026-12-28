# Réception d’African Mobility Hub

Référence du 27 décembre 2026 · `75a32dd2132b4402d0487a898a5b947bb1724d02` · 54 pays · projection Equal Earth conservée.

**Décision proposée** — La version corrigée peut servir à une consultation publique accompagnée de ses notes méthodologiques. La validation scientifique exhaustive reste ouverte. Les mesures locales décrivent la version candidate. La publication et les mesures de fréquentation nécessitent une confirmation distincte.

## Non-régression

[74 suites réussies sur 74](suites.csv) avec Node 24.14.1 et Python en UTF-8. Un adaptateur de stockage temporaire a compressé les données de travail à la volée pour éviter la saturation du disque. Les contrôles ont porté sur les octets décompressés. Une seconde lecture indépendante des archives a validé 85 998 entrées de recensement, 15 406 d’enquêtes et rapports et 5 898 administratives. Les 3 706 zéros sont distincts des 61 notices sans chiffre. Aucune valeur chiffrée sans unité. Une entrée sans date de référence. Le message de la suite documentaire citait encore 106 752 valeurs, malgré un calcul correct. Il a été rendu dynamique puis revérifié séparément. Le bilan daté du 26 décembre conserve son décompte historique.

## Matrice et périmètre

- [Inventaire](inventaire.csv) — 610 fichiers suivis. Chaque empreinte initiale a été rapprochée de l’arbre Git. Ce rapprochement établit la version examinée, sans valider le contenu.
- [Routes](routes.csv) — 304 adresses du sitemap et deux liens filtrés, chacun en six configurations. Les 152 routes par langue comprennent 54 fiches pays, 79 affirmations et 19 autres entrées. Le test a relevé le titre, la langue, les erreurs JavaScript, les débordements de page et les états de chargement dans Edge. Les trois largeurs étaient de 375, 768 et 1 440 pixels CSS, avec les thèmes jour et nuit appliqués au document. Les lignes mesurées en cours de chargement ont été reprises. Après correction, 15 routes et deux liens filtrés ont fait l’objet d’un second contrôle ciblé.
- [Pays](pays.csv) — contrôle indépendant des valeurs des deux archives globales par pays et identifiant. Les lignes documentaires sans valeur sont distinguées des zéros. Le statut de couverture vient du registre.

## Anomalies et preuves

| Gravité | Emplacement | Constat et correction | Vérification |
|---|---|---|---|
| Importante | Mobilités, climat | Un ancien lien pouvait attribuer le filtre « zéro conflit » à tous les pays. La sélection effective détermine maintenant le menu et les exports. Un message explique le retour à l’ensemble des pays. | Ouverture de `/fr/mobilites/climat?displacement=sansConflit`, message présent et rapport sans filtre fictif. |
| Importante | Mobilités, climat | La phrase sur les 39 pays exclus pouvait laisser croire que les deux données manquaient partout. Le texte précise qu’au moins une valeur manque. | 15 pays avec les deux observations, 4 avec les conflits seuls, 18 avec les catastrophes seules et 17 sans aucune des deux. |
| Importante | Dossier PDF climat | Le critère de sélection manquait dans le dossier détaillé. Son libellé est partagé avec la fiche. | Téléchargement anglais filtré, deux pages, critère en première page. Les deux lignes du CSV donnent 82 000 au Burundi et 20 000 en Ouganda. La fiche indique 102 000. |
| Importante | Atlas, Maroc | Les libellés ne précisaient pas toujours le dénominateur. La fiche distingue la part des femmes parmi les résidents étrangers et la population de référence pour la naissance à l’étranger. | Vérification FR/EN des observations HCP 56, 74 et 77. Les intitulés originaux restent accessibles. |
| Mineure | Guide de lancement | Ancien total de 106 813. Le guide précise désormais la composition des 107 302 entrées. | Recompte des 54 dossiers canoniques puis comparaison CSV et JSON. |
| Bloquante pour les contrôles locaux, résolue | Stockage de travail | Deux copies simultanées des exports excédaient l’espace local. Des copies de test zambiennes et zimbabwéennes ont dû être régénérées. | Compression temporaire hors dépôt. Les 108 fichiers pays décompressés concordent octet par octet avec les originaux. Aucune copie locale de dist ne doit être publiée directement. |

## Résultats par domaine

1. **Sciences et statistiques.** Les sept comparaisons du script de contexte mondial ont été recalculées à partir des fichiers conservés. Mi-2024, 24 895 606 personnes sur 45 740 765 donnent 54,4 % dans le périmètre africain et 45,6 % ailleurs. Le dénominateur est le stock estimé par origine. La proportion ne mesure ni départs annuels ni passages de frontières. Les 107 302 entrées comprennent 107 241 valeurs numériques et 61 entrées sans chiffre. Le registre compte 25 dossiers complets et 29 partiels. Les statuts de source comprennent 107 040 entrées marquées vérifiées, 261 partielles et une inaccessible aux Seychelles. Ces statuts préexistants ne constituent pas une seconde vérification indépendante. Les contrôles juridiques portent sur les éditions datées des listes de dépôt. Le manuel de l’UA de 2025 corrobore les quatre ratifications et le seuil de quinze pour la libre circulation.
2. **Rédaction.** Détection de textes de chargement persistants, erreurs de substitution et chaînes techniques dans les vues exposées. L’occurrence anglaise « undefined » explique correctement une corrélation indéfinie. Relecture ciblée des libellés, des filtres, de la note, des fiches et des limites méthodologiques. Le corpus recense 82 entrées de glossaire et 125 références. La relecture humaine ligne à ligne des deux langues, notamment des panneaux fermés, reste partielle.
3. **Navigation.** Tests du registre, de la recherche et des liens. Aller-retour vérifié entre accueil et atlas, Maroc et atlas, climat et corridors, glossaire et présentation, CER et gouvernance. Sur la fiche 073, cliquer sur l’onglet déjà actif conserve la fiche. Les 258 rendus du comparateur comprennent 88 cas avec données manquantes.
4. **Graphisme.** Aucun débordement horizontal global, erreur JavaScript remontée ou écran de chargement persistant dans les mesures finales. Inspection visuelle des premières vues de six parcours sur mobile sombre et ordinateur clair. Ce contrôle ne couvre pas chaque graphique déplié, tous les lecteurs d’écran ou les moteurs Safari et Firefox.
5. **Documents.** Téléchargement local des dix fiches bilingues de synthèse sur les réfugiés, le climat, le travail, les corridors et l’UA. Une page par fiche et liens PDF présents. Contrôles complémentaires des rapports longs et du filtre climatique, de la pagination et de la structure de 510 PDF par la suite dédiée. Le CSV climat conserve des clés et codes en français dans les deux langues pour garder un schéma stable.
6. **Technique.** 304 pages HTML, liens canoniques, alternances linguistiques et sitemap contrôlés à la compilation. JS et CSS initiaux estimés à 349 735 octets gzip, hors images, polices et données différées. À 200 000 octets/s et 150 ms de latence simulée, sans cache, le contrôle de contenu a abouti en 8,8 s sur l’accueil et 10,6 s sur la fiche 073. Ce sont deux essais locaux, sans valeur de mesure terrain. Le code d’audience et les événements de téléchargement ont été vérifiés sans envoi de trafic analytique de test. Les outils ne permettent pas de certifier la réception dans GoatCounter ni l’indexation effective dans Google.
7. **Contre-audit.** Une seconde lecture indépendante a isolé la confusion entre valeurs manquantes et zéros ainsi que la perte du filtre dans le rapport. Les contrôles ont été complétés par une comparaison des archives avec un lecteur CSV distinct, des téléchargements navigateur et une lecture des fichiers PDF.

## Réserves de réception

- **Bloquant pour une certification intégrale** — la confrontation de chaque entrée à chaque publication primaire et la vérification de tous les dépôts intervenus après les listes citées ne sont pas acquises. Les réserves de comparabilité doivent accompagner toute réutilisation scientifique.
- **Important** — confirmer après mise en ligne les téléchargements réseau, la réception des événements consentis et la couverture d’indexation. Vérifier les parcours au clavier et avec lecteur d’écran sur appareils réels. La revue éditoriale exhaustive reste ouverte.
- **Mineur** — ESLint relève 30 erreurs et 2 avertissements préexistants dans les deux composants JSX modifiés. La comparaison avant/après retrouve les mêmes comptes par règle. Aucun assouplissement de configuration.

## Repères documentaires

[HCP, population légale 2024](https://www.hcp.ma/file/242342/) · [OIT, population active migrante](https://www.ilo.org/resource/news/international-migrants-are-vital-force-global-labour-market) · [Union africaine, manuel de gouvernance migratoire 2025](https://au.int/sites/default/files/documents/45804-doc-Migration_Governance_-_A_Training_Manual_for_Policymakers_EN_2025.pdf) · [UN DESA, stocks internationaux](https://www.un.org/development/desa/pd/content/international-migrant-stock).
