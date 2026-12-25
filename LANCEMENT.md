# African Mobility Hub · préparation du lancement public

## État et décision de publication

Version de travail issue de la production vérifiée `3a5e60f32eac8754cb1fbed8dd3a39305a5de54f`. Les 54 pays et 106 813 observations nationales doivent rester inchangés. Ne pas déployer de previews ou de versions intermédiaires : un seul déploiement après accord explicite de Yassine, puis une vérification publique ciblée. Aucun achat, abonnement, envoi de campagne ou création de compte tiers automatique.

## Mesure de l'audience et des téléchargements

**Ne pas afficher de faux compteur.** Le tableau de bord privé est préférable au démarrage : pages consultées, visiteurs mesurés, origines des visites, formats et sections des téléchargements. Les statistiques comptent les visites des personnes qui autorisent cette mesure et ne représentent pas tout le trafic.

- [Vercel Web Analytics](https://vercel.com/docs/analytics/limits-and-pricing) : sur Hobby, 50 000 événements de pages par mois et historique d'un mois ; événements personnalisés réservés aux plans compatibles, notamment Pro. Le package existait dans l'ancien projet mais n'était pas initialisé par l'application.
- [GoatCounter](https://www.goatcounter.com/) : option hébergée gratuite, soutenue par les dons, avec suivi d'événements. Elle nécessite un compte et le code de site choisi par Yassine ; ne rien envoyer avant accord. Un seul fournisseur actif afin d'éviter le double comptage.
- La mesure est facultative, activée seulement après le choix du lecteur, limitée au domaine de production et respectant les signaux DNT/GPC du navigateur. Aucun identifiant de visiteur, requête de recherche, paramètre d'URL ou fragment n'est transmis par le code AMH. La notice bilingue et le retrait de la préférence sont dans la méthode ; le lien est accessible depuis le pied de page. La politique du fournisseur explique le traitement qu'il réalise de son côté. Vérifier les obligations applicables avant lancement (notamment [CNDP Maroc](https://www.cndp.ma/conformite-des-sites-web/) et, le cas échéant, [CNIL sur la mesure d'audience](https://cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience)). Ne pas présumer d'une exemption du consentement ou d'une conformité juridique complète.
- Événement `download_initiated` : PDF, CSV, ZIP, JSON ; portée pays/sélection/intégral/section/archive ; rubrique, sous-rubrique et langue. Mesure après préparation du fichier et déclenchement du téléchargement par le navigateur ; pas une garantie que l'enregistrement est terminé. Liens directs et génération locale instrumentés sans double comptage. Les citations vers les sources externes ne sont pas des téléchargements AMH.

### Paramètres de build (variables d'environnement Vercel, aucun secret client)

| Paramètre | Valeur par défaut | Rôle |
| --- | --- | --- |
| `VITE_AMH_ANALYTICS_PROVIDER` | `vercel` | `vercel`, `goatcounter` ou `none`. |
| `VITE_AMH_GOATCOUNTER_CODE` | vide | Code public du site GoatCounter après création autorisée; nécessaire pour activer le fournisseur. |
| `VITE_AMH_VERCEL_DOWNLOAD_EVENTS` | désactivé | `1` uniquement si un plan compatible et les coûts ont été approuvés. |
| `VITE_AMH_ANALYTICS_HOSTS` | `souths-mobility.vercel.app` | Hôtes exacts de production (séparés par virgule). Ajouter un domaine personnalisé contrôlé si désiré. |

Vérifier le tableau de bord après publication et opt-in avec une consultation et un téléchargement de test identifiés. Ne pas automatiser des visites qui contamineraient les chiffres. En cas de blocage de script, les téléchargements fonctionnent quand même.

## Référencement et diffusion

- Chaque adresse publique stable a un titre, une description, une URL canonique, des alternatives FR/EN, un aperçu social et un contenu de secours lisible par les navigateurs sans JavaScript. Sitemap généré à partir des routes stables, sans dupliquer les assets ni les données. Ne pas soumettre avant vérification du déploiement.
- Domaine propre : choisir puis contrôler disponibilité, DNS, HTTPS, coût initial et renouvellement. Le site Vercel reste utilisable en attendant. Après décision, régénérer l'origine dans le sitemap, métadonnées, aperçus et citations ; vérifier redirections et propriété Search Console. Ne pas créer de compte ni acheter le domaine sans décision.
- Après accord pour Search Console : vérifier la propriété URL, soumettre `/sitemap.xml`, inspecter 5 URLs (accueil, note, pays, corpus, gouvernance) ; surveiller état de l'indexation et erreurs. Aucun résultat de référencement garanti.
- Préparer un lancement en trois vagues : vérification privée auprès de quelques lecteurs volontaires (chercheurs, décideurs/étudiants), publication publique bilingue, puis diffusion ciblée dans réseaux académiques et institutions. Aucun message externe sans autorisation de Yassine.
- Pour distinguer les canaux de diffusion dans un fournisseur compatible, liens de campagne dédiés (exemples) :
  - LinkedIn : https://souths-mobility.vercel.app/fr/accueil?utm_source=linkedin&utm_campaign=amh_launch
  - Email : https://souths-mobility.vercel.app/fr/accueil?utm_source=email&utm_campaign=amh_launch
  - ResearchGate : https://souths-mobility.vercel.app/en/home?utm_source=researchgate&utm_campaign=amh_launch
  - WhatsApp : https://souths-mobility.vercel.app/fr/accueil?utm_source=whatsapp&utm_campaign=amh_launch
  L'intégration GoatCounter n'accepte que les intitulés de campagne prévus (en mémoire, sans requêtes libres), et uniquement si les statistiques sont acceptées. N'envoyer aucun lien avant validation de la publication.

## Technique, stabilité et consommation Vercel

- [Plan Hobby](https://vercel.com/docs/plans/hobby) : Fast Origin Transfer (10 Go), Fast Data Transfer (100 Go), limites d'événements, CDN requests et build. Vérifier la métrique réellement bloquante dans Usage avant toute décision de plan. Aucune bascule payante automatique.
- Compression lossless des dossiers/exports : chargement d'un seul dossier à la demande, CSV gzip décompressé dans le navigateur, versions brutes accessibles en repli, téléchargements complets déclenchés sur demande ; pas de préchargement des rubriques au survol.
- Hébergement statique, ressources JS/CSS content-hash et cache immutable, aucun backend ajouté pour les statistiques. Ne pas télécharger tout le corpus sur Vercel à chaque validation. Tester les données et tous les états localement ; en production vérifier quelques ressources exactes.
- Headers de sécurité non invasifs : type MIME, referrer minimisé, caméra/micro/géolocalisation/paiement désactivés. Vérifier que le tout fonctionne après lancement, notamment fichiers CSV/gzip et PDF. Une CSP plus stricte doit être préparée et testée en fonction du fournisseur retenu, des polices et de l'intégration; ne pas activer à l'aveugle.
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
