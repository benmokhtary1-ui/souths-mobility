# Audit de prélancement — continuité des lectures et partage

Base : lot sauvegardé après l'audit de diffusion (7cd20cce). Aucun changement de valeur ou de source canonique.

## Anomalies reproduites
- Partager l'Atlas avec une liaison et un millésime ne conservait que la couche corridors. Le destinataire ne retrouvait pas le couple sélectionné.
- Partager le comparateur national ou changer ses options ne transmettait pas les dimensions publiques de la sélection. Le comparateur international n'actualisait pas l'adresse lors de ses interactions, et ne relisait pas systématiquement les paramètres au retour navigateur.
- Un lien précis vers une comparaison dont le pays demandé était incomplet remplaçait le pays par l'exemple de repli, rendant invisible l'avertissement au destinataire.
- L'adresse de retour des PDF Atlas acceptait des noms de couche syntaxiquement valides mais inexistants.

## Corrections
- Adresse lue au clic et paramètres énumérés validés par les listes de données existantes ; aucune recherche libre, aucun paramètre de campagne ni ancre arbitraire n'est partagé. La liaison bilatérale revient au graphique correspondant.
- Le comparateur international actualise l'adresse sans créer d'entrée d'historique à chaque changement de filtre, relit les paramètres lors du retour navigateur et préserve l'avertissement pour les pays non renseignés. La comparaison et le PDF réutilisent le même lien ; l'avertissement figure également dans le PDF.
- La validation de la couche dans les liens PDF utilise la même liste de couches publiques que le partage.
- Le module de validation est chargé à la demande pour ne pas réintroduire de corpus spécialisés dans le chargement de l'accueil. En cas d'échec de chargement, le partage conserve une adresse de page sans paramètres.

## Contrôles
3 070 sélections simulées en FR/EN : couples et années, périmètres, pays renseignés et non renseignés, options de lecture et exclusion des paramètres privés. Aucun changement des observations. Les liens de partage génériques ne remplacent pas les liens individuels du registre des sources ou du glossaire.
Sur Chromium simulé, mobile 390 px FR et PC 1280 px EN : inversion d'une liaison en 2010, partage puis réouverture ; sélection du comparateur international et comparaison nationale dans une même adresse ; changement de langue et retour navigateur. Le lien de comparaison de l'Algérie, non renseignée dans le croisement Afrobaromètre choisi, conserve son avertissement après réouverture. Budget initial JS+CSS : 346 518 octets gzip, contre 347 634 dans le lot précédent.
