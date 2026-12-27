# Contre-expertise de prélancement : connexions dégradées

Base : lot de prélancement conservé sur GitHub (`6ee6fa1187c04327f622e4c0d3b8f42a35ab73c3`), issu de la version publique validée. Cette passe ne modifie aucun corpus, indicateur, observation, archive de données ni document statistique.

## Défauts reproduits avant correction

1. Une requête HTTP 503 sur le dossier pays entraînait simultanément l'indication « Source indisponible » dans le comparateur et « Valeur non documentée » dans le détail. L'index de couverture pouvait afficher « Chargement… » sans fin, tandis que la section divergences restait vide. Le lecteur ne pouvait pas réessayer le dossier sans quitter ou recharger le parcours.
2. La suppression simulée d'un module chargé au défilement (`ReadingIndex`) faisait disparaître tout le contenu de la page. La suppression simulée du module d'impression caché (`PdfCountryDossier`) faisait également disparaître toute la fiche pays.
3. En cas de panne de l'archive CSV compressée, le lien natif de repli pouvait tenter de récupérer une réponse d'erreur HTML sous un nom CSV. Les réponses JSON inattendues ou incomplètes devaient aussi être rejetées avant d'être affichées.
4. Après rétablissement de la connexion, le lien exact d'une observation restait dans la barre d'adresse, mais son point d'entrée pouvait se trouver hors de l'écran : le clic de relance avait arrêté à juste titre l'observateur de défilement initial.

## Correctifs

- Les trois états sont distincts : chargement, indisponibilité technique temporaire, valeur réellement non localisée après lecture du dossier. Relance ciblée, sans effacer les filtres ou recharger la page. Tous les composants qui consultent un même document reçoivent le dossier effectivement rétabli ; la requête est coalescée et le cache demeure borné.
- Réponse JSON validée contre la structure des dossiers, de la synthèse, de l'index métrique et des divergences. Aucun statut de manque n'est déduit d'une erreur de transport. Une comparaison d'un pays avec lui-même ne peut plus être exportée comme deux mesures de pays distincts.
- Les modules secondaires sont isolés par une frontière d'erreur locale : navigation longue, sommaire, repères, figures de la note, registre national et texte juridique. Le lecteur conserve les sections accessibles et les sources disponibles. Si l'impression dédiée est inaccessible, l'impression native de la fiche est explicitement celle de la vue consultée, non un dossier complet.
- Avant le repli CSV brut, contrôle léger HEAD du statut et du type de contenu. Pas de chargement du corps dans JavaScript pour le repli natif, pas d'enregistrement d'une page HTML comme donnée CSV. Le lecteur peut réessayer.
- Une relance explicitement demandée depuis un lien d'observation réarme le contrôleur d'ancre ; l'observateur est toujours annulé si le lecteur reprend la navigation.

## Vérifications

- Injection de panne réseau locale, sans toucher aux serveurs nationaux ni aux statistiques d'audience : réponses 503 et 404, JSON incomplet, module différé absent, retour de la connexion.
- Douze ruptures de module (six composants, français mobile et anglais PC) : contenu principal préservé ; fallback d'impression identifié.
- Téléchargement natif réel sur serveur HTTP local : archive compressée 503 et fichier brut HTML 404 refusés ; après rétablissement, CSV Maroc de 17 560 641 octets, identique octet pour octet au fichier officiel du Hub.
- Comparateur : récupération des trois documents défaillants (dossier, couverture, divergences), sélection identique refusée à l’export, export de deux pays distincts vérifié en français à 390 px et en anglais à 320 px en mode nuit, texte agrandi et espacement aéré.
- Fiche pays : lien exact de l’observation marocaine ma-census-1, valeur 148 152, après rétablissement de connexion ; ligne visible sous le bandeau sticky, citation exacte ouverte et fermée en français mobile (390 px) et anglais PC (1 280 px).
- 66 suites maintenues réussies ; nouvelle suite de non-régression `verifier-resilience-lancement.mjs` : réessai coalescé, cache, écouteurs, rejet des erreurs, type de contenu du repli et frontières de chargement.
- Aucune publication automatique. Le contrôle sur téléphone physique et le choix éventuel de domaine restent des étapes distinctes avant diffusion.
