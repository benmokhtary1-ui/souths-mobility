// CHAQUE DEMANDE, VÉRIFIÉE SUR LE CODE — PAS DE MÉMOIRE
// ===========================================================================
// Ce fichier existe à cause d'une faute précise : j'ai annoncé qu'Accueil
// resterait la première section, j'ai écrit pourquoi, et je ne l'ai jamais
// fait. La barre affichait Atlas en tête pendant trois échanges. J'avais
// traité « j'ai tranché » comme « c'est fait ».
//
// Le remède n'est pas de faire plus attention : c'est de ne plus jamais
// rapporter une demande comme traitée sans qu'une vérification l'ait dit. Ce
// script porte donc chaque demande sous une forme que le code peut trancher,
// et il sort en erreur si l'une d'elles a cessé d'être vraie.
//
//   node scripts/verifier-les-demandes.mjs
import { readFileSync } from 'node:fs';

const app = readFileSync('src/App.jsx', 'utf8');
const css = readFileSync('src/theme.css', 'utf8');
const html = readFileSync('index.html', 'utf8');
const tout = app + css;
const lire = (f) => { try { return readFileSync(f, 'utf8'); } catch { return ''; } };
const basePays = lire('src/data/countries.js');
const hcr = lire('src/unhcrData.js');

// Chaque demande : son libellé, et un test qui rend vrai quand elle est tenue.
const DEMANDES = [
  ['la phrase « rattaché à la source qui le publie » est retirée',
   () => !app.includes('rattaché à la source qui le publie')],

  ['le compteur d’assise est retiré de la boîte de l’Atlas',
   () => !app.includes('<ul className="assise"')],

  ['le foliotage en planches n’est plus affiché',
   () => !/\{plate\}\s*$/m.test(app) && !app.includes("Pl. I · {L('Centre de ressources")],

  ['« Qui est en tête, qui ferme la marche » est repris',
   () => !app.includes('Qui est en tête, qui ferme la marche')
      && app.includes('Le continent, du premier au dernier')],

  ['le classement dit sa portée (qui ouvre, qui ferme, de combien)',
   () => app.includes('ouvre le classement avec')],

  ['« Ce que la plateforme ne mesurait pas » est repris',
   () => !app.includes('Ce que la plateforme ne mesurait pas')
      && app.includes('Entre vouloir partir et partir')],

  ['« Hub » porte sa majuscule',
   () => !/\bce hub\b|\ble hub\b|\bthis hub\b/.test(app)],

  ['la légende de la carte est une note, pas du texte plein',
   () => app.includes('<p className="note-source" style={{ marginTop: 0')],

  ['cliquer un pays cale la région',
   () => app.includes('const region = countryRegionMap[id];')],

  ['les trois blocs d’entrée de l’accueil sont fondus en un',
   () => !app.includes('const statTiles = [')
      && !app.includes("chapo={{ fr: 'Comment lire ce hub'")],

  ['l’émeraude de l’Atlas est remplacée par le graphite étalon',
   () => !css.includes('--accent:       #046345;')
      && /data-section="atlas"\]\s*\{[^}]*#3F4654/s.test(css)],

  ['Corridors ouvre sur la scène animée',
   () => app.includes('LA SCÈNE PLUTÔT QUE LE BANDEAU')],

  ['« Ressources & méthode » est fondu dans « À propos »',
   () => !app.includes("id: 'resources', icon: BookOpen, label: { fr: 'Ressources & méthode'")
      && app.includes("setActiveResourceTab('about')")],

  ['ACCUEIL est la première section de la barre',
   () => {
     const i = app.indexOf('const navigation = [');
     const bloc = app.slice(i, i + 1200);
     return bloc.indexOf("id: 'home'") < bloc.indexOf("id: 'atlas'");
   }],

  ['une adresse nue ouvre sur l’accueil',
   () => app.includes("let tab = 'home';")],

  ['la bande des sections est centrée',
   () => css.includes('nav .max-w-7xl.overflow-x-auto > * { justify-content: center; }')],

  ['les bandes à icônes sont centrées et à 15 px',
   () => css.includes(':is(main, .reader) .barre-section { justify-content: center; }')
      && css.includes('font-size: calc(15px * var(--corps, 1));')],

  ['l’appel à l’action des cartes ne se coupe plus en deux lignes',
   () => /\.hub-card-cta\s*\{[^}]*display: inline-flex !important/s.test(css)],

  ['les cartes de grille prennent le pas des items, pas des sections',
   () => css.includes(':not([class*="grid-cols"] > *)')],

  ['la justification tombe sous 768 px',
   () => /max-width: 767px[^@]*text-align: start/s.test(css)],

  ['les cibles tactiles sans libellé font 44 px de large',
   () => css.includes('[aria-label]:not(:has(*:not(svg):not(:empty)))')],

  ['le titre de page n’est plus « datahub »',
   () => !html.includes('<title>datahub</title>')
      && html.includes('African Mobility Hub —')],

  ['le document porte description, canonical et aperçu de partage',
   () => html.includes('name="description"') && html.includes('rel="canonical"')
      && html.includes('og:image')],

  ['le document est lisible sans JavaScript',
   () => html.includes('<main id="secours">')],

  ['les polices ne sortent plus d’un @import du CSS',
   () => !css.includes('@import url(') && html.includes('rel="preconnect"')],

  ['la couche et la région entrent dans l’adresse',
   () => app.includes("q.set('couche', couche)") && app.includes("q.set('region', region)")],

  ['l’accueil pose trois questions à lien profond',
   () => app.includes('const ENTREES_ACCUEIL = [') && app.includes('allerAtlas(cle)')],

  ['l’accueil porte trois constats vérifiables',
   () => app.includes('const ConstatsClefs =')],

  ['le bandeau d’accueil porte deux chemins',
   () => app.includes('cta cta--plein') && app.includes('cta cta--creux')],

  ['la note de cadrage envisage son objection',
   () => app.includes('appelle son objection')],

  ['la note dit ce qui ferait changer sa lecture',
   () => app.includes('ferait changer cette lecture')],

  ['la note est signée',
   () => app.includes('Yassine Ben Mokhtar, doctorant en relations internationales')],

  ['aucun matériau de terrain non publié n’est cité',
   () => !/observation participante/i.test(app + readFileSync('src/narrativesData.js', 'utf8'))],

  // --- LA FICHE PAYS : ESPACE, ÉPURATION, CLARTÉ --------------------------
  ['le rang continental ne trace plus un trait par pays',
   () => !app.includes('valeurs.map((_, i) => (')
      && css.includes('.rang-rail')],

  ['les trois légendes du rang ne se touchent plus',
   () => !app.includes('<div className="rang-bornes surtitre">')
      && css.includes('.rang-bornes-med')],

  ['les six textes de l’UA se comptent avant de se lire',
   () => app.includes('className="ratif-compte"') && app.includes('const ranges = [...INSTRUMENTS].sort')],

  ['l’état d’un texte ne tient plus à la seule couleur du fond',
   () => !app.includes("bg-blue-50 border-blue-200 text-blue-900") && app.includes('data-ratifie=')],

  ['les communautés régionales portent leur nom complet',
   () => app.includes('const recFullNames = {') && !app.includes("recId === 'censad' ? 'CS'")],

  ['aucune barre n’est figée à 100 % de large',
   () => !/style=\{\{width: '100%'\}\}/.test(app)],

  ['aucune barre n’affiche un minimum de 5 % à la place de sa valeur',
   () => !app.includes('Math.max(5, parseFloat(display.evolution))')],

  ['une série de deux points s’écrit au lieu de se tracer',
   () => app.includes('if (data.length === 2)') && css.includes('.evolution-deux')],

  // La version intermediaire de cette assertion visait une carte imbriquee dans
  // une autre. La refonte a supprime les cartes : plus rien ne peut s y nicher,
  // et c est desormais l ABSENCE de pave qui se verifie.
  ['la fiche ne porte plus de pavés blancs empilés',
   () => {
     const i = app.indexOf('LA FICHE PAYS, REFAITE');
     const j = app.indexOf('Le pied prenait 130 px', i);
     const corps = app.slice(i, j > i ? j : i + 40000);
     return !/bg-white p-\d rounded-lg border/.test(corps) && !/shadow-sm/.test(corps);
   }],

  ['`surtitre` ne bat plus les classes de disposition',
   () => css.includes('.surtitre.flex        { display: flex; }')
      && css.includes('.surtitre.hidden      { display: none; }')],

  // Meme chose : le corps ne paie plus de gouttiere du tout, ce sont les
  // mouvements qui la portent — une seule fois au lieu de deux.
  ['la gouttière ne se paie plus deux fois dans la fiche',
   () => css.includes('.fiche-corps { padding: 0 !important;')
      && /\.fiche-mvt\s*\{[^}]*padding:/s.test(css)
      && css.includes(':not(.fiche-corps)')],

  ['le verdict éditorial est distinct de la robustesse des preuves',
   () => app.includes('VerdictMark') && !app.includes('RobustnessMeter')
      && app.includes('Robustesse de la preuve : non évaluée séparément.')
      && app.includes("evidence_confidence: 'not_assessed'")],

  // --- LA FICHE PAYS : LA FORME, REPRISE EN ENTIER -----------------------
  ['la fiche ne cache plus rien derrière un onglet',
   () => !app.includes("setModalView('demography')") && !/modalView === '(demography|geography|economy|rights)'/.test(app)],

  ['la fiche se lit en cinq mouvements numérotés',
   () => app.includes('const MOUVEMENTS_FICHE = [')
      && ['m1', 'm2', 'm3', 'm4', 'm5'].every(k => app.includes(`id="fiche-${k}" data-mvt="${k}"`))
      && (app.match(/<MovementOpener\s+n="0[1-5]" sur="05"/g) || []).length === 5],

  ['le sommaire conduit au mouvement au lieu de le masquer',
   () => app.includes('const allerAuMouvement = useCallback') && app.includes('boite.scrollTop = haut;')],

  ['le sommaire suit la lecture, et non le dernier clic',
   () => app.includes("boite.addEventListener('scroll', relever")],

  ['la position du sommaire ne passe plus par offsetTop',
   () => !app.includes('cible.offsetTop - boite.offsetTop')],

  ['le corps de la fiche est un document, pas une pile de pavés',
   () => css.includes('.fiche-mvt {') && css.includes('.fiche-corps { padding: 0 !important;')
      && !/fiche-corps p-6 md:p-10/.test(app)],

  ['le dialogue échappe au rythme de 40 px entre ses trois parties',
   () => css.includes(':not(.fiche-boite) > * + *') && app.includes('className="fiche-boite')],

  ['le glissement ne décide pas de la justesse du sommaire',
   () => !/\.fiche-corps\s*\{[^}]*scroll-behavior:\s*smooth/s.test(css)],

  ['les colonnes étroites de la fiche ne sont pas justifiées',
   () => css.includes(':not(.fiche-etroit)') && app.includes('<Prose className="fiche-etroit"')],

  // --- ÉPURATION ET HARMONISATION DU SITE --------------------------------
  ['aucune teinte Tailwind brute n’échappe aux jetons',
   () => css.includes('.text-emerald-500 { color: var(--ok) !important; }')
      && css.includes('.fill-emerald-300, .fill-emerald-400, .fill-emerald-500')
      && css.includes('.fill-amber-300, .fill-amber-400, .fill-amber-500')],

  ['le site ne peint que deux rayons',
   () => !/border-radius:\s*2px;/.test(css)],

  ['le repère de la moyenne n’est plus écrit en dur',
   () => !app.includes("left: '50.1%'")
      && app.includes('left: `${AVOI_MOYENNE * 100}%`')],

  ['les deux graphiques AVOI partagent une seule référence',
   () => {
     // Le rail des feuillets colore selon AVOI_MOYENNE ; le classement doit
     // tracer le meme repere, sans quoi le COMESA (0,463) serait dit au-dessus
     // a un endroit et en dessous a l autre.
     const n = (app.match(/AVOI_MOYENNE/g) || []).length;
     return n >= 4 && !/left:\s*`\$\{moyenne \* 100\}%`/.test(app);
   }],

  ['le repère de la moyenne porte sa légende',
   () => app.includes('Le trait vertical marque la moyenne publiée des huit CER')],

  ['l’écart entre la moyenne publiée et celle des barres est dit',
   () => app.includes('Une réserve sur la moyenne des CER')
      && app.includes('A caveat on the REC average')],

  ['les mises en garde passent toutes par .aparte',
   () => !app.includes('bg-amber-50 border border-amber-200')],

  // --- LE FEUILLETAGE, SUR LA GÉOMÉTRIE RELEVÉE ---------------------------
  ['la carte centrale écrase ses voisines',
   // Releve sur la reference : 1 / 0,73 / 0,599 — non 1 / 0,90 / 0,85.
   () => app.includes('[1, 0.73, 0.599, 0.52]')],

  ['les voisines ne s’effacent plus, elles se chevauchent',
   () => !app.includes('[1, 0.55, 0.32]')
      && app.includes('const glisse = useTransform([signe, brut],')
      && app.includes('const plan = useTransform(ecart,')],

  ['le plan reste plat — aucune rotation',
   () => !/rotateY: tourner/.test(app)],

  ['le pas commandé suit une courbe, pas un ressort',
   () => app.includes('const COURBE = { duration: 0.7, ease: [0.4, 0, 0.2, 1] };')
      && !app.includes('const RESSORT =')],

  ['les commandes du carrousel sont sous la pile',
   () => app.includes('carrousel-commandes carrousel-commandes--pied')
      && css.includes('.carrousel-commandes--pied')],

  // --- LE BANDEAU DES SOURCES ---------------------------------------------
  ['les sources défilent au lieu de se replier en grille',
   () => app.includes('const BandeauSources = ({ lang }) =>')
      && app.includes('<BandeauSources lang={lang} />')
      && css.includes('@keyframes bandeau-defile')],

  ['le bandeau s’arrête au survol et au clavier',
   () => css.includes('.bandeau-sources:focus-within .bandeau-sources-rail { animation-play-state: paused; }')],

  ['le bandeau ne défile pas quand le mouvement est réduit',
   () => /@media \(prefers-reduced-motion: reduce\) \{ \.bandeau-sources-rail \{ animation: none; \} \}/.test(css)
      && app.includes('if (reduit) {')],

  ['la seconde piste du bandeau est masquée aux lecteurs d’écran',
   // Sans quoi ils annonceraient quarante-six sources pour vingt-trois.
   () => app.includes("aria-hidden={aria ? undefined : 'true'}")],

  // --- L’EN-TÊTE DE LA FICHE PAYS -----------------------------------------
  ['la fiche montre le pays dont elle parle',
   () => app.includes('const cadreDuPays = (() => {')
      && app.includes('className="fiche-tete-silhouette"')
      && app.includes('id: country.id,')],

  ['l’en-tête de la fiche est un plan, pas une bande blanche',
   () => /\.fiche-tete\s*\{[^}]*background-color: var\(--plan-encre\)/s.test(css)],

  ['la silhouette ne prend pas la place du nom',
   () => {
     const r = css.match(/\.fiche-tete-silhouette\s*\{[^}]*\}/s);
     return !!r && /max-width:\s*38%/.test(r[0])
         && /@media \(max-width: 767px\)[^}]*\{\s*\.fiche-tete-silhouette \{ display: none; \}/s.test(css);
   }],

  ['l’en-tête ne remet pas ses éléments absolus dans le flux',
   // `> *` avait rendu `position: relative` a la silhouette ET au bouton de
   // fermeture : soixante pixels de plus sur un en-tete de mobile.
   () => css.includes('.fiche-tete > *:not(.fiche-tete-silhouette):not(.absolute)')],

  ['la fiche est encadrée par deux plans, pas par un seul',
   () => app.includes('className="fiche-pied')
      && /\.fiche-pied\s*\{[^}]*background-color: var\(--plan-encre\)/s.test(css)],

  ['les boutons d’export se lisent sur le plan du pied',
   // Le bouton d impression portait `bg-slate-900` : de l encre sur de l encre.
   () => css.includes(':is(main, .reader) .fiche-pied button[class*="bg-slate-900"]')],

  ['aucun folio fantôme ne subsiste',
   // Essaye, mesure, abandonne : il tombait sur le libelle du mouvement.
   () => !app.includes('data-folio=') && !css.includes('content: attr(data-folio)')],

  ['l’en-tête ne se laisse pas écraser',
   // `overflow: hidden` retire a un element de flex sa taille minimale
   // automatique : sans `flex: none` l en-tete tombait a 48 px.
   () => /\.fiche-tete\s*\{[^}]*flex: none;[^}]*overflow: hidden/s.test(css)],

  // --- LES CIBLES TACTILES ------------------------------------------------
  ['un lien seul dans sa puce devient une cible, pas une ligne',
   // `min-height` etait pose sur ces liens depuis toujours, et sans effet :
   // une boite inline non remplacee l ignore.
   () => css.includes(':is(main, .reader) li > a[href]:only-child { display: block; }')],

  ['les cibles étroites reçoivent aussi une largeur',
   () => css.includes(':is(main, .reader) :is(.choro-cran, .tri-col) { min-width: 44px; }')],

  // --- LA TYPOGRAPHIE DU POUR-CENT, DANS LES DEUX LANGUES -----------------
  ['le pour-cent passe par une fonction, pas par une concaténation',
   () => /const pourCent = \(val, lang = 'fr'\) =>/.test(app)
      && !/\$\{formatNumber\([^)]+, lang\)\}%/.test(app)],

  ['le rapport exporté écrit ses pourcentages en français',
   () => {
     const nn = app.match(/const nn = \(v, suffix = ''\) => \{[\s\S]*?\n  \};/);
     return !!nn && /formatNumber\(n, lang\)/.test(nn[0]);
   }],

  ['la bande de chiffres de Données est bilingue jusque dans ses valeurs',
   () => app.includes('{ val: formatNumber(11.1, lang)')
      && app.includes('{ val: pourCent(13.6, lang)')
      && app.includes('L("1-5 €", "€1–5")')],

  ['la comparaison régionale formate sa valeur',
   () => app.includes("unite === '%' ? pourCent(v, lang)")],

  // --- LE LEXIQUE, LA BIBLIOGRAPHIE, LA JUSTIFICATION ---------------------
  ['la bibliothèque compte ses références au lieu de les écrire',
   // Le libellé en toutes lettres survit dans le commentaire qui explique
   // pourquoi il est parti — on vise donc le TITRE, pas le fichier entier.
   () => /titre=\{\{ fr: `\$\{totalDocs\} références/.test(app)
      && !app.includes('Rapports institutionnels & données — 28')
      && app.includes('${nbEssentiels} références sont marquées')],

  ['les quatre familles tirent leur compte de la bibliothèque',
   // Quatre familles, deux langues chacune : huit appels, pas quatre.
   () => (app.match(/libraryData\[\d\]\.items\.length/g) || []).length === 8],

  ['la prose emploie la forme de la Convention de Kampala',
   () => !app.includes('Convention de Kampala sur les déplacés internes')
      && app.includes('Convention de Kampala sur les personnes déplacées internes')],

  ['la justification s’arrête sous 26 rem de colonne',
   () => {
     // Le seuil se lit sur le conteneur, pas sur l ecran : une case de grille
     // etroite sur un large ecran est le cas que la mesure a trouve.
     const c = css.match(/@container \(max-width: 26rem\)\s*\{[\s\S]*?\n\}/);
     return !!c && /text-align:\s*start/.test(c[0])
         && css.includes(':is(main, .reader) [class*="grid-cols"] > *:not(svg):not(img):not(canvas):not(video):not(iframe)');
   }],

  // --- L’ORDRE DU REGARD DANS LA FICHE ------------------------------------
  ['les deux faces sont nommées, et `var(--serif)` résout',
   () => /--serif:\s*'Fraunces'/.test(css) && /--sans:\s*'IBM Plex Sans'/.test(css)],

  ['le chiffre passe avant le folio et avant la thèse',
   () => {
     // 31 px pour le nombre mene, 22 pour le folio, 19 pour la these.
     const mesure = css.match(/\.fiche-mesure-n\s*\{[^}]*\}/s);
     return !!mesure && /font-size:\s*calc\(31px/.test(mesure[0])
         && /\.fiche-mvt span\[class\*="text-\\\[2\.6rem\\\]"\]/.test(css)
         && css.includes('.fiche-mvt > div > p.font-serif.font-bold');
   }],

  ['la coupure entre ratifiés et non-ratifiés se voit',
   () => css.includes('.ratif-ligne[data-ratifie="oui"] + .ratif-ligne[data-ratifie="non"]')],

  ['aucune définition n’occupe le champ du mot',
   () => !app.includes("mot: { fr: 'Un événement soudain ou lent")
      && app.includes("mot: { fr: 'Déplacement lié aux catastrophes'")],

  ['les définitions du lexique sont des phrases, pas des fragments',
   () => !app.includes('Chassé de chez lui, resté dans son pays.')
      && !app.includes('Une inondation, une sécheresse, un cyclone, un séisme.')],

  ['le site ne porte qu’un seul dessin d’étiquette',
   () => {
     // `.surtitre` tient 600 / .16em ; la regle des chapeaux tenait 700 / .18em.
     // Deux dessins pour un role, dont l ecart etait juste assez petit pour se
     // lire comme une erreur. Ils doivent coincider.
     const chapeaux = css.match(/span\[class\*="uppercase"\]\[class\*="tracking"\]\s*\{[^}]*\}/s);
     return !!chapeaux
         && /letter-spacing:\s*\.16em/.test(chapeaux[0])
         && /font-weight:\s*600/.test(chapeaux[0]);
   }],

  ['le feuilletage tourne en boucle, sans premier ni dernier',
   () => {
     // Deux choses font la boucle, et elles se tiennent : la distance vue est
     // repliée dans [-total/2, +total/2], et le rang demandé est pris modulo
     // la liste. Une seule des deux, et le carrousel bute à nouveau.
     const compte = (h, n) => h.split(n).length - 1;
     return compte(app, '((d % total) + total + demi) % total - demi') === 2
         && app.includes('const j = total ? ((i % total) + total) % total : 0;')
         && !app.includes('Math.min(total - 1, i)')
         && !app.includes('disabled={pos <= 0}')
         && !app.includes('disabled={pos >= total - 1}');
   }],

  ['la correction de place part du rang réel, non de la distance vue',
   () => {
     // Sans cette distinction, replier la distance envoyait les cartes des
     // deux bouts à plus de vingt-sept mille pixels — mesuré sur le rendu.
     const compte = (h, n) => h.split(n).length - 1;
     return compte(app, 'useTransform([signe, brut], ([d, dBrut])') === 2
         && compte(app, '- dBrut * pas;') === 2;
   }],

  ['la carte centrale passe devant ses voisines',
   () => {
     // `z-index` ne fait rien sur une boîte `static` : la règle calculait
     // 10/9/8 et les cartes se peignaient dans l’ordre du DOM, celle de
     // droite couvrant le centre.
     const i = css.indexOf('.feuillet {');
     if (i < 0) return false;
     return css.slice(i, css.indexOf('}', i)).includes('position: relative');
   }],

  ['le site n’apprend nulle part à se servir d’une souris',
   () => {
     // « tirer pour feuilleter », « Cliquez le pays », « Survolez la carte » :
     // trois consignes eparpillees qui decrivaient le geste au lieu de dire
     // quelque chose. Deux etaient fausses sur un ecran tactile.
     return !app.includes('tirer pour feuilleter')
         && !app.includes('drag to browse')
         && !app.includes('Cliquez le pays')
         && !app.includes('Survolez la carte');
   }],

  ['la vérification tient en deux titres, non en trois',
   () => {
     // La barre de recherche portait son propre titre, entre la portee de la
     // note et les affirmations qu elle filtre. Elle a rejoint ce qu elle
     // filtre, et le compte ne parait plus qu une fois.
     const compte = (h, n) => h.split(n).length - 1;
     return !app.includes('Chercher dans le corpus')
         && compte(app, 'Les affirmations, une par une') === 1
         && app.includes('aria={L(');
   }],

  ['les infographies partagent une seule mise en page',
   () => {
     // Huit planches sur le meme gabarit : chapeau borde, corps, pied de
     // sources. Trois portaient un corps plus haut que les autres, et cinq
     // releves chiffres respiraient deux fois plus que le sixieme.
     const compte = (h, n) => h.split(n).length - 1;
     return !app.includes('px-6 md:px-8 py-6')
         && compte(app, 'px-6 md:px-8 py-5 space-y-5 text-sm text-slate-700 leading-relaxed') === 7
         && !app.includes('figure-row px-1 py-1"')
         && compte(app, 'figure-row px-1 py-0.5"') === 6;
   }],

  ['le titre de section n’a qu’un seul dessin',
   () => {
     // Quinze exemplaires, cinq orthographes : mb-2, mb-3, mb-4, avec ou
     // sans le cran md:text-2xl. Le role est le meme partout.
     //
     // L assertion portait d abord sur le NOMBRE — exactement quinze. C etait
     // une erreur de forme : le jour ou la matrice d indicateurs a rejoint la
     // grammaire commune, elle a pose un seizieme titre au bon dessin, et le
     // test a echoue pour une reussite. Ce qui doit tenir n est pas le compte,
     // c est l UNICITE : aucun titre de section dans une autre orthographe.
     //
     // Cinq autres titres restent a vingt pixels, et c est voulu : ils
     // coiffent un panneau, non une section de page. Ils s accordent entre
     // eux — un second niveau, pas un sixieme ecart.
     const compte = (h, n) => h.split(n).length - 1;
     const dessin = String.fromCharCode(60) + 'h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900 mb-2"';
     const autre = (fin) => String.fromCharCode(60) + 'h2 className="text-xl' + fin;
     return compte(app, dessin) >= 15
         && !app.includes(autre(' md:text-2xl font-serif font-bold text-slate-900 mb-3"'))
         && !app.includes(autre(' md:text-2xl font-serif font-bold text-slate-900 mb-4"'))
         && !app.includes(autre(' font-serif font-bold text-slate-900 mb-'));
   }],

  ['la note de pied suit la forme que la feuille de style annonce',
   () => {
     // « Le composant <Sources> porte la forme de reference (.provenance).
     // Les notes ecrites a la main la reprennent ici. » Deux notes se
     // redessinaient a la main, l une a onze pixels, l autre avec une autre
     // encre ; une bande de pied entiere refaisait le composant.
     return !app.includes("text-[11px] leading-relaxed text-justify\" style={{ color: 'var(--label)' }}")
         && !app.includes('<p className="surtitre">{L(\'Source\', \'Source\')}</p>')
         && css.includes('.note-source:first-child,')
         && css.includes('.surtitre + .note-source');
   }],

  ['le glossaire, la bibliographie et la méthode ont chacun leur adresse',
   () => {
     // Trente-quatre mille caracteres de glossaire, cent soixante-douze
     // entrees, et aucun lien pour les designer : les quatre volets
     // partageaient /fr/a-propos. Un glossaire qu on ne peut pas citer.
     return app.includes('  about: {') && app.includes("about:       { fr: 'presentation', en: 'overview' },")
         && app.includes("glossary:    { fr: 'glossaire',    en: 'glossary' },")
         && app.includes("activeTab === 'about' ? activeResourceTab : null")
         && !app.includes("activeTab === 'resources' ? activeResourceTab");
   }],

  ['aucune adresse conservée ne mène à une page vide',
   () => {
     // « conserve : les liens deja partages doivent continuer d ouvrir » --
     // et /fr/ressources servait un en-tete, un pied, et rien entre les deux.
     // La cle rejoint les adresses d avant, qui redirigent pour de bon.
     return !app.includes("resources:  { fr: 'ressources',   en: 'resources' }")
         && app.includes("  ressources: 'about',")
         && app.includes("  resources: 'about',");
   }],

  ['le titre de la page nomme le volet que l’adresse ouvre',
   () => {
     // Un lien vers le glossaire s annoncait « A propos » dans l onglet, le
     // favori et le partage : indiscernable de la page de signature.
     return app.includes('const VOLETS_APROPOS = {')
         && app.includes('tr(VOLETS_APROPOS[activeResourceTab] || NOMS.about, lang)')
         && app.includes('activeSubTab, activeResourceTab, showModal, text]);');
   }],

  ['le plan du site connaît les trois volets adressables',
   () => {
     const plan = lire('public/sitemap.xml');
     return ['fr/a-propos/glossaire', 'fr/a-propos/bibliotheque', 'fr/a-propos/methode',
             'en/about/glossary', 'en/about/library', 'en/about/method']
       .every((u) => plan.includes(u));
   }],

  ['aucune carte ne s’affaisse sous une requête de conteneur',
   () => {
     // Regression mesuree : la carte du continent passait de 616 px de haut a
     // 150. Un SVG a viewBox tire sa hauteur de son rapport intrinseque ;
     // `container-type` le lui retire. La regle vise des blocs de texte, qui
     // n ont pas de rapport et ne perdent rien.
     return css.includes('[class*="grid-cols"] > *:not(svg):not(img):not(canvas):not(video):not(iframe)')
         && !css.includes('[class*="grid-cols"] > * { container-type: inline-size; }');
   }],

  ['le site porte partout le nom African Mobility Hub',
   () => {
     const fichiers = [app, css, html, lire('public/sitemap.xml'), lire('public/robots.txt'),
                       lire('package.json'), lire('flyer.html')];
     const ancien = ['South(s)', 'Souths Mobility', 'DataHub'];
     return fichiers.every((f) => ancien.every((mot) => !f.includes(mot)))
         && app.includes("const LOGO_MOTS = ['African', 'Mobility', 'Hub'];")
         && html.includes('African Mobility Hub');
   }],

  ['le logotype ne disloque pas le mot court',
   () => {
     // « Hub » ne fait que trois signes : le porter a la largeur de
     // « Mobility » demandait 0,84 em entre chaque lettre, et le mot se lisait
     // H, U, B. Au-dela du plafond, la chasse reste naturelle.
     return app.includes('const PLAFOND = 0.12 * corps;')
         && app.includes('if (e > PLAFOND) return;');
   }],

  ['« Hub » reprend l’encre de l’anneau',
   () => app.includes("const cHub = sombre ? 'var(--mqs-haut)' : 'var(--mq-bas)';")
      && app.includes("color: mot === 'Hub' ? cHub : cNom")],

  ['le sommaire de la fiche ne laisse jamais une pastille orpheline',
   () => {
     // Regle sur QUATRE onglets, l en-tete en porte cinq depuis que la fiche
     // est un document en cinq mouvements : « Reserve » tombait seule sous
     // les quatre autres. Trois choses le corrigent, et elles se tiennent.
     return css.includes('.fiche-tete { flex-wrap: wrap; }')
         && css.includes(':is(main, .reader) .fiche-tete .bascule-groupe { flex-wrap: nowrap; }')
         && css.includes(':is(main, .reader) .fiche-tete .bascule {')
         && app.includes('{display.isRegion && text.modal.south_view && (');
   }],

  ['rien ne se marche dessus dans la fiche pays',
   () => {
     // Deux recouvrements mesures : la derniere pastille passait douze pixels
     // sous la croix de fermeture, et les deux boutons du pied debordaient de
     // leur groupe comprime jusque sur la ligne de provenance.
     return css.includes(':is(main, .reader) .fiche-tete .bascule-groupe { margin-inline-end: 2.25rem; }')
         && css.includes('.fiche-pied > .surtitre { min-width: 0; }')
         && css.includes('.fiche-pied > div { flex: none; }');
   }],

  ['les trois chiffres de tête de la fiche ont la même assise et le même corps',
   () => {
     // L evolution en deux points ouvre la fiche — le stock migratoire — et
     // elle etait la seule sans lavis ni filet, a 26 px quand les deux autres
     // en tiennent 31 : la hierarchie se lisait a l envers. Le lavis, ecrit
     // deux fois, ne l est plus qu une.
     const k = css.indexOf('.fiche-mesure,');
     if (k < 0) return false;
     const regle = css.slice(k, css.indexOf('}', k));
     return regle.includes('.ratif-compte,') && regle.includes('.evolution-deux')
         && regle.includes('border-inline-start: 3px solid var(--accent)')
         && css.includes('.evolution-borne--fin b { font-size: calc(31px * var(--corps, 1))');
   }],

  ['le glossaire se parcourt sans le faire défiler en entier',
   () => {
     // Quatre-vingt-deux termes, sept rubriques, vingt-deux mille pixels, et
     // aucun moyen d y sauter. Le sommaire ne parait qu en pleine liste : une
     // recherche qui rend trois resultats n a pas besoin d un sommaire de sept.
     return app.includes("<nav className=\"glossaire-sommaire print:hidden\"")
         && app.includes('{!noResults && !query && (')
         && css.includes('.glossaire-rubrique {');
   }],

  ['une ancre ne compte pas les entrées de sa rubrique',
   () => {
     // L identifiant venait du texte entier du titre, badge compris :
     // « typologie-des-mobilites14 ». Ajouter une quinzieme entree renommait
     // l ancre et cassait tout lien deja partage vers cette rubrique.
     const strip = "[data-hors-ancre], button, a[role=" + '"button"' + "]";
     return app.includes(strip) && app.split(strip).length - 1 === 2
         && app.includes('copie.querySelectorAll(');
   }],

  ['les réfugiés accueillis se lisent chez le HCR, et nulle part ailleurs',
   () => {
     // Le champ ecrit a la main portait un zero pour QUARANTE-TROIS des
     // cinquante-quatre Etats -- Kenya 604 257, R.D. Congo 517 404, Cameroun
     // 427 706 chez le HCR. Un zero publie est une affirmation, pas une
     // absence de donnee, et celle-la coloriait la carte « Qui heberge les
     // refugies ? », classait ces Etats au dernier rang, et s imprimait sur le
     // dossier destine a etre cite.
     return basePays.includes("import { unhcrByCountry } from '../unhcrData.js';")
         && basePays.includes('pays.refugees_hosted = an && ')
         && basePays.includes('pays.refugees_hosted_annee = an ? 2024 : null;')
         && hcr.length > 1000;
   }],

  ['une absence de relevé ne devient jamais un zéro',
   () => {
     // Le fichier du HCR le dit lui-meme : « l absence d un pays signifie non
     // rapporte, pas necessairement zero ». Deux Etats sont dans ce cas.
     return app.includes('c.refugees_hosted === null || c.refugees_hosted === undefined ? null : Number(c.refugees_hosted)')
         && app.includes("c.refugees_hosted === null || c.refugees_hosted === undefined ? '' : Number(c.refugees_hosted)")
         && app.includes("display.refugees_hosted === undefined ? '—'");
   }],

  ['le dossier imprimé porte sa réserve et ses recensements',
   () => {
     // Le PDF donnait les chiffres sans dire quand l Etat s est compte lui-meme,
     // ni que les annees d observation ne sont pas alignees -- dans celui des
     // deux documents qui est fait pour etre cite.
     return app.includes('className="pdf-reserve"')
         && app.includes("L('Recensements de la population', 'Population censuses')")
         && css.length > 0 && app.includes('.pdf-doc .pdf-reserve {');
   }],

  ['aucune phrase anglaise ne sert de séparateur dans la version française',
   () => {
     // Une passe de remplacement avait ecrase le separateur d un `join()` par
     // une phrase anglaise entiere. Resultat, sur la page Donnees : la liste
     // des sept Etats qui n ont pas recense pendant le cycle 2010 sortait avec
     // la version ANGLAISE du paragraphe intercalee entre chaque pays --
     // « Comores A participation rate says nothing about… Centrafrique A
     // participation rate says nothing about… ». Un separateur de liste tient
     // en deux ou trois signes ; au-dela, c est qu une phrase y est tombee.
     const longs = app.match(new RegExp("[.]join[(][\"'][^\"']{6,}[\"'][)]", "g")) || [];
     return longs.length === 0;
   }],

  ['chacun des quatre mouvements chiffrés porte son chiffre de tête',
   () => {
     // Le troisieme -- le poids economique -- etait le seul sans assise : son
     // fait le plus fort, le rapport entre ce que la diaspora renvoie et ce que
     // l aide publique apporte, etait pose en ligne de prose grasse sous deux
     // barres. Il prend la forme des autres, et sa legende dit ce que le
     // nombre mesure au lieu de le repeter.
     return app.includes("{tr({ fr: 'fois', en: 'times' }, lang)}")
         && app.includes("fr: 'plus en transferts de diaspora qu’en aide publique, à part de PIB égale',")
         && !app.includes('ce pays en reçoit ');
   }],

  ['un trait d’union joint, un tiret sépare',
   () => {
     // Trente-trois libelles posaient un tiret cadratin entre une source et ce
     // qu elle porte -- « Union africaine — Traites, conventions et protocoles »
     // -- et quatorze un trait d union a la meme place. Meme fonction, deux
     // signes, et le minoritaire est celui qui a tort : un trait d union JOINT
     // deux mots en un, un tiret SEPARE deux membres.
     //
     // Le releve ne vise que les traits d union entoures d espaces et suivis
     // d une capitale : « Sao Tome-et-Principe » n en porte pas, donc rien de
     // ce qui joint ne peut etre attrape.
     const guillemet = "[" + String.fromCharCode(39, 34, 96) + "]";
     const dedans = "[^" + String.fromCharCode(39, 34, 96) + "\\n]";
     const motif = guillemet + dedans + "{6,80}[a-zà-ÿ0-9)] - [A-ZÀ-Ý(]" + dedans + "{2,60}" + guillemet;
     return (app.match(new RegExp(motif, "g")) || []).length === 0;
   }],


  ['la matrice d’indicateurs suit la grammaire du site',
   () => {
     // C etait la seule section sans rien de la grammaire commune : un
     // cartouche d icone gris a gauche du titre, six encres sur six
     // intertitres freres, et neuf cent quatre-vingt-trois signes de methode
     // dans une boite de reserve si haute qu elle se repliait.
     const compte = (h, n) => h.split(n).length - 1;
     return !app.includes('p-3 bg-slate-100 rounded-sm border')
         && compte(app, 'color: "text-') === 0
         && app.includes('flex items-center text-base font-serif font-bold text-slate-900 mb-5');
   }],

  ['le bouton d’export a une taille, pas deux',
   () => {
     // Quatorze boutons, tous le meme geste. Neuf vivaient dans une
     // « .barre-section » et rendaient 15 px ; les cinq autres, poses a cote
     // d un titre, rendaient 13. La regle porte desormais sur ce qu EST le
     // bouton, pas sur l endroit ou il se tient.
     return css.includes(':is(main, .reader) :is(.barre-section-csv, .barre-section-pdf) {');
   }],

  ['aucune icône ne se laisse écraser par le texte à côté',
   () => {
     // Une icone lucide est carree. Quinze ne l etaient plus : enfants de flex
     // sans « shrink-0 », elles etaient comprimees par le titre a cote — 18,8 x 20
     // pour un axe de la matrice, 15,1 x 16 pour les douze ampoules.
     return app.includes('w-5 h-5 me-2 shrink-0')
         && !app.includes('<Lightbulb className="w-3 h-3" />');
   }],

  ['chaque titre de section porte la couleur de sa section',
   () => {
     // La teinte de section vivait dans le bandeau, les graphiques, les termes
     // et les apartes -- de 4,4 pour cent des elements sur Mobilites a 17,7 sur
     // Verification. Elle ne marquait pas le titre de section, qui est pourtant
     // l element le plus repete de chaque page.
     //
     // Le selecteur vise le ROLE. Premier jet fautif : il citait la liste de
     // classes canonique, et le filet ne tombait que sur onze titres sur
     // vingt-neuf. Quinze orthographes de h2 coexistent dans la source, mais
     // la couche les rend toutes a vingt-six pixels : le role est deja uniforme
     // a l ecran.
     return css.includes(':is(main, .reader) h2.font-serif:not(.text-center):not(.uppercase)::before')
         && css.includes('.fiche-tete h2::before { display: none; }')
         && css.includes('background: var(--accent-light);');
   }],

  ['la marque de l’onglet a quitté l’émeraude comme le reste du site',
   () => {
     // La charte est sortie de l emeraude parce qu elle evoquait l Union
     // africaine. Le site l avait quittee partout SAUF dans le favicon --
     // c est-a-dire a l endroit ou la marque se voit le plus souvent et le
     // plus longtemps. Et la barre d onglets n a pas de fond fixe : la marque
     // prend, sur fond sombre, les memes crans clairs que dans l en-tete.
     const ico = lire('public/favicon.svg');
     return !ico.includes('#11633D') && !ico.includes('#015633')
         && ico.includes('#3F4654') && ico.includes('prefers-color-scheme: dark')
         && ico.includes('class="anneau"');
   }],

  ['le petit corps n’a qu’une interligne',
   () => {
     // Mesure sur les sept sections : le texte de treize pixels rendait TROIS
     // interlignes -- 18,85 la ou la regle du site gagnait, 21,06 la ou la
     // classe de Tailwind l emportait, 19,50 la ou la valeur venait d un
     // parent. Les memes classes donnaient deux resultats selon l endroit.
     //
     // La cause : le rapport de Tailwind porte sur la taille DECLAREE (douze
     // pixels) quand la couche de lisibilite remonte la taille RENDUE a treize.
     // Le 1,625 voulu arrivait donc a 1,50 rapporte au corps reel.
     //
     // Les huit regles de la famille « plancher de petit corps » tiennent donc
     // 1,5. Les quatorze autres 1,45 du fichier appartiennent a des composants
     // precis — pastilles, puces, intitules serres — et gardent la leur.
     const compte = (h, n) => h.split(n).length - 1;
     return css.includes('.scene-flux-source) { line-height: 1.5; }')
         && compte(css, 'font-size: calc(13px * var(--corps)); line-height: 1.45') === 0
         && compte(css, 'line-height: 1.45') <= 14;
   }],

  ['les tuiles bordées prennent le rayon du site',
   () => {
     // Mesure sur les sept sections : soixante-cinq boites bordees sur les
     // quatre cotes portent le rayon de dix pixels, et quatre ne le portaient
     // pas -- une famille de tuiles a chiffre, la meme forme repetee. La
     // soixante-sixieme reste a angle vif, et c est assume : le cadre du
     // groupe de pastilles pose son rayon nul en !important.
     const compte = (h, n) => h.split(n).length - 1;
     return compte(app, 'className="border border-slate-200 p-4 lift"') === 0
         && compte(app, 'className="border border-slate-200 rounded p-4 lift"') === 4;
   }],

  ['les sept sections ouvrent et se ferment de la meme facon',
   () => {
     // Deux oublis releves par l audit d organisation.
     //
     // L Atlas etait la seule section sans filet d ouverture -- ce trait qui se
     // trace a l arrivee et porte la teinte de la section. Son ouverture est
     // sur mesure (la scene des flux) et faisait tout le reste : la planche du
     // continent, l oeil-de-boeuf, le titre, la phrase. Il ne manquait que le
     // filet, c est-a-dire le seul endroit ou sa couleur ne paraissait pas.
     //
     // Et « A propos » etait la seule section sans barre : la page qui dit d ou
     // vient la plateforme ne pouvait pas s imprimer, quand ses trois volets
     // voisins le pouvaient.
     const compte = (h, n) => h.split(n).length - 1;
     const scene = app.indexOf('<section className="scene-flux">');
     if (scene < 0) return false;
     return app.slice(scene, scene + 700).includes('trait-trace--ouverture')
         && compte(app, '<BarreSection lang={lang} />') >= 5;
   }],

  ['la bibliographie ne promet un lien que la ou il en existe un',
   () => {
     // Le papier Go Green etait la derniere entree jamais confrontee a sa
     // source : sa notice avait ete ecrite de memoire. Le document dit ce
     // qu'il etablit -- un ecart entre les resultats du Maroc sur les
     // indicateurs climatiques et la place que ses cadres de gouvernance
     // accordent a la mobilite induite -- et la notice le porte, dans la mesure
     // de sa section : six lignes rendues, pour une mediane de quatre.
     //
     // Il reste sans lien, comme quatre autres entrees sur soixante-dix : deux
     // travaux de l auteur et trois ouvrages sans edition en ligne. La fiche
     // le disait deja (ni curseur ni chevron, et « Annee 2024 » au pied des
     // essentielles au lieu de « Consulter ») ; le panneau de lecture, lui,
     // promettait « son lien d'origine » pour chacune des soixante-dix.
     const biblio = lire('src/data/library.js');
     const sansLien = (biblio.match(/url: null/g) || []).length;
     const avecLien = (biblio.match(/url: ['\"]/g) || []).length;
     return biblio.includes('Charting New COURSES')
         && biblio.includes('la place que ses cadres de gouvernance accordent')
         && biblio.includes('against the place its governance frameworks give to')
         && sansLien === 5 && avecLien === 65
         && !app.includes('son type et son lien d’origine.')
         && app.includes('lorsqu’elle est accessible en ligne, son lien d’origine.')
         && !app.includes('its type and its original link.')
         && app.includes('where it is available online, its original link.');
   }],

  ['le francais du site porte ses accents',
   () => {
     // Trois passages ecrivaient le francais sans ses accents, parce que le
     // texte etait passe par un script et que le shell les avait manges en
     // chemin. Deux notices de la bibliotheque -- « Quatrieme edition […]
     // envois de fonds par sous-region » et « les populations deplacees et
     // apatrides, par pays d asile et par annee » -- et la phrase qui dit ce
     // que fait une fiche de Verification, « confronte un enonce a ses
     // sources ». Toutes trois se lisaient ainsi sur la page, dans la langue
     // premiere du site.
     //
     // Le repere est serre : un mot francais dont la forme correcte porte un
     // accent, ou une elision reduite a une espace.
     const biblio = lire('src/data/library.js');
     // Le controle ne porte que sur le francais : « edition » est un mot
     // anglais legitime dans la moitie anglaise de chaque notice.
     const fr = [...biblio.matchAll(/fr:\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]).join('\n');
     const fautes = /\b(Quatrieme|edition|Serie|sous-region|Revise|deplacees|deplaces|refugies|Integree|millesimes|annee|enonce|etablissent)\b/;
     const elision = / d (asile|origine|un|une) /;
     return !fautes.test(fr) && !elision.test(fr)
         && biblio.includes('Quatrième édition') && biblio.includes('par sous-région')
         && biblio.includes('populations déplacées') && biblio.includes('pays d’asile et par année')
         && app.includes('confronte un énoncé à ses sources, expose ce qu’elles établissent');
   }],
];

console.log('CHAQUE DEMANDE, VÉRIFIÉE SUR LE CODE');
console.log('='.repeat(74));
let tenues = 0;
const perdues = [];
for (const [libelle, test] of DEMANDES) {
  let ok = false;
  try { ok = !!test(); } catch (e) { ok = false; }
  if (ok) tenues += 1; else perdues.push(libelle);
  console.log(`  ${ok ? '·' : '✗'}  ${libelle}`);
}
console.log(`\n${'='.repeat(74)}`);
console.log(`${tenues} sur ${DEMANDES.length} tenues.`);
if (perdues.length) {
  console.log(`\nNON TENUES :\n  ${perdues.join('\n  ')}`);
  process.exitCode = 1;
}
