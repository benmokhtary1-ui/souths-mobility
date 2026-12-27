# Finition de l'accueil et d'À propos — correctif de consultation

Base publique : 288ed2ae. Les données et les sources canoniques ne sont pas modifiées.

- La silhouette de la couverture est agrandie visuellement de 25 % sur PC, 23 % sur mobile et 20 % à 320 px, sans déplacer le texte ni élargir le conteneur.
- Un filigrane vectoriel léger (11,3 ko), décoratif et sans frontière interne, est répété en arrière-plan uniquement sur l'accueil et les cinq pages d'À propos, en FR et EN. Pas de filigrane sur les rubriques analytiques ni dans les impressions/PDF. La lecture HTML conserve les mêmes restrictions.
- À propos reprend le rail extérieur de 64 rem de l'accueil et de la gouvernance, en conservant le réglage facultatif de lecture courte. La présentation reçoit un bandeau jade léger, le titre centré et les deux accès existants vers l'essai et la méthode regroupés, puis une introduction clairement identifiée.
- Défaut reproduit : le comparateur FR/EN affichait « Rubrique indisponible » à cause de la référence JSX à un composant d'export dont le paramètre avait été retiré à tort. Rétablissement de ce paramètre. Le PDF reçoit également le pays demandé s'il ne dispose pas des deux valeurs, au lieu de lui substituer l'exemple de repli.
- Contrôles : 40 destinations de rubrique FR/EN ouvertes dans Chromium avec le CSP de production après correctif ; 258 rendus du composant JSX réel, incluant 88 cas où une donnée manque, et des exports effectivement présents. Les cinq pages d'À propos ont les mêmes marges mesurées que l'accueil et la gouvernance en 1280, 390 et 320 px. Le filigrane ne s'étend pas aux autres 292 pages.
