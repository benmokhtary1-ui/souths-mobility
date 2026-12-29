# African Mobility Hub · préparation du lancement public

## État et décision de publication

Version de travail issue de la production vérifiée du 27 décembre 2026 (propriété Google Search Console validée ; 304 pages découvertes le 25 décembre 2026). Au 27 décembre 2026, les 54 dossiers nationaux réunissent 107 302 entrées. Parmi elles, 107 241 comportent une valeur numérique et 61 documentent une source ou une lacune sans valeur chiffrée. Le registre classe 25 dossiers comme complets et 29 comme partiels. Ces statuts décrivent la couverture documentaire. Les comparaisons entre pays exigent de vérifier la définition, la date et le champ de chaque indicateur. Ne pas déployer de previews ou de versions intermédiaires : un seul déploiement après validation de publication, puis une vérification publique ciblée. Aucun achat, abonnement, envoi de campagne ou création de compte tiers automatique.

## Mesure de l'audience et des téléchargements

**Ne pas afficher de faux compteur.** Le tableau de bord privé est préférable au démarrage : pages consultées, visiteurs mesurés, origines des visites, formats et sections des téléchargements. Les statistiques comptent les visites des personnes qui autorisent cette mesure et ne représentent pas tout le trafic.

- [Vercel Web Analytics](https://vercel.com/docs/analytics/limits-and-pricing) : sur Hobby, 50 000 événements de pages par mois et historique d'un mois ; événements personnalisés réservés aux plans compatibles, notamment Pro. Le package existait dans l'ancien projet mais n'était pas initialisé par l'application.
- [GoatCounter](https://www.goatcounter.com/) : option hébergée gratuite, soutenue par les dons, avec suivi d'événements. Compte gratuit créé et validé : `africanmobilityhub`, tableau de bord privé. Pas d'enregistrement individuel des pages; localisation par pays uniquement. Le code de site est public, sans clé API et sans abonnement. Un seul fournisseur actif afin d'éviter le double comptage.
- La mesure est facultative, activée seulement après le choix du lecteur, limitée au domaine de production et respectant les signaux DNT/GPC du navigateur. Aucun identifiant de visiteur, requête de recherche, paramètre d'URL ou fragment n'est transmis par le code AMH. La notice bilingue et le retrait de la préférence sont dans la méthode ; le lien est accessible depuis le pied de page. La politique du fournisseur explique le traitement qu'il réalise de son côté. Vérifier les obligations applicables avant lancement (notamment [CNDP Maroc](https://www.cndp.ma/conformite-des-sites-web/) et, le cas échéant, [CNIL sur la mesure d'audience](https://cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience)). Ne pas présumer d'une exemption du consentement ou d'une conformité juridique complète.
- Événement `download_initiated` : PDF, CSV, ZIP, JSON ; portée pays/sélection/intégral/section/archive ; rubrique, sous-rubrique et langue. Mesure après préparation du fichier et déclenchement du téléchargement par le navigateur ; pas une garantie que l'enregistrement est terminé. Liens directs et génération locale instrumentés sans double comptage. Les citations vers les sources externes ne sont pas des téléchargements AMH.

### Paramètres de build (variables d'environnement Vercel, aucun secret client)

| Paramètre | Valeur par défaut | Rôle |
| --- | --- | --- |
| `VITE_AMH_ANALYTICS_PROVIDER` | `goatcounter` | `vercel`, `goatcounter` ou `none`. |
| `VITE_AMH_GOATCOUNTER_CODE` | `africanmobilityhub` | Identifiant public du compte GoatCounter, sans secret. |
| `VITE_AMH_VERCEL_DOWNLOAD_EVENTS` | désactivé | `1` uniquement si un plan compatible et les coûts ont été approuvés. |
| `VITE_AMH_ANALYTICS_HOSTS` | `afromobility.org` | Hôtes exacts de production (séparés par virgule). Le nouveau domaine est toujours autorisé, même après une ancienne configuration de production. |

Vérifier le tableau de bord après publication et opt-in avec une consultation et un téléchargement de test identifiés. Ne pas automatiser des visites qui contamineraient les chiffres. En cas de blocage de script, les téléchargements fonctionnent quand même.

## Référencement et diffusion

- Chaque adresse publique stable a un titre, une description, une URL canonique, des alternatives FR/EN, un aperçu social et un contenu de secours lisible par les navigateurs sans JavaScript. Sitemap généré à partir des routes stables, sans dupliquer les assets ni les données. Ne pas soumettre avant vérification du déploiement.
- Domaine de production : https://afromobility.org/ ; langue par défaut anglais, routes FR préservées. Le domaine historique souths-mobility.vercel.app et le sous-domaine www.afromobility.org redirigent vers afromobility.org en conservant chemin et requête. Accès public et sur téléphone via données mobiles vérifié le 29 décembre 2026. Vérifier ensuite la propriété Search Console et soumettre le nouveau sitemap.
- Après accord pour Search Console : vérifier la propriété URL, soumettre `/sitemap.xml`, inspecter 5 URLs (accueil, note, pays, corpus, gouvernance) ; surveiller état de l'indexation et erreurs. Aucun résultat de référencement garanti.
- Préparer un lancement en trois vagues : vérification privée auprès de quelques lecteurs volontaires (chercheurs, décideurs/étudiants), publication publique bilingue, puis diffusion ciblée dans réseaux académiques et institutions. Aucun message externe sans autorisation de Yassine.
- Pour distinguer les canaux de diffusion dans un fournisseur compatible, liens de campagne dédiés (exemples) :
  - LinkedIn : https://afromobility.org/en/home?utm_source=linkedin&utm_campaign=amh_launch
  - Email : https://afromobility.org/fr/accueil?utm_source=email&utm_campaign=amh_launch
  - ResearchGate : https://afromobility.org/en/home?utm_source=researchgate&utm_campaign=amh_launch
  - WhatsApp : https://afromobility.org/fr/accueil?utm_source=whatsapp&utm_campaign=amh_launch
  L'intégration GoatCounter n'accepte que les intitulés de campagne prévus (en mémoire, sans requêtes libres), et uniquement si les statistiques sont acceptées. N'envoyer aucun lien avant validation de la publication.

## Technique, stabilité et consommation Vercel

- [Plan Hobby](https://vercel.com/docs/plans/hobby) : Fast Origin Transfer (10 Go), Fast Data Transfer (100 Go), limites d'événements, CDN requests et build. Vérifier la métrique réellement bloquante dans Usage avant toute décision de plan. Aucune bascule payante automatique.
- Compression lossless des dossiers/exports : chargement d'un seul dossier à la demande, CSV gzip décompressé dans le navigateur, versions brutes accessibles en repli, téléchargements complets déclenchés sur demande ; pas de préchargement des rubriques au survol.
- Hébergement statique, ressources JS/CSS content-hash et cache immutable, aucun backend ajouté pour les statistiques. Ne pas télécharger tout le corpus sur Vercel à chaque validation. Tester les données et tous les états localement ; en production vérifier quelques ressources exactes.
- Headers de sécurité non invasifs : type MIME, referrer minimisé, caméra/micro/géolocalisation/paiement désactivés. Vérifier que le tout fonctionne après lancement, notamment fichiers CSV/gzip et PDF. Une CSP plus stricte doit être préparée et testée en fonction du fournisseur retenu, des polices et de l'intégration; valider la compatibilité avant activation.
- Tests avant publication : build, suites statiques incluant intégrité 54 dossiers, sources/PDF, SEO et audience; navigation FR/EN, mobile/desktop et nuit, clavier, focus, réduction du mouvement, liens profonds, archives et exports. Surveiller les erreurs (chargement d'une rubrique, erreurs 404) et le quota.
- En lancement, tableau de bord de suivi J+1, J+7, J+30 : pages/visites mesurées, referrers et campagnes, exports déclenchés par format/sujet, pages populaires, erreurs et quota. Les chiffres ne couvrent pas les personnes qui refusent la mesure ou bloquent les scripts. Refaire le bilan avant de changer de plan.

## Plan de référencement thématique (FR/EN)

Les requêtes ci-dessous sont des intentions de recherche à tester, et non des estimations de volume ni des promesses de classement. Chaque groupe est rattaché à une ressource existante. Les intitulés publics, métadonnées et liens doivent rester naturels, exacts et cohérents; pas de pages satellites, de mots-clés invisibles ni de duplications de contenus.

| Intention de recherche | Page française | Equivalent anglais |
| --- | --- | --- |
| Gouvernance migratoire en Afrique, Union africaine migration, PAFoM/PAFOM, Forum panafricain sur la migration, MPFA/CPMA 2018–2030, politique migratoire continentale | /fr/gouvernance | /en/governance |
| Libre circulation des personnes en Afrique, CEDEAO, CAE, SADC, CER, protocoles régionaux | /fr/gouvernance/cer | /en/governance/recs |
| Visas Afrique, droit de séjour, droit au travail, Africa Visa Openness | /fr/gouvernance/matrice | /en/governance/matrix |
| Statistiques migratoires Afrique, données RGPH, recensements, stock national, base de données migrations | /fr/donnees/sources | /en/data/sources |
| Comparaison des migrations, taux d'immigration et d'émigration | /fr/donnees | /en/data |
| Cartes et atlas des migrations en Afrique, pays d'origine et d'accueil | /fr/atlas | /en/atlas |
| Immigration / migration / recensement / diaspora + chaque nom de pays (54 noms, deux langues) | /fr/atlas/[pays] | /en/atlas/[country] |
| Migrations intra-africaines, routes migratoires, corridors et stocks bilatéraux | /fr/mobilites/corridors | /en/mobilities/corridors |
| Migration de travail, travailleurs migrants, remittances, transferts de fonds | /fr/mobilites/travail | /en/mobilities/labour |
| Réfugiés africains, asile, protection, déplacement interne, Convention de Kampala | /fr/mobilites | /en/mobilities |
| Migration climatique, mobilité environnementale et catastrophes en Afrique | /fr/mobilites/climat | /en/mobilities/climate |
| Pacte mondial des migrations, Pacte de Marrakech, GCM | /fr/gouvernance/pacte-migrations | /en/governance/migration-compact |
| Pacte mondial sur les réfugiés, GCR | /fr/gouvernance/pacte-refugies | /en/governance/refugee-compact |
| Recherche, bibliographie, glossaire, définition des stocks et flux | /fr/a-propos/bibliotheque, /fr/a-propos/glossaire, /fr/a-propos/methode | /en/about/library, /en/about/glossary, /en/about/method |
| African Mobility Hub, Yassine Ben Mokhtar, essai « Compter depuis l’Afrique » | /fr/a-propos/note-de-projet | /en/about/project-note |

Le PAFoM est le sigle attesté par les documents officiels de l'Union africaine; la graphie POFAM est acceptée comme alias de recherche interne, sans faire passer l'erreur orthographique pour une désignation officielle. Deux entrées documentaires réutilisent le même texte visible et le même lien primaire dans la gouvernance et dans la version HTML statique : /fr/gouvernance#au-pafom et /fr/gouvernance#au-mpfa.

Pour Google Search Console, privilégier la propriété de préfixe d'URL correspondant exactement à l'adresse publique actuelle; récupérer le fichier de vérification HTML depuis le compte du propriétaire, l'ajouter lors du déploiement groupé puis vérifier et transmettre le sitemap. Ne pas utiliser de faux jeton, ne pas demander de réindexations répétitives ni modifier le nom de domaine sans décision. Si un domaine définitif est choisi, configurer également sa propriété de domaine et une redirection permanente vers l'origine canonique au moment approprié.

Après vérification : suivre les clics, impressions, position moyenne, pages d'entrée et requêtes FR/EN dans Search Console. Références : [Google Search Essentials](https://developers.google.com/search/docs/essentials), [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview), [vérification de propriété](https://support.google.com/webmasters/answer/9008080). Attendre suffisamment de données pour analyser les tendances plutôt que de déployer des changements quotidiens.


### Activation du compte GoatCounter

L'intégration personnalisée utilise le [protocole /count documenté](https://www.goatcounter.com/help/pixel) (événements avec `ns=1` comme dans le client officiel). Aucune exécution du script tiers, cookie, authentifiant ou requête libre; uniquement le chemin public, le format et le périmètre des exports, l'origine du referrer et les paramètres de campagne autorisés. Le changement de fournisseur exige un nouveau consentement : un refus antérieur reste respecté, une autorisation Vercel n'est pas automatiquement transférée à GoatCounter. Test local intercepté intégralement pour ne pas polluer le tableau de bord.

### Signature graphique et partage

La marque de navigation et le sceau des sections reprennent le tracé original de l'anneau ouvert, des pointes et du point bronze. Le pictogramme identifie la rubrique sans redoubler son intitulé. Une taille supérieure du logotype dans le bandeau reste compatible avec les petits écrans et les accès clavier. Les aperçus sociaux 1200 × 630 existent en français et en anglais, avec la silhouette pleine de l'Afrique et la palette jade/bronze de l'accueil ; les deux sont générés par `node scripts/composer-l-apercu.mjs`. Chaque page publique offre une action de partage de son URL stable, sans transmettre les filtres ou fragments personnels. Les liens de comparaison et de sélection existants demeurent inchangés quand le lecteur souhaite explicitement les partager. Le contact public historique du projet a été rétabli indépendamment de la structure des métadonnées.

**Publication groupée après validation.** Le compte GoatCounter confirmé, son intégration testée et le justificatif Google sont conservés ensemble avec les évolutions visuelles. Seuls les fichiers source et les aperçus de partage sont modifiés : ce lot de diffusion conserve le corpus de son édition. Le décompte courant figure en tête de ce guide.

## Préparation de la diffusion publique (brouillons, non publiés)

La diffusion large peut commencer après validation du prochain lot et, si un domaine définitif est retenu, après son raccordement. Garder les deux versions linguistiques, des liens stables et un aperçu visuel de la même charte ; ne pas modifier les profils publics ni envoyer de communications sans accord.

### Annonce de lancement — français (LinkedIn / réseaux de recherche)

Je lance **African Mobility Hub**, un projet de recherche indépendant consacré aux mobilités africaines et à leur gouvernance.

Il s'inscrit dans la continuité de mes travaux sur les régimes de gouvernance migratoire et part d'une interrogation : à partir de quelles données, de quels savoirs et de quels cadres politiques comprend-on les mobilités en Afrique ?

Le Hub réunit des données et documents issus des 54 pays étudiés, des recensements, des enquêtes et des sources institutionnelles internationales. Il permet d'explorer les cartes et les corridors, de comparer les indicateurs, d'examiner des affirmations à l'épreuve des sources et de replacer les mobilités dans leurs cadres juridiques et politiques africains. Les séries et documents disponibles sont consultables et téléchargeables, avec leurs définitions et leurs limites.

Cette plateforme est en accès libre, en français et en anglais. Elle s'adresse autant aux chercheurs et aux étudiants qu'aux acteurs des politiques publiques et à toute personne curieuse de mieux comprendre les mobilités sur le continent.

**Découvrir le Hub** : [adresse publique définitive à confirmer]

### Launch announcement — English (research networks)

I am launching **African Mobility Hub**, an independent research project dedicated to African mobility and migration governance.

Building on my research into migration governance regimes in Africa, it starts with a question: which data, knowledge and policy frameworks inform our understanding of mobility on the continent?

The Hub brings together data and documents from the 54 countries covered, population censuses, surveys and international institutional sources. It allows readers to explore maps and migration corridors, compare indicators, examine claims against documented evidence, and situate mobility within African legal and policy frameworks. Available datasets and resources can be consulted and downloaded, alongside their definitions and limitations.

The platform is openly accessible in French and English. It is intended for researchers, students, policymakers and anyone interested in understanding African mobility on its own terms.

**Explore the Hub**: [final public address to be confirmed]

Diffusion recommandée : d'abord quelques lecteurs testeurs, puis publication bilingue sur les réseaux académiques, relais ciblés vers les communautés de recherche et d'action publique, enfin ajout du lien sur les profils contrôlés par l'auteur. Pas de campagnes payantes. Le site dispose désormais de deux aperçus sociaux et d'un partage natif en complément des liens de citation. Chaque canal pourra utiliser une attribution `utm_campaign=amh_launch` et l'une des valeurs `utm_source` prévues, sans identifier de lecteur.

### Dernière passe avant publication
- Partage : le champ de copie de secours peut être fermé par le bouton ou Échap ; le focus revient au contrôle.
- Confidentialité : préciser que seuls les codes de provenance prédéfinis des liens de lancement peuvent être comptabilisés ; les recherches et filtres restent exclus.

## Contrôle de clôture · 26 décembre 2026

- Le lot rédaction, harmonisation graphique et PDF, accès direct à la note de cadrage et performance a été publié sur l'adresse Vercel existante. Le lot complémentaire optimise encore le premier chargement sans toucher aux fiches complètes ni aux cartes statistiques.
- Le registre des 54 pays conserve 106 813 entrées, dont 106 752 valeurs numériques et 61 notices documentaires sans valeur numérique. Les 25 statuts « traité » et 29 statuts partiels concernent le suivi de la collecte, pas une garantie d'exhaustivité ou d'homogénéité nationale. La mise à disposition de nouvelles données nationales reste un chantier scientifique continu.
- Le contrôle de la bibliothèque ne signale plus de fiche incomplète : le papier de travail Go Green pointe vers la page institutionnelle du projet, pas vers un texte intégral inexistant ou privé; le rapport statistique sud-africain est accessible directement.
- Contrôle complémentaire accessibilité automatisée axe-core (WCAG 2 A/AA et 2.1 A/AA) sur 26 vues éditoriales et fiches représentatives : aucune violation détectée dans ce périmètre. Ce contrôle n'est pas une certification d'accessibilité, et le rapport externe Insites d'origine n'était pas accessible pour comparaison détaillée.
- Le domaine personnalisé et la diffusion externe restent des décisions distinctes du déploiement technique. Aucun achat, courriel, publication sociale ou démarchage n'est lancé automatiquement.

## Préparation finale · 27 décembre 2026

Le lot publié sur Vercel le 27 décembre est la base stable validée. Le [contrôle de prélancement](audits/2026-12-27/AUDIT-PRELANCEMENT-2026-12-27.md) distingue les vérifications effectivement effectuées, les correctifs à regrouper, les limites des contrôles et les décisions restant à prendre au jour J. Les corpus statistiques restent inchangés. Aucun nouveau déploiement, achat de domaine ni diffusion externe avant décision explicite.

### Contre-expertise réseau

Le [contrôle de résilience](audits/2026-12-27/AUDIT-RESILIENCE-2026-12-27.md) documente les défauts reproduits en connexion dégradée et les corrections ; ce lot doit rester groupé avec les corrections de prélancement déjà vérifiées, sans prévisualisation Vercel ni déploiement intermédiaire.

### Contre-expertise documentaire et diffusion

Le [contrôle recherche, citations et exports](audits/2026-12-27/AUDIT-DIFFUSION-2026-12-27.md) décrit les références synchronisées, les recherches croisées et les sélections statistiques exportables. Conserver ce lot avec les deux passes précédentes ; le déploiement reste groupé après décision.

### Contrôle des adresses partageables (27 décembre)
Le partage de page restitue les paramètres publics reconnus qui décrivent la sélection affichée (couple bilatéral et année, région, mesure de comparaison, pays, vue de protection et vue documentaire). Les recherches libres, paramètres de campagne et ancres arbitraires sont exclus. Les liens précis des observations et documents restent disponibles à leur emplacement. Les comparaisons conservent désormais le pays demandé même si les valeurs sont incomplètes ; le PDF explicite le remplacement par un exemple, le cas échéant.

### Découvrabilité (27 décembre)
Les 304 pages bilingues disposent de métadonnées cohérentes en navigation et en ouverture directe. Les 78 titres de fiches de vérification sont descriptifs et neutres (le texte intégral de chaque affirmation reste visible). L'accueil HTML expose les principaux chiffres et leur contexte mondial/africain ; les références des affirmations et les accès alternatifs des fiches nationales sont conservés. L'ensemble du lot doit faire l'objet d'un déploiement groupé, puis du suivi Search Console.

### État de contrôle actualisé — 27 décembre, après la revue de clôture
Les corrections de projection Equal Earth, le filigrane abstrait, l’accès direct à la note et les bandeaux harmonisés ont été publiés le 27 décembre. Le lot suivant regroupe la lecture mobile, l’optimisation technique et l’entretien documentaire ; la mise à jour documentaire du Soudan, du Soudan du Sud et de l’Égypte porte le registre à 107 302 entrées pour 54 pays. Les contrôles sont consignés dans le [journal d’audit](audits/README.md).

- **Technique et contenu** : vérifier à la livraison le test de rendu de chaque route, les téléchargements, les fichiers publics, les métadonnées et l'accessibilité clavier. Le correctif du comparateur déjà publié est protégé par le test de rendu du composant réel.
- **Référencement** : propriété Search Console et sitemap déjà acceptés ; 304 URL découvertes et trois URL effectivement inspectées comme indexées au 27 décembre. La couverture globale reste en traitement ; suivi programmé, pas de nouvelle soumission à répétition.
- **Audience** : GoatCounter configuré ; consentement et retraits testés. La mesure ne couvre pas les visiteurs ayant refusé ou bloqué les statistiques.
- **À vérifier avec le propriétaire avant diffusion** : téléphone physique (Safari iOS / Chrome Android), choix du domaine définitif et limites Vercel, validation du texte et du visuel de lancement. Le flyer générable utilise Equal Earth ; l'ancien visuel partagé avant cette correction ne doit pas être considéré comme la version cartographique définitive. Aucun achat ni communication externe sans accord.
