

import DataTableViewport from './DataTableViewport.jsx';
import {rememberReadingPosition,readerNavigationTarget,followReadingLink} from './navigationHistory.js';





import {PAIRED_LAYERS,pairedValue,pairByKey,pairedCountryFields,USD_SOURCE,POP_SOURCE,IMS_SOURCE} from './data/pairedIndicators.js';
import {remittanceAt,REMITTANCE_SOURCE} from './data/remittances.js';
import {PLAIN_TERMS} from './data/plainTerms.js';
import {glossaryMatches} from './data/glossaryMatching.js';
import {exportSources,nationalProvenance} from './data/exportMetadata.js';
import {editorialAnchors} from './data/editorialAnchors.js';
import {NextReading} from './ReadingJourney.jsx';

import {claimPath,readCorridor,resourceAnchor} from './data/deepLinks.js';
import {corridorCaveat,corridorReferences} from './data/knowledgeLimits.js';
import {PageExports,PageExport} from './PageExports.jsx';


import {HomeNote} from './HomeOpening.jsx';

import AudienceAnalytics from './AudienceAnalytics.jsx';
import {recordDownload,markGeneratedDownload,csvScope} from './analyticsEvents.js';
import {applyPageMetadata} from './pageMetadata.js';
import {searchMetadata} from './data/searchTopics.js';

import {readChoice,writeChoice} from './data/readingControls.js';
import "./corridor-reading.css";

import {censusQuestionDepth, base2010, strict2010} from './data/measurement.js';
import {opinionLayers} from './EvidencePanels.jsx';
import {surveyCSV,voicesURL} from './data/africanEvidence.js';

import {recNames,recFullNames} from './data/communities.js';
import { countryRecAffiliations } from './data/recMembers.js';

import { treatyLists } from './data/treatyLists.js';

function treatyStatus(key, iso2) {
  const entry = treatyLists[key].records[iso2];
  return entry === 'signed' ? 'signed_only' : entry ? 'deposited' : 'not_listed';
}

function treatyLabel(key, iso2, lang) {
  const status = treatyStatus(key, iso2);
  if (status === 'signed_only') return tr({fr:'Signature seule',en:'Signed only'},lang);
  if (status === 'not_listed') return tr({fr:'Aucun acte indiqué',en:'No action listed'},lang);
  return tr({fr:'Dépôt',en:'Deposit'},lang)+' · '+treatyLists[key].records[iso2];
}

import React, { useState, useMemo, useEffect, useLayoutEffect, useRef, useCallback, useId } from 'react';
import {sectionIntro} from './editorial.js';

import {Globe,ShieldAlert,TrendingUp,ArrowRight,Scale,Leaf,Search,HeartPulse,X,BarChart3,GitMerge,Download,Map as MapIcon,Info,BookOpen,Landmark,ExternalLink,Check,Mail,Compass,Type} from 'lucide-react';
import CorpusView,{useCorpusRecord,CorridorLoading} from './LazyCorpus.jsx';
import {corpusManifest} from './data/corpusManifest.js';
import {cachedSearchCorpus,loadSearchCorpus} from './data/lazyCorpus.js';
import { ACTIVES, LANGUE_DEFAUT, tagDe } from './i18n/langues';
import { LanguagePicker, ReadingIndex, SectionNav } from './HubNavigation';
import './hub.css';
import './system.css';
import './flow.css';
import './national-sources.css';
import {useNationalProfile,loadNationalRecord} from './useNationalProfile.js';
// Preserve immediate, citation-backed country headlines. The registry,
// thematic detail, comparison and long source tables are route-level chunks.
const deferredNational=(name,rows=false)=>{
 const View=React.lazy(()=>import('./NationalSources.jsx').then(m=>({default:m[name]})));
 return function DeferredNational(props){return <React.Suspense fallback={rows?null:<p role="status" className="note-source">{props.lang==='en'?'Loading national sources…':'Chargement des sources nationales…'}</p>}><View {...props}/></React.Suspense>};
};
const NationalSourceRegistry=deferredNational('NationalSourceRegistry'),NationalProfileSources=deferredNational('NationalProfileSources'),NationalThemeEvidence=deferredNational('NationalThemeEvidence',true),NationalComparisonExplorer=deferredNational('NationalComparisonExplorer');
import { nationalMapIndex } from './data/nationalMapIndex.js';
import {nationalCoverage,nationalCoverageLabels} from './data/nationalCoverage.js';



import {nationalValue,readBi} from './data/nationalFormat.js';
import './harmony.css'; // shared final visual grammar
import './editorial-design.css';
import './controls.css';
import './carousel-deck.css';
import './wayfinding.css';
import './data-discovery.css';
import './mobility-structure.css';
import './identity.css';
import './separator-refinement.css';
import './reading-pending.css';
import './historical-reading.css';
import './final-harmony-review.css';
import './home-editorial-spread.css';
import './reading-grid.css';
import PagePending from './PagePending.jsx';
import SectionSeal from './SectionSeal.jsx';

import {PROJECT_CONTACT_EMAIL} from './data/projectIdentity.js';
import Sources from './Sources.jsx';
import { tr, faireL, appliquerLangue, catalogue } from './i18n/tr';
import {africaCountryPaths,AFRICA_VIEWBOX,AFRICA_POINTS,AFRICA_CADRES_PLANCHES} from './africaMapPaths';
import {censusByCountry,censusRoundMeta} from './censusData';
import { UNHCR_SOURCE } from './unhcrData';

import { countryData } from './data/countries';
import { visa2026, visaSource } from './data/visa2026.js';
import {scopeCountries,regionSummary,regionLabels} from './data/atlasScope.js';
import {SOURCE_MONDE,REGIONS_DESA} from './data/mondeData';

// ============================================================================
// 1. FONCTIONS ET COMPOSANTS UTILITAIRES
// ============================================================================

// Construit un CSV RFC-4180 à partir d’un tableau d’objets (échappe guillemets et séparateurs).

// ============================================================================
// 1. FONCTIONS ET COMPOSANTS UTILITAIRES
// ============================================================================

// Construit un CSV RFC-4180 à partir d’un tableau d’objets (échappe guillemets et séparateurs).
const toCSV = (rows) => {
  if (!rows.length) return '';
  const cols = Object.keys(rows[0]);
  const cell = (v) => {
    const s = v === null || v === undefined ? '' : String(v).replace(/\s+/g, ' ').trim();
    return /[",;\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [cols.join(','), ...rows.map(r => cols.map(c => cell(r[c])).join(','))].join('\n') + '\n';
};

// Bouton d’export réutilisable : garantit que tout jeu de données affiché est téléchargeable.
const CsvButton = ({ onClick, label, className = '', atEnd=false }) => {
  const button=(
  <button
    onClick={onClick}
    className={`barre-section-csv inline-flex items-center gap-2 px-4 py-2 rounded-sm font-bold text-xs shrink-0 print:hidden ${className}`}
  >
    <Download className="w-3.5 h-3.5" /> <span>{label}</span>
  </button>);
  return atEnd?<PageExport>{button}</PageExport>:button;
};

const downloadCSV = (filename, csvBody) => {
  const blob = new Blob([String.fromCharCode(0xFEFF) + csvBody], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  markGeneratedDownload(link);
  document.body.appendChild(link);
  try{link.click();recordDownload({format:"csv",scope:csvScope(filename)});}finally{link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}
};
const exportRows=(name,rows)=>downloadCSV(name,toCSV(rows));

// Separateur decimal localise : la virgule en francais, le point en anglais.
// Les valeurs brutes sont des nombres JS, elles arrivent donc avec un point.


// --- Nombres -----------------------------------------------------------------
// Un grand nombre ne se lit pas chiffre a chiffre : il se lit par tranches de
// trois. Le separateur de groupe est donc traite ici comme une respiration
// typographique et non comme un caractere parmi d’autres — il garde sa valeur
// textuelle (copier-coller, lecteurs d’ecran) mais recoit une marge propre.
const localeOf = (lang) => tagDe(lang);

const toNumber = (val) => {
  if (typeof val === 'number') return Number.isFinite(val) ? val : null;
  if (val === undefined || val === null || val === '') return null;
  const s = String(val).replace(/[\s  ]/g, '').replace(',', '.');
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
};

// Intl produit une espace fine insecable (U+202F) comme separateur de groupe en
// francais. Verifie dans le navigateur : Chrome n’applique PAS word-spacing a ce
// caractere, alors qu’il l’applique a l’espace insecable ordinaire (U+00A0). On
// normalise donc vers U+00A0, ce qui rend la tranche de trois elargissable en CSS
// pour tous les nombres du site, y compris ceux rendus sous forme de chaine.
const GROUP_SEP = /[  ]/g;

const formatNumber = (val, lang = 'fr') => {
  if (val === undefined || val === null || val === '') return '—';
  const strVal = String(val);
  if (strVal.includes('M') || strVal.includes('k')) return strVal;   // deja abrege
  const n = toNumber(strVal);
  if (n === null) return val;
  return new Intl.NumberFormat(localeOf(lang)).format(n).replace(GROUP_SEP, ' ');
};

// LE POUR-CENT, AVEC L ESPACE QUE SA LANGUE DEMANDE.
// Le francais pose une fine insecable devant le signe, l anglais le colle. Le
// gabarit qui concatenait `formatNumber(v, lang)` et « % » ecrivait donc
// « 1,8% » en francais : juste sur le nombre, faux sur le signe. Le defaut
// n apparaissait dans aucune chaine du code — le nombre et le signe y sont
// deux noeuds separes — et ne s est vu qu a l ecran, dans le panneau de
// l Atlas et dans les parts regionales de Donnees. Une fonction, et il ne
// peut plus se reformer.
const pourCent = (val, lang = 'fr') =>
  val == null || val === '' ? '—' : `${formatNumber(val, lang)}${lang === 'en' ? '' : ' '}%`;

// Version JSX : identique, mais chaque separateur de groupe devient un element
// qu’on peut espacer. C’est ce qui rend la coupure million / millier evidente.
const Num = ({ value, lang = 'fr', unit = null, className = '', ...rest }) => {
  const n = toNumber(value);
  if (n === null) return <span className={className} {...rest}>{value}</span>;
  const parts = new Intl.NumberFormat(localeOf(lang)).formatToParts(n);
  return (
    <span className={`num ${className}`.trim()} {...rest}>
      {parts.map((p, i) =>
        p.type === 'group'
          ? <span key={i} className="num-sep">{p.value.replace(GROUP_SEP, ' ')}</span>
          : <span key={i}>{p.value}</span>
      )}
      {unit ? <span className="num-unit">{unit}</span> : null}
    </span>
  );
};

// ---------------------------------------------------------------------------
// Lisibilite : deux dispositifs, un seul principe
// ---------------------------------------------------------------------------
// Des lecteurs non specialistes ont bute sur la plateforme. Le diagnostic n’est
// pas que le contenu soit trop savant — c’est qu’il n’existait qu’un seul
// niveau de lecture, celui de l’auteur. On en ajoute un second, en dessous,
// sans rien retirer au premier :
//   1. <Terme> : le mot technique s’explique sur place, en une phrase.
//   2. <EnClair> : le bloc dit d’abord ce qu’il montre, avant de le demontrer.
// Regle d’ecriture pour ces deux couches : une phrase, pas de sigle non
// developpe, pas de subordonnee. Si on ne peut pas le dire simplement, c’est
// qu’on ne sait pas encore ce qu’on veut dire.

// Ou reconnaitre chaque notion dans un texte courant. Les definitions
// existaient depuis un moment, mais le lecteur ne les rencontrait qu’a deux
// endroits du site : elles ne servaient a personne. Ces motifs permettent de
// les proposer partout ou le mot apparait, sans avoir a baliser la prose a la
// main — et sans jamais la modifier.
// Prose : le texte est rendu tel quel, a ceci pres que la PREMIERE occurrence
// de chaque notion devient consultable. Une seule par bloc — un paragraphe
// constelle de mots soulignes se lit plus mal, pas mieux.
// Marque dans un bloc de texte les notions du glossaire — deux au plus.
// Au-dela, le texte se constelle de mots soulignes et l’oeil ne sait plus ou
// se poser : l’aide devient une gene.
const marquerLesNotions = (texte, lang) => {
  const morceaux=[];
  let dernier=0;
  for(const match of glossaryMatches(texte,lang)){
    const {key:k,index,text}=match;
    if(!PLAIN_TERMS[k])continue;
    if(index>dernier)morceaux.push(texte.slice(dernier,index));
    morceaux.push(<Terme key={k+index} k={k} lang={lang}>{text}</Terme>);
    dernier=index+text.length;
  }
  return morceaux.length?[...morceaux,texte.slice(dernier)]:texte;
};

// Une chaine qui porte une ligne vide se lit en alineas. Une idee par
// paragraphe : au-dela de soixante mots d’un trait, un paragraphe de prose se
// relit avant d’etre compris. Le texte reste une seule entree de traduction.
// `nu` : le texte sans ses boutons de definition. Indispensable partout ou
// la prose vit DANS un element cliquable — une carte, une bascule — puisque
// HTML interdit un bouton dans un bouton et que le navigateur y casse
// silencieusement l imbrication, avec le gestionnaire de clic.
const Prose = ({ children, lang = 'fr', className, nu = false, ...reste }) => {
  const texte = typeof children === 'string' ? children : null;
  if (!texte) return <p className={className} {...reste}>{children}</p>;

  const blocs = texte.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  if (blocs.length < 2) {
    return <p className={className} {...reste}>{nu ? texte : marquerLesNotions(texte, lang)}</p>;
  }
  return (
    <div className={'suite-alineas ' + (className || '')} {...reste}>
      {blocs.map((b, n) => <p key={n}>{nu ? b : marquerLesNotions(b, lang)}</p>)}
    </div>
  );
};

// Le mot technique s’explique la ou il est lu. Le panneau est en position fixe :
// cale sur la position reelle du bouton, il ne peut etre ni rogne par un parent
// a overflow cache, ni provoquer de debordement horizontal.
const Terme = ({ k, lang = 'fr', children }) => {
  const [open, setOpen] = useState(false);
  const [box, setBox] = useState(null);
  const ref = useRef(null);
  const entry = PLAIN_TERMS[k];
  const popRef = useRef(null);
  const popId = useId();

  // Placement en deux temps. Le premier pose le panneau sous le terme ; le
  // second, une fois qu’il est monte, le mesure reellement et le recale pour
  // qu’il tienne dans l’ecran. Deviner sa hauteur a l’avance ne marche pas :
  // elle depend de la longueur de la definition et de la largeur disponible.
  const place = () => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const w = Math.min(300, window.innerWidth - 24);
    const left = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - 12));
    const h = popRef.current?.getBoundingClientRect().height || 0;
    const margin = 12;
    let top = r.bottom + 8;
    if (h && top + h > window.innerHeight - margin) top = r.top - 8 - h;   // on bascule au-dessus
    // Puis on borne, sans condition : le terme peut se trouver hors de l’ecran
    // (ancre dans un conteneur qui a defile), et le panneau doit rester lisible.
    if (h) top = Math.max(margin, Math.min(top, window.innerHeight - h - margin));
    setBox({ left, w, top });
  };

  // useLayoutEffect : on recale avant peinture, sinon le panneau saute a l’ecran.
  useLayoutEffect(() => { if (open && popRef.current) place(); }, [open, box?.w]);

  useEffect(() => {
    if (!open) return;
    place();
    const close = (e) => {
      if (!ref.current?.contains(e.target) && !popRef.current?.contains(e.target)) setOpen(false);
    };
    const esc = (e) => { if (e.key === 'Escape' && (ref.current?.contains(document.activeElement)||popRef.current?.contains(document.activeElement))) { setOpen(false); ref.current?.focus(); } };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    window.addEventListener('scroll', place, true);
    window.addEventListener('resize', place);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', esc);
      window.removeEventListener('scroll', place, true);
      window.removeEventListener('resize', place);
    };
  }, [open]);

  if (!entry) return <>{children}</>;
  const label = tr(entry.label, lang) || entry.label.fr;
  return (
    <span className="terme-wrap" onBlur={e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))setOpen(false);}}>
      <button
        ref={ref}
        type="button"
        className="terme"
        aria-expanded={open}
        aria-controls={open && box ? popId : undefined}
        aria-label={`${typeof children === 'string' ? children : label} — ${tr({ fr: 'voir la définition simple', en: 'show the plain definition' }, lang)}`}
        onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}
      >
        {children || label}
      </button>
      {open && box && (
        <span
          ref={popRef}
          id={popId}
          role="group"
          aria-label={tr({fr:"Définition de ",en:"Definition of "},lang)+label}
          className="terme-pop"
          style={{ left: box.left, width: box.w, top: box.top }}
        >
          <span className="terme-pop-lbl">{tr({ fr: 'Définition', en: 'Definition' }, lang)}</span>
          <span className="terme-pop-txt">{tr(entry, lang) || entry.fr}</span>
          {/* Une notion empruntee a un auteur se cite la ou elle est expliquee,
              pas seulement dans la bibliographie. */}
          {entry.source && (
            <a className="terme-pop-src" href={entry.source.url} target="_blank" rel="noopener noreferrer">
              {entry.source.label}
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          )}
        </span>
      )}
    </span>
  );
};

// ---------------------------------------------------------------------------
// Preferences de lecture
// ---------------------------------------------------------------------------
// « Rendre le site accessible a tout type de cerveau » ne se traite pas en
// devinant : ce qui aide un lecteur en gene un autre — le fer a gauche soulage
// la dyslexie mais l’auteur tient a la justification, l’interligne ample aide
// certains et disperse d’autres. On rend donc la main au lecteur, et on retient
// son choix. Chaque reglage n’est qu’un attribut sur <html> : le CSS fait le
// reste, aucun composant du site n’a besoin de les connaitre.

const LECTURE_REGLAGES = [
  // Le tirage. Trois états et non deux : « Système » ne pose AUCUN attribut, et
  // laisse `prefers-color-scheme` trancher — c'est le défaut, et c'est ce que la
  // plupart des lecteurs auront. Les deux autres posent `data-theme` sur la
  // racine, ce qui l'emporte sur le réglage du système dans les deux sens.
  //
  // Il vit ici, avec l'alignement et l'espacement, parce que c'est la même
  // question : comment vous lisez le mieux. Une bascule séparée dans la barre
  // aurait fait deux endroits pour un seul sujet.
  { cle: 'theme', defaut: 'jour',
    titre: { fr: 'Tirage', en: 'Edition' },
    aide: { fr: "Le jour sur papier, la nuit sur encre.",
            en: 'Day on paper, night on ink.' },
    options: [
      { val: 'jour', lib: { fr: 'Jour', en: 'Day' } },
      { val: 'nuit', lib: { fr: 'Nuit', en: 'Night' } },
    ] },
  { cle: 'align', defaut: 'justifie',
    titre: { fr: 'Alignement du texte', en: 'Text alignment' },
    aide: { fr: "Le fer à gauche supprime les blancs irréguliers entre les mots.",
            en: 'Ragged-right removes the uneven gaps between words.' },
    options: [
      { val: 'justifie', lib: { fr: 'Justifié', en: 'Justified' } },
      { val: 'fil',      lib: { fr: 'Au fil du texte', en: 'Ragged right' } },
    ] },
  { cle: 'air', defaut: 'normal',
    titre: { fr: 'Espacement', en: 'Spacing' },
    aide: { fr: "Plus d’air entre les lignes et les lettres.",
            en: 'More air between lines and letters.' },
    options: [
      { val: 'normal', lib: { fr: 'Normal', en: 'Normal' } },
      { val: 'ample',  lib: { fr: 'Aéré', en: 'Airy' } },
    ] },
  { cle: 'corps', defaut: 'normal',
    titre: { fr: 'Taille du texte', en: 'Text size' },
    aide: { fr: "Agrandit tout le texte de la page.", en: 'Enlarges all text on the page.' },
    options: [
      { val: 'normal', lib: { fr: 'Normale', en: 'Normal' } },
      { val: 'grand',  lib: { fr: 'Grande', en: 'Large' } },
    ] },
  { cle: 'mesure', defaut: 'normale',
    titre: { fr: 'Largeur des lignes', en: 'Line width' },
    aide: { fr: "Des lignes plus courtes demandent moins d’allers-retours à l’œil.",
            en: 'Shorter lines mean fewer eye movements per line.' },
    options: [
      { val: 'normale', lib: { fr: 'Normale', en: 'Normal' } },
      { val: 'courte',  lib: { fr: 'Étroite', en: 'Narrow' } },
    ] },
];

const PrefsLecture = ({ lang }) => {
  const L = faireL(lang);
  const [ouvert, setOuvert] = useState(false);
  const [vals, setVals] = useState(() => {
    const base = Object.fromEntries(LECTURE_REGLAGES.map(r => [r.cle, r.defaut]));
    try {
      const brut=localStorage.getItem('lecture');
      if(!brut)return base;
      const saved=JSON.parse(brut);
      if(!saved||typeof saved!=='object')return base;
      const values=Object.fromEntries(LECTURE_REGLAGES.map(r=>[r.cle,r.options.some(o=>o.val===saved[r.cle])?saved[r.cle]:r.defaut]));
      // The site's former default was ragged right. Adopt the new justified
      // editorial default once, while retaining every other reading setting.
      // After this one migration, explicit choices are always respected.
      if(saved.version!==2&&saved.align==='fil')values.align='justifie';
      return values;
    } catch { return base; }
  });
  const ref = useRef(null);
  const dialogRef = useRef(null);
  const titleId = useId();
  const dismiss = () => {dialogRef.current?.close();setOuvert(false);};

  useEffect(() => {
    LECTURE_REGLAGES.forEach(r => {
      // Le tirage ne porte pas le préfixe des autres : la feuille l'attend en
      // `data-theme` sur la racine. Le jour étant l'état par défaut, il n'a rien à
      // poser — seule la nuit s'écrit.
      if (r.cle === 'theme') {
        if (vals.theme === 'nuit') document.documentElement.setAttribute('data-theme', 'nuit');
        else document.documentElement.removeAttribute('data-theme');
        return;
      }
      document.documentElement.setAttribute(`data-lecture-${r.cle}`, vals[r.cle]);
    });
    try { localStorage.setItem('lecture', JSON.stringify({...vals,version:2})); } catch { /* mode prive */ }
  }, [vals]);

  useLayoutEffect(() => {
    if (!ouvert || !dialogRef.current) return;
    const d=dialogRef.current;
    if(!d.open)d.showModal();
    return ()=>{if(d.open)d.close();};
  }, [ouvert]);

  const modifies = LECTURE_REGLAGES.filter(r => vals[r.cle] !== r.defaut).length;

  return (
    <div className="prefs" ref={ref}>
      <button type="button" className="prefs-btn" aria-expanded={ouvert} aria-haspopup="dialog"
              aria-label={L('Préférences de lecture', 'Reading preferences')} title={L('Préférences de lecture','Reading preferences')}
              onClick={() => setOuvert(o => !o)}>
        <Type className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{L('Lecture', 'Reading')}</span>
        {modifies > 0 && <span className="prefs-pastille" aria-hidden="true">{modifies}</span>}
      </button>

      {ouvert && (
        <dialog ref={dialogRef} className="prefs-panneau" aria-labelledby={titleId}
          onCancel={e=>{e.preventDefault();dismiss()}} onClick={e=>{if(e.target===e.currentTarget)dismiss()}}>
          <header className="prefs-head">
            <h2 id={titleId}>{L('Préférences de lecture','Reading preferences')}</h2>
            <button type="button" className="prefs-close" aria-label={L('Fermer','Close')} onClick={dismiss}><X size={20} aria-hidden="true"/></button>
          </header>
          <div className="prefs-body">
          <Prose className="prefs-intro" lang={lang}>{L("Réglez la page comme vous la lisez le mieux. Le choix est retenu.",
               'Set the page the way you read best. Your choice is remembered.')}</Prose>
          {LECTURE_REGLAGES.map(r => (
            <fieldset key={r.cle} className="prefs-champ">
              <legend className="prefs-titre">{tr(r.titre, lang)}</legend>
              <div className="prefs-choix">
                {r.options.map(o => (
                  <button key={o.val} type="button"
                          aria-pressed={vals[r.cle] === o.val}
                          onClick={() => setVals(v => ({ ...v, [r.cle]: o.val }))}>
                    {tr(o.lib, lang)}
                  </button>
                ))}
              </div>
              <Prose className="prefs-aide" lang={lang}>{tr(r.aide, lang)}</Prose>
            </fieldset>
          ))}
          <button type="button" className="prefs-reset"
                  onClick={() => setVals(Object.fromEntries(LECTURE_REGLAGES.map(r => [r.cle, r.defaut])))}>
            {L('Tout remettre par défaut', 'Reset everything')}
          </button>
          </div>
        </dialog>
      )}
    </div>
  );
};

// Le bloc annonce ce qu’il montre avant de le demontrer. Une phrase, lisible
// seule : qui s’arrete la doit avoir compris l’essentiel.


// Respecte le réglage système « réduire les animations ».
const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------------------
// L’assise du hub, comptée et non annoncee.
//
// Le bandeau d’entree disait ce que fait la carte — « choisissez une question »
// — et laissait le visiteur ignorer qu’il est sur un centre de ressources. Or ce
// qui etablit une reference, ce n’est pas l’adjectif mais l’inventaire.
//
// Ces quatre nombres sont donc derives des donnees elles-memes. Ecrits en dur,
// ils auraient derive au premier ajout et le bandeau aurait fini par mentir sur
// le corpus qu’il annonce — l’exact contraire de ce qu’il cherche a etablir.
const ASSISE = {
  etats: Object.values(countryData).flat().length,
  references: corpusManifest.library,
  notions: corpusManifest.glossary,
  enonces: corpusManifest.evidence,
};

// Un nombre qui se pose au lieu d’apparaitre. La duree est courte et la course
// ralentit a la fin : on doit lire le chiffre, pas regarder l’animation. Le
// reglage systeme « reduire les animations » la supprime entierement — et le
// nombre final est ecrit des le premier rendu, jamais un zero.


// Révèle un bloc à l’entrée dans le champ de vision (effet éditorial, pas de dépendance externe).
// ---------------------------------------------------------------------------
// L'ANCRE DE CITATION.
//
// Le site est bâti pour être cité — la mention (Ben Mokhtar, 2026), le pied de
// citation des exports, les CSV documentés — et pourtant AUCUN titre ne portait
// d'identifiant : on pouvait envoyer le lien d'une section, jamais celui d'une
// analyse précise. Pour un hub scientifique, c'est la fonction qui manque le plus.
//
// Deux décisions de méthode.
//
// L'IDENTIFIANT VIENT DU TITRE, pas d'un compteur. Un « #analyse-3 » se décale dès
// qu'on insère un bloc avant lui, et tous les liens envoyés pointent alors ailleurs.
// Un identifiant tiré du texte survit à la réorganisation ; il ne casse que si l'on
// réécrit le titre, ce qui est justement le moment où il DOIT casser.
//
// LA POSE SE FAIT APRÈS LE RENDU, et se répare toute seule. Ajouter un composant à
// chacun des titres du fichier serait cent points d'appel à tenir à jour ; un
// observateur les couvre tous, y compris ceux qui apparaîtront demain. React
// pouvant reconstruire un titre à tout moment, l'observateur repose ce qu'il
// enlève.
const ardoise = (t) => t
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[’‘']/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 64);

const useAncresDeCitation = (lang, tab) => {
  useEffect(() => {
    const main = document.getElementById('contenu');
    if (!main) return;

    const poser = () => {
      const reserved=new Set([...main.querySelectorAll('[id]')].map(e=>e.id));
      for (const t of [...main.querySelectorAll('h2, h3'),...main.querySelectorAll('summary[data-chapter]')]) {
        // Le compte d entrees colle au titre dans le texte : « Typologie des
        // mobilites » + « 14 ». Le prendre dans l identifiant liait l ancre au
        // nombre de termes, et ajouter une entree cassait tout lien deja
        // partage. Ce qui porte `data-hors-ancre` est un ornement du titre, pas
        // son nom.
        // Deux sortes d ornements. Le compte d entrees, qui colle au titre
        // dans le texte — « Typologie des mobilites » + « 14 » — et lie
        // l ancre au nombre de termes : ajouter une entree cassait tout lien
        // deja partage. Et les COMMANDES posees dans la rangee du titre :
        // mesure faite, « Essentiels — pour commencer » portait
        // `essentiels-pour-commencer-bibliographie-csv`, le libelle du bouton
        // d export. On ancre sur ce qu on lit, jamais sur ce qu on clique.
        const orn = t.querySelectorAll('[data-hors-ancre], button, a[role="button"]');
        let texte;
        if (orn.length) {
          const copie = t.cloneNode(true);
          copie.querySelectorAll('[data-hors-ancre], button, a[role="button"]').forEach((e) => e.remove());
          texte = (copie.textContent || '').trim();
        } else {
          texte = (t.textContent || '').trim();
        }
        if (texte.length < 3) continue;
        const base=ardoise(texte)||'analyse';
        const previous=t.dataset.amhGeneratedAnchor;
        // React reuses the heading element when language or the displayed
        // metric changes. Only update IDs generated here, never explicit IDs.
        if(!t.id||(previous===t.id&&t.dataset.amhAnchorLabel!==base)){
          const old=t.id;
          if(old)reserved.delete(old);
          let n=1,id=base;
          while(reserved.has(id))id=base+'-'+(++n);
          t.id=id;t.dataset.amhGeneratedAnchor=id;t.dataset.amhAnchorLabel=base;reserved.add(id);
          if(old&&decodeRoute(location.hash.slice(1))===old&&old!==id){
            history.replaceState(history.state,'',location.pathname+location.search+'#'+id);
          }
        }
        // Le signe visible a été retiré à la demande : le titre porte son
        // identifiant, rien de plus. L'ancrage profond continue de fonctionner —
        // c'est l'identifiant qui le porte, pas le bouton.
      }
    };

    poser();
    let frame=0;
    const obs = new MutationObserver(records=>{
      if(!records.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.matches?.('h2,h3,summary[data-chapter]')||n.querySelector?.('h2,h3,summary[data-chapter]'))||r.target.closest?.('h2,h3,summary[data-chapter]')))return;
      if(!frame)frame=requestAnimationFrame(()=>{frame=0;poser()});
    });
    obs.observe(main, { childList: true, subtree: true });
    return () => {obs.disconnect();cancelAnimationFrame(frame)};
  }, [lang, tab]);

  // Un seul écouteur délégué : les ancres apparaissent et disparaîsent au fil des
  // rendus, leur attacher un gestionnaire chacune reviendrait à les suivre.
  useEffect(() => {
    const surClic = async (e) => {
      const b = e.target.closest?.('.ancre');
      if (!b) return;
      e.preventDefault();
      e.stopPropagation();
      const url = `${location.origin}${location.pathname}#${b.dataset.pour}`;

      // Trois recours, du plus propre au plus ancien. Le presse-papiers moderne
      // demande un contexte sécurisé et une permission ; il n'est pas accordé
      // partout, notamment dans un cadre embarqué. `execCommand` n'en demande
      // aucune. Et si tout échoue, l'ancre passe dans la barre d'adresse, où le
      // lecteur peut la prendre lui-même.
      const marquer = (etat) => {
        b.dataset.copie = etat;
        setTimeout(() => { delete b.dataset.copie; }, 1800);
      };

      try {
        await navigator.clipboard.writeText(url);
        marquer('true');
        return;
      } catch { /* on tente le suivant */ }

      try {
        const z = document.createElement('textarea');
        z.value = url;
        z.setAttribute('readonly', '');
        z.style.cssText = 'position:fixed;top:-1000px;opacity:0';
        document.body.appendChild(z);
        z.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(z);
        if (ok) { marquer('true'); return; }
      } catch { /* on tente le suivant */ }

      location.hash = b.dataset.pour;
      marquer('barre');
    };
    document.addEventListener('click', surClic);
    return () => document.removeEventListener('click', surClic);
  }, []);

  // ARRIVER PAR UN LIEN PROFOND. Un identifiant ne sert à rien si la cible est
  // repliée : le navigateur saute à un endroit où il n'y a rien à voir. On déplie
  // donc le chapitre qui la contient avant de s'y rendre. Le délai laisse la
  // section finir son rendu — la cible n'existe pas encore à l'instant du montage.
  useEffect(() => {
    let alignObserver=null,alignFrame=0,alignTimer=0;
    const stopAlignment=()=>{
      alignObserver?.disconnect();alignObserver=null;
      cancelAnimationFrame(alignFrame);clearTimeout(alignTimer);
      for(const name of ['wheel','touchstart','pointerdown','keydown'])window.removeEventListener(name,stopAlignment);
    };
    const alignTarget=target=>{
      stopAlignment();
      const hash=location.hash;
      const place=()=>{
        alignFrame=0;
        if(!target.isConnected||location.hash!==hash)return;
        target.scrollIntoView({block:'start',behavior:'instant'});
        // A table row has an inner scrolling ancestor. Some browser layout
        // combinations apply its scroll margin there, leaving the row under
        // the global sticky bar. Correct only that hidden viewport position.
        const chrome=document.querySelector('.nav-chrome');
        const sticky=chrome&&['sticky','fixed'].includes(getComputedStyle(chrome).position);
        if(sticky){
          let bottom=chrome.getBoundingClientRect().bottom;
          // Desktop country dossiers have a second sticky chapter rail.
          const rail=target.closest('.profile-page')?.querySelector('.profile-tabs');
          if(rail&&rail.compareDocumentPosition(target)&Node.DOCUMENT_POSITION_FOLLOWING){
            const style=getComputedStyle(rail),rect=rail.getBoundingClientRect();
            if(style.position==='sticky'&&rect.top<=parseFloat(style.top)+1)bottom=Math.max(bottom,rect.bottom);
          }
          const top=target.getBoundingClientRect().top;
          if(bottom>0&&top<bottom+8)window.scrollBy({top:top-bottom-12,behavior:'instant'});
        }
      };
      const schedule=()=>{if(!alignFrame)alignFrame=requestAnimationFrame(place);};
      schedule();
      const main=document.getElementById('contenu');
      // The download rail exists before the lazy data above it. Keep a deep
      // link aligned while that layout settles, without fighting the reader.
      if(main&&typeof ResizeObserver==='function'){
        alignObserver=new ResizeObserver(schedule);alignObserver.observe(main);
      }
      for(const name of ['wheel','touchstart','pointerdown','keydown'])window.addEventListener(name,stopAlignment,{passive:true,once:true});
      alignTimer=setTimeout(stopAlignment,4000);
    };
    const aller = () => {
      const id = decodeRoute(location.hash.slice(1));
      if (!id) return true;
      let cible = document.getElementById(id) || (Object.hasOwn(editorialAnchors,id)?document.getElementById(editorialAnchors[id]):null);
      if(!cible&&/^national-profile-sources--(?:references|theme|category)-[a-z_]+$/.test(id))cible=document.getElementById('national-profile-sources');
      // Legacy export group fragments land on the visible downloads section,
      // since the portal groups themselves use display:contents.
      if(cible?.matches('#note-exports,#method-exports,#section-exports')&&!cible.getClientRects().length)cible=cible.closest('.page-downloads')||cible;
      if (!cible) return false;
      for(let node=cible;node;node=node.parentElement) if(node.tagName==='DETAILS')node.open=true;
      if(cible.matches('[id^="term-"],[id^="source-"],#national-sources,#national-profile-sources,#comparateur,#national-comparison,#national-divergences,[id^="national-observation-"],#au-pafom,#au-mpfa')){
        const focusHeading=cible.matches('#national-comparison,#comparateur,#au-pafom,#au-mpfa')||(cible.matches('#national-sources,#national-profile-sources')&&cible.getBoundingClientRect().height>window.innerHeight);
        const focus=focusHeading?(cible.querySelector('h2,h3,h4')||cible):cible.tagName==='DETAILS'?(cible.querySelector('summary')||cible):cible;
        if(!focus.hasAttribute('tabindex')&&focus.tagName!=='A')focus.tabIndex=-1;
        focus.focus({preventScroll:true});
      }
      const chapitre = cible.closest('.chapitre[data-replie="true"]');
      if (chapitre) chapitre.querySelector('.chapitre-pliure')?.click();
      alignTarget(cible);
      return true;
    };
    let observer=null,expiry=0,initialFrame=0;
    const interactionEvents=['wheel','touchstart','pointerdown','keydown'];
    const stopWaiting=()=>{
      cancelAnimationFrame(initialFrame);initialFrame=0;
      observer?.disconnect();observer=null;clearTimeout(expiry);
      for(const name of interactionEvents)window.removeEventListener(name,stopWaiting);
    };
    const attendre=()=>{
      stopWaiting();stopAlignment();
      if(aller())return;
      const main=document.getElementById('contenu');
      if(!main)return;
      observer=new MutationObserver(()=>{if(aller())stopWaiting();});
      observer.observe(main,{childList:true,subtree:true,attributes:true,attributeFilter:['id']});
      // If loading takes time, a reader who starts interacting with the page
      // owns the viewport. A late result must never pull them away.
      for(const name of interactionEvents)window.addEventListener(name,stopWaiting,{passive:true,once:true});
      expiry=setTimeout(stopWaiting,30000);
    };
    const scheduleTarget=()=>{
      stopWaiting();stopAlignment();
      // Read the committed DOM on the next frame instead of imposing an
      // arbitrary 420 ms delay on every citation and deep link.
      initialFrame=requestAnimationFrame(attendre);
      for(const name of interactionEvents)window.addEventListener(name,stopWaiting,{passive:true,once:true});
    };
    scheduleTarget();
    window.addEventListener('hashchange',scheduleTarget);
    return () => {stopWaiting();stopAlignment();window.removeEventListener('hashchange',scheduleTarget);};
  }, [lang, tab]);
};

// Content is available at first paint, including when scrolling rapidly or following an anchor.
const Reveal = ({children,className='',anchor}) => <div id={anchor} className={className}>{children}</div>;

// Compteur animé : le chiffre monte lorsqu’il devient visible.


const flagSizes = {
  sm: "w-5 h-[0.9375rem]",
  md: "w-8 h-6",
  lg: "w-11 h-[2.0625rem] md:w-14 md:h-[2.625rem]",
};

const CountryFlag = ({ iso2, emoji, size = "md", className = "" }) => {
  if (iso2) {
    return <img src={`/flags/${iso2}.svg`} alt="" loading="lazy" decoding="async" className={`inline-block align-middle object-cover ${flagSizes[size] || flagSizes.md} ${className}`} />;
  }
  const emojiTextSize = size === "sm" ? "text-base" : size === "lg" ? "text-4xl md:text-5xl" : "text-3xl";
  return <span className={`flag-emoji ${emojiTextSize} ${className}`}>{emoji}</span>;
};

const LinkedInIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

// L’évolution du stock migrant, en barres. Trois défauts corrigés ici, tous
// visibles à l’œil et tous dans ce composant :
//
//   1. L’échelle était gonflée de moitié (`* 1.5`). La barre la plus haute
//      n’atteignait donc que les deux tiers du cadre, et un tiers du diagramme
//      restait vide en permanence — ce qui le faisait paraître cassé. Une
//      marge de 8 % suffit à laisser respirer l’étiquette au-dessus.
//
//   2. Les valeurs n’apparaissaient qu’au SURVOL. Une infographie qui ne se lit
//      pas sans la souris n’informe personne, et sur un téléphone elle ne se lit
//      jamais. Elles sont maintenant écrites en permanence.
//
//   3. Le format des nombres court-circuitait celui du site : « 2.6M » avec un
//      point décimal anglais dans une page française. Il passe par formatNumber.
// DEUX POINTS NE FONT PAS UNE COURBE.
// ---------------------------------------------------------------------------
// Relevé sur les données : les cinquante-quatre États portent exactement DEUX
// millésimes, 1990 et 2024. Le graphique en dessinait donc deux barres, sur
// cent soixante-dix pixels de haut, pour dire « 55 k, puis 111 k » — et il
// fallait lire deux étiquettes et comparer deux hauteurs pour retrouver une
// phrase de six mots. Les régions, elles, en portent quatre : là, une série
// existe et la barre la sert.
//
// La forme suit donc la donnée. À partir de trois points on trace ; à deux, on
// écrit l'avant, l'après et l'écart, sur une seule ligne.



// ---------- LE RANG CONTINENTAL -------------------------------------------
//
// La fiche disait tout du pays et rien de sa place. Or c’est la première
// question d’un lecteur devant un profil : 7,49 % du PIB en transferts, est-ce
// beaucoup ? Le chiffre seul ne répond pas. Le rang répond, et la bande le
// montre — cinquante-quatre traits, un par État, celui du pays marqué, la
// médiane pour repère.
//
// L’axe porte le CLASSEMENT, pas la valeur. Sur des séries aussi dissymétriques
// que le stock migratoire — de soixante mille à plusieurs millions — une échelle
// de valeurs entasse cinquante traits sur le premier dixième et ne se lit plus.
// L’intitulé dit « rang », donc rien n’est travesti.
const nombreOuNull = (x) => {
  if (x === null || x === undefined) return null;
  const v = typeof x === 'number' ? x : parseFloat(String(x).replace(/[   ]/g, '').replace(',', '.'));
  return Number.isNaN(v) ? null : v;
};

const ordinal = (n, lang) => {
  if (lang === 'en') {
    const d = n % 10, c = n % 100;
    if (d === 1 && c !== 11) return n + 'st';
    if (d === 2 && c !== 12) return n + 'nd';
    if (d === 3 && c !== 13) return n + 'rd';
    return n + 'th';
  }
  return n === 1 ? '1er' : n + 'e';
};

// LE RANG CONTINENTAL, DIT PLUTÔT QUE DESSINÉ
// ---------------------------------------------------------------------------
// Ce bloc portait un rail de cinquante-quatre traits d'un pixel, espacés de
// 7,5 px : un pays par trait. Trois choses n'allaient pas, et la mesure les a
// toutes montrées.
//
// D'abord les trois légendes — « Le plus élevé », « Médiane », « Le plus bas »
// — se touchaient sans une espace : l'écran affichait « LE PLUS
// ÉLEVÉMÉDIANELE PLUS BAS ». Un `justify-between` sur trois éléments qui
// remplissent la ligne ne laisse rien entre eux.
//
// Ensuite le rail lui-même. Cinquante-quatre traits ne se comptent pas ; ils
// font un grisé. Et le repère de la médiane, un trait d'un pixel de plus, s'y
// perdait exactement comme les autres — la seule marque qui portait un sens
// était invisible parmi celles qui n'en portaient aucun.
//
// Enfin la précision était fausse : un rail de traits promet qu'on peut situer
// chaque pays, quand on ne peut situer que celui-ci.
//
// Reste donc ce que le lecteur cherche : où se place ce pays, et de quel côté
// de la médiane. Le rang s'écrit en toutes lettres, la médiane est nommée là
// où elle tombe, et les deux bouts portent leur rang plutôt qu'un superlatif.


// ---------------------------------------------------------------------------
// La marque.
//
// Un anneau ouvert de 60 degres, deux pointes a base creuse aux abouts, un point
// plein dans la breche, un filet exterieur en retrait, et l’Afrique pleine au
// centre — la vraie geometrie du site, les 54 traces soudes en une seule masse.
// Le pluribus unum, donc : cinquante-quatre etats, un continent.
//
// Trois choses ne se devinent pas a la lecture du trace.
//
// L’AFRIQUE EST ALIGNEE OPTIQUEMENT. Les traces projetés ont une masse visuelle
// davantage concentrée au nord. Le déplacement vertical de 4,14425 unités
// par rapport au centre de la boîte rapproche le centre de masse du centre
// de l’anneau sans réduire l’espace nécessaire au sud du continent.
//
// LE SOUDAGE. Remplir 54 traces adjacents laisse des cheveux d’anticrenelage aux
// coutures. Un stroke de meme couleur que le fill les referme : le continent
// devient une masse et non une mosaique.
//
// LE CADRE EST PLUS GRAND QUE CENT. L’encre va de -0,05 a 102,3 en x, le point
// depassant a droite ; une vue de 0 a 100 le trancherait net. D’ou "-4 -5 110 110",
// ou l’encre occupe 91,0 % de la hauteur et y est centree — proportion dont se
// sert BrandLockup pour faire affleurer la marque au bloc du nom.
//
// Le degrade court en userSpaceOnUse : en boite d’objet, chaque pointe recevrait
// sa propre echelle sur sa propre boite. Ses deux bouts sont bornes par le
// contraste et non choisis a l’oeil — le clair tient 3,2:1 sur son fond.
const MARQUE_VUE = '-4 -5 110 110';
const MARQUE_ENCRE = { haut: 4.95 / 110, hauteur: 100.1 / 110, droite: 3.7 / 110 };

// Les tons ne sont plus des valeurs mais des variables. La marque etait figee au
// vert de l’identite ; elle se derive desormais de --accent, si bien qu’elle
// prend la teinte de la section ou elle se trouve — et que le pied de page, qui
// vit hors de toute section, garde l’emeraude general. Les melanges se font en
// oklab : en sRGB, un vert melange a du papier vire au grisatre.
const MARQUE_TONS = {
  paper: { voile: 'var(--mq-voile)', filet: 'var(--mq-filet)', bas: 'var(--mq-bas)',
           haut: 'var(--mq-haut)', point: 'var(--mq-point)', afrique: 'var(--mq-afr)' },
  dark:  { voile: 'var(--mqs-voile)', filet: 'var(--mqs-filet)', bas: 'var(--mqs-bas)',
           haut: 'var(--mqs-haut)', point: 'var(--mqs-point)', afrique: 'var(--mqs-afr)' },
};

// `isoler` eteint tout sauf une composante. Il sert a l’explication de la marque :
// montrer l’element dont on parle, dans la figure entiere, vaut mieux qu’une
// legende qui renvoie a un detail que le lecteur doit retrouver seul.
const brandLandPath=Object.values(africaCountryPaths).join(' ');
const BrandMark = ({ className = "w-8 h-8", tone = "paper", style, isoler = null }) => {
  const t = MARQUE_TONS[tone] || MARQUE_TONS.paper;
  // La composante dont on parle garde sa couleur, les autres passent au gris.
  // Une simple baisse d’opacite les laissait colorees et pales : trois verts de
  // trois intensites, ou l’oeil cherche encore lequel est le sujet. Le gris
  // tranche la question — ce qui est colore est ce dont on parle.
  const teinte = (nom, couleur) => (isoler && isoler !== nom ? 'var(--mq-eteint)' : couleur);
  // un identifiant par instance : deux degrades homonymes dans une meme page se
  // recouvriraient, et la marque du pied de page prendrait les tons de l’en-tete
  const dg = `mq${useId().replace(/:/g, '')}`;
  return (
    <svg data-emblem="" viewBox={MARQUE_VUE} className={className} style={style} role="img" aria-label="African Mobility Hub">
      <defs>
        <linearGradient id={dg} gradientUnits="userSpaceOnUse" x1="0" y1="100" x2="0" y2="0">
          <stop offset="0" stopColor={t.bas} /><stop offset="1" stopColor={t.haut} />
        </linearGradient>
      </defs>
      {/* le fond s’ouvre de la meme breche que l’anneau : elle traverse tout */}
      <path d="M50 50 L83.77 69.5 A39 39 0 1 1 83.77 30.5 Z" fill={teinte('fond', t.voile)} />
      <path d="M90.13 79.15 A49.6 49.6 0 1 1 90.13 20.85" fill="none" stroke={teinte('fond', t.filet)} strokeWidth="0.9" />
      <path className="emblem-ring" pathLength="100" d="M89.84 73 A46 46 0 1 1 89.84 27" fill="none" stroke={teinte('anneau', `url(#${dg})`)} strokeWidth="3" />
      <path d="M95.09 63.91 L94.34 75.6 L90.84 71.27 L85.33 70.4 Z" fill={teinte('pointes', `url(#${dg})`)} />
      <path d="M95.09 36.09 L85.33 29.6 L90.84 28.73 L94.34 24.4 Z" fill={teinte('pointes', `url(#${dg})`)} />
      <circle className="emblem-dot" cx="96" cy="50" r="6.3" fill={teinte('point', t.point)} />
      {/* Compensation optique verticale de +4,14425 unités : la masse du nord
          s'équilibre mieux avec l'Afrique australe, sans modifier l'échelle. */}
      <g transform="translate(25.87444 21.12067) scale(0.04796)"
         fill={teinte('afrique', t.afrique)} stroke={teinte('afrique', t.afrique)}
         strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d={brandLandPath} />
      </g>
    </svg>
  );
};

// LE SCEAU : la marque réduite à ce qui reste lisible à seize pixels.
//
// « Utilise des éléments du logo pour esthétiser les boutons et les défilements. »
// La marque entière ne le permet pas : à cette taille, les cinquante-quatre pays
// du continent deviennent une tache et le dégradé de l’anneau une bouillie. On
// n’en garde que deux composantes — l’anneau brèché et le point qui ferme la
// brèche — en une seule encre, celle du texte qui l’accompagne.
//
// Le tracé vient de BrandMark à l’identique : même vue, mêmes coordonnées. Ce
// n’est pas un dessin ressemblant, c’est le même dessin.


// ---------------------------------------------------------------------------
// Le logotype : la marque et le nom en trois mots.
//
// Le nom commande, la marque suit. L’unite est C, le corps du mot ; tout le reste
// en decoule, si bien qu’un seul nombre suffit a changer d’echelle.
//
// Deux calages qui se font par le calcul et non a l’oeil.
//
// LA MARQUE AFFLEURE LE BLOC. Son encre doit aller du haut de « African » au bas
// de « Hub ». Comme l’encre n’occupe que 91,0 % de la vue et y est centree,
// le SVG vaut 1/0,910 fois la hauteur du bloc, et centrer l’un sur l’autre suffit.
//
// « MOBILITY » TOMBE AU CENTRE DE L’ANNEAU. Le bloc porte quatre lignes — trois
// mots et la nature — donc son milieu n’est pas le mot du milieu. Une cale de
// meme hauteur et de meme marge, posee au-dessus, retablit la symetrie : les
// onze pixels de decalage disparaissent sans sortir du flux.
//
// L’ecart annonce est d’encre a encre : 3,36 % de la hauteur separent le bord du
// point du bord du SVG, et cet air est repris dans l’ecart.
const LOGO_MOTS = ['African', 'Mobility', 'Hub'];

// Les trois mots doivent tomber a la meme largeur, et l’egalisation ne se fait
// pas a l’oeil : chaque mot est mesure une fois les polices chargees, puis son
// interlettrage vaut (largeur visee - largeur naturelle) / (signes - 1).
// L’interlettrage CSS ajoutant aussi une chasse apres le dernier signe, elle est
// reprise par une marge negative de meme valeur — sans quoi les mots les plus
// espaces depasseraient a droite de ce qu’on vient de leur accorder.
// Il faut attendre document.fonts : mesure en Georgia, l’ecart calcule serait
// faux des que Fraunces arrive.
const useEgaliser = (refs, corps) => {
  useLayoutEffect(() => {
    let vivant = true;
    const poser = () => {
      if (!vivant) return;
      const els = refs.current.filter(Boolean);
      if (els.length < 3) return;
      els.forEach(el => { el.style.letterSpacing = '0px'; el.style.marginRight = '0px'; });
      const vise = Math.max(...els.slice(0, 3).map(el => el.getBoundingClientRect().width));
      // Le plafond. Un mot court paie tres cher une largeur qu il n a pas :
      // trois signes se partagent l ecart en deux intervalles, la ou huit le
      // repartissent en sept. Passe un dixieme du corps, l ecart se voit, et
      // le mot se defait en lettres. On ne justifie donc que sous ce seuil ;
      // au-dessus, la chasse naturelle — la meme que celle des mots longs,
      // dont l ecart, lui, reste imperceptible.
      const PLAFOND = 0.12 * corps;
      els.forEach(el => {
        const n = (el.textContent || '').length - 1;
        if (n < 1) return;
        const e = (vise - el.getBoundingClientRect().width) / n;
        if (e > PLAFOND) return;
        el.style.letterSpacing = `${e.toFixed(4)}px`;
        el.style.marginRight = `${(-e).toFixed(4)}px`;
      });
    };
    poser();
    if (typeof document !== 'undefined' && document.fonts) document.fonts.ready.then(poser);
    return () => { vivant = false; };
  }, [corps]);
};

const BrandLockup = ({ corps = 22, tone = "paper", ecart = 0.34, className = "", nature: avecNature = true }) => {
  const inter = 0.10 * corps;
  const bloc = 3 * corps + 2 * inter;
  const marque = bloc / MARQUE_ENCRE.hauteur;
  // La ligne de nature suit le corps du nom, mais jamais sous dix pixels. Le
  // fichier de style pose ce plancher pour tout le site ; le logotype d’À propos,
  // appelé à corps 17, y tombait à 7,8 px. Une marque illisible ne signe plus rien.
  // Le calage reste juste : la cale posée au-dessus des trois mots reprend cette
  // même hauteur, donc le bloc demeure symétrique et « Mobility » garde le centre
  // de l’anneau.
  // Le plancher etait a 12 px, seule taille du site sous les 13 de l echelle.
  // Une signature n a pas besoin d une taille a elle : 13 la pose sur le meme
  // barreau que le reste, sans rien lui coûter.
  const nature = avecNature ? Math.max(13, 0.46 * corps) : 0;
  const air = avecNature ? 0.30 * corps : 0;
  const sombre = tone === "dark";
  const cNom = sombre ? 'var(--reserve)' : 'var(--ink)';
  // « Hub » est peint de l encre de l anneau, qui est celle de la section :
  // sur le papier l accent lui-meme, sur fond sombre son cran clair — les deux
  // bouts du degrade que l anneau parcourt.
  const cHub = sombre ? 'var(--mqs-haut)' : 'var(--mq-bas)';
  const cNat = sombre ? '#9AA1AF' : 'var(--muted)';
  const refs = useRef([]);
  useEgaliser(refs, corps);
  return (
    <div className={`flex items-center ${className}`} style={{ gap: `${ecart * corps + marque * MARQUE_ENCRE.droite}px` }}>
      <BrandMark tone={tone} className="shrink-0" style={{ width: `${marque}px`, height: `${marque}px` }} />
      <span className="flex flex-col items-start" style={{ gap: `${inter}px` }}>
        {/* la cale rend le bloc symetrique : sans elle, la ligne de nature ferait
            de « Mobility » la deuxieme de quatre lignes, donc plus le milieu */}
        <span aria-hidden="true" style={{ height: `${nature}px`, marginBottom: `${air}px` }} />
        {LOGO_MOTS.map((mot, i) => (
          <span key={mot} ref={(el) => { refs.current[i] = el; }} className="font-serif whitespace-nowrap"
                style={{ font: `600 ${corps}px/1 Fraunces, Georgia, serif`,
                         color: mot === 'Hub' ? cHub : cNom }}>
            {mot}
          </span>
        ))}
        {avecNature && (
          <span ref={(el) => { refs.current[3] = el; }} className="whitespace-nowrap"
                style={{ font: `italic 400 ${nature}px/1 Fraunces, Georgia, serif`, color: cNat, marginTop: `${air}px` }}>
            Knowledge &amp; Data
          </span>
        )}
      </span>
    </div>
  );
};

// Bandeau de section : structure d’origine (fond sombre, grande icone en filigrane,
// filet d’accent) reprise avec la nouvelle palette encre/terracotta et Fraunces.
// Planche d’atlas : le continent grave au trait, en filigrane du bandeau de
// section. Les traces sont ceux que la plateforme utilise deja pour ses cartes,
// dessines ici sans remplissage — la trame des 54 frontieres fait la texture.
// ---------------------------------------------------------------------------
// La planche d’atlas du bandeau de titre.
//
// Elle montrait toujours le meme morceau de continent, quelle que soit la
// section : un decor, donc, et un decor qui ne disait rien. Chaque planche a
// desormais son propre cadrage, choisi pour ce dont la section parle — la
// Corne pour le deplacement contraint, le corridor CEDEAO pour le travail,
// Addis-Abeba pour la gouvernance. Le fond devient une indication de lieu.
//
// Les reperes sont les villes elles-memes, projetees avec le fond depuis
// leurs coordonnees reelles par scripts/composer-le-fond-de-carte.mjs. Ils
// etaient auparavant poses a la main sur la planche, et s en ecartaient de
// quarante-quatre unites en moyenne — cent neuf pour Le Cap.
const LIEUX = AFRICA_POINTS;

// Une planche par section, reperee par son numero — celui que le bandeau
// affiche deja. Aucun appel de <PageHeader> n’a besoin d’etre modifie.
// Le cadrage se lit d’abord comme une carte, ensuite comme un indice de lieu :
// trop serre, il ne reste qu’une tache. Chaque planche garde donc au moins les
// deux tiers d’une dimension du continent, et les onze centres sont ecartes les
// uns des autres — deux sections ne doivent pas ouvrir sur la meme region.
const ATLAS_CADRAGES = {
  // Pl. I — l’Atlas : le continent entier, sans cadrage. C’est la premiere
  // feuille du recueil, celle par laquelle on entre.
  'Pl. I':     { crop: AFRICA_CADRES_PLANCHES['Pl. I'], arcs: [['dakar','lagos'], ['lagos','kinshasa'], ['kinshasa','nairobi'], ['nairobi','caire'], ['kinshasa','lecap']] },
  // Pl. II — l’accueil : le meme continent entier, puisqu’on s’y oriente.
  'Pl. II':    { crop: AFRICA_CADRES_PLANCHES['Pl. II'], arcs: [['dakar','lagos'], ['lagos','kinshasa'], ['kinshasa','nairobi'], ['nairobi','caire'], ['kinshasa','lecap']] },
  // Quart nord-ouest : les traversees que le debat public imagine.
  'Pl. III':   { crop: AFRICA_CADRES_PLANCHES['Pl. III'],  arcs: [['dakar','rabat'], ['bamako','tripoli'], ['niamey','tunis']] },
  // Facade est, large : Corne, Grands Lacs et vallee du Nil ensemble.
  'Pl. V':   { crop: AFRICA_CADRES_PLANCHES['Pl. V'], arcs: [['mogadiscio','nairobi'], ['khartoum','juba'], ['juba','kampala'], ['kampala','kinshasa']] },
  // Facade ouest : le corridor CEDEAO d’un bout a l’autre.
  'Pl. VI':    { crop: AFRICA_CADRES_PLANCHES['Pl. VI'], arcs: [['dakar','abidjan'], ['abidjan','accra'], ['accra','lagos'], ['bamako','ouaga'], ['ouaga','abidjan']] },
  // Corridors : la largeur du continent d’ouest en est, ou passent les couples
  // de pays les plus lourds. Les arcs sont ceux que le volet chiffre.
  'Pl. VII':   { crop: AFRICA_CADRES_PLANCHES['Pl. VII'], arcs: [['ouaga','abidjan'], ['bamako','abidjan'], ['juba','kampala'], ['kinshasa','kampala']] },
  // Gouvernance : le continent en entier. L’Union africaine gouverne 54 Etats,
  // pas une region — un cadrage sur la Corne repetait celui du deplacement
  // contraint et disait le contraire de ce que fait cette section. Les
  // trajectoires, elles, partent bien d’Addis-Abeba vers les quatre horizons.
  'Pl. VIII':   { crop: AFRICA_CADRES_PLANCHES['Pl. VIII'], arcs: [['addis','rabat'], ['addis','dakar'], ['addis','lecap'], ['addis','djibouti']] },
  // Centre-sud : la ou se concentrent les appareils statistiques compares.
  'Pl. IV':  { crop: AFRICA_CADRES_PLANCHES['Pl. IV'], arcs: [['ndjamena','juba'], ['juba','kinshasa'], ['kinshasa','dar'], ['dar','lusaka']] },
  // Moitie sud, jusqu’a Madagascar.
  'Pl. IX': { crop: AFRICA_CADRES_PLANCHES['Pl. IX'], arcs: [['luanda','lusaka'], ['lusaka','harare'], ['harare','maputo'], ['maputo','tana']] },
  // Bassin centre-equatorial.
  'Pl. X':   { crop: AFRICA_CADRES_PLANCHES['Pl. X'], arcs: [['juba','kampala'], ['kampala','nairobi'], ['kinshasa','juba']] },
  // Bande mediterraneenne et saharienne, d’un ocean a l’autre.
  'Pl. XI':    { crop: AFRICA_CADRES_PLANCHES['Pl. XI'],  arcs: [['rabat','tunis'], ['tunis','tripoli'], ['rabat','nouakchott']] },
  // Facade atlantique, du detroit au golfe de Guinee.
  'Pl. XII':   { crop: AFRICA_CADRES_PLANCHES['Pl. XII'], arcs: [['rabat','dakar'], ['dakar','bamako'], ['bamako','rabat']] },
};

// Une trajectoire se courbe : la corde droite dit une ligne sur une carte, la
// courbe dit un deplacement. Le point de controle est deporte
// perpendiculairement a la corde, proportionnellement a sa longueur.
const arcTrajet = ([x1, y1], [x2, y2], k = 0.2) => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1;
  return `M${x1} ${y1} Q${(mx - dy * k).toFixed(1)} ${(my + dx * k).toFixed(1)} ${x2} ${y2}`;
};

// ---------------------------------------------------------------------------
// Ouverture de mouvement : la section Donnees est une demonstration en trois
// temps, pas une succession de blocs. Le numero et la these le disent.
// Findex : par quel canal l’argent arrive. Calcule en direct sur les pays
// pour lesquels la Banque mondiale publie les deux series.
// Marquage des operations de la compilation.
//   *   territoire non encore independant a la date du recensement
//   **  recensement conduit par un Etat tiers (Erythree 1984, par l’Ethiopie)
//   *** operation de la periode d’apartheid (Afrique du Sud), non datee dans la base
// Regle retenue : une operation conduite avant l’independance, ou par un Etat tiers,
// est INDIQUEE mais n’est pas COMPTABILISEE — ni comme recensement national, ni comme
// borne d’intervalle. Mesurer la regularite d’un Etat depuis un denombrement colonial
// reviendrait a lui imputer le rythme de la puissance qui l’administrait.
const censusMark = (v) => {
  const s = String(v || '').trim();
  if (!s) return { raw: '', mark: '', year: null, counted: false, empty: true };
  const mark = (s.match(/\*+/) || [''])[0];
  const y = s.match(/(?:19|20)\d{2}/);
  // *** ne porte pas sur l’independance : l’Etat existait, l’operation n’est pas datee ici.
  const preIndep = mark === '*' || mark === '**';
  return {
    raw: s, mark, year: y ? Number(y[0]) : null,
    counted: !!y && !preIndep,
    preIndep, empty: false,
  };
};

// La compilation porte des libelles anglais ("Gambia, The", "Sao Tome and Principe").
// On les rend au nom bilingue de la plateforme des qu’un code ISO le permet.


const markLegend = (mark, lang) => {
  const L = faireL(lang);
  if (mark === '*') return L("Territoire non encore indépendant à cette date : opération indiquée, non comptabilisée.",
                             'Territory not yet independent at that date: shown, not counted.');
  if (mark === '**') return L("Recensement conduit par un État tiers : opération indiquée, non comptabilisée.",
                              'Census conducted by a third state: shown, not counted.');
  if (mark === '***') return L("Opération de la période d’apartheid, non datée dans la compilation.",
                               'Operation from the apartheid period, undated in the compilation.');
  return undefined;
};

// Les intervalles entre recensements, calcules depuis la compilation de l’auteur.
// Seules les operations comptabilisables (cf. censusMark) fournissent une borne.


// Ce que l’audit d’aout 2026 a fait apparaitre : les Etats donnes pour
// « defaillants » au cycle 2020 avaient pour la plupart un recensement en cours.
// Il a abouti — apres la cloture du cycle. Le retard n’est pas une absence.

// L’ouverture d’un mouvement se pose au rythme de la section, sans ajouter le
// sien : le `pt-4` s’additionnait aux 56 px de l’intervalle et faisait 70 px la
// ou tous les voisins tenaient 56. Quatre trous dans la page, pour rien.
// LE TEMPS D’UNE DÉMONSTRATION, ET SON RANG DANS LA SÉRIE.
//
// « Il y a parfois des numéros de sous-section et parfois non. » C’est exact, et
// c’était illisible : la numérotation vivait dans Données et dans un seul volet
// sur quatre de Mobilités, sans qu’aucune règle ne se laisse voir.
//
// La règle existe pourtant, et elle est bonne — on ne numérote QUE ce qui se lit
// dans l’ordre. Données tient une démonstration en trois temps (le constat, le
// décrochage, la réponse) ; les Corridors en tiennent une en deux. Les autres
// sections alignent des vues parallèles d’un même objet : les numéroter
// inventerait un ordre qui n’existe pas, et un numéro qui ne veut rien dire est
// l’ornement que l’on chasse partout ailleurs.
//
// Ce qui manquait, c’est que la règle se VOIE. « 01 » seul est un ornement ;
// « 01/03 » annonce une démonstration en trois temps et dit où l’on en est. Le
// total est donc obligatoire — sans lui, le composant retombe dans le défaut
// qu’il vient de corriger.
// Secondary material is still available in full; the summary is a navigation
// target and browser print expands it temporarily.
const EditorialDepth = ({title,children,continuous=false,anchor}) => {
  const ref=useRef(null);
  useEffect(()=>{
    const before=()=>{const el=ref.current;if(el){el.dataset.printWasOpen=String(el.open);el.open=true;}};
    const after=()=>{const el=ref.current;if(el){el.open=el.dataset.printWasOpen==='true';delete el.dataset.printWasOpen;}};
    const hash=()=>{let key;try{key=decodeURIComponent(window.location.hash.slice(1));}catch{return;}const target=key&&document.getElementById(key);if(target&&ref.current?.contains(target))ref.current.open=true;};
    hash();
    window.addEventListener('beforeprint',before);window.addEventListener('afterprint',after);window.addEventListener('hashchange',hash);
    return()=>{window.removeEventListener('beforeprint',before);window.removeEventListener('afterprint',after);window.removeEventListener('hashchange',hash);};
  },[]);
  if(continuous)return <section id={anchor} className="editorial-continuous"><h2>{title}</h2><div className="depth-content">{children}</div></section>;
  return <details id={anchor} ref={ref} className={"editorial-depth"+(anchor?" dossier-anchor":"")}><summary data-chapter>{title}</summary><div className="depth-content">{children}</div></details>;
};


// `plain` : la meme section, dite en une phrase, pour qui n’est pas du metier.
// LES CINQ TEMPS D UNE FICHE PAYS.
// La table vit ici, a cote du composant qui ouvre un mouvement, et non dans le
// gabarit : le sommaire de l en-tete et les sections du document la lisent tous
// les deux, si bien qu un libelle reecrit une fois se propage aux deux endroits
// — la meme discipline que pour les trois entrees de l accueil.





// Keep the already public contact independent of Search Console/JSON-LD metadata.
function ProjectContact({className,style,compact=false}){
  const address=PROJECT_CONTACT_EMAIL;
  return <a href={'mailto:'+address+'?subject=African%20Mobility%20Hub%20-%20Contact'} className={className} style={style}>
    <Mail className={compact?'w-3.5 h-3.5':'w-4 h-4'} aria-hidden="true"/>
    <span className={compact?'':'text-sm font-bold'}>{address}</span>
  </a>;
}


// Elle ne remplace pas `desc` — le registre institutionnel garde son role — elle
// se pose en dessous, sur le papier, ou elle se lit sans effort.
const CHIFFRES_DU_CORPUS = () => ({
  etats: ASSISE.etats, references: ASSISE.references,
  notions: ASSISE.notions, enonces: ASSISE.enonces,
});
const poserLesChiffres = (t) => (typeof t === "string"
  ? t.replace(/\{(etats|references|notions|enonces)\}/g, (_, k) => CHIFFRES_DU_CORPUS()[k])
  : t);

const PageHeader = ({ badge, title, highlight, desc, plate, plain, actions, front=false, lang = 'fr', icon: Icon = Globe }) => {
  const intro = (
    <div className={"relative z-10 max-w-4xl"+(!front?" amh-section-heading":"")}>
      {!front&&<SectionSeal icon={Icon}/>}

      {/* Le numero de planche, l’etiquette et le mot en italique du titre
          prenaient le meme indigo dans les neuf sections : la couleur de
          section s’arretait au fond du bandeau, sans jamais toucher la
          typographie. Ils se calculent maintenant sur l’accent de la section,
          au-dessus de l’encre. */}
      {/* La marque ouvre la planche a la place du folio, et sur la MEME
          ligne que l’etiquette : le bandeau perd une rangee entiere.
          Elle prend la teinte de la section comme tout le reste. */}
      {front&&<span className="hub-kicker">{badge}</span>}

      <h1
        className="font-serif font-black text-[2.4rem] md:text-[3.6rem] leading-[1.02] tracking-[-0.025em]"
        style={{ color: 'var(--reserve)' }}
      >
        {poserLesChiffres(title)}{' '}
        {/* La seconde famille, ici et nulle part ailleurs : la reprise du titre
            se dit dans la moderne quand le constat se dit dans la graphique. */}
        <span className="titre-reprise" style={{ color: 'var(--accent-light)' }}>{poserLesChiffres(highlight)}</span>
      </h1>

      <p className="mt-6 text-base md:text-[1.05rem] leading-[1.6] max-w-3xl" style={{ color: '#D3D5DC' }}>
        {poserLesChiffres(desc)}
      </p>

      {/* LES DEUX INTENTIONS, SÉPARÉES. Un visiteur arrive avec l'une ou
          l'autre : voir les données, ou comprendre la démarche. Le bandeau ne
          proposait rien — il fallait deviner qu'on pouvait cliquer ailleurs.
          Un seul bandeau les porte, celui de l'accueil : les autres sections
          sont déjà une réponse, elles n'ont pas à réorienter. */}
      {actions && (
        <div className="flex flex-wrap gap-3 mt-8">
          {actions}
        </div>
      )}
    </div>);
  return (

  <header
    /* Le bandeau portait deux halos indigo écrits en dur : la même couleur dans
       les neuf sections, quelle que soit leur teinte. Il prend maintenant la
       gamme de la section — l’accent en haut à gauche, sa variante claire en
       bas à droite, sur l’encre. C’est la plus grande surface du site : c’est
       là que la couleur de section doit se voir. */
    className={`page-bandeau relative overflow-hidden rounded-xl px-6 lg:px-12 py-14 md:py-16${front ? " hub-front" : ""}`}
      >
    {/* Voile d’encre cote texte : la planche emerge vers la droite au lieu de
        traverser le titre.

        Il était peint avec `var(--ink)`. De jour l'encre est sombre, donc le
        voile assombrissait ; de nuit elle devient claire, et le voile posait un
        dégradé BLANC en travers du titre de section. C'est le plan encré qu'il
        lui faut — une surface, pas une couleur de texte. Le second arrêt, écrit
        en dur rgba(20,17,15,.72), se compose maintenant du même plan. */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ background: 'linear-gradient(90deg, var(--plan-encre) 18%, color-mix(in oklab, var(--plan-encre) 72%, transparent) 45%, transparent 78%)' }}
    />

    {intro}


  </header>
  );
};


// Generate the report on demand. Browser printing remains a separate action.
const ReportButton = ({ lang, report, compact = false, secondary = false }) => {
  const [state, setState] = useState('ready');
  const busy = state === 'busy';
  const done = state === 'done';
  useEffect(() => {
    if (!done) return;
    const timer = setTimeout(() => setState('ready'), 3200);
    return () => clearTimeout(timer);
  }, [done]);
  const empty = report.items?.length === 0;
  const label = report.id==='country'?tr(report.fullNational?{fr:'Données PDF intégrales',en:'Full data PDF'}:{fr:'Synthèse PDF',en:'Summary PDF'},lang):compact ? 'PDF' :
    report.id==='comparison' ? tr({fr:'Comparaison (PDF)',en:'Comparison (PDF)'},lang) :
    report.id==='home' ? tr(report.fullNote?{fr:'Note intégrale (PDF)',en:'Full note (PDF)'}:{fr:'Synthèse de la note (PDF)',en:'Note summary (PDF)'},lang) :
    report.id==='method' ? tr({fr:'Méthode (PDF)',en:'Method (PDF)'},lang) :
    report.id==='about' ? tr({fr:'Présentation (PDF)',en:'Overview (PDF)'},lang) :
    report.id==='corridors' ? tr({fr:'Corridors · synthèse et données (PDF)',en:'Corridors · summary and data (PDF)'},lang) :
    report.id==='evidence' ? report.items?.length>1?tr({fr:'Registre · '+report.items.length+' affirmations (PDF)',en:'Register · '+report.items.length+' claims (PDF)'},lang):tr({fr:'Fiche de l’affirmation (PDF)',en:'Claim brief (PDF)'},lang) :
    report.id==='library' ? tr(report.selection?{fr:'Références affichées (PDF)',en:'Shown references (PDF)'}:{fr:'Bibliothèque intégrale (PDF)',en:'Full library (PDF)'},lang) :
    report.id==='glossary' ? tr(report.selection?{fr:'Termes affichés (PDF)',en:'Shown terms (PDF)'}:{fr:'Glossaire intégral (PDF)',en:'Full glossary (PDF)'},lang) :
    report.id==='matrix' ? tr({fr:'Registre des séjours (PDF)',en:'Stay register (PDF)'},lang) :
    (sectionIntro(report.id==='climate'?'climat':report.id,lang).badge||governanceTitle(report.id,lang))+' (PDF)';
  const start = async () => {
    if (busy || empty) return;
    setState('busy');
    try {
      const sourcePage=new URL(window.location.href);
      const { downloadReport } = await import('./pdf/reports.js');
      await downloadReport(report,lang,sourcePage);
      setState('done');
    } catch (error) {
      console.error('Report generation failed',error);
      setState('error');
    }
  };
  return <>
    <button type="button" disabled={busy || empty} onClick={start} aria-busy={busy} data-export-state={state} aria-live="polite"
      className={compact ? 'inline-flex items-center justify-center gap-1.5 bg-slate-900 text-white px-4 py-2 rounded-sm text-xs font-bold' :
        (secondary?'barre-section-csv':'barre-section-pdf')+' inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-sm text-xs font-bold disabled:opacity-50'}>
      {done ? <Check className="w-4 h-4" aria-hidden="true" /> : <Download className="w-4 h-4" aria-hidden="true" />}
      <span>{empty ? tr({fr:'Aucun résultat',en:'No results'},lang) : busy ?
        tr({fr:'Préparation du PDF…',en:'Building PDF…'},lang) : label}</span>
      {done&&<span className="sr-only">{tr({fr:'PDF généré',en:'PDF ready'},lang)}</span>}
    </button>
    {state === 'error' && <span className="text-xs" role="alert">
      {tr({fr:'Le PDF n’a pas pu être généré. Réessayer.',en:'PDF generation failed. Try again.'},lang)}
    </span>}
  </>;
};

const BarreSection = ({ lang, report, children = null, sectionId='section-exports' }) => (
  <PageExport><div id={sectionId} role="group" aria-label={tr({fr:'Téléchargements',en:'Downloads'},lang)} className="barre-section flex flex-wrap items-center justify-end gap-2 print:hidden">
    {children}
    <ReportButton lang={lang} report={report}/>
  </div></PageExport>
);

const PRINT_CITATION = {
  fr: "Ben Mokhtar, Y. (2026). African Mobility Hub. Données et analyses sur les mobilités africaines.",
  en: "Ben Mokhtar, Y. (2026). African Mobility Hub. Data and analysis on African mobility.",
};

// ----------------------------------------------------------------------------
// Dossier PDF « profil pays » : document conçu pour l’impression, indépendant de
// la mise en page écran. Dense, sur une page si possible, avec identité et référence.
// ----------------------------------------------------------------------------
const PdfCountryDossier = ({ display, lang, text, continentalAvoiAvg,siteUrl,nationalEntry }) => {
  if (!display) return null;
  const iso = display.iso2;
  const openness = iso ? visaOpenToAllAfrica[iso] : null;
  const recs = iso ? (countryRecAffiliations[iso] || []) : [];
  const date = new Date().toLocaleDateString(tr({ fr: 'fr-FR', en: 'en-GB' }, lang), { day: '2-digit', month: 'long', year: 'numeric' });
  const L = faireL(lang);
  // LE RAPPORT EXPORTÉ ÉCRIVAIT « 0.3% » QUAND L’ÉCRAN DIT « 0,3 % ».
  // Ce raccourci posait la valeur brute contre son suffixe : point décimal
  // anglais, et pas d’espace devant le signe. Le même chiffre se lisait donc
  // de deux façons selon qu’on le regardait ou qu’on l’imprimait — dans le
  // document destiné à être cité, celui des deux qui porte la référence.
  // Dix emplois, tous en pourcentage.
  const nn = (v, suffix = '') => {
    if (v === null || v === undefined || v === '') return '—';
    const n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.'));
    if (!Number.isFinite(n)) return `${v}${suffix}`;
    // L’espace fine insécable ne se pose qu’en français : l’anglais colle le %.
    const liant = suffix === '%' && lang !== 'en' ? ' ' : '';
    return `${formatNumber(n, lang)}${liant}${suffix}`;
  };

  const n=nationalEntry;
  const kpis = [
    ...(display.iso2?[{lbl:L('Observation nationale','National observation'),val:n?.primary?nationalValue(n.primary.source,lang):'—'}]:[]),
    { lbl: L('Stock estimé UN DESA (2024)', 'UN DESA estimated stock (2024)'), val: formatNumber(display.stock, lang) },
    { lbl: L('% pop. nationale', '% national pop.'), val: nn(display.evolution, '%') },
    { lbl: L('Part des femmes', 'Female share'), val: nn(display.female, '%') },

    { lbl: L('Transferts (% PIB)', 'Remittances (% GDP)'), val: nn(display.remittances, '%') },
    { lbl: L('Ouverture visa (AVOI)', 'Visa openness (AVOI)'), val: display.avoi === null || display.avoi === undefined ? '—' : `${display.avoi}/100` },
  ];

  return (
    <div className="hidden pdf-doc">
      {/* En-tête : identité de la plateforme + sujet */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', borderBottom: '1pt solid #0f172a', paddingBottom: '2mm', marginBottom: '3mm' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5mm' }}>
          <BrandMark className="" tone="paper" style={{ width: '8mm', height: '8mm' }} />
          <div>
            <div style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '10pt', letterSpacing: '.04em' }}>AFRICAN MOBILITY HUB</div>
            <div style={{ fontSize: '6.4pt', letterSpacing: '.14em', textTransform: 'uppercase', color: '#64748b' }}>
              {L('Savoirs & Données sur les mobilités', 'Knowledge & Data on mobility')}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5mm', textAlign: 'right' }}>
          <div>
          <div style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '13pt', lineHeight: 1.1 }}>{display.name}</div>
          <div style={{ fontSize: '6.4pt', letterSpacing: '.1em', textTransform: 'uppercase', color: '#64748b' }}>
            {display.isRegion ? L('Profil régional', 'Regional profile') : L('Profil pays', 'Country profile')} · {date}
          </div>
          </div>
          {!display.isRegion && display.iso2 && (
            <CountryFlag iso2={display.iso2} emoji={display.flag} size="lg" className="pdf-drapeau" />
          )}
        </div>
      </div>

      {n?.primary&&<div style={{fontSize:'7.2pt',lineHeight:'1.3',marginBottom:'2mm'}}><b>{L('Source nationale','National source')} :</b> {readBi(n.primary.source.indicator,lang)} · {n.primary.source.referenceDate} · {n.primary.source.institution} · <a href={n.primary.source.url}>{L('Rapport','Report')}</a>. {['birth','citizenship'].filter(k=>n[k]&&n[k].source.observationId!==n.primary.source.observationId).map(k=><span key={k}> {readBi(n[k].source.indicator,lang)} : {nationalValue(n[k].source,lang)} ({n[k].source.referenceDate}).</span>)} {L('Définitions non interchangeables.','Non-interchangeable definitions.')}</div>}
      {/* Bandeau d’indicateurs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '1.8mm', marginBottom: '3.5mm' }}>
        {kpis.map((k, i) => (
          <div key={i} className="kpi">
            <span className="lbl">{k.lbl}</span>
            <span className="val">{k.val}</span>
          </div>
        ))}
      </div>

      <div className="pdf-cols">
        <div className="pdf-block">
          <h2>{L('Démographie & structure', 'Demography & structure')}</h2>
          <table><tbody>
            <tr><th scope="row" className="k">{L('Stock de migrants (2024)', 'Migrant stock (2024)')}</th><td className="v"><Num value={display.stock} lang={lang} /></td></tr>
            <tr><th scope="row" className="k">{L('Part de la population', 'Share of population')}</th><td className="v">{nn(display.evolution, '%')}</td></tr>
            <tr><th scope="row" className="k">{L('Part des femmes', 'Female share')}</th><td className="v">{nn(display.female, '%')}</td></tr>

          </tbody></table>
        </div>

        <div className="pdf-block">
          <h2>{L('Déplacement & protection', 'Displacement & protection')}</h2>
          <table><tbody>
            <tr><th scope="row" className="k">{L('Réfugiés accueillis (HCR 2024)', 'Refugees hosted (UNHCR 2024)')}</th><td className="v">{display.refugees_hosted === null || display.refugees_hosted === undefined ? '—' : <Num value={display.refugees_hosted} lang={lang} />}</td></tr>
            <tr><th scope="row" className="k">{L('Déplacés internes (conflit)', 'IDPs (conflict)')}</th><td className="v"><Num value={display.idp_conflict} lang={lang} /></td></tr>
            <tr><th scope="row" className="k">{L('Déplacés internes (catastrophes)', 'IDPs (disasters)')}</th><td className="v"><Num value={display.idp_disaster} lang={lang} /></td></tr>

          </tbody></table>
        </div>

        <div className="pdf-block">
          <h2>{L('Économie de la mobilité', 'Mobility economy')}</h2>
          <table><tbody>
            <tr><th scope="row" className="k">{L('Transferts de fonds (% PIB)', 'Remittances (% GDP)')}</th><td className="v">{nn(display.remittances, '%')}{display.remittances_year ? ` (${display.remittances_year})` : ''}</td></tr>

          </tbody></table>
        </div>

        <div className="pdf-block">
          <h2>{L('Ouverture des frontières', 'Border openness')}</h2>
          <table><tbody>
            <tr><th scope="row" className="k">{L('Indice AVOI', 'AVOI index')}</th><td className="v">{display.avoi === null || display.avoi === undefined ? '—' : `${display.avoi}/100`}</td></tr>
            {continentalAvoiAvg !== null && continentalAvoiAvg !== undefined && (
              <tr><th scope="row" className="k">{L('Moyenne continentale', 'Continental average')}</th><td className="v">{continentalAvoiAvg}/100</td></tr>
            )}
          </tbody></table>
          {openness && (
            <p style={{ margin: '1.2mm 0 0', fontSize: '7pt', color: '#334155' }}>
              <strong>{tr(visaOpenTiers[openness.tier].label, lang)} — </strong>{tr(openness.note, lang)}
            </p>
          )}
        </div>

        {recs.length > 0 && (
          <div className="pdf-block">
            <h2>{L('Appartenance aux CER', 'REC membership')}</h2>
            <div>{recs.map(r => <span key={r} className="chip">{tr(recNames[r], lang)}</span>)}</div>
            {countryRecNotes[iso] && (
              <Prose style={{ margin: '.8mm 0 0', fontSize: '6.8pt', color: '#92400e' }} lang={lang}>{tr(countryRecNotes[iso], lang)}</Prose>
            )}
          </div>
        )}

        {display.au_treaties && (
          <div className="pdf-block">
            <h2>{L('Instruments de l’UA', 'AU instruments')}</h2>
            <table><tbody>
              {[
                { key: 'constitutive', fr: "Acte constitutif de l’UA", en: 'AU Constitutive Act' },
                { key: 'abuja', fr: "Traité d’Abuja (CEA)", en: 'Abuja Treaty (AEC)' },
                { key: 'refugees_1969', fr: 'Convention réfugiés (1969)', en: 'Refugee Convention (1969)' },
                { key: 'kampala', fr: 'Convention de Kampala (PDI)', en: 'Kampala Convention (IDPs)' },
                { key: 'free_movement', fr: 'Protocole libre circulation', en: 'Free Movement Protocol' },
                { key: 'zlecaf', fr: 'Accord ZLECAf', en: 'AfCFTA Agreement' },
              ].map(t => (
                <tr key={t.key}>
                  <th scope="row" className="k">{tr({ fr: t.fr, en: t.en }, lang)}</th>
                  <td className="v" data-etat={display.au_treaties[t.key] ? 'oui' : 'non'}>{treatyLabel(t.key, display.iso2, lang)} · {tr({fr:'Liste',en:'List'},lang)} {treatyLists[t.key].asOf}</td>
                </tr>
              ))}
            </tbody></table>
          </div>
        )}


        {display.normlex && (
          <div className="pdf-block">
            <h2>{L('Conventions OIT (NORMLEX)', 'ILO conventions (NORMLEX)')}</h2>
            <table><tbody>
              <tr><th scope="row" className="k">{L('Fondamentales', 'Fundamental')}</th><td className="v">{display.normlex.fundamental} / 11</td></tr>
              <tr><th scope="row" className="k">{L('Gouvernance', 'Governance')}</th><td className="v">{display.normlex.governance} / 4</td></tr>
              <tr><th scope="row" className="k">{L('Techniques', 'Technical')}</th><td className="v">{display.normlex.technical}</td></tr>
              <tr><th scope="row" className="k">{L('Total ratifiées', 'Total ratified')}</th><td className="v">{display.normlex.total}</td></tr>
            </tbody></table>
          </div>
        )}

        {display.origDest && (
          <div className="pdf-block">
            <h2>{L('Origines & destinations', 'Origins & destinations')}</h2>
            <p style={{ margin: 0, textAlign: 'justify' }}>{display.origDest}</p>
          </div>
        )}

        {display.iso2 && censusByCountry[display.iso2] && (
          <div className="pdf-block">
            <h2>{L('Recensements de la population', 'Population censuses')}</h2>
            <table><tbody>
              {censusRoundMeta.map((r) => {
                const c = censusMark(censusByCountry[display.iso2][r.key]);
                return (
                  <tr key={r.key}>
                    <th scope="row" className="k">{tr(r.label, lang)}</th>
                    <td className="v" data-etat={c.counted ? 'oui' : undefined}>{c.raw || '—'}</td>
                  </tr>
                );
              })}
            </tbody></table>
          </div>
        )}

        {(display.trigger || display.response || display.impact) && (
          <div className="pdf-block">
            <h2>{L('Chaîne causale', 'Causal chain')}</h2>
            {display.trigger && <p style={{ margin: '0 0 1mm', textAlign: 'justify' }}><strong>{text.modal.trigger} · </strong>{display.trigger}</p>}
            {display.response && <p style={{ margin: '0 0 1mm', textAlign: 'justify' }}><strong>{text.modal.response} · </strong>{display.response}</p>}
            {display.impact && <p style={{ margin: 0, textAlign: 'justify' }}><strong>{text.modal.impact} · </strong>{display.impact}</p>}
          </div>
        )}
      </div>

      {/* LA RESERVE, EN PIED DE PLANCHE.
          Elle ne vit pas dans les colonnes : elle ne porte pas sur une rubrique,
          elle porte sur toutes. Un lecteur qui ne lirait qu une ligne de ce
          dossier doit tout de meme rencontrer la limite qui la gouverne. */}
      <div className="pdf-reserve">
        <strong>{L('Réserve', 'Caveat')} · </strong>
        {L('Les années d’observation ne sont pas alignées d’un champ à l’autre, et ne le seront pas\u202F: chaque mesure porte la sienne. Ce profil se lit ligne à ligne, non comme un instantané.',
           'Observation years are not aligned across fields, and will not be: each measure carries its own. This profile reads line by line, not as a snapshot.')}
      </div>

      {/* Pied de page : provenance et citation */}
      <div style={{ borderTop: '1pt solid #0f172a', marginTop: '3mm', paddingTop: '1.8mm', fontSize: '6.4pt', color: '#475569' }}>
        <div style={{ marginBottom: '.8mm' }}><strong>{L('Sources', 'Sources')} · </strong>{text.modal.data_source}</div>
        <div style={{ marginBottom: '.8mm' }}><strong>{L('Citation', 'Citation')} · </strong><em>{tr(PRINT_CITATION, lang)}</em></div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>African Mobility Hub — {siteUrl}</span>
          <span>© 2026 Yassine Ben Mokhtar · {L('Généré le', 'Generated')} {date}</span>
        </div>
      </div>
    </div>
  );
};

// Full provenance is loaded only in the print-ready country view, never at landing.
const DeferredPdfCountryDossier=React.lazy(()=>import('./data/nationalIndex.js').then(({nationalIndex})=>({default:props=><PdfCountryDossier {...props} nationalEntry={nationalIndex[props.display?.iso2]}/> })));
const PrintCitationFooter = ({lang,sectionLabel,siteUrl}) => {
  const printDate = new Date().toLocaleDateString(tr({ fr: 'fr-FR', en: 'en-US' }, lang), { year: 'numeric', month: 'long', day: 'numeric' });
  return (
    <div className="hidden print:block mt-8 pt-4 border-t-2 border-slate-900 break-inside-avoid">
      <div className="flex items-center gap-2 mb-1.5">
        <Globe className="w-3.5 h-3.5 text-slate-700" />
        <span className="font-serif font-bold text-slate-900 text-xs">African Mobility Hub</span>
        {sectionLabel && <span className="text-slate-400 text-[10px]">— {sectionLabel}</span>}
      </div>
      <p className="text-[10px] text-slate-600">{siteUrl}</p>
      <p className="text-[10px] text-slate-600 mt-1.5 leading-relaxed">
        {tr({ fr: 'Citation suggérée : ', en: 'Suggested citation: ' }, lang)}
        <span className="italic">{tr(PRINT_CITATION, lang)}</span>
      </p>
      <p className="text-[9px] text-slate-400 mt-1.5">
        {tr({ fr: 'Document généré le', en: 'Document generated on' }, lang)} {printDate} — © 2026 Yassine Ben Mokhtar
      </p>
    </div>
  );
};

// Toute institution dont une donnée ou une série est effectivement citée sur la plateforme
// doit figurer ici. `src: null` => repli automatique sur les initiales (pas d’emblème
// librement licencié disponible). Vérifié contre les champs `sources` de tout le site.
const institutionLogos = [
  { key: 'un', name: "United Nations", src: "/logos/un.svg" },
  { key: 'worldbank', name: "World Bank", src: "/logos/worldbank.svg" },
  { key: 'au', name: "African Union", src: "/logos/au-display.webp" },
  { key: 'unhcr', name: "UNHCR", src: "/logos/unhcr.svg" },
  { key: 'ilo', name: "OIT", full: "OIT / ILO — NORMLEX", src: null },   // embleme officiel a recuperer aupres de l’OIT : le fichier Commons portant ce sigle est celui d’un motoriste allemand
  { key: 'iom', name: "IOM", src: "/logos/iom.png" },
  { key: 'afdb', name: "AfDB", src: "/logos/afdb.svg" },
  { key: 'oecd', name: "OECD", src: "/logos/oecd-display.webp" },
  { key: 'idmc', name: "IDMC", src: "/logos/idmc.svg" },
  { key: 'uneca', name: "UNECA", src: "/logos/uneca.svg" },
  { key: 'undp', name: "UNDP", src: "/logos/undp.png" },
  { key: 'who', name: "WHO", src: "/logos/who.svg" },
  { key: 'knomad', name: "KNOMAD", src: null }, // programme hébergé par la Banque mondiale : pas d’emblème distinct accessible
  { key: 'mmc', name: "Mixed Migration Centre", src: "/logos/mmc.png" },
  { key: 'afrobarometer', name: "Afrobarometer", src: "/logos/afrobarometer.png" },
  { key: 'iss', name: "ISS", full: "ISS African Futures", src: "/logos/iss.svg" },
  { key: 'icmpd', name: "ICMPD", src: "/logos/icmpd-display.webp" },
  { key: 'eurostat', name: "Eurostat", src: "/logos/eurostat.png" },
  { key: 'frontex', name: "Frontex", src: "/logos/frontex.svg" },
  { key: 'moibrahim', name: "Mo Ibrahim Foundation", full: "Mo Ibrahim Foundation — IIAG", src: "/logos/moibrahim.svg" },
  { key: 'ecjrc', name: "EC JRC", full: "Commission européenne — Centre commun de recherche (JRC/KCMD)", src: "/logos/ec-jrc.svg" },
  // Trois sources citees dans les fiches mais absentes du bandeau : le bandeau
  // annonce « les sources institutionnelles suivantes », il doit donc les
  // porter toutes. Emblemes officiels a recuperer.
  { key: 'unodc', name: "UNODC", full: "ONUDC / UNODC — Global Study on Smuggling of Migrants", src: "/logos/unodc.jpg" },
  { key: 'unesco', name: "UNESCO", full: "UNESCO — Global Education Monitoring", src: "/logos/unesco.svg" },
];

// Emblèmes officiels des huit CER — Wikimedia Commons pour la plupart, sites officiels
// des organisations pour COMESA (comesa.int) et CEEAC (ceeac-eccas.org).
// Usage identificatoire des marques institutionnelles citées comme sources.


const InstitutionLogo = ({ name, src, className = "max-h-8 max-w-full" }) => {
  const [failed,setFailed]=useState(null);
  if(!src || failed===src){
    const initials = name.includes(' ') ? name.split(/\s+/).map(w => w[0]).slice(0, 3).join('') : name;
    return <span role="img" aria-label={name} className="font-serif font-bold text-slate-400 text-xs tracking-wide">{initials}</span>;
  }
  return <img src={src} alt={name} decoding="async"
    onError={()=>setFailed(src)}
    className={`${className} object-contain grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300`}/>;

};

// LE BANDEAU DES SOURCES INSTITUTIONNELLES
// ===========================================================================
// Vingt-trois logos posés dans une grille qui se replie : sur un écran large
// c'est trois rangées inégales, et sur un téléphone une colonne de vingt-trois
// lignes. Aucune des deux ne se regarde — on les compte plutôt qu'on ne les
// lit, et la dernière rangée finit toujours par un trou.
//
// Ils défilent donc en continu, sur une seule ligne. C'est un motif ordinaire
// du web, et c'est justement pour cela qu'il convient : le lecteur sait
// immédiatement qu'il s'agit d'un ensemble dont il voit une partie, et la
// bande occupe une hauteur constante quelle que soit la largeur.
//
// Trois choses le rendent utilisable, et sans elles ce serait un bandeau
// publicitaire :
//   · il s'arrête au survol ET au focus clavier, pour qu'un logo puisse être
//     lu et son intitulé consulté ;
//   · sous `prefers-reduced-motion` il ne défile pas du tout — il retombe sur
//     la grille repliée d'avant, qui reste la forme honnête à l'arrêt ;
//   · la seconde copie de la liste est masquée aux lecteurs d'écran, qui
//     annonceraient sinon quarante-six sources pour vingt-trois.

// ============================================================================
// 2. DONNÉES STATIQUES
// ============================================================================

const t = {
    fr: {
      title: "African Mobility Hub",
      subtitle: "Savoirs & Données",
      desc: "Recherche indépendante sur les mobilités humaines, les dynamiques démographiques et la gouvernance depuis les réalités africaines.",
      sidebar: { title: "Niveaux d’Analyse", subregion: "Sous-région", search: "Rechercher un pays…" },
      all_regions: "Toute l’Afrique",
      perspectives: { continent: "Perspective Continentale", subregion: "Perspective Sous-Régionale" },
      badge: { regional: "Données Macro-Régionales & Gouvernance UA", country: "Profil National" },
      regions: {
        af_med: "Afrique du Nord", 
        af_west: "Afrique de l’Ouest", 
        af_south: "Afrique australe", 
        af_east: "Afrique de l’Est", 
        af_central: "Afrique centrale"
      },
      metrics: { stock: "Stock Total (2024)", female: "Parité (Femmes % 2024)", evolution: "Part Pop. Nationale (2024)" },
      comparative_view_title: "Analyse comparative : transition démographique & résilience Sud-Sud",
      comparative_view_desc:"Le stock régional additionne les effectifs des pays couverts. La part des femmes est pondérée par ces effectifs. La médiane des transferts accorde le même poids à chaque pays renseigné.",
      modal: {
        close: "Fermer", tabs: { demo: "Démographie", geo: "Géographie & Flux", econ: "Économie", rights: "Droits & engagements" },
        south_view: "Données régionales",
        evo_title: "Évolution de la population migrante", parity: "Part des femmes parmi les migrants", retention_title: "Maintien en Afrique",
        orig_dest_title: "Origines et destinations", econ_title: "Transferts personnels reçus",
        causal_chain: "Contexte", trigger: "Facteur", response: "Mobilités", impact: "Conséquences",
        data_source: "UN DESA (2024) · IDMC (2026) · HCR (2024) · BAD et CUA (2026) · OIT, NORMLEX (consultation 2026)", export_csv: "Exporter (CSV)", export_pdf: "Rapport (PDF)",
        raw_data_title: "Fiche de données", infographic_title: "Répartition des mobilités",
        idp_title: "Protection et déplacements forcés", idp_desc: "Les personnes déplacées internes restent dans leur pays. Les réfugiés sont comptés dans le pays d’asile.",
        idp_conflict: "Déplacés internes liés aux conflits", idp_disaster: "Déplacés internes liés aux catastrophes",
        hcr_hosted: "Réfugiés accueillis",
        avoi_title: "Ouverture des visas", avoi_desc: "L’indice mesure les conditions d’entrée des ressortissants des autres pays africains.",
        au_instruments: "Instruments de l’Union africaine"
      },
      sections: { 
        debunk: "Vérification des affirmations", 
        global: "Perspective globale des stocks migratoires (UNDESA, 2024)", 
        data: "Cadre d’indicateurs recommandés", 
        sdg_gcm: "Alignement ODD (SDGs 2030) & Pactes Mondiaux (GCM / GCR 2018)",
        about_title: "À propos du projet", 
        method_title: "Méthode et sources des données" 
      },
      // Le champ `plain` de chaque section n’est plus rendu : le bloc
      // « Définition » a été retiré du bandeau (il redisait le descriptif, ou
      // définissait un mot que les « Repères » définissent déjà). Les textes
      // restent ici, traduits, tant qu’on n’a pas décidé de les supprimer.
      headers: {
        climat: {
          plain: "Une catastrophe, ici, c’est une inondation, une sécheresse, un cyclone ou un séisme. On compte les gens qu’elle chasse de chez eux sans qu’ils quittent leur pays."
        },
        corridors: {
          plain: "Un corridor est un espace de circulation entre territoires. Les lieux de résidence et les trajets mesurent des réalités différentes."
        },
        evidence: {
          plain: "Chaque dossier confronte un énoncé aux données, sans mesurer la fréquence de celui-ci."
        },
        data: {
          plain: "Les mesures et documents disponibles sont recensés par pays, avec leurs limites."
        },
        home: {
          plain: "Cette plateforme rassemble et vérifie les chiffres sur les migrations africaines, puis les met en accès libre. Vous pouvez explorer un pays, examiner une affirmation entendue quelque part, ou télécharger les données."
        },
        governance: {
          plain: "Les règles de l’Union africaine, des communautés régionales et des États sont documentées. Leur application effective demande des observations distinctes."
        },
        library: {
          plain: "Recherchez un rapport, une base de données ou un ouvrage. Le lexique précise les définitions utilisées sur la plateforme."
        },
        labour: {
          plain: "Les mobilités de travail participent aux économies africaines. Cette section présente la population active migrante et les engagements en matière de droits du travail."
        },
        forced: {
          plain: "Les déplacements peuvent se produire à l’intérieur d’un pays ou au-delà d’une frontière. Les premiers échappent aux stocks de migration internationale, mais sont documentés notamment par IDMC et le HCR selon leurs périmètres."
        },
        glossary: {
          plain: "La portée d’une définition dépend de son contexte juridique, statistique ou théorique."
        },
        about: {
          plain: "Qui produit cette plateforme, pourquoi, et avec quels moyens. Elle est adossée à une thèse de doctorat et reste indépendante de toute institution."
        },
        methodology: {
          plain: "D’où viennent les chiffres, comment ils ont été vérifiés, et ce que la plateforme ne peut pas dire. Chaque donnée est traçable jusqu’à sa source."
        }
      },
      global_stats: {
        world: "Total Mondial (2024)", europe: "Europe (2024)", asia: "Asie (2024)", na: "Amérique du Nord (2024)", africa: "Afrique (2024)", latam: "Amérique Latine (2024)", share: "Part mondiale :",
        note: "En 2024, les 54 pays de l’Atlas accueillaient ensemble 28,9 millions de migrants internationaux selon les estimations d’UN DESA."
      },
      sdg_section: {
        title: "Ancrage International : ODD (2030), GCM (2018) & GCR (2018)",
        subtitle: "L’Agenda 2030 de l’ONU, le Pacte de Marrakech pour les migrations (GCM) et le Pacte sur les Réfugiés (GCR).",
        tab_sdg: "Objectifs de développement durable (ODD)",
        tab_gcm: "Pacte mondial pour les migrations (GCM)",
        tab_gcr: "Pacte mondial sur les réfugiés (GCR)",
        sdg_desc: "L’Agenda 2030 inscrit les mobilités dans plusieurs objectifs : travail, éducation, protection, transferts et production statistique.",
        gcm_desc: "Adopté à Marrakech en 2018, le Pacte mondial pour des migrations sûres, ordonnées et régulières énonce 23 objectifs de coopération. Il est juridiquement non contraignant et s’inscrit dans le cadre du droit international.",
        gcr_desc: "Affirmé en 2018, le Pacte mondial sur les réfugiés organise une coopération volontaire pour un partage plus équitable des responsabilités. Fin 2025, les pays à revenu faible ou intermédiaire accueillaient 68 % des réfugiés et autres personnes ayant besoin d’une protection internationale selon le HCR.",
        link_text: "Accéder au portail officiel",
        sdg_points: [
          { goal: 10, title: "Cible 10.7 (Gouvernance des migrations)", desc: "Faciliter une migration ordonnée, sûre, régulière et responsable grâce à des politiques planifiées et bien gérées. La cible migratoire de l’Agenda 2030, suivie par 4 indicateurs (coûts de recrutement, gouvernance, sécurité des parcours, réfugiés)." },
          { goal: 10, title: "Cible 10.c (Réduction des coûts de transfert)", desc: "Ramener à moins de 3 % les coûts de transaction des envois de fonds des diasporas (Banque mondiale)." },
          { goal: 17, title: "Cible 17.18 (Désagrégation des données)", desc: "Renforcer, d’ici à 2020, l’appui aux capacités statistiques des pays en développement afin de produire des données fiables, notamment ventilées selon le statut migratoire." },
          { goal: 8, title: "Cible 8.8 (Droits des travailleurs migrants)", desc: "Protéger les droits du travail et promouvoir un environnement sûr pour tous les travailleurs migrants, en particulier les femmes (OIT)." },
          { goal: 4, title: "Cible 4.b (Mobilité étudiante & bourses)", desc: "Développer les bourses offertes aux pays en développement pour l’enseignement supérieur — un vecteur direct de circulation intra-africaine et Sud-Sud des compétences." },
          { goal: 16, title: "Cible 16.9 (Identité légale pour tous)", desc: "Garantir à tous une identité juridique, notamment via l’enregistrement des naissances — condition préalable à l’accès aux documents de voyage et à la mobilité régulière." }
        ],
        gcm_objectives_list: [
          { num: "Obj. 1", title: "Données factuelles", desc: "Recueillir et utiliser des données factuelles et ventilées pour l’élaboration de politiques." },
          { num: "Obj. 2", title: "Causes structurelles", desc: "Minimiser les facteurs défavorables et structurels qui poussent les personnes à quitter leur pays." },
          { num: "Obj. 3", title: "Information et orientation", desc: "Fournir aux migrants des informations exactes et en temps voulu à toutes les étapes de la migration." },
          { num: "Obj. 4", title: "Preuve d’identité légale", desc: "Veiller à ce que tous les migrants disposent d’une preuve d’identité légale et de documents adéquats." },
          { num: "Obj. 5", title: "Voies de migration régulière", desc: "Améliorer et élargir les voies d’accès à la migration régulière et sûre." },
          { num: "Obj. 6", title: "Recrutement équitable", desc: "Favoriser un recrutement équitable et éthique et interdire les frais facturés aux travailleurs." },
          { num: "Obj. 7", title: "Vulnérabilités", desc: "Réduire les vulnérabilités dans le contexte de la migration à travers des réponses axées sur les droits." },
          { num: "Obj. 8", title: "Sauver des vies", desc: "Saluer et intensifier la recherche et le sauvetage conjoints des migrants en détresse." },
          { num: "Obj. 9", title: "Trafic illicite", desc: "Renforcer la coopération internationale pour lutter contre le trafic illicite de migrants." },
          { num: "Obj. 10", title: "Traite des êtres humains", desc: "Prévenir et combattre la traite dans le contexte de la migration internationale." },
          { num: "Obj. 11", title: "Gestion des frontières", desc: "Gérer les frontières de manière intégrée, sûre et coordonnée tout en respectant les droits." },
          { num: "Obj. 12", title: "Séjour régulier", desc: "Accroître la certitude et la prévisibilité des procédures de migration pour un séjour régulier." },
          { num: "Obj. 13", title: "Détention administrative", desc: "Recourir à la détention des migrants qu’en dernier ressort et chercher des solutions alternatives." },
          { num: "Obj. 14", title: "Protection consulaire", desc: "Renforcer la protection, l’assistance et la coopération consulaires." },
          { num: "Obj. 15", title: "Services de base", desc: "Garantir aux migrants l’accès aux services de base (santé, éducation, protection sociale)." },
          { num: "Obj. 16", title: "Intégration et cohésion", desc: "Favoriser l’inclusion à long terme et la cohésion sociale dans les sociétés d’accueil." },
          { num: "Obj. 17", title: "Élimination des discriminations", desc: "Éliminer toutes les formes de discrimination et promouvoir un discours public factuel." },
          { num: "Obj. 18", title: "Compétences", desc: "Investir dans le développement des compétences et faciliter la reconnaissance mutuelle des qualifications." },
          { num: "Obj. 19", title: "Diasporas", desc: "Créer conditions propices pour que les diasporas contribuent pleinement au développement durable." },
          { num: "Obj. 20", title: "Transferts de fonds", desc: "Promouvoir des transferts de fonds rapides, sûrs et moins coûteux et stimuler l’inclusion financière." },
          { num: "Obj. 21", title: "Retour et réadmission", desc: "Coopérer pour assurer un retour et une réadmission sûrs et dignes, ainsi qu’une réintégration durable." },
          { num: "Obj. 22", title: "Sécurité sociale", desc: "Établir des mécanismes de portabilité des droits sociaux et des prestations de retraite." },
          { num: "Obj. 23", title: "Coopération internationale", desc: "Renforcer la coopération internationale et les partenariats mondiaux pour une migration sûre." }
        ],
        gcr_objectifs: [
          { title: "1. Alléger la pression sur les pays d’accueil", desc: "Soutenir les pays et collectivités accueillant des réfugiés, selon les besoins et capacités documentés." },
          { title: "2. Renforcer l’autonomie des réfugiés", desc: "Favoriser l’accès au marché du travail national et sortir des logiques de camps fermés." },
          { title: "3. Élargir les solutions dans les pays tiers", desc: "Accroître les voies régulières (réinstallation, parrainage, visas d’études et de travail)." },
          { title: "4. Soutenir les conditions de retour", desc: "Créer un cadre favorable aux retours volontaires, sûrs et dignes lorsque la situation le permet." }
        ]
      },
      indicator_desc: "Douze propositions d’indicateurs issues de la recherche doctorale, pour documenter les mobilités, leur gouvernance et les données à recueillir sur le terrain.",
      download_indicators: "Télécharger la matrice (CSV)",

      about: {
        intro_title: "À propos du projet",
        intro_subtitle: "Une infrastructure ouverte pour comprendre les mobilités africaines",
        intro_p1: "African Mobility Hub rassemble des données publiques sur les migrations et les déplacements dans 54 pays africains.",
        intro_p2: "Les cartes, les fiches pays et les tableaux permettent de passer d’une comparaison continentale à l’examen d’un pays.",
        intro_p3: "Les sources couvrent la démographie, le travail, les transferts de fonds, la protection, les politiques publiques et le droit.",
        
        research_title: "Harmonisation des sources",
        research_p1: "Les instituts nationaux, les organisations régionales et les agences internationales publient leurs résultats selon des calendriers différents.",
        research_p2: "Deux séries consacrées au même pays peuvent retenir des populations différentes. Une enquête peut distinguer les résidents selon le lieu de naissance, une autre selon la nationalité.",
        research_p3: "Le Hub indique les définitions retenues et les limites des rapprochements entre séries.",
        research_p4: "Les calculs et les choix de classement du Hub relèvent de sa responsabilité éditoriale.",

        data_title: "Producteurs de données",
        data_p1: "Les instituts nationaux dénombrent les populations selon les règles de résidence ou de présence du recensement. Les administrations enregistrent des titres délivrés et les enquêtes recueillent les expériences et les intentions des personnes interrogées. Chaque méthode répond à une question différente.",
        data_list: [
          { name: "Commission de l’Union africaine (CUA)", url: "https://au.int/fr", logo: "au" },
          { name: "Nations Unies — UN DESA", url: "https://www.un.org/development/desa/pd/content/international-migrant-stock", logo: "un" },
          { name: "HCR — Statistiques sur les réfugiés", url: "https://www.unhcr.org/refugee-statistics/", logo: "unhcr" },
          { name: "Organisation internationale pour les migrations (OIM)", url: "https://www.iom.int/", logo: "iom" },
          { name: "Organisation internationale du travail — NORMLEX", url: "https://normlex.ilo.org/", logo: "ilo" },
          { name: "Banque mondiale", url: "https://data.worldbank.org/", logo: "worldbank" },
          { name: "KNOMAD — Transferts de fonds & développement", url: "https://www.knomad.org/", logo: "knomad" },
          { name: "Banque africaine de développement (BAD)", url: "https://www.afdb.org/fr", logo: "afdb" },
          { name: "Commission économique pour l’Afrique (CEA)", url: "https://www.uneca.org/", logo: "uneca" },
          { name: "Internal Displacement Monitoring Centre (IDMC)", url: "https://www.internal-displacement.org/", logo: "idmc" },
          { name: "Fondation Mo Ibrahim — IIAG", url: "https://mo.ibrahim.foundation/our-research/iiag", logo: "moibrahim" },
          { name: "Mixed Migration Centre — 4Mi", url: "https://mixedmigration.org/", logo: "mmc" },
          { name: "Afrobarometer", url: "https://www.afrobarometer.org/", logo: "afrobarometer" },
          { name: "OCDE", url: "https://data.oecd.org/", logo: "oecd" },
          { name: "Commission européenne — JRC / KCMD", url: "https://knowledge4policy.ec.europa.eu/migration-demography_en", logo: "ecjrc" },
          { name: "Communautés économiques régionales africaines", url: "https://au.int/en/recs", logo: null },
          { name: "Instituts nationaux de statistique", url: null, logo: null }
        ],
        data_p2: "Chaque jeu de données conserve sa source d’origine. Lorsque les estimations diffèrent, le Hub documente les écarts, leurs définitions, leurs dates et les méthodes qui peuvent les expliquer. Les limites de comparaison sont précisées.",
        data_p3: "Le Hub ne produit pas de statistiques officielles. Il rassemble et met en perspective des statistiques publiques ; ses propres calculs et analyses sont identifiés comme tels.",

        south_title: "Lacunes de couverture statistique",
        south_p1: "Les données nationales et internationales couvrent inégalement les dimensions des mobilités. Le Hub accorde une place prioritaire aux réalités africaines et aux relations entre les Suds :",
        south_list: [
          "Les migrations intra-africaines",
          "Les mobilités Sud-Sud",
          "Les communautés économiques régionales africaines",
          "Les instruments juridiques continentaux",
          "Les politiques africaines de mobilité",
          "Les corridors régionaux",
          "Les diasporas",
          "Les déplacements internes",
          "Les connaissances produites depuis les institutions et les chercheurs des Suds"
        ],
        south_p2: "À plus long terme, cette approche a vocation à être progressivement étendue à d’autres régions du monde, notamment l’Amérique latine, les Caraïbes et l’Asie.",

        evolution_title: "État du projet",
        evolution_p1: "Le projet évolue, enrichi au fil de la recherche. Plutôt que d’annoncer une feuille de route indistincte, la plateforme distingue ici ce qui est effectivement disponible de ce qui reste à construire.",
        evolution_done: [
          "Un observatoire des narratifs, confrontant les affirmations courantes aux données",
          "Des profils détaillés pour les 54 pays et les 5 sous-régions de l’UA",
          "Des fiches pour les 8 communautés économiques régionales, cartes à l’appui",
          "Un référentiel des instruments juridiques africains et de leurs ratifications",
          "Une matrice comparée des régimes d’entrée et de séjour des 54 pays",
          "Une bibliothèque documentaire et un glossaire bilingue référencés",
          "Des exports CSV pour chaque jeu de données affiché",
          "Des dossiers PDF citables, source et référence intégrées"
        ],
        evolution_next: [
          "Des séries chronologiques harmonisées au-delà des points de comparaison 1990 et 2024",
          "Des tableaux de bord thématiques (travail, climat, protection)",
          "La collecte pilote des indicateurs alternatifs proposés dans la Méthodologie",
          "Une extension progressive à d’autres régions des Suds"
        ],
        evolution_p2: "L’objectif est de construire progressivement une infrastructure de référence pour l’étude des mobilités humaines africaines.",

        founder_title: "Auteur du projet",
        founder_p1: "Yassine Ben Mokhtar, docteur en science politique et chercheur en relations internationales, a fondé African Mobility Hub.",
        founder_p2: "Ses recherches portent sur la gouvernance des migrations en Afrique et les relations entre institutions continentales, régionales et nationales.",
        founder_p3: "Ses travaux sont présentés séparément des publications des organismes producteurs de données.",
        founder_p4: "Les analyses, interprétations et éventuelles erreurs relèvent de la seule responsabilité de son auteur et n’engagent aucune institution avec laquelle il a collaboré.",

        collab_title: "Collaboration et contact",
        collab_p1: "Les collaborations académiques, institutionnelles et techniques sont bienvenues, notamment pour confronter les observations de terrain, documenter les désaccords et partager les résultats de recherche.",
        contact_p: "Pour toute question, proposition de collaboration ou contribution au projet :",
        disclaimer: "African Mobility Hub est un projet indépendant en développement actif. Les contenus, fonctionnalités et jeux de données sont régulièrement enrichis afin d’améliorer la couverture, la qualité et l’accessibilité des informations disponibles.",
        
        citation_title: "Pour citer ce projet :",
        citation_text: "Ben Mokhtar, Y. (2026). African Mobility Hub. Données et analyses sur les mobilités africaines. https://souths-mobility.vercel.app/"
      },
      method: { 
        summary: "Le Hub rassemble des séries publiques, calcule des indicateurs dérivés et documente ses propres compilations.",
        m1: "Chaque série doit être lue avec la définition et la couverture de son producteur. Les calculs du Hub sont distincts des résultats publiés.",
        m2: "Les fiches couvrent 54 pays. Les comparaisons mondiales conservent les regroupements de la source, notamment la distinction entre Afrique subsaharienne et Afrique du Nord.",
        m3: "L’année de référence indique quand la situation a été observée. Le rapport peut paraître plus tard. Un même tableau peut réunir plusieurs millésimes.",
        m4: "Les cartes quantitatives classent les pays selon les valeurs disponibles pour chaque indicateur. Les seuils restent identiques lors d’un zoom régional. Les valeurs égales restent dans la même classe.",
        m5: "Signature, ratification, dépôt et entrée en vigueur ont des effets distincts. Pour vérifier une situation juridique, consultez les clauses finales du texte et la liste de statut du dépositaire.",
        m6: "Pour reproduire une comparaison, conservez le fichier exporté, sa date de consultation, le périmètre et le millésime de chaque série.",
        sources_title: "Accès aux jeux de données, rapports & cadres juridiques :",
        s1: "Union africaine & CUA / OIT / OIM / CEA - 3e Rapport sur les statistiques migratoires (2021)",
        s2: "UNDESA - Stock migratoire mondial (2024)",
        s3: "UNHCR - Global Trends Report (2025)",
        s4: "IDMC · GRID 2026",
        s5: "OIM - World Migration Report (2024)",
        s6: "OIT NORMLEX — Normes internationales du travail (consultation 2026)",
        s7: "Union africaine — Traités, conventions et protocoles (2025)",
        s8: "Banque mondiale — Base de données des transferts de fonds (2024)"
      },
      myth: "Postulat", reality: "Donnée Factuelle",
      footer: { tag: "Les données proviennent de recensements, d’enquêtes et de registres administratifs. Le Hub en documente le périmètre et propose ses propres calculs et analyses." },
      analysis_title: "Tableau de bord détaillé", analysis_btn: "Accéder au rapport"
    },
    en: {
      title: "African Mobility Hub", subtitle: "Knowledge & Data",
      desc: "Independent research on human mobility, demographic change and governance, grounded in African realities.",
      sidebar: { title: "Analysis Levels", subregion: "Sub-region", search: "Search country…" },
      all_regions: "All Africa",
      perspectives: { continent: "Continental Perspective", subregion: "Sub-regional Perspective" },
      badge: { regional: "Macro-Regional Data & AU Governance", country: "National Profile" },
      regions: { 
        af_med: "Northern Africa", 
        af_west: "West Africa", 
        af_south: "Southern Africa", 
        af_east: "East Africa", 
        af_central: "Central Africa" 
      },
      metrics: { stock: "Total Stock (2024)", female: "Parity (Women % 2024)", evolution: "Nat. Pop. Share (2024)" },
      comparative_view_title: "Comparative Analysis: Demographic Transition & South-South Resilience",
      comparative_view_desc:"Regional stocks sum country counts. Women’s shares are weighted by migrant stocks. The remittance median gives equal weight to each reporting country.",
      modal: { 
        close: "Close", tabs: { demo: "Demography", geo: "Geography & Flows", econ: "Economy", rights: "Rights & commitments" }, 
        south_view:"Regional data", evo_title:"Migrant population over time", parity:"Women among international migrants", retention_title:"Staying in Africa", orig_dest_title:"Origins and destinations", econ_title:"Personal remittances received",
        causal_chain:"Context", trigger:"Driver", response:"Mobility", impact:"Effects",
        data_source:"UN DESA (2024) · IDMC (2026) · UNHCR (2024) · AfDB and AUC (2026) · ILO, NORMLEX (consulted 2026)", export_csv:"Export (CSV)", export_pdf:"Report (PDF)",
        raw_data_title:"Data profile", infographic_title:"Mobility patterns",
        idp_title:"Protection and forced displacement", idp_desc:"Internally displaced people remain in their own country. Refugees are counted in their country of asylum.",
        idp_conflict:"People internally displaced by conflict", idp_disaster:"People internally displaced by disasters",
        hcr_hosted:"Refugees hosted",
        avoi_title:"Visa openness", avoi_desc:"The index measures entry requirements for citizens of other African countries.",
        au_instruments:"African Union instruments"
      },
      sections: { 
        debunk: "Assessment of claims", 
        global: "Global Perspective of Migrant Stocks (UNDESA, 2024)", 
        data: "Recommended Indicators Framework", 
        sdg_gcm: "SDG Alignment (SDGs 2030) & Global Compacts (GCM / GCR 2018)",
        about_title: "About the Project", 
        method_title: "Methods and data sources" 
      },
      // Le champ `plain` de chaque section n’est plus rendu : le bloc
      // « Définition » a été retiré du bandeau (il redisait le descriptif, ou
      // définissait un mot que les « Repères » définissent déjà). Les textes
      // restent ici, traduits, tant qu’on n’a pas décidé de les supprimer.
      headers: {
        climat: {
          plain: "A disaster here means a flood, a drought, a cyclone or an earthquake. The count is of people it drives from home without their leaving the country."
        },
        corridors: {
          plain: "A corridor is an area of movement between territories. Places of residence and journeys measure different realities."
        },
        evidence: {
          plain: "Each dossier assesses a claim against the evidence without measuring how common that claim is."
        },
        data: {
          plain: "Available measures and documents are recorded by country, with their limitations."
        },
        home: {
          plain: "This platform gathers and checks the figures on African migration, then opens them to everyone. You can explore a country, examine a claim you heard somewhere, or download the data."
        },
        governance: {
          plain: "The rules adopted by the African Union, regional communities and states are documented. Their effective implementation requires separate evidence."
        },
        library: {
          plain: "Find reports, datasets and books. The glossary explains how the platform defines key terms."
        },
        labour: {
          plain: "Labour mobility contributes to African economies. This section presents migrant labour-force data and commitments on labour rights."
        },
        forced: {
          plain: "Displacement can take place within a country or across a border. The former is excluded from international migrant stocks but is documented by IDMC and UNHCR within their respective scopes."
        },
        glossary: {
          plain: "The scope of a definition depends on its legal, statistical or theoretical context."
        },
        about: {
          plain: "Who produces this platform, why, and with what resources. It is grounded in doctoral research and remains independent of any institution."
        },
        methodology: {
          plain: "Where the figures come from, how they were checked, and what the platform cannot tell you. Every data point is traceable back to its source."
        }
      },
      global_stats: {
        world: "Global Total (2024)", europe: "Europe (2024)", asia: "Asia (2024)", na: "North America (2024)", africa: "Africa (2024)", latam: "Latin America (2024)", share: "Global share:",
        note: "In 2024, the 54 countries in the Atlas hosted a combined 28.9 million international migrants according to UN DESA estimates."
      },
      sdg_section: {
        title: "International Frameworks: SDGs (2030), GCM (2018) & GCR (2018)",
        subtitle: "The UN 2030 Agenda, the Marrakech Global Compact for Migration (GCM), and the Global Compact on Refugees (GCR).",
        tab_sdg: "Sustainable Development Goals (SDGs)",
        tab_gcm: "Global Compact for Migration (GCM)",
        tab_gcr: "Global Compact on Refugees (GCR)",
        sdg_desc: "The 2030 Agenda addresses mobility across several goals: work, education, protection, remittances and statistical production.",
        gcm_desc: "Adopted in Marrakech in 2018, the Global Compact for Safe, Orderly and Regular Migration sets out 23 cooperation objectives. It is legally non-binding and operates within international law.",
        gcr_desc: "Affirmed in 2018, the Global Compact on Refugees establishes voluntary cooperation for more equitable responsibility sharing. At end-2025, low- and middle-income countries hosted 68% of refugees and other people in need of international protection according to UNHCR.",
        link_text: "Access official portal",
        sdg_points: [
          { goal: 10, title: "Target 10.7 (Migration Governance)", desc: "Facilitate orderly, safe, regular and responsible migration through planned and well-managed policies. The centerpiece migration target of the 2030 Agenda, tracked through 4 indicators (recruitment costs, governance, safe journeys, refugees)." },
          { goal: 10, title: "Target 10.c (Remittance Costs)", desc: "Reduce transaction costs of diaspora remittances to less than 3% (World Bank)." },
          { goal: 17, title: "Target 17.18 (Data Disaggregation)", desc: "By 2020, strengthen statistical capacity support to developing countries to produce reliable data, including disaggregation by migratory status." },
          { goal: 8, title: "Target 8.8 (Migrant Workers' Rights)", desc: "Protect labor rights and promote safe working environments for all migrant workers, particularly women (ILO)." },
          { goal: 4, title: "Target 4.b (Student Mobility & Scholarships)", desc: "Expand scholarships available to developing countries for higher education — a direct vector of intra-African and South-South skills circulation." },
          { goal: 16, title: "Target 16.9 (Legal Identity for All)", desc: "Provide legal identity for all, including birth registration — a prerequisite for accessing travel documents and regular mobility." }
        ],
        gcm_objectives_list: [
          { num: "Obj. 1", title: "Factual Data", desc: "Collect and utilize factual and disaggregated data for policy making." },
          { num: "Obj. 2", title: "Structural Drivers", desc: "Minimize adverse drivers and structural factors that compel people to leave their country." },
          { num: "Obj. 3", title: "Information & Guidance", desc: "Provide migrants with accurate and timely information at all stages of migration." },
          { num: "Obj. 4", title: "Legal Identity", desc: "Ensure that all migrants have proof of legal identity and adequate documentation." },
          { num: "Obj. 5", title: "Regular Pathways", desc: "Enhance availability and flexibility of pathways for regular migration." },
          { num: "Obj. 6", title: "Fair Recruitment", desc: "Facilitate fair and ethical recruitment and safeguard conditions that secure decent work." },
          { num: "Obj. 7", title: "Vulnerabilities", desc: "Address and reduce vulnerabilities in migration through rights-based approaches." },
          { num: "Obj. 8", title: "Save Lives", desc: "Save lives and establish coordinated international efforts on missing migrants." },
          { num: "Obj. 9", title: "Smuggling", desc: "Strengthen the transnational response to smuggling of migrants." },
          { num: "Obj. 10", title: "Human Trafficking", desc: "Prevent, combat and eradicate trafficking in persons in the context of international migration." },
          { num: "Obj. 11", title: "Border Management", desc: "Manage borders in an integrated, secure and coordinated manner while safeguarding rights." },
          { num: "Obj. 12", title: "Regular Stay", desc: "Strengthen certainty and predictability in migration procedures for adequate screening and referral." },
          { num: "Obj. 13", title: "Administrative Detention", desc: "Use migration detention only as a measure of last resort and work towards alternatives." },
          { num: "Obj. 14", title: "Consular Protection", desc: "Enhance consular protection, assistance and cooperation throughout the migration cycle." },
          { num: "Obj. 15", title: "Basic Services", desc: "Provide access to basic services for migrants regardless of their migratory status." },
          { num: "Obj. 16", title: "Empowerment & Inclusion", desc: "Empower all migrants and societies to realize full inclusion and social cohesion." },
          { num: "Obj. 17", title: "Eliminate Discrimination", desc: "Eliminate all forms of discrimination and promote evidence-based public discourse." },
          { num: "Obj. 18", title: "Skills", desc: "Invest in skills development and facilitate mutual recognition of work qualifications." },
          { num: "Obj. 19", title: "Diasporas", desc: "Create conditions for diasporas to fully contribute to sustainable development in all countries." },
          { num: "Obj. 20", title: "Remittances", desc: "Promote faster, safer and cheaper transfer of remittances and foster financial inclusion." },
          { num: "Obj. 21", title: "Return & Readmission", desc: "Cooperate in safe and dignified return and readmission, as well as sustainable reintegration." },
          { num: "Obj. 22", title: "Social Security", desc: "Establish mechanisms for the portability of social security entitlements and earned benefits." },
          { num: "Obj. 23", title: "International Cooperation", desc: "Strengthen international cooperation and global partnerships for safe, orderly and regular migration." }
        ],
        gcr_objectifs: [
          { title: "1. Ease pressures on host countries", desc: "Support refugee-hosting countries and communities in line with documented needs and capacities." },
          { title: "2. Enhance refugee self-reliance", desc: "Foster access to national labor markets and shift away from closed camp dependency." },
          { title: "3. Expand third-country solutions", desc: "Increase regular pathways (resettlement, private sponsorship, study and work visas)." },
          { title: "4. Support conditions for return", desc: "Create favorable conditions for voluntary, safe, and dignified returns when feasible." }
        ]
      },
      indicator_desc: "Twelve proposed indicators from doctoral research to document mobility, its governance and evidence to collect in the field.",
      download_indicators: "Download Matrix (CSV)",

      about: { 
        intro_title: "About the project",
        intro_subtitle: "An open infrastructure to understand African mobility",
        intro_p1: "African Mobility Hub brings together public data on migration and displacement in 54 African countries.",
        intro_p2: "Maps, profiles and tables let readers move from comparisons across Africa to individual countries.",
        intro_p3: "Sources cover demography, labour, remittances, protection, public policy and law.",
        
        research_title: "Source harmonisation",
        research_p1: "National statistical offices, regional bodies and international agencies publish on different schedules.",
        research_p2: "Two series for the same country may cover different populations. One survey may classify residents by birthplace, another by citizenship.",
        research_p3: "The Hub documents definitions and limits to comparisons between series.",
        research_p4: "The Hub is responsible for its calculations and classifications.",

        data_title: "Data producers",
        data_p1: "National statistical offices count populations according to census rules of residence or presence. Administrative registers record permits issued, while surveys capture respondents’ experiences and intentions. Each method answers a different question.",
        data_list: [
          { name: "African Union Commission (AUC)", url: "https://au.int/en", logo: "au" },
          { name: "United Nations — UN DESA", url: "https://www.un.org/development/desa/pd/content/international-migrant-stock", logo: "un" },
          { name: "UNHCR — Refugee Statistics", url: "https://www.unhcr.org/refugee-statistics/", logo: "unhcr" },
          { name: "International Organization for Migration (IOM)", url: "https://www.iom.int/", logo: "iom" },
          { name: "International Labour Organization — NORMLEX", url: "https://normlex.ilo.org/", logo: "ilo" },
          { name: "World Bank", url: "https://data.worldbank.org/", logo: "worldbank" },
          { name: "KNOMAD — Remittances & Development", url: "https://www.knomad.org/", logo: "knomad" },
          { name: "African Development Bank (AfDB)", url: "https://www.afdb.org/en", logo: "afdb" },
          { name: "Economic Commission for Africa (UNECA)", url: "https://www.uneca.org/", logo: "uneca" },
          { name: "Internal Displacement Monitoring Centre (IDMC)", url: "https://www.internal-displacement.org/", logo: "idmc" },
          { name: "Mo Ibrahim Foundation — IIAG", url: "https://mo.ibrahim.foundation/our-research/iiag", logo: "moibrahim" },
          { name: "Mixed Migration Centre — 4Mi", url: "https://mixedmigration.org/", logo: "mmc" },
          { name: "Afrobarometer", url: "https://www.afrobarometer.org/", logo: "afrobarometer" },
          { name: "OECD", url: "https://data.oecd.org/", logo: "oecd" },
          { name: "European Commission — JRC / KCMD", url: "https://knowledge4policy.ec.europa.eu/migration-demography_en", logo: "ecjrc" },
          { name: "African Regional Economic Communities", url: "https://au.int/en/recs", logo: null },
          { name: "National Statistical Institutes", url: null, logo: null }
        ],
        data_p2: "Each dataset retains its original source. Where estimates differ, the Hub documents the differences, definitions, dates and methods that may explain them. The limits of comparison are stated.",
        data_p3: "The Hub does not produce official statistics. It brings public statistics together and puts them in context; its own calculations and analyses are identified as such.",

        south_title: "Statistical coverage gaps",
        south_p1: "National and international data cover different dimensions of mobility unevenly. The Hub gives priority to African realities and relations among the Global South:",
        south_list: [
          "Intra-African migrations",
          "South-South mobilities",
          "African regional economic communities",
          "Continental legal instruments",
          "African mobility policies",
          "Regional corridors",
          "Diasporas",
          "Internal displacements",
          "knowledge produced by institutions and researchers from the Global South"
        ],
        south_p2: "In the longer term, this approach is intended to be progressively extended to other regions of the world, notably Latin America, the Caribbean, and Asia.",

        evolution_title: "Project status",
        evolution_p1: "The project evolves, enriched as the research advances. Rather than announcing an undifferentiated roadmap, the platform distinguishes here between what is actually available and what remains to be built.",
        evolution_done: [
          "A narratives observatory testing common claims against the data",
          "Detailed profiles for all 54 countries and the AU’s 5 sub-regions",
          "Factsheets for the 8 Regional Economic Communities, with maps",
          "A repository of African legal instruments and their ratification status",
          "A comparative matrix of entry and residence regimes across 54 countries",
          "A referenced documentary library and a bilingual glossary",
          "CSV exports for every displayed dataset",
          "Citable PDF dossiers with embedded source and reference"
        ],
        evolution_next: [
          "Harmonised time series beyond the 1990 and 2024 comparison points",
          "Thematic dashboards (labour, climate, protection)",
          "Pilot collection of the alternative indicators proposed in the Methodology",
          "Progressive extension to other regions of the Global South"
        ],
        evolution_p2: "The goal is to progressively build a benchmark infrastructure for the study of African human mobility.",

        founder_title: "Project author",
        founder_p1: "African Mobility Hub was founded by Yassine Ben Mokhtar, a researcher in international relations with a doctorate in political science.",
        founder_p2: "His research examines migration governance in Africa and relations between continental, regional and national institutions.",
        founder_p3: "His research is presented separately from publications by data providers.",
        founder_p4: "Analyses, interpretations, and any potential errors are the sole responsibility of the author and do not commit any institution with which he has collaborated.",

        collab_title: "Collaboration and contact",
        collab_p1: "Academic, institutional and technical collaborations are welcome, in particular to compare field observations, document disagreement and share research findings.",
        contact_p: "For any questions, collaboration proposals, or contributions to the project:",
        disclaimer: "African Mobility Hub is an independent project in active development. Content, features, and datasets are regularly enriched to improve the coverage, quality, and accessibility of available information.",
        
        citation_title: "To cite this project:",
        citation_text: "Ben Mokhtar, Y. (2026). African Mobility Hub. Data and analysis on African mobility. https://souths-mobility.vercel.app/"
      },
      method: { 
        summary: "The Hub brings together public series, calculates derived indicators and documents its own compilations.",
        m1: "Use the producer’s definition and coverage for each series. Hub calculations are distinct from published results.",
        m2: "Profiles cover 54 countries. Global comparisons retain the source’s geographic groupings, including the distinction between sub-Saharan and Northern Africa.",
        m3: "The reference year describes when the situation was observed. Reports may appear later. One table can contain several reference years.",
        m4: "Quantitative maps group countries by the available values of each indicator. Thresholds are fixed across regional views and ties stay in the same class.",
        m5: "Signature, ratification, deposit and entry into force have distinct effects. Check the final clauses and the depositary’s status list for each instrument.",
        m6: "To reproduce a comparison, keep the exported file, access date, geographic coverage and reference year of each series.",
        sources_title: "Access Original Datasets, Reports & Legal Frameworks:",
        s1: "African Union & AUC / ILO / IOM / ECA - 3rd Labour Migration Statistics Report (2021)",
        s2: "UNDESA - International Migrant Stock Data (2024)",
        s3: "UNHCR - Global Trends Report (2025)",
        s4: "IDMC · GRID 2026",
        s5: "IOM - World Migration Report (2024)",
        s6: "ILO NORMLEX - International Labour Standards Database (consulted 2026)",
        s7: "African Union — Treaties, Conventions, and Protocols (2025)",
        s8: "World Bank — Migration and Remittances Data (2024)"
      },
      myth: "Premise", reality: "Factual Data",
      footer: { tag: "The data come from censuses, surveys and administrative records. The Hub documents their scope and contributes its own calculations and analysis." },
      analysis_title: "Detailed Dashboard", analysis_btn: "Access detailed report"
    }
};

// ----------------------------------------------------------------------------
// Affiliation aux communautés économiques régionales (CER), pays par pays.
// Sources : sites officiels de chaque CER (ECOWAS, ECCAS, EAC, IGAD, COMESA, SADC, CEN-SAD, UMA), consultés août 2026.
// Ne reflète pas l’AES (Alliance des États du Sahel) : alliance politico-militaire hors des 8 CER reconnues par l’UA.
const countryRecNotes = {
  bf: { fr: "A quitté la CEDEAO en janvier 2025 (avec le Mali et le Niger, Alliance des États du Sahel).", en: "Left ECOWAS in January 2025 (with Mali and Niger, Alliance of Sahel States)." },
  ml: { fr: "A quitté la CEDEAO en janvier 2025 (avec le Burkina Faso et le Niger, Alliance des États du Sahel).", en: "Left ECOWAS in January 2025 (with Burkina Faso and Niger, Alliance of Sahel States)." },
  ne: { fr: "A quitté la CEDEAO en janvier 2025 (avec le Mali et le Burkina Faso, Alliance des États du Sahel).", en: "Left ECOWAS in January 2025 (with Mali and Burkina Faso, Alliance of Sahel States)." },
  rw:{fr:'Le rapport AVOI 2026 exclut le Rwanda du calcul de la CEEAC après son retrait en 2025.',en:'AVOI 2026 excludes Rwanda from ECCAS calculations following its withdrawal in 2025.'},
  er: { fr: "Retrait de l’IGAD annoncé en décembre 2025, après un retour à l’organisation en 2023.", en: "Withdrew from IGAD in December 2025, after rejoining the organisation in 2023." },
};

// ----------------------------------------------------------------------------
// The four markers use the same 53 bilateral cases as the table and exports.
const visaOpenToAllAfrica = Object.fromEntries(Object.entries(visa2026)
  .filter(([, row]) => row.free === 53)
  .map(([iso]) => [iso, {tier:'full', note:{
    fr:'Les 53 autres nationalités sont classées sans visa dans l’édition 2026. D’autres formalités peuvent s’appliquer.',
    en:'The 2026 edition classifies all 53 other nationalities as visa-free. Other formalities may apply.'
  }}]));

const visaOpenTiers = {
  full: {
    label:{fr:"Exemption de visa · AVOI 2026",en:"Visa-free entry · AVOI 2026"},
    style: "bg-emerald-50 text-emerald-800 border-emerald-300",
    dot: "text-emerald-500 fill-emerald-400",
  },

};

// Carte d’appartenance : identifiant numérique (M49) -> { iso2, nom } pour les 54 pays.
// ----------------------------------------------------------------------------
// Carte choroplèthe de l’Explorateur : la carte devient la porte d’entrée, l’utilisateur
// choisit l’indicateur affiché. Rampe séquentielle mono-teinte (magnitude), gris = sans donnée.
// ----------------------------------------------------------------------------
// CADRER UN PAYS DANS SON PROPRE TRACÉ.
// Les tracés sont dessinés dans le repère du continent : posé tel quel, un
// pays occupe quelques pour cent du cadre et se perd dans un coin. On relit
// donc ses coordonnées pour en tirer sa boîte, avec une marge d un vingtième.
// Le résultat est mis en cache : cinquante-quatre calculs au plus, une fois.
const cadreDuPays = (() => {
  const cache = new Map();
  return (id) => {
    if (cache.has(id)) return cache.get(id);
    const d = africaCountryPaths[id];
    if (!d) { cache.set(id, null); return null; }
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const m of d.matchAll(/(-?[0-9.]+)[ ,](-?[0-9.]+)/g)) {
      const x = +m[1], y = +m[2];
      if (x < x0) x0 = x; if (x > x1) x1 = x;
      if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    if (!Number.isFinite(x0)) { cache.set(id, null); return null; }
    const marge = Math.max(x1 - x0, y1 - y0) * 0.05;
    const vb = `${(x0 - marge).toFixed(1)} ${(y0 - marge).toFixed(1)} ${(x1 - x0 + marge * 2).toFixed(1)} ${(y1 - y0 + marge * 2).toFixed(1)}`;
    cache.set(id, vb);
    return vb;
  };
})();

const countryById = {};
Object.values(countryData).flat().forEach(c => { countryById[c.id] = c; });

// Rampe sequentielle mono-teinte : une seule couleur, du plus clair au plus
// dense. Les paliers sont cales sur la clarte pour que l’ordre se lise sans
// legende, et le gris neutre dit l’absence de donnee, pas une valeur.
//
// L’indigo etait ecrit en dur : les cartes restaient bleues quand la section
// virait au grenat ou a l’olive, et la carte — l’objet meme de la page —
// devenait la seule chose qui n’appartenait pas a sa section. La rampe se
// derive donc de --accent, en oklab pour que les paliers restent
// perceptivement reguliers ; en sRGB, les melanges vers le papier s’ecrasent
// dans les clairs et la marche du milieu disparait.





const mapIndicators = [
  {
    key: 'evolution', label: { fr: "Part des migrants internationaux dans la population", en: "International migrants as a share of population" },
    unit: '%', get: c => parseFloat(c.evolution),
    hint: { fr: "Migrants internationaux en % de la population nationale (UN DESA, 2024).", en: "International migrants as % of national population (UN DESA, 2024)." },
    plain:{fr:"Part estimée de migrants internationaux dans la population résidente à mi-2024. La définition repose généralement sur le pays de naissance, parfois sur la nationalité selon les sources disponibles.",en:"Estimated international migrant share of residents in mid-2024. Sources usually use country of birth and sometimes citizenship."},
  },
  {
    key: 'female', label: { fr: "Part des femmes", en: "Female share" },
    unit: '%', get: c => parseFloat(c.female),
    hint: { fr: "Part des femmes parmi les migrants internationaux présents (UN DESA, 2024).", en: "Share of women among resident international migrants (UN DESA, 2024)." },
    plain:{fr:"Part des femmes parmi les migrants internationaux résidents. Une part proche de 50 % décrit la composition du stock. Elle ne mesure ni les départs de l’année ni l’égalité des conditions de mobilité.",en:"Women as a share of resident international migrants. A figure near 50% describes the stock’s composition. It cannot establish annual departures or equal access to mobility."},
  },
  { key:'stock', label:{fr:'Migrants internationaux',en:'International migrants'},
    unit:'', get:c=>toNumber(c.stock),
    hint:{fr:'Effectif estimé à mi-année, UN DESA (2024).',en:'Estimated mid-year stock, UN DESA (2024).'},
    plain:{fr:'Nombre de migrants internationaux résidant dans le pays à la mi-2024. Une personne installée de longue date compte autant qu’une personne arrivée récemment.',en:'International migrants residing in the country in mid-2024, including both recent and long-term residents.'}
  },


  {
    key: 'avoi', label: { fr: "Ouverture des visas (AVOI)", en: "Visa openness (AVOI)" },
    unit: '/100', get: c => toNumber(c.avoi),
    hint: { fr: "Indice d’ouverture des visas aux ressortissants africains (BAD/CUA, 2026).", en: "Visa openness index toward African nationals (AfDB/AUC, 2026)." },
    plain: { fr: "Une teinte plus foncée indique un indice d’ouverture plus élevé pour les ressortissants africains.", en: "Darker shades indicate greater visa openness for African nationals." },
    term: 'avoi'
  },
  {
    key: 'remittances', label: { fr: "Transferts reçus (% du PIB) · 2024", en: "Remittances received (% of GDP) · 2024" },
    unit:'%',get:c=>remittanceAt(c,2024)??NaN,
    hint:{fr:"Banque mondiale · BX.TRF.PWKR.DT.GD.ZS · extraction du 16 décembre 2026. Toutes les valeurs disponibles en 2024 sont retenues.",en:"World Bank · BX.TRF.PWKR.DT.GD.ZS · extract dated 16 December 2026. All available 2024 observations are used."},
    plain:{fr:"Transferts personnels reçus en pourcentage du PIB en 2024. Les fiches retiennent la dernière valeur observée depuis 2015, qui peut dater d’une autre année. Une hausse du ratio peut aussi résulter d’une baisse du PIB.",en:"Personal remittances received as a share of GDP in 2024. Profiles use the latest observation since 2015, which may be from a different year. A fall in GDP can also raise the ratio."},
  },
  {
    key: 'idp_conflict', label: { fr: "Déplacés internes (conflit)", en: "IDPs (conflict)" },
    unit: '', get: c => toNumber(c.idp_conflict),
    hint:{fr:'Personnes encore déplacées par un conflit fin 2025 (IDMC, GRID 2026). Un blanc de la source reste non renseigné.',en:'People still displaced by conflict at the end of 2025 (IDMC, GRID 2026). A blank in the source is not reported.'},
    plain: { fr: "Le nombre de personnes chassées de chez elles par un conflit, mais restées dans leur propre pays. Elles ne franchissent aucune frontière.", en: "The number of people driven from their homes by conflict but still inside their own country. They cross no border." }
  },
  // Deux mesures que la base portait sans que la carte les interroge : le
  // deplacement par catastrophe — la mobilite climatique, deja mesuree et non
  // pas seulement projetee — et l’accueil de refugies, qui dit qui porte la
  // charge de la protection sur le continent.
  {
    key: 'idp_disaster', label: { fr: "Déplacés internes (catastrophe)", en: "IDPs (disaster)" },
    unit: '', get: c => toNumber(c.idp_disaster),
    hint:{fr:'Personnes encore déplacées par une catastrophe fin 2025 (IDMC, GRID 2026). Un blanc de la source reste non renseigné.',en:'People still displaced by disasters at the end of 2025 (IDMC, GRID 2026). A blank in the source is not reported.'},
    plain:{fr:"Effectif de fin d’année pour l’ensemble des catastrophes, y compris les séismes. La série ne mesure pas la part attribuable au changement climatique.",en:"Year-end count for all disasters, including earthquakes. The series does not measure the share attributable to climate change."}
  },
  {
    key: 'refugees_hosted', label: { fr: "Réfugiés accueillis", en: "Refugees hosted" },
    // Le HCR ne rapporte pas tous les pays chaque annee, et son propre fichier
    // le dit : « l absence d un pays signifie non rapporte, pas necessairement
    // zero ». `Number(null)` vaut zero et peindrait ces pays au bas de
    // l echelle, avec ceux qui n accueillent vraiment personne.
    unit: '', get: c => (c.refugees_hosted === null || c.refugees_hosted === undefined ? null : Number(c.refugees_hosted)),
    hint: { fr: "Réfugiés présents dans le pays selon la catégorie statistique du HCR (2024), qui inclut certaines protections complémentaires ou temporaires.", en: "Refugees present in country under the UNHCR statistical category (2024), including certain complementary or temporary protection categories." },
    plain:{fr:"Effectif recensé par pays d’asile. Les Seychelles et São Tomé-et-Príncipe ne figurent pas dans cet extrait. Cabo Verde et la Sierra Leone ont une valeur publiée de zéro.",en:"Counts by country of asylum. Seychelles and São Tomé and Príncipe are absent from this extract. Cabo Verde and Sierra Leone have reported zeroes."},
  },
  ...Object.values(PAIRED_LAYERS).filter(m=>m.extra).map(m=>({key:m.key,label:m.label,unit:m.unit,get:c=>pairedValue(c,m.key)??NaN,hint:m.plain,plain:m.plain})),
].map(i=>{const p=pairByKey(i.key);return p?{...i,label:p.label,plain:p.plain,get:c=>pairedValue(c,i.key)??NaN}:i;});

// La carte sert desormais ailleurs que dans l’Explorateur. Plutot que d’en
// ecrire trois, on lui ajoute un second mode : `indicator.categories` bascule
// d’une rampe sequentielle a un jeu de categories nommees. Un statut de
// recensement n’est pas une grandeur — le colorer par degrade mentirait sur
// la nature de la donnee.
// Les États dont le tracé tombe sous le seuil de visibilité, avec le centre
// de leur emprise. Mesuré sur les tracés plutôt que choisi : est petit ce qui
// couvre moins de 600 unités carrées sur une planche de 1006 × 1378 — les
// Seychelles en occupent trois. Ils sont treize, et la liste se recalcule avec
// le fond (scripts/composer-le-fond-de-carte.mjs).


// LE RAYON DE LA CIBLE TACTILE SE DÉDUIT DU VOISINAGE
// ---------------------------------------------------------------------------
// Un rayon uniforme ne marche pas : le Rwanda et le Burundi sont distants de
// dix-sept unités, la Gambie et la Guinée-Bissau de vingt. Deux zones de vingt-
// six se recouvriraient presque entièrement, et c'est la dernière rendue qui
// prendrait le doigt — on aurait échangé une cible trop petite contre une cible
// qui désigne le mauvais pays, ce qui est pire.
//
// Chaque archipel reçoit donc la moitié de sa distance au plus proche voisin,
// plafonnée à vingt-six. Les isolés — Cabo Verde, Sao Tomé, les Seychelles,
// Maurice — obtiennent le plafond ; les deux paires serrées gardent leur taille
// et restent difficiles à viser, ce que la carte seule ne peut pas résoudre.
// Calculé sur les coordonnées, pas écrit à la main : une correction de position
// ne peut donc pas périmer les rayons en silence.



// Le cadrage d’une sous-région, calculé sur l’emprise réunie de ses pays plutôt
// que choisi à la main : ajouter un pays à une région recalcule son cadre.
// Marge de 4 % pour que les côtes ne collent pas au bord.
//
// Regarder l’Afrique de l’Ouest en affichant tout le continent oblige à
// chercher la région dans l’image à chaque fois. Une carte régionale doit
// cadrer sa région.


// Les cinq cadres n’ont pas le meme format — la bande mediterraneenne est large
// et basse (709 x 423), l’Afrique centrale haute et etroite (346 x 756). Leur
// imposer la meme hauteur donnait des cartes d’aires tres inegales. Les cadres
// se calculent desormais avec le fond, a partir de fenetres geographiques.
// Les regions hautes se retrouvaient minuscules, alors qu’elles portent autant
// de pays que les autres.
//
// C’est donc l’aire dessinee qu’on egalise, et non la hauteur : a aire A et
// rapport r = largeur/hauteur, la hauteur vaut racine de A/r. Chaque region
// occupe alors la meme surface a l’ecran, ce qui est le seul reglage sous lequel
// un pays se lit aussi bien d’une carte a l’autre.
//
// L’aire est choisie sous deux contraintes mesurees : la plus large ne doit pas
// deborder la colonne (660 px), la plus haute doit rester sous 470 px pour que
// la carte tienne dans un ecran avec son classement a cote.
//
// Sous Eckert IV les cadres sont plus hauts, et 135 000 en envoyait trois sur
// cinq buter contre le plafond — l’egalite des surfaces, qui est tout l’objet
// du reglage, s’y serait perdue en silence. 101 000 est la plus grande aire
// sous laquelle les cinq tiennent : la plus haute (Afrique centrale, 346 x 756)
// arrive a 470 px tout juste, la plus large (mediterraneenne, 709 x 423) a 246.





const CARTE_ANCRAGE = {
  label: { fr: "Dépôts enregistrés auprès de l’Union africaine (sur 6)", en: 'Deposits recorded by the African Union (out of 6)' },
  unit: '/6',
  get: (c) => {
    const t = c.au_treaties;
    if (!t) return NaN;
    return ['constitutive', 'abuja', 'refugees_1969', 'zlecaf', 'kampala', 'free_movement']
      .reduce((n, k) => n + (t[k] ? 1 : 0), 0);
  },
};

const CARTE_RECENSEMENT = {
  label: { fr: 'Dernier cycle de recensement', en: 'Latest census round' },
  unit: '',
  categories: [
    { key: 'conducted', color: '#2F5D46', label: { fr: 'Recensé (2015-2024)', en: 'Censused (2015-2024)' } },
    { key: 'late',      color: '#5A6C9C', label: { fr: 'Recensé après le cycle', en: 'Censused after the round' } },
    { key: 'started',   color: '#C8892B', label: { fr: 'En cours', en: 'Under way' } },
    { key: 'planned',   color: '#8A5A16', label: { fr: 'Annoncé', en: 'Announced' } },
    { key: 'none',      color: '#7A2E2E', label: { fr: 'Aucun recensement prévu', en: 'No census planned' } },
  ],
  get: (c) => censusByCountry[(c.iso2 || '').toLowerCase()]?.status2020 || null,
};

// ---------------------------------------------------------------------------
// Recherche transversale
// ---------------------------------------------------------------------------
// La recherche etait cloisonnee : les pays d’un cote, les affirmations de
// l’autre, rien pour le glossaire ni pour les sources. Or on ne cherche pas
// « dans une section », on cherche une chose. Les quatre corpus n’ont pas la
// meme forme ; on les ramene donc a une fiche commune — type, titre, contexte,
// destination — construite une seule fois au chargement.
// L’apostrophe est repliée avec les accents : la prose porte la courbe (’),
// que personne ne tape au clavier. Sans ce repli, chercher « droit d’asile »
// ne trouverait plus « droit d’asile », qui est pourtant ce qui est écrit.
const sansAccents = (s) => String(s || '').normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[’‘ʼ]/g, "'").toLowerCase().replace(/œ/g,"oe").replace(/æ/g,"ae").replace(/[‐‑–—]/g,"-");

const construireIndex = (lang, {evidenceCheckData=[],libraryData=[],glossaryData=[]}={}, {SEARCH_PAGES,SEARCH_ANCHORS=[],COUNTRY_SEARCH_CONTEXT}) => {
  const fiches = [];
  const L = (o) => (typeof o === 'string' ? o : (tr(o, lang) || o?.fr || ''));
  // Les mots-cles sont TOUJOURS bilingues, quelle que soit la langue affichee :
  // on tape volontiers « Tchad » en lisant l’anglais, ou l’inverse.
  const D = (o) => (typeof o === 'string' ? o : `${o?.fr || ''} ${o?.en || ''}`);

  const addPage=page=>fiches.push({
    type:'page', titre:L(page.title),
    contexte:tr(({evidence:{fr:'Preuves et données',en:'Evidence and data'},sources:{fr:'Preuves et données',en:'Evidence and data'},data:{fr:'Preuves et données',en:'Evidence and data'},mobilites:{fr:'Mobilités',en:'Mobilities'},governance:{fr:'Gouvernance',en:'Governance'},about:{fr:'À propos',en:'About'}})[page.tab],lang)||'',
    aller:{tab:page.tab,view:page.view,page:true,anchor:page.anchor},
    aliases:page.aliases,mots:D(page.title)+' '+page.keywords,
  });
  SEARCH_PAGES.forEach(addPage);SEARCH_ANCHORS.forEach(addPage);

  const REGIONS=regionLabels;
  Object.entries(countryData).forEach(([region, pays]) => pays.forEach(c => fiches.push({
    type: 'pays',
    titre: L(c.name),
    contexte: L(REGIONS[region]),
    aller: { tab: 'atlas', id: c.id },
    iso2:c.iso2,aliases:[c.name.fr,c.name.en],
    mots: `${D(c.name)} ${c.iso2 || ''} ${D(REGIONS[region])} ${COUNTRY_SEARCH_CONTEXT}`,
  })));

  (evidenceCheckData || []).forEach(e => fiches.push({
    type: 'affirmation',
    titre: L(e.narrative),
    contexte: `${L(e.category)} · ${L(e.verdict)}`,
    aller: { tab: 'evidence', id: e.id },
    mots: `${D(e.narrative)} ${D(e.reality)} ${D(e.category)} ${D(e.verdict)}`,
  }));

  (glossaryData || []).forEach(g => (g.terms || []).forEach(t => fiches.push({
    type: 'terme',
    titre: tr({ fr: t.term, en: (t.en_term || t.term) }, lang),
    contexte: L(g.category),
    aller: { tab: 'about', view:'glossary', id:t.term },
    mots: `${t.term} ${t.en_term || ''} ${t.fr || ''} ${t.en || ''} ${D(g.category)} ${D(t.source)} ${t.source?.url||''}`,
  })));

  (libraryData || []).forEach(s => (s.items || []).forEach(it => fiches.push({
    type: 'source',
    titre: it.title,
    contexte: `${L(s.section)}${it.year ? ` · ${it.year}` : ''}`,
    aller: { tab: 'about', view:'library', id:it.title },
    lien: it.url,
    mots: `${it.title} ${D(it.desc)} ${D(s.section)} ${it.year||''} ${D(it.type)} ${it.url||''}`,
  })));

  return fiches.map(f => ({ ...f, cle: sansAccents(f.mots) }));
};

const TYPES = {
  page: {fr:'Page',en:'Page'},
  pays:        {fr:'Pays',en:'Country'},
  affirmation: {fr:'Affirmation',en:'Claim'},
  terme:       {fr:'Définition',en:'Definition'},
  source:      {fr:'Source',en:'Source'},
};

function searchResultPath(result,lang){
 const {tab,view,id,page,anchor}=result.aller;
 if(page)return viewPath({lang,tab,detail:segmentDuVolet(tab,view,lang)})+(anchor?'#'+anchor:'');
 if(tab==='atlas'){const c=countryById[id];return viewPath({lang,tab,detail:slugPays(c.name[lang]||c.name.fr)})+(result.profileAnchor||'');}
 if(tab==='evidence')return claimPath(lang,id);
 return viewPath({lang,tab,detail:segmentDuVolet(tab,view,lang)})+'#'+resourceAnchor(view,id);
}
function followSearchResult(href){followReadingLink(href);}
const RechercheGlobale = ({ lang }) => {
  const L = faireL(lang);
  const [q, setQ] = useState('');
  const [ouvert, setOuvert] = useState(false);
  const [filtre, setFiltre] = useState(null);
  const [limit, setLimit] = useState(20);
  const ref = useRef(null);
  const champRef = useRef(null);
  const dialogRef=useRef(null);
  const searchTitleId=useId();
  const [searchGeometry,setSearchGeometry]=useState(null);
  const dismiss=()=>{
    dialogRef.current?.close();setOuvert(false);
    requestAnimationFrame(()=>ref.current?.querySelector('.recherche-btn')?.focus({preventScroll:true}));
  };
  useLayoutEffect(()=>{
    if(!ouvert||!dialogRef.current)return;
    const dialog=dialogRef.current,header=ref.current?.closest('.nav-chrome'),viewport=window.visualViewport;
    const measure=()=>{
      // In landscape the navigation is not sticky; after a long scroll its
      // bottom can be negative. Keep the search inside the visible viewport,
      // including when a phone's on-screen keyboard changes that viewport.
      const visibleTop=viewport?.offsetTop||0,height=viewport?.height||window.innerHeight;
      const bottom=visibleTop+height;
      const headerBottom=header?.getBoundingClientRect().bottom??visibleTop;
      const top=Math.ceil(Math.max(visibleTop,Math.min(headerBottom,bottom-Math.min(260,height))));
      const available=Math.max(0,Math.floor(bottom-top));
      setSearchGeometry(old=>old?.top===top&&old?.available===available?old:{top,available});
    };
    measure();
    const observer=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;
    if(header)observer?.observe(header);window.addEventListener('resize',measure);
    viewport?.addEventListener('resize',measure);viewport?.addEventListener('scroll',measure);
    if(!dialog.open)dialog.showModal();champRef.current?.focus({preventScroll:true});
    return()=>{observer?.disconnect();window.removeEventListener('resize',measure);viewport?.removeEventListener('resize',measure);viewport?.removeEventListener('scroll',measure);if(dialog.open)dialog.close();};
  },[ouvert]);

  const [searchCorpus,setSearchCorpus]=useState(cachedSearchCorpus);
  const [searchMeta,setSearchMeta]=useState(null);
  const [searchFailed,setSearchFailed]=useState(false);
  const [attempt,setAttempt]=useState(0);
  useEffect(()=>{
    if(!ouvert||searchCorpus)return;
    let cancelled=false;
    setSearchFailed(false);
    loadSearchCorpus().then(data=>{if(!cancelled)setSearchCorpus(data);},
      ()=>{if(!cancelled)setSearchFailed(true);});
    return()=>{cancelled=true};
  },[ouvert,searchCorpus,attempt]);
  useEffect(()=>{
    if(!ouvert||searchMeta)return;
    let active=true;
    import('./data/searchRanking.js').then(data=>{if(active)setSearchMeta(data)},()=>{if(active)setSearchFailed(true)});
    return()=>{active=false};
  },[ouvert,searchMeta,attempt]);
  const index=useMemo(()=>ouvert&&searchMeta?construireIndex(lang,searchCorpus||{},searchMeta):[],[lang,ouvert,searchCorpus,searchMeta]);
  const resultats=useMemo(()=>searchMeta?.rankSearchItems(index,q,sansAccents)||[],[q,index,searchMeta]);

  const parType = useMemo(() => {
    const n = {};
    resultats.forEach(r => { n[r.type] = (n[r.type] || 0) + 1; });
    return n;
  }, [resultats]);

  const vus = filtre ? resultats.filter(r => r.type === filtre) : resultats;

  const openResult=href=>{dialogRef.current?.close();setOuvert(false);setQ('');setFiltre(null);setLimit(20);followSearchResult(href);};
  const chooseResult=r=>openResult(searchResultPath(r,lang));
  const resetSearchScroll=()=>{if(dialogRef.current)dialogRef.current.scrollTop=0;};
  const changeQuery=value=>{setQ(value);setFiltre(null);setLimit(20);resetSearchScroll();};
  const clearQuery=()=>{changeQuery('');champRef.current?.focus({preventScroll:true});};
  const changeFilter=value=>{setFiltre(value);setLimit(20);resetSearchScroll();};
  const moreResults=()=>{
    const previousLimit=limit;
    setLimit(n=>n+20);
    requestAnimationFrame(()=>{
      const next=dialogRef.current?.querySelectorAll('.recherche-liste li>a:not(.recherche-dossier-action)')[previousLimit];
      next?.focus({preventScroll:false});
    });
  };
  const focusResult=(index)=>{
    const buttons=[...(ref.current?.querySelectorAll('.recherche-liste li>a,.recherche-liste li>button')||[])];
    buttons[Math.max(0,Math.min(buttons.length-1,index))]?.focus({preventScroll:false});
  };

  useEffect(() => {
    const dehors = (e) => { if (!ref.current?.contains(e.target)) setOuvert(false); };
    const clavier = (e) => {
      if (e.key === 'Escape' && ref.current?.contains(document.activeElement)) { e.preventDefault();dialogRef.current?.close();setOuvert(false);requestAnimationFrame(()=>ref.current?.querySelector('.recherche-btn')?.focus({preventScroll:true})); }
      // Barre oblique : le raccourci de recherche le plus repandu.
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !document.activeElement?.isContentEditable && !document.querySelector('dialog[open],.reader[aria-modal=true]') && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)) {
        e.preventDefault(); setOuvert(true);
      }
    };
    document.addEventListener('mousedown', dehors);
    document.addEventListener('keydown', clavier);
    return () => { document.removeEventListener('mousedown', dehors); document.removeEventListener('keydown', clavier); };
  }, []);

  return (
    <div className="recherche" ref={ref}>
      <button type="button" className="recherche-btn" aria-expanded={ouvert}
              aria-haspopup="dialog" aria-controls={ouvert?searchTitleId+'-panel':undefined}
              aria-label={L('Rechercher','Search')} title={L('Rechercher','Search')}
              onClick={() => setOuvert(o => !o)}>
        <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{L('Rechercher','Search')}</span>
        <kbd className="recherche-kbd" aria-hidden="true">/</kbd>
      </button>

      {ouvert && (
        <dialog id={searchTitleId+'-panel'} ref={dialogRef} className="recherche-panneau" aria-labelledby={searchTitleId}
          style={searchGeometry?{'--search-panel-top':searchGeometry.top+'px','--search-available-height':searchGeometry.available+'px'}:undefined}
          onCancel={e=>{e.preventDefault();dismiss()}} onClick={e=>{if(e.target===e.currentTarget)dismiss()}}>
          <div className="search-sticky-head">
            <header className="amh-search-heading">
              <h2 id={searchTitleId}>{L('Rechercher dans le Hub','Search the Hub')}</h2>
              <button type="button" aria-label={L('Fermer la recherche','Close search')} onClick={dismiss}><X size={20} aria-hidden="true"/></button>
            </header>
          <div className="search-bar">
          <Search size={18} aria-hidden="true"/>
          <input
            ref={champRef}
            type="search"
            value={q}
            onChange={e=>changeQuery(e.target.value)}
            onKeyDown={e=>{if(e.nativeEvent.isComposing)return;if(e.key==='ArrowDown'&&vus.length){e.preventDefault();focusResult(0);}else if(e.key==='Enter'&&vus.length&&(searchCorpus||searchFailed)){e.preventDefault();if(vus.length===1||vus[0].rang===0)chooseResult(vus[0]);else focusResult(0);}}}
            aria-label={L('Rechercher dans toute la plateforme', 'Search the whole platform')}
            placeholder={L('Pays, thème, affirmation ou source…','Country, topic, claim or source…')}
            className="recherche-champ"
          />
          </div>
          </div>
          {q.trim().length<2&&<p className="search-start-hint">{L('Saisissez au moins deux caractères. Vous pouvez associer un pays et un thème, par exemple Ghana recensement, pour trouver des pages, des sources ou les observations nationales.','Enter at least two characters. Combine a country and a topic, for example Ghana census, to find pages, sources or national observations.')}</p>}

          {(!searchCorpus||!searchMeta) && <div className="corpus-search-status">
            {searchFailed?<><p role="status">{searchMeta?L('Recherche limitée aux pays et aux pages : les autres données sont indisponibles.','Search limited to countries and pages: other data unavailable.'):L('Recherche temporairement indisponible.','Search temporarily unavailable.')}</p><button type="button" onClick={()=>setAttempt(n=>n+1)}>{L('Réessayer','Try again')}</button></>:<p role="status">{L('Chargement des dossiers et des références…','Loading claims and references…')}</p>}
          </div>}
          {q.trim().length >= 2 && (
            <>
              <span className="sr-only" role="status">{L(`${vus.length} résultat${vus.length===1?'':'s'}`,`${vus.length} result${vus.length===1?'':'s'}`)}</span>
              <div className="recherche-filtres">
                <button type="button" aria-pressed={!filtre} onClick={()=>changeFilter(null)}>
                  {L('Tout','All')} <span className="num">{resultats.length}</span>
                </button>
                {Object.entries(TYPES).filter(([k]) => parType[k]).map(([k, lib]) => (
                  <button key={k} type="button" aria-pressed={filtre === k} onClick={()=>changeFilter(k)}>
                    {tr(lib, lang)} <span className="num">{parType[k]}</span>
                  </button>
                ))}
              </div>

              {vus.length === 0 ? (
                <div className="search-empty-state">
                  <Prose className="recherche-vide" lang={lang}>{(!searchMeta||!searchCorpus)&&!searchFailed?L('Recherche en cours…','Searching…'):L('Rien ne correspond dans les résultats disponibles.','No matches in the available results.')}</Prose>
                  <button type="button" className="search-clear-query" onClick={clearQuery}>{L('Effacer la recherche','Clear search')}</button>
                </div>
              ) : (
                <ul className="recherche-liste" onKeyDown={e=>{
                  if(!['ArrowUp','ArrowDown'].includes(e.key))return;
                  const buttons=[...e.currentTarget.querySelectorAll('a,button')], i=buttons.indexOf(document.activeElement);
                  if(i<0)return;e.preventDefault();
                  if(e.key==='ArrowUp'&&i===0)champRef.current?.focus();
                  else focusResult(i+(e.key==='ArrowDown'?1:-1));
                }}>
                  {vus.slice(0,limit).map((r, i) => (
                    <li key={i}>
                      <a href={searchResultPath(r,lang)} onClick={e=>{if(e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();chooseResult(r)}}}>
                        <span className="recherche-type">{tr(TYPES[r.type], lang)}</span>
                        <span className="recherche-titre">{r.titre}</span>
                        <span className="recherche-ctx">{r.documentIntent?L("Registre du pays","Country register"):r.profileAnchor==='#fiche-m4'?L("Fiche pays · entrée et séjour","Country profile · entry and stay"):r.profileAnchor==='#fiche-m1'?L("Fiche pays · géographie et flux","Country profile · geography and flows"):r.profileAnchor==='#fiche-m3'?L("Fiche pays · économie et droits","Country profile · economy and rights"):r.profileAnchor==='#fiche-m2'?L("Fiche pays · population","Country profile · population"):r.contexte}</span>
                      </a>
                      {r.type==='pays'&&r.documentQuery&&(()=>{
                        const href=searchResultPath({...r,profileAnchor:''},lang)+'?'+new URLSearchParams({nq:r.documentQuery})+'#national-profile-sources';
                        return <a className="recherche-dossier-action" href={href} onClick={e=>{if(e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();openResult(href)}}}>
                          {L('Chercher dans les observations','Search country observations')} · {r.documentQuery} →
                        </a>;
                      })()}
                    </li>
                  ))}
                  {vus.length>limit && <li><button type="button" onClick={moreResults}>
                    {L('Voir plus de résultats','More results')} · {limit} / {vus.length}
                  </button></li>}
                </ul>
              )}
            </>
          )}
        </dialog>
      )}
    </div>
  );
};

// Une carte posee dans une section : titre, phrase de lecture, carte, sources.
// Le continent devient un argument, pas une illustration.
// ---------------------------------------------------------------------------
// L’ATLAS — la carte cesse d’etre un composant pour devenir l’ecran.
//
// L’ancienne entree posait neuf onglets nommes par discipline : « Gouvernance »,
// « Donnees & statistiques ». Ils demandaient au lecteur de savoir d’avance
// dans quelle case habitait sa question. Ici, on n’entre plus par une
// discipline mais par une question — et la reponse est le continent lui-meme,
// colore par la donnee qui repond.
//
// Chaque couche est un indicateur deja verifie ailleurs sur la plateforme :
// rien de neuf n’est introduit, c’est la meme donnee, prise par l’autre bout.
const COUCHES_ATLAS = [
  // Sans `mene` : la carte, le panneau et la vue d’ensemble repondent ici meme.
  { cle: 'accueil', ind: () => mapIndicators.find(i => i.key === 'evolution'),
    question:{fr:'Part des migrants internationaux dans la population',en:'International migrants as a share of population'} },
  { cle:'effectif', ind:() => mapIndicators.find(i=>i.key==='stock'), question:{fr:'Effectifs de migrants internationaux',en:'International migrant stocks'} },

  { cle: 'ouvre', ind: () => mapIndicators.find(i => i.key === 'avoi'), mene: 'governance', sousOnglet: 'recs',
    question: { fr: 'Ouverture des visas', en: 'Visa openness' } },
  { cle: 'deplace', ind: () => mapIndicators.find(i => i.key === 'idp_conflict'), mene: 'mobilites', volet: 'contraintes',
    question: { fr: 'Déplacements internes liés aux conflits', en: 'Internal displacement due to conflict' } },
  // La mobilite climatique, deja mesuree : elle manquait a la carte alors que
  // la base la porte pays par pays.
  { cle: 'climat', ind: () => mapIndicators.find(i => i.key === 'idp_disaster'), mene: 'mobilites', volet: 'climat',
    question:{fr:'Déplacements internes liés aux catastrophes',en:'Internal displacement due to disasters'} },
  // Qui porte la charge de la protection : la reponse dement le recit du
  // fardeau europeen mieux qu’un paragraphe.
  { cle: 'refugies', ind: () => mapIndicators.find(i => i.key === 'refugees_hosted'), mene: 'mobilites', volet: 'contraintes',
    question: { fr: 'Réfugiés accueillis', en: 'Refugees hosted' } },
  { cle: 'argent', ind: () => mapIndicators.find(i => i.key === 'remittances'), mene: 'mobilites', volet: 'travail',
    question: { fr: "Transferts reçus (% du PIB) · 2024", en: 'Remittances received (% of GDP) · 2024' } },
  { cle: 'femmes', ind: () => mapIndicators.find(i => i.key === 'female'), mene: 'mobilites', volet: 'travail',
    question:{fr:'Part des femmes parmi les migrants',en:'Share of women among migrants'} },
  { cle: 'ratifie', ind: () => CARTE_ANCRAGE, mene: 'governance', sousOnglet: 'au',
    question:{fr:'Dépôts d’instruments de ratification ou d’adhésion',en:'Deposits of instruments of ratification or accession'},
    plain: { fr: "Nombre de dépôts enregistrés pour chaque pays parmi les six textes retenus.",
             en: 'Number of deposits recorded for each country across the six selected instruments.' },
    hint: { fr: "Décompte établi sur les listes officielles de statut de l’Union africaine.", en: 'Counted from the African Union’s official status lists.' } },
  { cle: 'compte', ind: () => CARTE_RECENSEMENT, mene: 'sources',
    question: { fr: 'État des recensements', en: 'Census status' },
    plain: { fr: "Où en est chaque pays de son recensement. Une date annoncée puis reportée ne compte pas comme un recensement réalisé.",
             en: 'Where each country stands on its census. A date announced then postponed does not count as a census held.' },
    hint: { fr: 'Compilation de l’auteur d’après UNSD et UN DESA, statuts vérifiés en 2026 sur les instituts nationaux.', en: 'Compiled by the author from UNSD and UN DESA, statuses verified in 2026 against national institutes.' } },
  ...Object.entries(PAIRED_LAYERS).filter(([,m])=>m.extra).map(([cle,m])=>({cle,ind:()=>mapIndicators.find(i=>i.key===m.key),question:m.label})),
  ...opinionLayers,
].map(c=>({...c,question:PAIRED_LAYERS[c.cle]?.label||c.question}));

// Les corridors qui vivent dans le bandeau d’ouverture. Ce ne sont pas des
// traces decoratifs : chacun relie deux points que la plateforme documente, et
// tous figurent dans les sections correspondantes. Le mouvement est le sujet du
// site — autant le montrer plutot que le dire.
// Les points de passage releves par l'OIM, projetes eux aussi depuis leurs
// coordonnees reelles : Nouadhibou et Dakhla sur la cote atlantique, Conakry,
// Obock et Bosasso sur la route orientale, Moyale a la frontiere
// ethio-kenyane, Beitbridge a la frontiere zimbabweo-sud-africaine.
const ESCALES_OIM = AFRICA_POINTS;

// Les corridors du bandeau d’ouverture.
//
// Ils etaient jusqu’ici plausibles mais de mon fait : des arcs entre capitales,
// sans reference. Ils suivent desormais les trois routes africaines documentees
// par l’Organisation internationale pour les migrations dans son « Global
// Overview of Migration Routes » (DTM, janvier-avril 2026), avec leurs points
// de passage reels.
//
//   Route atlantique ouest-africaine — Bamako-Kayes, Nouakchott-Rosso, puis
//   l’embarquement depuis Nouadhibou, Dakhla et la cote senegalaise vers les
//   Canaries. L’OIM note le glissement des departs vers le sud (Guinee,
//   Guinee-Bissau, Gambie) a mesure que les controles se durcissent au nord.
//
//   Route orientale de la Corne — de l’Ethiopie et de la Somalie vers la
//   peninsule Arabique, par Obock a Djibouti et Bosasso au Puntland.
//
//   Route Afrique orientale-australe (ESAR) — du sud de l’Ethiopie (zones
//   Hadiya et Kembata) vers l’Afrique du Sud, par Moyale, Nairobi, la Tanzanie
//   et Beitbridge.
//
// La source est citee dans le bandeau : un trace sur une carte est une
// affirmation comme une autre.
const CORRIDORS = [
  // ---- Le deplacement soudanais, 2023-2024 ---------------------------------
  // Un objet distinct du corridor de peuplement : ce sont des personnes qui
  // fuient, comptees a l’arrivee par le HCR et l’OIM, non un stock de residents
  // releve par recensement. La carte les trace, la legende les separe.
  { de: 'khartoum', vers: 'caire', deplacement: true,
    note: { fr: 'Soudan → Égypte', en: 'Sudan → Egypt' } },
  { de: 'khartoum', vers: 'juba', deplacement: true,
    note: { fr: 'Soudan → Soudan du Sud', en: 'Sudan → South Sudan' } },
  { de: 'khartoum', vers: 'ndjamena', deplacement: true,
    note: { fr: 'Soudan → Tchad', en: 'Sudan → Chad' } },
  { de: 'khartoum', vers: 'addis', deplacement: true,
    note: { fr: 'Soudan → Éthiopie', en: 'Sudan → Ethiopia' } },

  // ---- Routes extracontinentales, cartographiees par l’OIM -----------------
  // Route atlantique ouest-africaine
  { de: 'bamako', vers: 'nouakchott' },
  { de: 'dakar', vers: 'nouadhibou' },
  { de: 'conakry', vers: 'dakar' },
  { de: 'nouadhibou', vers: 'dakhla' },
  { de: 'dakhla', vers: 'rabat' },
  // Route orientale de la Corne
  { de: 'addis', vers: 'obock' },
  { de: 'mogadiscio', vers: 'bosasso' },
  { de: 'obock', vers: 'bosasso' },
  // Route Afrique orientale-australe
  { de: 'addis', vers: 'moyale' },
  { de: 'moyale', vers: 'nairobi' },
  { de: 'nairobi', vers: 'dar' },
  { de: 'dar', vers: 'lusaka' },
  { de: 'lusaka', vers: 'beitbridge' },
  { de: 'beitbridge', vers: 'lecap' },
  { de: 'harare', vers: 'maputo' },
];

// Une courbe qui passe par un point intermediaire quand il y en a un, sinon un
// arc simple. La corde droite dirait une ligne sur une carte ; la courbe dit
// un trajet.
// Un seul repere pour les deux jeux de points : capitales et escales de l’OIM.
const POINTS = { ...LIEUX, ...ESCALES_OIM };

const traceCorridor = (c) => {
  const a = POINTS[c.de], b = POINTS[c.vers], m = c.via ? POINTS[c.via] : null;
  if (!a || !b) return null;
  if (m) return `M${a[0]} ${a[1]} Q${m[0]} ${m[1]} ${b[0]} ${b[1]}`;
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  return `M${a[0]} ${a[1]} Q${(mx - dy * 0.22).toFixed(1)} ${(my + dx * 0.22).toFixed(1)} ${b[0]} ${b[1]}`;
};

// Le bandeau d’ouverture de l’Atlas : le continent en clair sur l’encre, les
// corridors qui se tracent, et des grains qui les parcourent.
//
// Les grains sont portes par `offset-path` : le navigateur deplace l’element le
// long du trace lui-meme, sur le compositeur, sans qu’aucun JavaScript ne
// tourne. C’est la seule facon d’animer une douzaine de particules sans faire
// chauffer la page — et cela suit exactement la courbe, pas une approximation.
const SceneFlux = ({lang,filter,running}) => {
  const group=CORRIDORS.filter(c=>filter==='routes' ? !c.intra && !c.deplacement : c[filter]);
  const traces=group.map(traceCorridor).filter(Boolean);
  return (
    <div className="atlas-route-stage">
      <svg viewBox={AFRICA_VIEWBOX} preserveAspectRatio="xMidYMid meet" role="img" aria-label={tr({fr:'Corridors africains',en:'African corridors'},lang)}>

        <g className="flux-continent">
          {Object.entries(africaCountryPaths).map(([id, d]) => <path key={id} d={d} />)}
        </g>
        <g className="flux-corridors">
          {traces.map((d, i) => (
            <path key={i} d={d} className={filter} fill="none"

                  style={{ animationDelay: `${300 + i * 140}ms` }} />
          ))}
        </g>
        {/* Les escales : elles battent, faiblement, decalees les unes des autres. */}
        <g className="flux-escales">
          {[...new Set(group.flatMap(c => [c.de, c.vers]))].map((k, i) => (
            POINTS[k] ? <circle key={k} cx={POINTS[k][0]} cy={POINTS[k][1]} r="4"
                               style={{ animationDelay: `${i * 260}ms` }} /> : null
          ))}
        </g>
        {/* Les grains voyagent DANS le dessin, portes par animateMotion.
            `offset-path` en CSS aurait ete tentant, mais il travaille en pixels
            quand le trace est en unites du dessin : il aurait fallu recalculer
            l’echelle a chaque redimensionnement, et la moindre erreur decalait
            les grains hors de leur corridor. Ici la geometrie est la meme des
            deux cotes, par construction. */}
        {running && (
          <g className="flux-grains">
            {traces.flatMap((d, i) => [0, 1].map(j => (
              <circle key={i + '-' + j} r="3.4">
                <animateMotion path={d} rotate="auto" repeatCount="indefinite"
                  dur={`${(5.5 + (i % 4) * 1.1).toFixed(1)}s`}
                  begin={`${(i * 0.7 + j * 2.6).toFixed(2)}s`} />
              </circle>
            )))}
          </g>
        )}
      </svg>
    </div>


  );
};

const Chapitre = ({children}) => <div className="chapitre"><div className="chapitre-corps">{children}</div></div>;

// Le panneau de lecture. Cliquer un pays ne doit plus faire quitter la carte :
// on perdait le continent des yeux, donc le contexte, et il fallait revenir en
// arriere pour comparer. Le panneau s’ouvre a cote, la carte se resserre, le
// pays reste eclaire. La fiche complete demeure a un clic, pour qui la veut.





// Le palmares de la couche affichee : les cinq premiers, les trois derniers.
//
// La carte dit ou ; elle ne dit pas qui. Or chaque question de l’Atlas commence
// par « qui ». Le classement repond directement, et chaque ligne ouvre le pays
// — la reponse devient un chemin, pas une image.
//
// Il se recompose a chaque changement de couche : c’est ce qui donne au bouton
// de question une consequence visible, au-dela du repeignage de la carte.


// La refonte de la fiche pays a été retirée, à sa demande.
//
// Elle avait remplacé les trois vues du rapport par sept volets, puis quatre,
// avec des cartes de rubrique, une barre de bascule et des amorces. Chaque
// passe a été rejetée, et la dernière série de corrections a été faite à
// l’aveugle — le panneau du navigateur ne répondait plus — ce qui n’a fait
// qu’aggraver les choses : « c’était beaucoup mieux avant qu’on ne touche quoi
// que ce soit, et j’avais demandé un truc simple, rien de plus ».
//
// La fenêtre du rapport est donc revenue à son état d’avant, reprise dans le
// dépôt (commit f6e28f3) : trois vues, Démographie — Géographie & Flux —
// Économie & Droits, pilotées par `modalView`.
//
// Ce qui a été gardé de la passe, parce que ce sont des corrections et non des
// partis pris : le plancher d’interligne des grands chiffres (ils débordaient
// de trois pixels), la frise des recensements en grille adaptative (les dates
// débordaient de vingt-quatre pixels sur leur voisine), et --degrade rendu
// disponible à :root pour que ce qui vit hors de <main> puisse s’y appuyer.

const layerSource = key => {
  if(key.startsWith('national-'))return '/fr/donnees/sources#national-sources';
  if (opinionLayers.some(o=>o.cle===key)) return voicesURL+'#page=15';
  if (['accueil','effectif','femmes'].includes(key)) return SOURCE_MONDE.url;
  if (['deplace','climat'].includes(key)) return 'https://www.internal-displacement.org/database/displacement-data/';
  return ({refugies:UNHCR_SOURCE.url,ouvre:visaSource,ratifie:'https://au.int/en/treaties',argent:'https://data.worldbank.org/indicator/BX.TRF.PWKR.DT.GD.ZS'})[key];
};

const atlasReference = (key,lang)=>{
  const L=faireL(lang);
  if(key.startsWith('national-'))return L('AMH · Registre des sources nationales','AMH · National sources register');
  if (['accueil','effectif','femmes'].includes(key)) return 'UN DESA · International Migrant Stock · 2024';
  if (['deplace','climat'].includes(key)) return L('IDMC · GRID 2026 · fin 2025','IDMC · GRID 2026 · end of 2025');
  return ({refugies:L('HCR · Refugee Data Finder · 2024','UNHCR · Refugee Data Finder · 2024'),ouvre:L('BAD et CUA · Africa Visa Openness Index · 2026','AfDB and AUC · Africa Visa Openness Index · 2026'),ratifie:L('Union africaine · Statut des six traités','African Union · Status of the six treaties'),argent:L('Banque mondiale · BX.TRF.PWKR.DT.GD.ZS · 2024 (mise à jour 16/12/2026)','World Bank · BX.TRF.PWKR.DT.GD.ZS · 2024 (updated 16 Dec 2026)')})[key];
};
const AtlasNavigation = React.createContext(null);
const NATIONAL_ATLAS_LAYERS=[
 {cle:'national-coverage',question:{fr:'Couverture et définitions nationales',en:'National coverage and definitions'},ind:()=>({
  key:'national-coverage',label:{fr:'Observations nationales',en:'National observations'},unit:'',get:c=>nationalCoverage(nationalMapIndex[c.iso2]),
  categories:[
    {key:'both',color:'#147c74',label:nationalCoverageLabels.both},
    {key:'birth',color:'#68bca8',label:nationalCoverageLabels.birth},
    {key:'citizenship',color:'#c7a16c',label:nationalCoverageLabels.citizenship},
    {key:'other',color:'#9e9c81',label:nationalCoverageLabels.other},
    {key:'missing',color:'#b2b6b6',label:nationalCoverageLabels.missing}],
  hint:{fr:'Registre national AMH, 54 pays ; dernière source documentée par définition.',en:'AMH national register, 54 countries; latest documented source by definition.'},
  plain:{fr:'Les couleurs indiquent les types de mesure documentés, pas la qualité statistique ni un dénombrement harmonisé. Chaque fiche donne la date et le champ.',en:'Colours indicate documented measurement types, not statistical quality or a harmonised count. Profiles give dates and scope.'}
 })},
 ...['birth','citizenship'].map(basis=>({
  cle:'national-'+basis,question:basis==='birth'?{fr:'Personnes nées à l’étranger · données nationales',en:'Foreign-born people · national data'}:{fr:'Résidents de nationalité étrangère · données nationales',en:'Foreign-citizen residents · national data'},
  ind:()=>({key:'national-'+basis,label:basis==='birth'?{fr:'Naissance / durée de vie · personnes',en:'Birthplace / lifetime · people'}:{fr:'Nationalité étrangère · personnes',en:'Foreign citizenship · people'},unit:'',
    get:c=>nationalMapIndex[c.iso2]?.[basis]?.source.value??NaN,
    hint:{fr:'Dernières observations nationales identifiées ; millésimes, population et champs différents.',en:'Latest located national observations; years, population and scope differ.'},
    plain:{fr:'Cartographie documentaire de chiffres nationaux, pas un classement à date commune. Les millésimes et les univers varient ; aucune somme continentale ni comparaison de tendance n’est calculée.',en:'Documentary map of national counts, not a same-date ranking. Dates and universes vary; no continental total or trend comparison is computed.'}})
 }))
];
const atlasLayers = [
  ...NATIONAL_ATLAS_LAYERS,
  ...COUCHES_ATLAS,
  ...Object.keys(recNames).map(id=>({
    cle:'cer-'+id, rec:id, mene:'governance', sousOnglet:'recs',
    question:recFullNames[id],
    ind:()=>({
      key:'cer-'+id,label:recNames[id],unit:'',
      get:c=>countryRecAffiliations[c.iso2]?.includes(id)?'in':'out',
      categories:[
        {key:'in',color:'#4ec58c',label:{fr:'Dans le groupe',en:'In group'}},
        {key:'out',color:'#526a78',label:{fr:'Hors du groupe',en:'Outside group'}}
      ],
      plain:{fr:'Périmètre utilisé pour comparer les scores d’ouverture des visas en 2026. Un même pays peut appartenir à plusieurs communautés.',en:'Grouping used for the 2026 visa openness comparison. A country can belong to several communities.'}
    })
  })),
  {cle:'corridors',question:{fr:'Corridors et déplacements',en:'Corridors and displacement'}}
];


function AtlasRoutes({lang,go,corridorContent,corridorFailed,focal=false}){
  const L=faireL(lang);
  const [filter,setFilter]=useState('intra');
  const [running,play]=useState(false);
  return <section id="corridor-maps" tabIndex={-1} className="corridor-maps">
    {focal?<div className="corridor-view-picker print:hidden" role="group" aria-label={L('Objet cartographié','Mapped phenomenon')}>
      {[
        ['intra','Stocks de résidents','Resident stocks','Où les migrants résident-ils ?','Where do migrants live?'],
        ['deplacement','Destinations de protection','Protection destinations','Où trouve-t-on refuge ?','Where do people seek refuge?'],
        ['routes','Routes observées','Monitored routes','Quels espaces de circulation sont suivis ?','Which areas of circulation are monitored?']
      ].map(([key,fr,en,frQ,enQ])=><button key={key} type="button" aria-pressed={filter===key} onClick={()=>{setFilter(key);play(false)}}><strong>{L(fr,en)}</strong><span>{L(frQ,enQ)}</span></button>)}
    </div>:<label className="control-select corridor-subject"><span>{L('Vue de la carte','Map view')}</span>
      <select value={filter} onChange={e=>{setFilter(e.target.value);play(false)}}>
        <option value="intra">{L('Stocks de résidents','Resident stocks')}</option>
        <option value="deplacement">{L('Destinations de protection','Protection destinations')}</option>
        <option value="routes">{L('Routes observées','Monitored routes')}</option>
      </select>
    </label>}
    <div hidden={filter!=='intra'}>{corridorContent?<corridorContent.default lang={lang} focal={focal}/>:<CorridorLoading lang={lang} failed={corridorFailed}/>}</div>
    {filter!=='intra'&&<div className="atlas-routes">
      <SceneFlux filter={filter} running={filter==='routes'&&running} lang={lang}/>
      <aside>
        <h2>{filter==='deplacement'?L('Destinations de refuge depuis le Soudan','Refuge destinations from Sudan'):L('Des routes suivies et des dispositifs d’observation','Monitored routes and observation systems')}</h2>
        {filter==='deplacement'?<>
          <p>{L('Exemples de pays de destination documentés en 2023–2024. Les arcs sont schématiques et de largeur égale : ils ne décrivent ni les itinéraires ni les effectifs de personnes accueillies.','Examples of destination countries documented in 2023–2024. Curves are schematic and equal-width: they represent neither itineraries nor counts of people hosted.')}</p>
          <ul>{CORRIDORS.filter(c=>c.deplacement&&c.note).map(c=><li key={c.de+c.vers}>{tr(c.note,lang)}</li>)}</ul>
          <Sources lang={lang} items={[{label:'UNHCR · Sudan situation',url:'https://data.unhcr.org/en/situations/sudansituation'},{label:'UNHCR · P21 Chad · 2025',url:'https://data.unhcr.org/en/documents/details/121191'}]}/>
        </>:<>
          <p>{L('Les tracés indiquent schématiquement des espaces de circulation étudiés par l’OIM. Les réseaux évoluent ; une ligne ne démontre ni un trajet individuel ni un volume de passage. La carte n’est pas un inventaire des itinéraires.','Lines schematically indicate spaces of mobility studied by IOM. Networks evolve; a line establishes neither an individual trip nor a volume of crossings. This map is not a route inventory.')}</p>
          <ul>{[L('Afrique de l’Ouest et Atlantique','West Africa and Atlantic'),L('Corne de l’Afrique','Horn of Africa'),L('Afrique orientale et australe','Eastern and Southern Africa')].map(v=><li key={v}>{v}</li>)}</ul>
          <p>{L('Les routes méditerranéennes centrale et occidentale, ainsi que les mobilités intra-régionales, sont analysées dans le portail DTM. Elles restent des objets distincts des stocks bilatéraux.','The Central and Western Mediterranean routes, along with intraregional mobility, are analysed in the DTM portal. They remain distinct from bilateral stocks.')}</p>
          {!prefersReducedMotion()&&<button type="button" className="couche-btn" onClick={()=>play(!running)}>{running?L('Suspendre l’animation','Pause animation'):L('Animer le schéma','Animate schematic')}</button>}
          <Sources lang={lang} items={[{label:'IOM DTM · Global Overview of Migration Routes · 2026',url:'https://dtm.iom.int/global-overview-of-migration-routes-portal'},{label:'IOM DTM · Understanding intraregional migration',url:'https://dtm.iom.int/reports/understanding-intraregional-migration-mapping-routes-and-mobility-within-regions'}]}/>
        </>}
      </aside>
    </div>}
    <aside className="coverage-disclaimer" aria-labelledby="corridor-coverage-title">
      <h2 id="corridor-coverage-title">{L('Périmètre et limites des données sur les corridors','Scope and limitations of corridor data')}</h2>
      <p>{tr(corridorCaveat,lang)}</p>
      <Sources lang={lang} items={corridorReferences}/>
    </aside>
      {!go&&<a className="corridor-next-reading" href="#corridor-field-observations">{L('Examiner les données nationales','Explore national data')}<ArrowRight size={16} aria-hidden="true"/></a>}
    {go&&<button className="atlas-jump" type="button" onClick={go}>{L('Approfondir l’analyse des corridors','Read the corridor analysis')}<ArrowRight size={16}/></button>}
  </section>;
}

const loadAtlasPage=()=>import('./PageAtlas.jsx');
const TabAtlas=React.lazy(loadAtlasPage);
const PageProfile=React.lazy(()=>import('./PageProfile.jsx'));

const AtlasJump = ({lang,layer,label}) => {
  const go = React.useContext(AtlasNavigation);
  const L=faireL(lang);
  const entry=atlasLayers.find(c=>c.cle===layer);
  return <a className="atlas-jump" href={'/'+lang+'/atlas?couche='+encodeURIComponent(layer)}
    onClick={e=>{if(go && !e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey && e.button===0){e.preventDefault();go(layer)}}}>
    <MapIcon size={14} aria-hidden="true"/><span>{label||L('Atlas','Atlas')+' · '+tr(entry?.question,lang)}</span><ArrowRight size={14} aria-hidden="true"/>
  </a>;
};

const countryRegionMap = {};
Object.entries(countryData).forEach(([regionKey, countries]) => {
  countries.forEach(c => { countryRegionMap[c.id] = regionKey; });
});

const continentalAvoiAvg = (() => {
  const scores = Object.values(visa2026).map(v=>v.score*100);
  return Number((scores.reduce((s,v)=>s+v,0)/scores.length).toFixed(1));
})();

// Les séries continentales, calculées une fois : le rang d’un pays se lit contre
// les cinquante-trois autres, pas contre une moyenne. Les entités sans donnée sur
// un indicateur sortent de la série de cet indicateur seulement — un pays qui n’a
// pas de série de transferts garde son rang démographique.


const indicatorThemes = [
  {
    theme_fr: "Intégration & libre circulation", theme_en: "Integration & Free Movement", icon: <GitMerge />,
    items: [
      { 
        id: "1.1", fr: "Taux d’effectivité des protocoles régionaux", en: "Effectiveness of regional free movement protocols", 
        desc_fr: "Mesure de l’application réelle des accords (CEDEAO, ZLECAf) sur le terrain.", desc_en: "Measurement of the actual implementation of agreements (e.g. ECOWAS, AfCFTA).",
        method_fr: "Ratio entre les postes frontières appliquant effectivement l’exemption de visa/passeport et le nombre total de postes.", method_en: "Ratio between border posts actually applying visa/passport exemptions and the total number of posts.",
        contrast_fr: "Les tableaux de bord frontaliers comptent les appréhensions et les refoulements : ils mesurent la capacité d’un État à retenir. Celui-ci mesure sa capacité à laisser passer ce que ses propres traités autorisent.", contrast_en: "Border dashboards count apprehensions and pushbacks: they measure a state’s capacity to hold people back. This one measures its capacity to let through what its own treaties allow."
      },
      { 
        id: "1.2", fr: "Volume du commerce informel transfrontalier", en: "Volume of cross-border informal trade", 
        desc_fr: "Impact des mobilités de proximité sur l’intégration économique réelle par le bas.", desc_en: "Impact of proximity mobilities on real economic integration from below.",
        method_fr: "Enquêtes micro-économiques aux frontières et modélisation des flux non douaniers.", method_en: "Micro-economic surveys at borders and modeling of non-customs flows.",
        contrast_fr: "La comptabilité nationale enregistre le commerce déclaré. Une part de l’intégration économique frontalière se joue en dehors, portée par des mobilités courtes et répétées que ce comptage rend visibles.", contrast_en: "National accounts record declared trade. Part of border economic integration happens outside them, carried by short repeated movements that this count makes visible."
      }
    ]
  },
  {
    theme_fr: "Économie productive & diasporas", theme_en: "Productive Economy & Diasporas", icon: <TrendingUp />,
    items: [
      { 
        id: "2.1", fr: "Transferts alloués à l’investissement productif", en: "Remittances allocated to productive investment", 
        desc_fr: "Part des envois de fonds investie dans la création d’activité plutôt que dans la consommation courante.", desc_en: "Share of remittances invested in business creation vs. daily consumption.",
        method_fr: "Suivi bancaire des fonds d’investissement diasporiques et sondages auprès des récipiendaires.", method_en: "Banking tracking of diaspora investment funds and surveys of recipients.",
        contrast_fr: "Les transferts sont comptés en volume reçu, ce qui les range du côté de l’assistance. En isoler la part investie les situe du côté du financement : la diaspora devient un bailleur, comparable à l’aide publique au développement.", contrast_en: "Remittances are counted by volume received, which files them under assistance. Isolating the invested share files them under financing: the diaspora becomes a funder, comparable to official development assistance."
      },
      { 
        id: "2.2", fr: "Taux d’entrepreneuriat des migrants", en: "Migrant entrepreneurship rate", 
        desc_fr: "Création d’emplois et de micro-entreprises par les populations en mouvement.", desc_en: "Job and micro-enterprise creation by populations on the move.",
        method_fr: "Recensement des entreprises (formelles et informelles) fondées par des non-nationaux.", method_en: "Census of businesses (formal and informal) founded by non-nationals.",
        contrast_fr: "Le débat public traite l’emploi comme un stock que la migration viendrait ponctionner. Compter les entreprises fondées par des non-nationaux mesure l’autre côté du bilan, celui de l’emploi créé.", contrast_en: "Public debate treats jobs as a stock that migration draws down. Counting businesses founded by non-nationals measures the other side of the ledger, the jobs created."
      }
    ]
  },
  {
    theme_fr: "Mobilité climatique & adaptation", theme_en: "Climate Mobility & Adaptation", icon: <Leaf />,
    items: [
      { 
        id: "3.1", fr: "Mobilité circulaire comme adaptation", en: "Circular mobility as adaptation", 
        desc_fr: "Déplacements saisonniers anticipés pour pallier les chocs écologiques locaux.", desc_en: "Anticipated seasonal movements to mitigate local ecological shocks.",
        method_fr: "Corrélation entre les flux de main-d’œuvre agricole et les calendriers de sécheresse/inondation.", method_en: "Correlation between agricultural labor flows and drought/flood calendars.",
        contrast_fr: "La catégorie de réfugié climatique décrit un départ subi et définitif. Corréler les mobilités saisonnières aux calendriers de sécheresse fait apparaître un mouvement anticipé, répété et réversible : une stratégie d’adaptation avant d’être une conséquence.", contrast_en: "The climate-refugee category describes a departure that is suffered and final. Correlating seasonal mobility with drought calendars reveals an anticipated, repeated and reversible movement: an adaptation strategy before it is a consequence."
      },
      { 
        id: "3.2", fr: "Fonds diasporiques pour la résilience", en: "Diaspora funds for resilience", 
        desc_fr: "Investissements transnationaux dans l’irrigation, l’énergie ou l’agriculture.", desc_en: "Transnational investments in local irrigation, energy, or agriculture.",
        method_fr: "Analyse des transferts fléchés vers des projets d’infrastructure communautaire.", method_en: "Analysis of remittances directed towards community infrastructure projects.",
        contrast_fr: "Le financement climatique est suivi au niveau des fonds internationaux et de leurs décaissements. Les transferts diasporiques fléchés vers l’irrigation ou l’énergie font le même travail et n’entrent dans aucun de ces comptes.", contrast_en: "Climate finance is tracked at the level of international funds and their disbursements. Diaspora transfers directed at irrigation or energy do the same work and enter none of those accounts."
      }
    ]
  },
  {
    theme_fr: "Santé & économie du soin", theme_en: "Health & Care Economy", icon: <HeartPulse />,
    items: [
      { 
        id: "4.1", fr: "Contribution migrante aux systèmes de santé", en: "Migrant contribution to health systems", 
        desc_fr: "Part des travailleurs étrangers comblant les déficits de personnel médical local.", desc_en: "Share of foreign workers filling local medical staff shortages.",
        method_fr: "Ratio du personnel de santé né à l’étranger au sein des cliniques et hôpitaux de la région.", method_en: "Ratio of foreign-born healthcare staff within regional clinics and hospitals.",
        contrast_fr: "En santé, la personne migrante est suivie comme un risque épidémiologique, du côté de la surveillance sanitaire. La compter parmi les soignants la fait entrer dans les indicateurs de ressources humaines de santé, là où les systèmes africains mesurent leurs propres déficits.", contrast_en: "In health, migrants are tracked as an epidemiological risk, on the surveillance side. Counting them among care workers moves them into health workforce indicators, where African systems measure their own shortfalls."
      },
      { 
        id: "4.2", fr: "Inclusion dans la couverture sanitaire universelle", en: "Inclusion in Universal Health Coverage", 
        desc_fr: "Taux d’accès effectif des migrants aux soins de santé publics nationaux.", desc_en: "Effective access rate of migrants to national public healthcare.",
        method_fr: "Étude légale et baromètres d’accès aux hôpitaux publics pour les non-nationaux.", method_en: "Legal review and barometers of access to public hospitals for non-nationals.",
        contrast_fr: "L’accès aux soins des personnes en mobilité est documenté par les dispositifs humanitaires, donc par exception et par camp. Le mesurer dans la couverture sanitaire nationale le ramène au droit commun.", contrast_en: "Healthcare access for people on the move is documented through humanitarian mechanisms, and so by exception and by camp. Measuring it inside national health coverage returns it to ordinary law."
      }
    ]
  },
  {
    theme_fr: "Savoirs & circulation des compétences", theme_en: "Knowledge & Skills Circulation", icon: <BookOpen />,
    items: [
      { 
        id: "5.1", fr: "Taux de rétention intra-africaine des diplômés", en: "Intra-African retention of graduates", 
        desc_fr: "Proportion d’étudiants et de diplômés circulant d’une sous-région africaine à l’autre.", desc_en: "Proportion of students circulating within the continent (Brain Circulation).",
        method_fr: "Traçabilité des diplômés s’insérant professionnellement dans une autre sous-région africaine.", method_en: "Tracking graduates entering the workforce in another African sub-region.",
        contrast_fr: "La fuite des cerveaux se mesure par les départs vers l’OCDE, et laisse hors champ les mobilités étudiantes et professionnelles d’une sous-région africaine à l’autre. Ce taux les compte.", contrast_en: "Brain drain is measured by departures to the OECD, leaving student and professional movement between African sub-regions out of frame. This rate counts it."
      },
      { 
        id: "5.2", fr: "Reconnaissance mutuelle des acquis", en: "Mutual recognition of skills", 
        desc_fr: "Avancement des cadres légaux régionaux pour la portabilité des compétences.", desc_en: "Advancement of regional legal frameworks for skills portability.",
        method_fr: "Index mesurant l’opérationnalité des accords d’équivalence universitaire et professionnelle.", method_en: "Index measuring the operability of academic and professional equivalence agreements.",
        contrast_fr: "La valeur d’un diplôme se lit encore largement à sa reconnaissance par une institution du Nord. Mesurer l’opérationnalité des équivalences intra-africaines déplace l’instance qui valide.", contrast_en: "A qualification’s worth is still largely read through recognition by a Northern institution. Measuring how far intra-African equivalences actually operate shifts where validation happens."
      }
    ]
  },
  {
    theme_fr: "Protection & justice sociale", theme_en: "Protection & Social Justice", icon: <Scale />,
    items: [
      { 
        id: "6.1", fr: "Décriminalisation de l’irrégularité", en: "Decriminalization of irregularity", 
        desc_fr: "Indicateur juridique : absence de sanction pénale pour le seul séjour irrégulier.", desc_en: "Legal indicator: absence of criminal sanctions for migratory offenses.",
        method_fr: "Analyse des codes pénaux nationaux concernant l’entrée et le séjour irrégulier.", method_en: "Analysis of national penal codes regarding irregular entry and stay.",
        contrast_fr: "Les statistiques de séjour irrégulier sortent des appareils pénaux, ce qui range un manquement administratif avec la délinquance. La lecture des codes pénaux sépare les deux.", contrast_en: "Irregular-stay statistics come out of penal systems, which files an administrative lapse alongside crime. Reading the penal codes separates the two."
      },
      { 
        id: "6.2", fr: "Portabilité des droits sociaux", en: "Portability of social rights", 
        desc_fr: "Capacité des travailleurs à transférer leurs droits à la retraite ou au chômage.", desc_en: "Workers' ability to transfer their pension or unemployment rights.",
        method_fr: "Nombre et effectivité des conventions bilatérales de sécurité sociale.", method_en: "Number and effectiveness of bilateral social security conventions.",
        contrast_fr: "Les indicateurs de migration de travail suivent l’entrée sur le marché de l’emploi et s’arrêtent là. La portabilité des droits à la retraite et au chômage mesure ce qui reste au travailleur une fois reparti.", contrast_en: "Labour-migration indicators follow entry into the job market and stop there. Portability of pension and unemployment rights measures what remains to the worker once they have moved on."
      }
    ]
  }
];

// ============================================================================
// 3. COMPOSANTS DES ONGLETS
// ============================================================================

const TabHome = ({ text, lang }) => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <HomeNote lang={lang} intro={text.headers.home}/>
    <BarreSection lang={lang} report={{id:'home'}}/>
  </div>
);

// ---------------------------------------------------------------------------
// Evidence Check — registre + panneau de lecture.
// La grille de 70 vignettes est remplacee par un index dense (une ligne par
// affirmation) et un dossier de lecture a cote. Le verdict n’est plus un badge
// d’angle : il s’affiche en texte et en pictogramme, sans note ordinale de robustesse.
// ---------------------------------------------------------------------------




// Verdict icon: categorical, not a numerical score of evidence quality.




// Pastille de filtre : filet fin sur papier, encre pleine lorsqu’elle est retenue.


// Dossier d’une affirmation : citation, verdict, donnees, puis l’appareil critique.



// Reuse document URLs already cited elsewhere in the Hub, but only when
// the title/year (and chapter or protocol where applicable) match exactly.





function RouteChoice({href,current,onChoose,children,...props}){
  return <a href={href} aria-current={current||undefined} {...props} onClick={e=>{
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    if(current==='page'&&location.hash)return; // Reset a deep fragment via its canonical link.
    e.preventDefault();
    if(current==='page')window.scrollTo({top:0,behavior:'instant'});
    else {rememberReadingPosition();onChoose();}
  }}>{children}</a>;
}
const DataSwitch = ({lang,mode,go}) => (
  <nav className="bascule-groupe section-switch data-switch flex flex-wrap gap-2 print:hidden" aria-label={tr({fr:'Preuves et données',en:'Evidence and data'},lang)}>
    {Object.entries({
      evidence:{fr:'Vérification',en:'Evidence check'},
      sources:{fr:'Base de données',en:'Database'},
      data:{fr:'Comparateur',en:'Compare'}
    }).map(([k,label])=><RouteChoice key={k} href={viewPath({lang,tab:k})} className="couche-btn" data-actif={mode===k?'true':'false'}
      current={mode===k?'page':undefined} onChoose={()=>go(k)}>{tr(label,lang)}</RouteChoice>)}
  </nav>
);
// The selected claim is the carousel's centre and the dossier's heading.
// Only adjacent previews are mounted: navigation is linear, not a competing
// lecture/selection interface. The content and permanent ID stay shared.


const loadEvidencePage=()=>import('./PageEvidence.jsx');
const TabEvidenceCheck=React.lazy(loadEvidencePage);

// Panneau de contrepoint : a cote de chaque cadre mondial, l’instrument
// africain equivalent, ses dates, et les sources qui l’attestent.
// Bouton de sous-navigation : meme idiome que les onglets principaux — encre
// pleine et filet terracotta lorsqu’il est retenu, filet seul sinon.
// Fiche d’organe specialise : sigle, intitule complet, siege et acte fondateur,
// mandat, puis la source qui l’atteste.


// Le filet d’accent est pose entierement en ligne : la classe Tailwind
// border-slate-200 est reteintee avec !important dans theme.css, elle
// ecraserait sinon la couleur de l’accent.
// ---------------------------------------------------------------------------
// L’ancrage continental, calcule en direct depuis la matrice pays x instruments
// que porte la plateforme. Rien n’est saisi a la main ici : tout se recompute
// si une ratification change dans les donnees.
// ---------------------------------------------------------------------------


// Croisement gouvernance x ouverture x ancrage. Les trois coefficients sont
// recalcules en direct : si une ratification ou un score AVOI change dans la
// base, le resultat suit.

const AfricanCounterpoint = ({ anchor, kicker, title, lang, sources = [], accent = 'var(--accent-deep)', institution, children }) => (
  <section id={anchor}
    className={"bg-white african-counterpoint"+(anchor?" dossier-anchor":"")}
    style={{
      borderStyle: 'solid',
      borderColor: 'var(--rule)',
      borderWidth: '1px',
      borderTopWidth: '2px',
      borderTopColor: accent,
    }}
  >
    <header className="counterpoint-heading">
      <div className="counterpoint-title">
        {kicker && <span className="surtitre" style={{ color: accent }}>{kicker}</span>}
        <h2 className="font-serif font-bold text-xl md:text-2xl text-slate-900 leading-snug">{title}</h2>
      </div>
      {institution && <img className="counterpoint-logo" src={institution.src} alt={institution.name} loading="lazy" />}
    </header>
    <div className="counterpoint-body text-sm text-slate-700 leading-relaxed">
      {children}
      <Sources items={sources} lang={lang} />
    </div>
  </section>
);

// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// L'AFRIQUE COMPAREE
//
// La plateforme mesure l'Afrique pour elle-meme, et c'est bien l'ordre : on
// etablit d'abord ce que le continent est, puis on le situe. Sans ce second
// temps, chaque mesure reste invérifiable pour le lecteur — « 64 % des partants
// restent dans la region » se lit comme beaucoup ou comme peu selon ce qu'on
// croit savoir, et c'est exactement la ou les recits s'installent.
//
// La comparaison n'est donc pas un supplement : c'est ce qui rend un chiffre
// africain opposable. Elle sert aussi bien quand elle place l'Afrique du bon
// cote de l'etalon que quand elle l'en ecarte, et le composant ne trie pas
// selon ce qui arrange.
//
// LA RESERVE DE PERIMETRE precede toujours les chiffres. UN DESA raisonne sur
// les regions des objectifs de developpement durable : l'Afrique du Nord y est
// rangee avec l'Asie de l'Ouest, dans un ensemble qui va du Maroc a l'Iran.
// Aucune ligne ne decrit donc les 54 Etats de l'Union africaine, et additionner
// ces parts a celles de la base pays serait une faute. On l'ecrit avant, pas en
// note de bas de page.
const nomRegion = (cle, lang) => tr(REGIONS_DESA[cle] || { fr: cle, en: cle }, lang);

const CompareRegions = ({ lignes, champ, lang, repere = null, unite = '%',
                         relief = 'ssa', etalon = 'monde', max = 100, titre }) => {
  const L = faireL(lang);
  const triees = [...lignes].sort((a, b) => (b[champ] ?? -1) - (a[champ] ?? -1));
  const pourcent = (v) => `${Math.max(0, Math.min(100, (v / max) * 100))}%`;
  return (
    <div>
      {titre && <p className="surtitre" style={{ color: 'var(--label)' }}>{titre}</p>}
      <div role="list">
        {triees.map((l) => {
          const v = l[champ];
          const estRelief = l.region === relief;
          const estEtalon = l.region === etalon;
          return (
            <div key={l.region} role="listitem" className="compare-ligne"
                 data-relief={estRelief ? 'true' : undefined}
                 data-etalon={estEtalon ? 'true' : undefined}>
              <span className="compare-nom">{nomRegion(l.region, lang)}</span>
              <span className="compare-jauge" aria-hidden="true"
                    style={repere !== null ? { '--repere': pourcent(repere) } : undefined}>
                <span style={{ width: v === null || v === undefined ? 0 : pourcent(v) }} />
              </span>
              {/* La valeur BRUTE était collée à son unité — « 95% », « 17.7% » —
                  alors que le français veut la fine insécable et la virgule
                  décimale. Le même défaut avait déjà été relevé et corrigé plus
                  haut dans ce fichier, sur une autre branche à unité ; il ne se
                  voyait pas ici, parce que la comparaison régionale n'affiche
                  que des entiers et que seule l'espace manquait. */}
              <span className="compare-valeur">
                {v === null || v === undefined ? '—'
                  : unite === '%' ? pourCent(v, lang) : `${formatNumber(v, lang)}${unite}`}
              </span>
            </div>
          );
        })}
      </div>
      {repere !== null && (
        <p className="compare-legende">
          {/* La légende du repère collait elle aussi sa valeur à l’unité, alors
              que les barres qu’elle explique viennent d’être réglées. */}
          <span><b>{L('Le filet vertical', 'The vertical rule')}</b> {L(`marque la valeur mondiale (${unite === '%' ? pourCent(repere, 'fr') : `${formatNumber(repere, 'fr')}${unite}`}).`,
                                                                        `marks the world value (${unite === '%' ? pourCent(repere, 'en') : `${formatNumber(repere, 'en')}${unite}`}).`)}</span>
        </p>
      )}
    </div>
  );
};

// La reserve, ecrite une fois et posee partout ou ces chiffres paraissent.
const ReservePerimetre = ({ lang }) => {
  const L = faireL(lang);
  return (
    <p className="compare-reserve">
      {L("Découpage régional des Nations unies, et non celui de l’Union africaine : l’Afrique subsaharienne y compte 51 pays, tandis que l’Afrique du Nord est rangée avec l’Asie de l’Ouest dans un ensemble de 25 pays qui va du Maroc à l’Iran. Ces parts ne décrivent donc pas les 54 pays africains étudiés et ne s’additionnent pas à celles de la base pays.",
        "United Nations regional grouping, not the African Union’s: Sub-Saharan Africa here counts 51 countries, while Northern Africa is grouped with Western Asia in a 25-country set running from Morocco to Iran. These shares therefore do not describe the 54 African countries covered, and cannot be added to those of the country base.")}
    </p>
  );
};


// La bande de chiffres qui ouvre une section : trois grandeurs au plus, chacune
// avec son unité, ce qu'elle compte, et d'où elle vient.
//
// Deux bandes existaient dans la seule section Mobilités, à deux corps, deux
// traitements de libellé et deux jeux d'écarts. La forme est désormais dans la
// feuille de style (`.bande-chiffres`) et le composant ne fait que la remplir.
//
// `source` n'est pas facultative : un chiffre sans provenance n'est pas une
// donnée sur cette plateforme. Le composant l'accepte vide, mais le relevé de
// provenance la cherchera.
const BandeChiffres = ({ chiffres, lang, className = '' }) => (
  <div className={`bande-chiffres ${className}`}>
    {chiffres.map((c, i) => (
      <div key={i}>
        <span className="bande-chiffre-n">
          {c.valeur}
          {/* L'espace est dans le texte, pas seulement dans la marge : sans lui,
              un copier-coller donne « 29millions ». */}
          {c.unite && <span className="bande-chiffre-u"> {tr(c.unite, lang)}</span>}
        </span>
        <span className="bande-chiffre-l">{tr(c.quoi, lang)}</span>
        {c.source && <span className="bande-chiffre-s">{tr(c.source, lang)}</span>}
      </div>
    ))}
  </div>
);

// Provenance
// ---------------------------------------------------------------------------
// Huit blocs de sources ecrits a la main, chacun en bande teintee de 80 a 145 px,
// donnaient au site cet air d’encadres poses un peu partout. La provenance doit
// rester — un chiffre sans sa source ne vaut rien — mais elle se lit comme une
// legende, pas comme un avertissement. Un seul composant, compact : les sources
// tiennent sur une ligne, et se deplient quand elles sont nombreuses.

// Repere date/fait : une ligne de chronologie compacte dans un contrepoint.


// ---------------------------------------------------------------------------
// Mobilites contraintes. Tout ce qui est chiffre ici est calcule en direct
// depuis la base pays de la plateforme : aucun total n’est saisi a la main.
// ---------------------------------------------------------------------------
// Analytical development stays in the reading sequence, beside the evidence.


// Independent axes: each panel names its measure and denominator.


function useReadingChoice(key,enabled=true){
 const [value,setValue]=useState(()=>readChoice(key,location.search));
 useEffect(()=>{if(!enabled)return;const sync=()=>setValue(readChoice(key,location.search));sync();window.addEventListener('popstate',sync);return()=>window.removeEventListener('popstate',sync);},[key,enabled]);
 const choose=next=>{setValue(next);window.history.replaceState(window.history.state,'',writeChoice(key,next,location.href));};
 return [value,choose];
}

const RouteContents=React.lazy(()=>import('./RouteContents.jsx'));
const QuickContents=props=><React.Suspense fallback={null}><RouteContents {...props}/></React.Suspense>;

// ---------------------------------------------------------------------------
// Migration de travail. Le releve et la comparaison des ratifications OIT sont
// calcules en direct depuis la base pays ; le panneau des quatre editions
// reprend les chiffres publies par l’UA, l’OIT et l’OIM.
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// Les mobilites, en une seule section.
//
// « Mobilites contraintes » et « Migration de travail » vivaient separement.
// Les separer revenait a poser en entree du site la coupure volontaire /
// contraint — celle-la meme que le cadre theorique de la plateforme discute :
// de Haas place mobilite et immobilite sur un continuum d’aspirations et de
// capacites exercables, pas de part et d’autre d’une frontiere nette. Une
// personne qui part travailler parce que son exploitation a brule n’est ni tout
// a fait volontaire ni tout a fait deplacee.
//
// Les deux corpus restent distincts — ils ne decrivent pas la meme chose et
// leurs sources different — mais ils se lisent sous un meme toit, et l’on passe
// de l’un a l’autre sans revenir au menu. Aucun contenu n’a ete deplace : ce
// sont les memes composants, sous une entree commune.
// Les libellés des volets vivent hors du composant : la bascule les affiche,
// le pied de citation les imprime, et les deux doivent dire la même chose.
const governanceViews = [
          ['au','Union africaine','African Union'],['recs','Communautés régionales','Regional communities'],
          ['matrix','Entrée et séjour','Entry and stay'],['sdgs','Développement durable','Sustainable development'],
          ['gcm','Pacte sur les migrations','Migration compact'],['gcr','Pacte sur les réfugiés','Refugee compact']
        ];
const governanceTitle=(id,lang)=>{
  const [,fr,en]=governanceViews.find(row=>row[0]===id)||governanceViews[0];
  return tr({fr,en},lang);
};
const VOLETS_MOBILITES = {
  contraintes: { fr: 'Mobilités contraintes', en: 'Forced mobility' },
  travail:     { fr: 'Migration de travail', en: 'Labour migration' },
  corridors:   { fr: 'Territoires et corridors', en: 'Places and corridors' },
  climat:      { fr: 'Climat et catastrophes', en: 'Climate and disasters' },
};

const MOBILITY_ORDER=['corridors','travail','contraintes','climat'];
const ProjectAnalysis=React.lazy(()=>import('./ProjectAnalysis.jsx'));
const loadMobility=()=>import('./PageMobility.jsx');
const TabMobilites=React.lazy(loadMobility);

// Les corridors intra-africains.
//
// Ils sont traces dans le bandeau de l’Atlas, mais un trait sur une carte ne
// fait pas une lecture : il montre qu’un lien existe, sans dire ce qu’il pese,
// d’ou vient le chiffre, ni pourquoi personne ne le suit. Ce volet le dit.
//
// Le fond du propos est une asymetrie de documentation. Les routes qui menent
// en Europe sont cartographiees en continu, par point de passage et par mois.
// Les corridors afro-africains, qui portent l’essentiel du mouvement, se
// deduisent d’un tableau de stocks bilateraux publie tous les deux ans. Ce
// n’est pas un manque de donnees : c’est un choix d’instrument.
// ---------------------------------------------------------------------------
// Mobilite climatique
// ---------------------------------------------------------------------------
// Le climat ne se range pas sous le deplacement force : il traverse aussi la
// mobilite de travail, la mobilite saisonniere, et l’immobilite de ceux qui ne
// peuvent pas partir. D’ou un volet a lui, au meme rang que les trois autres.

// La fiche d'une Communauté régionale : ce que l'accordéon dépliait, sorti
// de sa pile. Le contenu est celui d'avant, mot pour mot — carte des
// membres, instruments, dynamique, sources ; ce qui change est qu'il est
// toujours ouvert, en pleine colonne, au lieu d'attendre un clic.
// Editorial identity, never a claim of endorsement. The existing COMESA
// PNG is byte-identical to its official web logo; CEN-SAD matches the AU
// reference; UMA uses its press-kit PNG. Other emblems have documented
// restrictions or unclear reuse terms, so use their ordinary acronym instead.

const loadGovernance=()=>import('./PageGovernance.jsx');
const TabGovernance=React.lazy(loadGovernance);



const loadLibraryPage=()=>import('./PageLibrary.jsx');
const TabLibrary=React.lazy(loadLibraryPage);

// ----------------------------------------------------------------------------
// Données & statistiques : la production statistique africaine, ses volumes réels
// et l’endroit exact où se situe le déficit. Compilation de l’auteur d’après l’UNSD.
// ----------------------------------------------------------------------------

// Frise des cycles de recensement d’un pays (base : compilation de l’auteur d’apres l’UNSD).


// Reperes : le b.a.-ba d’une section, avant d’entrer dans le detail.
//
// Une section qui ouvre sur « 47 Etats sur 54 ont recense » suppose acquis ce
// qu’est un recensement, ce qu’il mesure, et pourquoi ce chiffre-la vaut d’etre
// cite. Le lecteur qui ne l’a pas lit des nombres sans grammaire.
//
// Le bloc est generique : un chapeau, deux a quatre notions definies, et une
// table de ce que chaque source mesure et de ce qu’elle rate. Il se replie une
// fois lu — celui qui connait le sujet ne le traverse pas deux fois.
// Deux defauts corriges d’un coup.
//
// L’IDENTIFIANT ETAIT EN DUR. `id="reperes-titre"` sur chaque instance : deux
// blocs de reperes dans une meme page — le cas de Mobilites — et le document
// portait deux fois le meme identifiant. L’aria-labelledby du second pointait
// alors vers le titre du premier, et un lecteur d’ecran annoncait la mauvaise
// section. useId en donne un par instance.
//
// LE BLOC S’OUVRAIT TOUT SEUL. Il etait deplie par defaut, ce qui impose sa
// lecture a tout le monde. L’intention est l’inverse : celui qui veut lire
// deroule, celui qui connait passe. Il demarre donc ferme, et son titre dit
// assez ce qu’il contient pour qu’on decide sans l’ouvrir.
const Reperes = ({ lang, titre, chapeau, notions = [], colonnes = null, lignes = [], pied = null, hideTitle=false, children }) => {
  return (
    <section className="reading-orientation" key={tr(titre,lang)} aria-label={tr(titre,lang)}>
      {!hideTitle&&<h2>{tr(titre,lang)}</h2>}
      <div className="orientation-body">

          <Prose className="orientation-lead" style={{ color: 'var(--ink-soft)' }} lang={lang}>
            {tr(chapeau, lang)}
          </Prose>

          {notions.length > 0 && (
            <dl className="orientation-terms">
              {notions.map((n, i) => (
                <div key={i} className="orientation-term" style={{ borderColor: 'var(--accent-filet)' }}>
                  <dt className="font-serif font-bold text-[15px] text-slate-900 mb-1">{tr(n.mot, lang)}</dt>
                  <dd className="text-[13px] leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{tr(n.sens, lang)}</dd>
                </div>
              ))}
            </dl>
          )}

          {lignes.length > 0 && (
            /* La table dit deux choses de chaque source, et la seconde compte
               autant que la premiere : ce qu’elle ne voit pas. */
            <DataTableViewport lang={lang} className="orientation-table overflow-x-auto" label={faireL(lang)('Tableau des définitions et des sources','Definitions and sources table')}>
        <table className="w-full text-[13px] border-collapse">
                <caption className="sr-only">{tr(titre,lang)}</caption>
                <thead>
                  <tr style={{ backgroundColor: 'var(--paper-sunk)' }}>
                    {colonnes.map((c, i) => (
                      <th scope="col" key={i}
                          className="text-start font-bold uppercase text-[9px] px-4 py-2.5 border-b border-slate-200"
                          style={{ letterSpacing: '.14em', color: 'var(--label)' }}>
                        {tr(c, lang)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {lignes.map((r, i) => (
                    <tr key={i} className="border-b border-slate-100 last:border-b-0">
                      <th scope="row" className="text-start align-top px-4 py-3 font-bold text-slate-900 whitespace-nowrap">
                        {tr(r.source, lang)}
                      </th>
                      <td className="align-top px-4 py-3 leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{tr(r.mesure, lang)}</td>
                      <td className="align-top px-4 py-3 leading-relaxed" style={{ color: 'var(--label)' }}>{tr(r.angle, lang)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </DataTableViewport>
          )}

          {pied && (
          <p className="note-source">
              {tr(pied, lang)}
          </p>
          )}
          {children}
        </div>
    </section>

  );
};

const loadDataPage=()=>import('./PageData.jsx');
const TabDataStats=React.lazy(loadDataPage);



const loadGlossaryPage=()=>import('./PageGlossary.jsx');
const TabGlossary=React.lazy(loadGlossaryPage);

// ----------------------------------------------------------------------------
// Méthodologie : conventions, chaîne de traitement et limites déclarées.
// Décrit ce que la plateforme fait réellement — pas de pipeline automatisé fictif.
// ----------------------------------------------------------------------------
// LA CONVENTION, MESURÉE SUR ELLE-MÊME
// ---------------------------------------------------------------------------
// La cinquième convention déclare que les séries « ne partagent pas toutes la
// même année de référence ». Elle l'énonce ; elle ne le montre pas. Un lecteur
// ne peut donc pas savoir si l'écart tient à deux pays ou à la moitié du
// tableau — et la déclaration, faute de mesure, se lit comme une précaution de
// style plutôt que comme un fait.
//
// LE CHAMP RETENU est celui des transferts de fonds, pour deux raisons. C'est
// le seul dont les millésimes se dispersent réellement : l'activité des
// migrants est datée de 2022 partout, les séries de population de 1990 et
// 2024 partout. Et c'est celui qu'on cite le plus souvent hors de son contexte,
// donc celui dont la date compte le plus.
//
// LA FORME est la barre horizontale du site — 16 px, piste `--paper-sunk`,
// carrée, libellé à gauche, compte à droite — sans exception d'aucune sorte.
// La frise verticale de Gouvernance encode une chute ; ceci est une
// distribution, et une distribution se lit en longueurs.
//
// Les comptes sont calculés au rendu depuis la base. Aucun n'est écrit en clair.






// ---------------------------------------------------------------------------
// La marque, expliquee.
//
// Un logotype qui a demande des decisions merite de les exposer : le lecteur d’un
// hub de recherche est precisement celui qui voudra savoir pourquoi l’anneau ne
// se referme pas et pourquoi le continent est cale ou il est.
//
// Chaque entree dit une forme et ce qu’elle porte. Aucune n’est decorative : si
// une composante ne se laissait pas expliquer, c’est qu’elle serait a retirer.
// L’Union africaine explique son embleme composante par composante, et chacune
// tient en une phrase de sens : les palmes disent la paix, le cercle d’or la
// richesse du continent, la carte sans frontieres l’unite, les anneaux rouges
// entrelaces la solidarite et le sang verse pour la liberation. Rien sur la
// geometrie, rien sur la fabrication.
//
// La premiere version de ce bloc faisait l’inverse pour moitie : elle expliquait
// le centre de masse, l’interlettrage calcule, le soudage des traces. C’est le
// journal de bord d’un dessinateur, pas le sens d’un embleme.
//
// Chaque entree porte donc le nom de sa composante et ce qu’elle signifie, en
// une phrase. Et la composante s’allume sur la figure entiere plutot que d’etre
// decrite a cote : le lecteur voit ce dont on parle sans avoir a le chercher.





const loadAboutPage=()=>import('./PageAbout.jsx');
const TabAbout=React.lazy(loadAboutPage);
const routePreloads={data:loadEvidencePage,atlas:loadAtlasPage,mobilites:loadMobility,governance:loadGovernance,about:loadAboutPage};

// ============================================================================
// 4. COMPOSANT PRINCIPAL (App)
// ============================================================================

// ---------------------------------------------------------------------------
// Adressage
// ---------------------------------------------------------------------------
// La plateforme vivait entierement sur une seule URL : impossible de partager
// une fiche pays, de citer une affirmation, d’utiliser precedent/suivant, ou
// d’etre trouve autrement que par l’accueil. Pour un travail dont l’objet est
// la preuve citable, c’etait un manque de fond.
//
// Pas de bibliotheque de routage : l’API History suffit pour un plan a deux
// niveaux, et une dependance de plus n’apporterait rien ici. Les segments sont
// traduits — une URL francaise se lit en francais, ce qui compte autant pour la
// clarte que pour le referencement.
const ROUTES = {
  atlas:      { fr: 'atlas',        en: 'atlas' },
  home:       { fr: 'accueil',      en: 'home' },
  evidence:   { fr: 'verification', en: 'evidence' },
  mobilites:  { fr: 'mobilites',    en: 'mobilities' },
  governance: { fr: 'gouvernance',  en: 'governance' },
  data:       { fr: 'donnees',      en: 'data' },
  sources:    { fr: 'donnees/sources', en: 'data/sources' },
  about:      { fr: 'a-propos',     en: 'about' },
};

// La methodologie a rejoint « Ressources » ; « A propos » a donc change de
// segment. Les adresses de l’ancienne organisation restent valides plutot que
// de rendre 404 : une URL citee dans un article ne se rattrape pas.
const ROUTES_ANCIENNES = {
  methodologie: 'about',
  methodology: 'about',
  // La Bibliotheque, le Glossaire et la Methode sont passes sous « A propos ».
  // La cle « ressources » etait restee dans le tableau vivant, ou elle ouvrait
  // une page sans contenu ; elle rejoint les adresses d avant, qui redirigent.
  ressources: 'about',
  resources: 'about',
  // L’Explorateur a ete verse dans l’Atlas ; ses adresses y menent.
  pays: 'atlas',
  countries: 'atlas',
};

// Les volets adressables, section par section. La cle est celle de l’etat
// React ; le libelle traduit est ce qui s’ecrit dans l’adresse. Le premier de
// chaque liste est le volet par defaut : il ne s’ecrit pas.
const SOUS_ROUTES = {
  mobilites: {
    contraintes: { fr: 'contraintes', en: 'forced' },
    travail:     { fr: 'travail',     en: 'labour' },
    corridors:   { fr: 'corridors',   en: 'corridors' },
    climat:      { fr: 'climat',      en: 'climate' },
  },
  governance: {
    au:     { fr: 'union-africaine',  en: 'african-union' },
    recs:   { fr: 'cer',              en: 'recs' },
    matrix: { fr: 'matrice',          en: 'matrix' },
    sdgs:   { fr: 'odd',              en: 'sdgs' },
    gcm:    { fr: 'pacte-migrations', en: 'migration-compact' },
    gcr:    { fr: 'pacte-refugies',   en: 'refugee-compact' },
  },
  // Le premier de la liste est le volet par defaut : il ne s ecrit pas.
  // « bibliotheque » et « glossaire » gardent les segments qu ils avaient
  // sous /fr/ressources : les liens deja partages retrouvent leur volet.
  about: {
    about:       { fr: 'presentation', en: 'overview' },
    library:     { fr: 'bibliotheque', en: 'library' },
    glossary:    { fr: 'glossaire',    en: 'glossary' },
    methodology: { fr: 'methode',      en: 'method' },
    projectNote: { fr: 'note-de-projet', en: 'project-note' },
  },
};

// Cle d’etat -> segment d’adresse, et retour. La lecture accepte les deux
// langues : un lien anglais partage a un lecteur francophone doit s’ouvrir.
const defautDe = (tab) => Object.keys(SOUS_ROUTES[tab] || {})[0] || null;
const segmentDuVolet = (tab, cle, lang) => {
  const table = SOUS_ROUTES[tab];
  if (!table || !cle || cle === defautDe(tab)) return null;
  return tr(table[cle], lang) || table[cle]?.fr || null;
};
const voletDuSegment = (tab, seg) => {
  const table = SOUS_ROUTES[tab];
  if (!table || !seg) return null;
  const trouve = Object.entries(table).find(([, v]) => Object.values(v).includes(seg));
  return trouve ? trouve[0] : null;
};

const slugPays = (nom) => String(nom || '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')   // on retire les diacritiques
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// URL -> etat. Tolerante : un segment inconnu ramene a l’accueil plutot que
// d’afficher une page vide.
const decodeRoute = raw => { try {return decodeURIComponent(raw)} catch {return ''} };
const lireURL = () => {
  const bouts = window.location.pathname.split('/').filter(Boolean);
  const lang = ACTIVES.includes(bouts[0]) ? bouts[0] : LANGUE_DEFAUT;
  const seg = bouts[1];
  // Une adresse nue ouvre sur l accueil, comme la barre.
  let tab = 'home';
  if (seg) {
    const trouve = Object.entries(ROUTES).find(([, s]) => s.fr === seg || s.en === seg);
    if (trouve) tab = trouve[0];
    else if (Object.hasOwn(ROUTES_ANCIENNES,seg)) tab = ROUTES_ANCIENNES[seg];
  }
  // Les reglages de vue vivent en parametres : une adresse sans parametre
  // reste exactement celle d avant, et un lien deja partage continue de
  // fonctionner.
  const q = new URLSearchParams(window.location.search);
  const noteAnchor=/^#(?:full-note-title|note|note-exports|reading-guide(?:-title)?|framing-evidence-title|framing-references-title|story-(?:title-)?(?:history|context|geography|rights|integration|knowledge|conclusion)(?:-[a-zA-Z0-9]+)?)$/.test(location.hash);
  const legacyProject=(tab==='home'&&/^#story-/.test(location.hash)&&noteAnchor)||(tab==='about'&&(!bouts[2]||['presentation','overview'].includes(bouts[2]))&&noteAnchor);
  if(legacyProject)return {lang,tab:'about',detail:lang==='en'?'project-note':'note-de-projet',rec:null,couche:null,region:null};
  const identityHash=/^#(?:identity-panel-title|marque-sens-titre|auteur-du-projet|project-author|author-of-the-project|collaboration-et-contact|collaboration-and-contact|qui-porte-ce-projet|who-carries-this-project)$/.test(location.hash);
  if(tab==='about'&&identityHash&&(['methode','method','note-de-projet','project-note'].includes(bouts[2])||['methodologie','methodology'].includes(seg)))return {lang,tab:'about',detail:null,rec:null,couche:null,region:null};
  const methodHash=/^#(?:methode|method-(?:conventions|data-sources|contribution|privacy|exports)|producteurs-de-donnees|data-producers|qui-produit-les-donnees|who-produces-the-data|conventions-de-lecture|reading-conventions)$/.test(location.hash);
  if(tab==='about'&&methodHash&&!['bibliotheque','library','glossaire','glossary'].includes(bouts[2]))return {lang,tab:'about',detail:lang==='en'?'method':'methode',rec:null,couche:null,region:null};
  return {
    lang, tab:tab==='data' && ((bouts[2]==='sources'&&!['#national-comparison','#national-divergences'].includes(location.hash))||(!bouts[2] && location.hash==='#data'))?'sources':tab,
    detail: tab==='data' ? null : bouts[2] ? decodeRoute(bouts[2]) :
      ['methodologie','methodology'].includes(seg)?'methode':null,
    rec:tab==='governance' && voletDuSegment(tab,bouts[2])==='recs' && Object.hasOwn(recNames,q.get('cer')) ? q.get('cer'):null,
    couche: atlasLayers.some(l=>l.cle===q.get('couche')) ? q.get('couche') : null,
    region: Object.hasOwn(countryData,q.get('region')) ? q.get('region') : null,
  };
};

const viewPath = ({ lang, tab, detail, couche, region, rec }) => {
  const seg = tr(ROUTES[tab], lang) || tr(ROUTES.atlas, lang);
  const chemin = `/${lang}/${seg}${detail ? `/${detail}` : ''}`;
  // On ne note que ce qui s ecarte du defaut : ecrire « couche=accueil » sur
  // toutes les adresses les allongerait sans rien dire.
  const q = new URLSearchParams();
  if (tab==='governance' && voletDuSegment(tab,detail)==='recs' && Object.hasOwn(recNames,rec)) q.set('cer',rec);
  if (tab==='atlas' && couche && couche !== 'national-citizenship') q.set('couche', couche);
  if (region && region !== 'all') q.set('region', region);
  return chemin + (q.toString() ? '?'+q : '');
};

// Derive the continuation from the same orders and routes as the visible tabs.
function nextSubsection(lang,tab,topic){
 const L=faireL(lang);
 const target=(key,label)=>({tab,topic:key,path:viewPath({lang,tab,detail:segmentDuVolet(tab,key,lang)}),action:label});
 if(tab==='mobilites'){
  const key=MOBILITY_ORDER[MOBILITY_ORDER.indexOf(topic)+1];
  if(key)return target(key,tr(VOLETS_MOBILITES[key],lang));
 }
 if(tab==='governance'){
  const next=governanceViews[governanceViews.findIndex(v=>v[0]===topic)+1];
  if(next)return target(next[0],L(next[1],next[2]));
 }
 if(tab==='about'){
  if(topic==='about')return target('projectNote',L('Note de cadrage intégrale','Full framing essay'));
  if(topic==='projectNote')return target('methodology',L('Méthode de collecte et d’analyse','Data collection and analysis methods'));
  if(topic==='methodology')return target('library',L('Bibliothèque','Reference library'));
  if(topic==='library')return target('glossary',L('Glossaire','Glossary'));
  return null;
 }
}
const ecrireURL = ({ lang, tab, detail, couche, region, rec }, remplacer = false) => {
  const url=new URL(viewPath({lang,tab,detail,couche,region,rec}),window.location.origin);
  const q=url.searchParams;
  const current=lireURL();
  const topic=voletDuSegment(tab,detail)||defautDe(tab);
  const sameTopic=current.tab===tab&&(
    ['mobilites','governance','about'].includes(tab)?(voletDuSegment(tab,current.detail)||defautDe(tab))===topic:
    tab==='atlas'?(!current.detail&&!detail||Boolean(current.detail&&detail&&paysParSlug(current.detail)?.id===paysParSlug(detail)?.id)):
    tab==='evidence'?(current.detail||corpusManifest.claimIds[0])===(detail||corpusManifest.claimIds[0]):true);
  if (tab==='data'&&sameTopic) {
    const incoming=new URLSearchParams(window.location.search);
    for(const key of ['comparaison','zone','pays','nmetric','na','nb']) if(incoming.has(key))q.set(key,incoming.get(key));
  }
  if(tab==='sources'&&sameTopic&&new URLSearchParams(location.search).get('sourceview')==='methods')q.set('sourceview','methods');
  if(tab==='about'&&sameTopic&&['library','glossary'].includes(topic)){
    const incoming=new URLSearchParams(location.search);
    for(const key of topic==='library'?['q','scope','collection','type','period']:['q','scope'])if(incoming.has(key))q.set(key,incoming.get(key));
  }
  if(tab==='atlas'&&detail&&sameTopic){
    const nq=new URLSearchParams(location.search).get('nq');if(nq?.trim())q.set('nq',nq.slice(0,160));
  }

  const choice=tab==='mobilites'?(topic==='contraintes'?'population':topic==='climat'?'displacement':null):tab==='governance'&&topic==='matrix'?'stayview':null;
  if(choice&&sameTopic){const v=readChoice(choice,location.search);if(v!==readChoice(choice,''))q.set(choice,v);}
  const corridorView=(tab==='mobilites'&&detail==='corridors')||(tab==='atlas'&&couche==='corridors');
  const corridor= corridorView ? readCorridor(location.search) : null;
  if(corridor){q.set('pair',corridor.pair);q.set('year',String(corridor.year));}
  const hash=location.hash;
  const localAnchor=sameTopic&&(['mobilites','governance','data'].includes(tab)&&['#reading-contents','#telechargements'].includes(hash)||tab==='mobilites'&&/^#(?:corridor|labour|forced|climate)-/.test(hash)||tab==='governance'&&(/^#(?:au|rec|stay|sdg|gcm|gcr)-/.test(hash)||hash==='#communaute')||tab==='data'&&hash==='#comparison-coverage');
  const keepHash=sameTopic&&(Boolean(hash&&(document.getElementById(decodeRoute(hash.slice(1)))||Object.hasOwn(editorialAnchors,decodeRoute(hash.slice(1)))))||localAnchor||(tab==='home'&&(/^#(?:note|parcours|reading-guide(?:-title)?|story-(?:title-)?(?:history|context|geography|rights|integration|knowledge|conclusion)(?:-[a-zA-Z0-9]+)?)$/.test(hash)))||
    (tab==='about'&&(['bibliotheque','library'].includes(detail)&&/^#source-[a-z0-9-]+$/.test(hash)||['glossaire','glossary'].includes(detail)&&/^#term-[a-z0-9-]+$/.test(hash)))||
    (tab==='sources'&&(['#data','#national-sources','#source-methods','#national-lot-history','#census-coverage'].includes(hash)||/\/(donnees|data)\/sources$/.test(location.pathname)&&hash))||(tab==='atlas'&&!!detail&&((['#national-profile-sources','#profile-downloads'].includes(hash)||/^#national-profile-sources--(?:references|theme|category)-[a-z_]+$/.test(hash))||/^#fiche-m[1-5]$/.test(hash)||/^#national-observation-[a-z]{2}-(?:census|migration_survey_report|administrative)-\d+$/.test(hash)))||(tab==='data'&&['#comparateur','#national-comparison','#national-divergences'].includes(hash))||(corridorView&&hash==='#corridor-maps')||(['mobilites','governance'].includes(tab)&&hash==='#national-thematic-evidence')||
    (tab==='about'&&(!detail||['presentation','overview','note-de-projet','project-note','methode','method'].includes(detail))&&/^#(?:note|note-exports|telechargements|reading-contents|methode|method-(?:conventions|data-sources|contribution|privacy|exports)|producteurs-de-donnees|data-producers|qui-produit-les-donnees|who-produces-the-data|conventions-de-lecture|reading-conventions|reading-guide(?:-title)?|full-note-title|framing-evidence-title|framing-references-title|identity-panel-title|marque-sens-titre|auteur-du-projet|project-author|author-of-the-project|collaboration-et-contact|collaboration-and-contact|qui-porte-ce-projet|who-carries-this-project|story-(?:title-)?(?:history|context|geography|rights|integration|knowledge|conclusion)(?:-[a-zA-Z0-9]+)?)$/.test(hash)));
  const cible = url.pathname + url.search + (keepHash?hash:'');
  if (url.pathname===location.pathname && url.search===location.search) return;
  window.history[remplacer||(tab==='evidence'&&!detail&&current.detail===corpusManifest.claimIds[0])?'replaceState':'pushState']({lang,tab,detail,couche,region,...(sameTopic&&topic==='matrix'&&typeof history.state?.staySearch==='string'?{staySearch:history.state.staySearch}:{}),...(sameTopic&&tab==='sources'&&history.state?.nationalRegister?{nationalRegister:history.state.nationalRegister}:{})},'',cible);
};

const paysParSlug = s => s && Object.values(countryById).find(x =>
  slugPays(x.name.fr)===s || slugPays(x.name.en)===s);

const pendingNames={
  home:{fr:'Accueil',en:'Home'},atlas:{fr:'Atlas des mobilités africaines',en:'Atlas of African mobility'},
  evidence:{fr:'Vérification des affirmations',en:'Evidence assessment'},mobilites:{fr:'Mobilités africaines',en:'African mobility'},
  governance:{fr:'Gouvernance des mobilités',en:'Mobility governance'},about:{fr:'À propos du projet',en:'About the project'},
  data:{fr:'Données et indicateurs',en:'Data and indicators'},library:{fr:'Bibliothèque',en:'Library'},
  glossary:{fr:'Glossaire',en:'Glossary'},profile:{fr:'Fiche pays',en:'Country profile'},
  projectNote:{fr:'Note de cadrage',en:'Project note'}
};
function PageLoading({lang,id,label}){return <PagePending lang={lang} label={label||tr(pendingNames[id],lang)}/>;}

class PageLoadBoundary extends React.Component {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true}}
  render(){
    if(!this.state.failed)return this.props.children;
    const L=faireL(this.props.lang);
    return <section className="corpus-loading" role="alert"><h1>{L('Rubrique indisponible','Section unavailable')}</h1><p>{L('La rubrique n’a pas pu être chargée. Les données n’ont pas été modifiées.','The section could not be loaded. No data has been changed.')}</p><button type="button" className="couche-btn" onClick={()=>window.location.reload()}>{L('Réessayer','Try again')}</button></section>;
  }
}

function DeferredPage({lang,id,label,children}){
  return <PageLoadBoundary key={id} lang={lang}><React.Suspense fallback={<PageLoading lang={lang} id={id} label={label}/>}>{children}</React.Suspense></PageLoadBoundary>
}

export default function App() {
  const [depart] = useState(()=>{
    const page=lireURL();
    const country=page.tab==='atlas'?paysParSlug(page.detail):null;
    const region=page.tab==='atlas' && page.couche!=='corridors' && (!country || countryRegionMap[country.id]===page.region)?page.region:null;
    return {...page,country,region,view:voletDuSegment(page.tab,page.detail)};
  });
  const [lang, setLang] = useState(depart.lang);
  const [activeTab, setActiveTab] = useState(depart.tab);
  const [claimId,setClaimId]=useState(()=>corpusManifest.claimIds.includes(depart.detail)&&depart.tab==='evidence'?depart.detail:corpusManifest.claimIds[0]);
  const {data:seoClaims}=useCorpusRecord('evidence',activeTab==='evidence');

  // Chaque analyse devient citable : un identifiant tiré de son titre, et un
  // pied-de-mouche qui copie le lien. Voir useAncresDeCitation.
  
  const [activeSubRegion, setActiveSubRegion] = useState(depart.region || 'all');
  const [activeSubTab, setActiveSubTab] = useState(depart.country?.id || 'perspective');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Keep the established URL/state contract, but read a country as a true
  // document rather than an overlay. Keep the map mounted for a seamless return.
  const [showModal, setCountryPage] = useState(!!depart.country);
  const atlasVisited=useRef(depart.tab==='atlas'&&!depart.country);
  useEffect(()=>{if(activeTab==='atlas'&&!showModal)atlasVisited.current=true;},[activeTab,showModal]);
  const profileOpen = useRef(!!depart.country);
  const profileReturn = useRef(null);
  const setShowModal = useCallback(next => {
    if(next && !profileOpen.current) {
      rememberReadingPosition();
      const map = document.getElementById('contenu');
      profileReturn.current = map?.dataset.section==='atlas'
        ? {y:window.scrollY, focus:document.activeElement} : null;
    }
    profileOpen.current=next;
    setCountryPage(next);
  }, []);

  // Three actual chapters; permanent anchors select the matching view.
  const profileChapterForHash=()=>{const h=window.location.hash;const m=h.match(/^#fiche-(m[1-5])$/);return m?.[1]||(/^#national-(?:profile-sources|observation-)/.test(h)?'m5':null);};
  const [mouvementLu,setMouvementLu]=useState(()=>profileChapterForHash()||'m2');
  const corpsFiche=useRef(null),pendingProfileAnchor=useRef(null);
  const allerAuMouvement=useCallback((cle,fromTabs=false)=>{
    const targetId=fromTabs&&window.matchMedia('(max-width:850px)').matches?'profile-chapters':'fiche-'+cle;
    pendingProfileAnchor.current=targetId;
    const hash='#fiche-'+cle;
    if(window.location.hash!==hash){rememberReadingPosition();window.history.pushState({...window.history.state,amhScroll:0},'',window.location.pathname+window.location.search+hash);}
    if(mouvementLu===cle){
      const cible=document.getElementById(targetId);cible?.scrollIntoView({block:'start',behavior:'instant'});cible?.querySelector(targetId==='profile-chapters'?'[aria-current]':'.profile-title')?.focus({preventScroll:true});
      pendingProfileAnchor.current=null;
    }else setMouvementLu(cle);
  },[mouvementLu]);
  useEffect(()=>{
    if(!showModal)return;
    const read=()=>{const chapter=profileChapterForHash();if(chapter){setMouvementLu(chapter);pendingProfileAnchor.current=window.location.hash.slice(1);}else if(!window.location.hash){setMouvementLu('m2');pendingProfileAnchor.current=null;}};
    const chapter=profileChapterForHash();setMouvementLu(chapter||'m2');if(chapter)pendingProfileAnchor.current=window.location.hash.slice(1);
    window.addEventListener('hashchange',read);window.addEventListener('popstate',read);
    return()=>{window.removeEventListener('hashchange',read);window.removeEventListener('popstate',read);};
  },[showModal,activeSubTab]);
  useEffect(()=>{
    if(!showModal||!pendingProfileAnchor.current)return;
    const id=pendingProfileAnchor.current,frame=requestAnimationFrame(()=>{
      const target=document.getElementById(id);
      if(target){target.scrollIntoView({block:'start',behavior:'instant'});target.querySelector(id==='profile-chapters'?'[aria-current]':'.profile-title')?.focus({preventScroll:true});}
      pendingProfileAnchor.current=null;
    });return()=>cancelAnimationFrame(frame);
  },[showModal,mouvementLu]);

  const [expandedIndicator, setExpandedIndicator] = useState(null);
  // La Gouvernance ouvre sur l’Union africaine, pas sur l’Agenda 2030.
  const [expandedRec,setExpandedRec]=useState(depart.rec);
  const [activeSdgzTab, setActiveSdgzTab] = useState(depart.tab==='governance' && depart.view || 'au');
  // Le volet d'ouverture est la signature, pas la bibliothèque : on arrive par
  // « qui fait cela », on descend vers l'appareil.
  const [activeResourceTab, setActiveResourceTab] = useState(depart.tab==='about' && depart.view || 'about');
  // Le volet ouvert dans la section Mobilites : contraintes ou travail.
  const [voletMobilites, setVoletMobilites] = useState(depart.tab==='mobilites' && depart.view || 'contraintes');


  // An actual page scrolls normally, with no fixed body, backdrop or focus trap.
  // Restore the previous map viewport only when the reader actually returns to it.
  const previousProfile=useRef({open:false,id:null});
  useLayoutEffect(()=>{
    const previous=previousProfile.current;
    previousProfile.current={open:showModal,id:activeSubTab};
    if(showModal && (!previous.open||previous.id!==activeSubTab)) {
      window.scrollTo({top:0,behavior:'instant'});
      setMouvementLu(profileChapterForHash()||'m2');
      document.getElementById('country-name')?.focus({preventScroll:true});
    } else if(!showModal&&previous.open) {
      const origin=profileReturn.current;
      profileReturn.current=null;
      if(activeTab==='atlas') {
        window.scrollTo({top:origin?.y||0,behavior:'instant'});
        if(origin?.focus?.isConnected&&origin.focus.getClientRects().length)origin.focus.focus({preventScroll:true});
        else document.getElementById('contenu')?.focus({preventScroll:true});
      }
    }
  },[showModal,activeSubTab,activeTab]);

  // A new section is an immediate reading destination. Keep the navigation
  // mounted without capturing the outgoing and incoming documents as images.
  // La couche affichée par l'Atlas. Elle vit ici, et non dans l'Atlas, pour
  // qu'une question posée sur l'accueil puisse l'avoir déjà réglée.
  const [coucheAtlas, setCoucheAtlas] = useState(depart.tab==='atlas' && depart.couche || 'national-citizenship');

  const allerVers = useCallback((tab) => {
    rememberReadingPosition();
    setShowModal(false);
    setActiveTab(tab);
  }, [setShowModal]);

  // Ouvrir l’Atlas SUR une question, pas devant un choix. C’est ce que
  // l’audit appelle un lien profond : le visiteur arrive sur une réponse.
  const allerAtlas = useCallback((cle) => {
    setActiveSubRegion('all'); setActiveSubTab('perspective'); setSearchTerm('');
    setCoucheAtlas(cle);
    allerVers('atlas');
  }, [allerVers]);

  // --- Adressage : l’etat ecrit l’URL, l’URL relit l’etat -------------------
  // Le pays selectionne fait partie de l’adresse : c’est lui qu’on partage ou
  // qu’on cite. Les autres reglages (vue carte/liste, indicateur) restent hors
  // URL — ce sont des preferences d’affichage, pas des objets a citer.
  // Le repere suit la langue de l’adresse : une URL anglaise dit « chad », pas
  // « tchad ». A la relecture on accepte les deux, pour qu’un lien deja partage
  // continue de fonctionner apres un changement de langue.
  // L’adresse porte un pays tant que son dossier est ouvert. Depuis que la
  // fiche s’ouvre en surimpression de l’Atlas, `activeSubTab` reste sur le
  // dernier pays consulte apres fermeture : sans la condition sur la modale,
  // l’URL garderait un pays qui n’est plus a l’ecran.
  const paysSlug = useMemo(() => {
    if (activeTab !== 'atlas' || !showModal || activeSubTab === 'perspective') return null;
    const c = Object.values(countryData).flat().find(x => x.id === activeSubTab);
    return c ? slugPays(lang==='en'?c.name.en:c.name.fr) : null;
  }, [activeTab, activeSubTab, showModal, lang]);

  // Le troisieme segment : un pays dans l’Atlas, un volet partout ailleurs.
  const segmentDetail = useMemo(() => {
    if (activeTab === 'atlas') return paysSlug;
    if (activeTab === 'evidence') return claimId && claimId!==corpusManifest.claimIds[0]?claimId:null;
    const cle = activeTab === 'mobilites' ? voletMobilites
              : activeTab === 'governance' ? activeSdgzTab
              : activeTab === 'about' ? activeResourceTab : null;
    return segmentDuVolet(activeTab, cle, lang);
  }, [activeTab, paysSlug, voletMobilites, activeSdgzTab, activeResourceTab, lang,claimId]);

  useAncresDeCitation(lang, `${activeTab}/${segmentDetail||''}`);

  const citationURL='https://souths-mobility.vercel.app'+viewPath({lang,tab:activeTab,detail:segmentDetail,rec:expandedRec,
    couche:activeTab==='atlas'?coucheAtlas:null,region:activeTab==='atlas'?activeSubRegion:null});
  const initialURL=useRef(true);
  const previousRoute=useRef({tab:activeTab,detail:segmentDetail});
  useEffect(() => {
    const sameEvidence=activeTab==='evidence'&&previousRoute.current.tab==='evidence'&&previousRoute.current.detail!==segmentDetail;
    ecrireURL({ lang, tab: activeTab, detail: segmentDetail,rec:expandedRec, couche: activeTab==="atlas"?coucheAtlas:null, region: activeTab==="atlas"?activeSubRegion:null },initialURL.current||sameEvidence);
    initialURL.current=false;
    previousRoute.current={tab:activeTab,detail:segmentDetail};
  // Les reglages de vue font partie de l adresse : sans eux dans les
  // dependances, l effet ne se rejoue pas quand on change de couche ou de
  // region, et l URL reste sur l etat precedent.
  }, [lang, activeTab, segmentDetail, coucheAtlas, activeSubRegion,expandedRec]);

  // Link clicks use the existing route reader instead of starting the app again.
  // Native browser history retains the place where the previous page was read.
  const pendingReadingPosition=useRef(null);
  const [readingRestore,setReadingRestore]=useState(0);
  useEffect(()=>{
    let timer=0;
    const save=()=>{clearTimeout(timer);timer=setTimeout(rememberReadingPosition,180)};
    const cancel=()=>clearTimeout(timer);
    const click=e=>{const url=readerNavigationTarget(e);if(!url)return;e.preventDefault();followReadingLink(url.href);};
    window.addEventListener('scroll',save,{passive:true});
    window.addEventListener('popstate',cancel);
    window.addEventListener('pagehide',rememberReadingPosition);
    document.addEventListener('click',click);
    return ()=>{cancel();window.removeEventListener('scroll',save);window.removeEventListener('popstate',cancel);window.removeEventListener('pagehide',rememberReadingPosition);document.removeEventListener('click',click);};
  },[]);

  // Precedent / suivant du navigateur.
  useEffect(() => {
    const surRetour = (event) => {
      const saved=event.isTrusted&&!location.hash?history.state?.amhScroll:null;
      pendingReadingPosition.current=Number.isFinite(saved)&&saved>=0?saved:null;
      if(pendingReadingPosition.current!==null)setReadingRestore(n=>n+1);

      const e = lireURL();
      setLang(e.lang);
      setActiveTab(e.tab);
      if(e.tab==='evidence')setClaimId(corpusManifest.claimIds.includes(e.detail)?e.detail:corpusManifest.claimIds[0]);
      if (e.tab === 'atlas') {
        setCoucheAtlas(e.couche || 'national-citizenship');
        const c = paysParSlug(e.detail);
        setSearchTerm('');
        setActiveSubRegion(e.couche==='corridors' || (c && countryRegionMap[c.id]!==e.region) ? 'all' : e.region || 'all');
        setActiveSubTab(c ? c.id : 'perspective');
        setShowModal(Boolean(c));
      } else {
        setShowModal(false);
        const cle = voletDuSegment(e.tab, e.detail) || defautDe(e.tab);
        if (e.tab === 'mobilites' && cle) setVoletMobilites(cle);
        if (e.tab === 'governance' && cle) {setActiveSdgzTab(cle);setExpandedRec(e.rec);}
        if (e.tab === 'about' && cle) setActiveResourceTab(cle);
      }
    };
    window.addEventListener('popstate', surRetour);
    return () => window.removeEventListener('popstate', surRetour);
  }, [setShowModal]);

  const readingPage=activeTab+'/'+(activeTab==='about'?activeResourceTab:
    activeTab==='mobilites'?voletMobilites:activeTab==='governance'?activeSdgzTab:'');
  const previousSection=useRef(readingPage);
  useEffect(()=>{
    const changed=previousSection.current!==readingPage;
    previousSection.current=readingPage;
    if(!changed||showModal||pendingReadingPosition.current!==null)return;
    // The destination can be a deliberate deep link, not a request for the
    // beginning of the reading page. Those targets manage their own scroll.
    if((activeTab==='about'&&activeResourceTab==='methodology')||
      (location.hash&&document.getElementById(decodeRoute(location.hash.slice(1)))))return;
    window.scrollTo({top:0,behavior:'instant'});
    document.getElementById('contenu')?.focus({preventScroll:true});
  },[readingPage,showModal,activeTab,activeResourceTab]);
  useEffect(()=>{
    const y=pendingReadingPosition.current;
    if(y===null)return;
    pendingReadingPosition.current=null;
    let frame=0,stopped=false;
    const start=performance.now();
    const stop=()=>{stopped=true;cancelAnimationFrame(frame);};
    const restore=now=>{
      if(stopped)return;
      const main=document.getElementById('contenu');
      const limit=document.documentElement.scrollHeight-window.innerHeight;
      // Suspense and the national dossiers may still be filling the page.
      if((main?.querySelector('h1')&&limit>=y-3)||now-start>2500){
        window.scrollTo({top:Math.min(y,Math.max(0,limit)),behavior:'instant'});
        return;
      }
      frame=requestAnimationFrame(restore);
    };
    frame=requestAnimationFrame(restore);
    window.addEventListener('wheel',stop,{passive:true,once:true});
    window.addEventListener('touchstart',stop,{passive:true,once:true});
    return ()=>{stop();window.removeEventListener('wheel',stop);window.removeEventListener('touchstart',stop);};
  },[readingRestore,readingPage,showModal,activeSubTab]);

  // Un repli a chaque niveau : une langue partiellement traduite affiche du
  // francais la ou il manque, au lieu de faire tomber la page.
  const text = useMemo(() => {
    const copy = catalogue(t, lang);
    const headers = Object.fromEntries(Object.entries(copy.headers).map(([name, entry]) =>
      [name, {...entry,...sectionIntro(name, lang)}]));
    const regions=Object.fromEntries(Object.entries(regionLabels).map(([key,label])=>[key,tr(label,lang)]));
    return {...copy,headers,regions};
  }, [lang]);

  const currentCountries=useMemo(()=>scopeCountries(activeSubRegion),[activeSubRegion]);
  const overview=useMemo(()=>{
    const all=activeSubRegion==='all';
    return {
      ...regionSummary(currentCountries,all),
      name:tr(all?{fr:'Afrique',en:'Africa'}:regionLabels[activeSubRegion],lang),
      isRegion:true,flagIcon:all?Globe:MapIcon,flagColor:'text-emerald-700'
    };
  },[activeSubRegion,currentCountries,lang]);

  const display=useMemo(()=>{
    const country=showModal && countryById[activeSubTab];
    if(country){
      return {
        // `id` est l identifiant M49, celui qui indexe aussi `africaCountryPaths` :
        // la fiche peut donc montrer la silhouette du pays dont elle parle.
        id: country.id,
        name: tr(country.name, lang) || country.name?.fr || 'Unknown', flag: country.flag, iso2: country.iso2, flagIcon: null, flagColor: null, stock: country.stock, female: country.female, evolution: country.evolution,
        retention:null,
        ...pairedCountryFields(country),
        remittances: country.remittances ?? null, remittances_year: country.remittances_year ?? null,

        aid:null, history:country.history || [],

        idp_conflict: country.idp_conflict ?? null, idp_disaster: country.idp_disaster ?? null, refugees_hosted: country.refugees_hosted ?? null, avoi: country.avoi ?? null,
        normlex: country.normlex || null,
        au_treaties: country.au_treaties || null,
        isRegion: false
      };
    }

    return overview;
  },[showModal,activeSubTab,overview,lang]);
  const {data:nationalRecord,error:nationalRecordError}=useNationalProfile(showModal&&!display.isRegion?display.iso2:null);
  const [profileExportError,setProfileExportError]=useState(null);

  // Titre et description suivent l’adresse : c’est ce qui apparait dans un
  // resultat de recherche, un signet ou un partage. Le titre ne nommait le pays
  // que dans l’Explorateur ; ailleurs, huit pages portaient le meme.
  useEffect(() => {
    // On n’utilise pas `navigation` ici : il est declare plus bas, et la liste
    // de dependances est evaluee au rendu — la reference leverait une erreur.
    const NOMS = {
      atlas: { fr: 'Atlas', en:'Atlas'},
      home: { fr: 'Accueil', en:'Home'},
      evidence: { fr: 'Vérification des affirmations', en:'Evidence Check'},
      mobilites: { fr: 'Mobilités', en:'Mobilities'},
      governance: { fr: 'Gouvernance', en:'Governance'},
      data: { fr: 'Comparer les indicateurs', en:'Compare indicators'},
      sources: {fr:'Base de données',en:'Database'},
      about: { fr: 'À propos', en:'About'},
    };
    // Les quatre volets d « A propos » ont chacun leur adresse : le titre doit
    // dire lequel elle ouvre, sans quoi un lien vers le glossaire s annonce
    // « A propos » dans l onglet, le favori et le partage.
    const VOLETS_APROPOS = {
      about:       { fr: 'À propos',     en:'About'},
      library:     { fr: 'Bibliothèque', en:'Library'},
      glossary:    { fr: 'Glossaire',    en:'Glossary'},
      methodology: { fr: 'Méthodologie', en:'Methodology'},
      projectNote: { fr: 'Note de projet', en:'Project note'},
    };
    const nomSection = activeTab === 'about'
      ? tr(VOLETS_APROPOS[activeResourceTab] || NOMS.about, lang)
      : tr(NOMS[activeTab], lang);
    const partie = activeTab === 'atlas' && showModal && activeSubTab !== 'perspective'
      ? display.name
      : activeTab==='mobilites' ? tr(VOLETS_MOBILITES[voletMobilites],lang)
      : activeTab==='governance' ? governanceTitle(activeSdgzTab,lang)
      : nomSection;
    appliquerLangue(lang);
    const title = partie ? `${partie} | African Mobility Hub` : 'African Mobility Hub';
    const mobilityKey={contraintes:'forced',travail:'labour',corridors:'corridors',climat:'climat'}[voletMobilites];
    const subtopic=activeTab==='about'?activeResourceTab:activeTab==='mobilites'?voletMobilites:activeTab==='governance'?activeSdgzTab:null;
    const descriptor=activeTab==='about'&&['library','glossary','methodology'].includes(subtopic)
      ?sectionIntro(subtopic,lang).desc:activeTab==='mobilites'?sectionIntro(mobilityKey,lang).desc:null;
    const desc = activeTab === 'atlas' && showModal && activeSubTab !== 'perspective'
      ? tr({fr:`${display.name} : données nationales sur les mobilités, la démographie, le travail et les droits, avec sources et définitions.`,en:`${display.name}: national data on mobility, demography, labour and rights, with sources and definitions.`},lang)
      : activeTab==='about'&&activeResourceTab==='projectNote'
      ? tr({fr:'Compter depuis l’Afrique : essai de cadrage, preuves empiriques et instruments africains pour comprendre les mobilités et leur gouvernance.',en:'Counting from Africa: a framing essay, empirical evidence and African instruments for understanding mobility and its governance.'},lang)
      : activeTab==='sources'
      ? tr({fr:'Registre des 54 pays africains : recensements, enquêtes et données administratives, définitions, couverture et téléchargements.',en:'Register of 54 African countries: censuses, surveys and administrative data, definitions, coverage and downloads.'},lang)
      : activeTab==='data'
      ? tr({fr:'Comparer les mesures et les définitions des indicateurs de mobilité, par pays et à l’échelle régionale.',en:'Compare mobility indicators, their measures and definitions by country and region.'},lang)
      : descriptor || text.headers[activeTab]?.desc || text.headers[activeTab]?.plain
      || tr({fr:'Données documentées et en accès libre sur les mobilités africaines.',en:'Documented, openly accessible data on African mobility.'},lang);
    const other=lang==='fr'?'en':'fr';
    const country=activeTab==='atlas'&&paysSlug?countryById[activeSubTab]:null;
    const translatedDetail=country?slugPays(country.name[other]||country.name.fr):activeTab==='evidence'?segmentDetail:segmentDuVolet(activeTab,subtopic,other);
    const seoPath=viewPath({lang,tab:activeTab,detail:segmentDetail});
    const search=searchMetadata({path:seoPath,lang,title,description:poserLesChiffres(desc),country:country?display.name:null,claim:activeTab==='evidence'&&segmentDetail?seoClaims?.find(c=>c.id===segmentDetail):null});
    applyPageMetadata({...search,lang,path:seoPath,
      alternatePath:viewPath({lang:other,tab:activeTab,detail:translatedDetail})});
  }, [display, lang, activeTab, activeSubTab, activeResourceTab, activeSdgzTab, voletMobilites, showModal, text, segmentDetail, paysSlug, seoClaims]);

  const exportIndicatorsCSV = () => {
    const rows=indicatorThemes.flatMap(theme=>theme.items.map(item=>({
      ID:item.id,'Theme(FR)':theme.theme_fr,'Theme(EN)':theme.theme_en,
      'Indicator(FR)':item.fr,'Indicator(EN)':item.en,
      'Description(FR)':item.desc_fr,'Description(EN)':item.desc_en,
      Method_FR:item.method_fr,Method_EN:item.method_en,
      Status:'research_proposal_not_observed',Attribution:'Yassine Ben Mokhtar · African Mobility Hub'
    })));
    downloadCSV("african_mobility_indicators_registry.csv",toCSV(rows));
  };

  const exportCountryProfileCSV = async () => {
    setProfileExportError(null);
    // A reader who only consults the site never downloads the full metric
    // export machinery. A requested export still uses the exact same functions.
    let requireNationalProfileRecord,nationalProfileExportFields,nationalMetricKeyForObservation,nationalObservations,profileExtraRecords;
    try {
      const [fields,metrics,indicators,series]=await Promise.all([
        import('./data/nationalExportFields.js'),import('./data/nationalMetrics.js'),import('./data/nationalIndicators.js'),import('./data/profileExportSeries.js')
      ]);
      ({requireNationalProfileRecord,nationalProfileExportFields}=fields);
      ({nationalMetricKeyForObservation}=metrics);
      ({nationalObservations}=indicators);
      ({profileExtraRecords}=series);
    } catch {setProfileExportError(display.iso2);return;}
    const records = [
      ['International migrant stock',display.stock,2024,'UN DESA','persons',exportSources.stock],
      ...(!display.isRegion ? [['International migrants (% population)',display.evolution,2024,'UN DESA','percent of resident population',exportSources.stock]] : []),
      ['Women (% international migrants)',display.female,2024,'UN DESA','percent of international migrant stock',exportSources.stock],
      ['International migrant women',display.female_count,2024,'UN DESA','persons',IMS_SOURCE.url],
      [display.isRegion?'Personal remittances (sum of reporting countries, USD)':'Personal remittances (USD)',display.remittances_usd,display.isRegion?2024:display.remittances_usd_year,'World Bank BX.TRF.PWKR.CD.DT','current USD',USD_SOURCE.url,USD_SOURCE.asOf],
      ...(display.retention != null ? [['Intra-African share (%)',display.retention,2024,'Hub / UN DESA bilateral matrix','percent',exportSources.stock]] : []),
      [display.isRegion ? 'Personal remittances (% GDP), country median' : 'Personal remittances (% GDP)',display.remittances,display.remittances_year,'World Bank BX.TRF.PWKR.DT.GD.ZS','percent of GDP',exportSources.cash,REMITTANCE_SOURCE.asOf],
      ...(!display.isRegion ? [
        ['Refugees hosted',display.refugees_hosted,2024,'UNHCR','persons by country of asylum',exportSources.hcr],
        ['Population mid-year',display.population_2024,2024,'UN DESA Table 2','persons',IMS_SOURCE.url],
        ['Population mid-year',display.population_2025,2025,'World Bank SP.POP.TOTL','persons',POP_SOURCE.url,POP_SOURCE.asOf],
        ['Refugees hosted per 100,000',display.refugees_per100k,2024,'UNHCR / UN DESA Table 2','persons per 100,000 residents',exportSources.hcr],
        ['Conflict IDP per 100,000',display.idp_conflict_per100k,2025,'IDMC / World Bank SP.POP.TOTL','persons per 100,000 residents',exportSources.idmc],
        ['Disaster IDP per 100,000',display.idp_disaster_per100k,2025,'IDMC / World Bank SP.POP.TOTL','persons per 100,000 residents',exportSources.idmc],
        ['IDP conflict',display.idp_conflict,2025,'IDMC GRID 2026','persons at end of year',exportSources.idmc],
        ['IDP disaster',display.idp_disaster,2025,'IDMC GRID 2026','persons at end of year',exportSources.idmc],
        ['Visa openness (/100)',display.avoi,2026,'AfDB / AUC, AVOI 2026, Annex 2','score out of 100',exportSources.visa],
        ...Object.entries(surveyCSV(display.iso2)).map(([key,value])=>[key,value,'2024-2025',voicesURL,'percent of respondents',voicesURL]),
        ...Object.keys(display.au_treaties || {}).map(k => ['Treaty: '+k, treatyStatus(k,display.iso2)+(display.au_treaties[k]?' '+treatyLists[k].records[display.iso2]:''),treatyLists[k].asOf.slice(0,4),'AU · '+treatyLists[k].asOf+' · '+treatyLists[k].url,'recorded status',treatyLists[k].url,treatyLists[k].asOf]),
      ] : []),
    ];
    records.push(...profileExtraRecords(display,lang));
    setProfileExportError(null);
    let doc;
    try{doc=await requireNationalProfileRecord(display.iso2,nationalRecord,loadNationalRecord);}
    catch{setProfileExportError(display.iso2);return;}
    const nationalRows=nationalObservations(doc,{numericOnly:false}).map(({category,source,theme,themes})=>({Profile:display.name,Metric:readBi(source.indicator,lang),Value:source.value,Year:source.referenceDate,Source:source.institution,ISO2:display.iso2||'',Unit:readBi(source.unit,lang),Source_URL:source.url,Source_as_of:source.publicationDate||'',Series:'national',Category:category,Observation_ID:source.observationId,Report_ID:source.reportKey,Value_relation:source.valueRelation,Definition:readBi(source.definition,lang),Territorial_scope:readBi(source.territorialScope,lang),Limitation:readBi(source.limitation,lang),Source_origin:source.sourceOrigin||'unknown',Theme:theme,Themes:themes.join('|'),Reference_metric:nationalMetricKeyForObservation(doc,source.observationId)||'',Value_domain:source.valueDomain||'nonnegative',Page_table:source.pageTable||'',Method:readBi(source.method,lang),Source_status:source.sourceStatus||'',...nationalProfileExportFields(source)}));
    const intlRows=records.map(([Metric,Value,Year,Source,Unit,Source_URL,Source_as_of,meta])=>({Profile:display.name,Metric,Value,Year,Source,ISO2:display.iso2||'',Unit,Source_URL,Source_as_of:Source_as_of||'',Series:meta?.series||'international',Category:'',Observation_ID:'',Report_ID:'',Value_relation:meta?.series==='documentary'?'':'eq',Definition:meta?.definition||'',Territorial_scope:meta?.scope||'',Limitation:meta?.limitation||'',Source_origin:meta?.origin||'international',Theme:'',Themes:'',Reference_metric:'',Value_domain:'',Page_table:'',Method:'',Source_status:'',...nationalProfileExportFields(null)}));
    const csvContent = toCSV([...nationalRows,...intlRows]);
    downloadCSV(`Profile_${display.name}.csv`, csvContent);
  };

  // --- Exports CSV de tous les jeux de données affichés ---------------------
  const exportCountriesCSV = async () => {
    const {nationalCountryCSVFields}=await import('./data/nationalIndex.js');
    const rows = currentCountries.map(c => ({
      id: c.id, iso2: c.iso2, country_fr: c.name?.fr, country_en: c.name?.en, au_region:countryRegionMap[c.id],
      ...nationalCountryCSVFields(c.iso2),
      migrant_stock_2024: c.stock, share_national_pop_pct: c.evolution, female_share_pct: c.female,
      remittances_pct_gdp:c.remittances,remittances_year:c.remittances_year,
      female_count_2024:c.female_count,population_2024:c.population_2024,population_2025:c.population_2025,
      remittances_usd_2024:c.remittances_usd_2024,remittances_usd_latest:c.remittances_usd,remittances_usd_latest_year:c.remittances_usd_year,
      remittances_usd_source_url:USD_SOURCE.url,remittances_usd_source_as_of:USD_SOURCE.asOf,
      refugees_per_100000_2024:c.refugees_per100k,idp_conflict_per_100000_2025:c.idp_conflict_per100k,idp_disaster_per_100000_2025:c.idp_disaster_per100k,
      population_2024_source_url:IMS_SOURCE.url,population_2025_source_url:POP_SOURCE.url,population_2025_source_as_of:POP_SOURCE.asOf,
      rate_denominator_basis:'mid-year resident population; end-year humanitarian stocks', 
      ...surveyCSV(c.iso2), ab10_source:voicesURL, remittances_map_2024_pct:remittanceAt(c,2024),
      idp_reference_year:2025, refugees_reference_year:2024,
      idp_conflict: c.idp_conflict, idp_disaster: c.idp_disaster, refugees_hosted: c.refugees_hosted,
      avoi_0_100:c.avoi, avoi_year:2026, avoi_2024_rounded:c.avoi_2024, visa_free:visa2026[c.iso2].free, visa_on_arrival:visa2026[c.iso2].arrival, visa_prior:visa2026[c.iso2].before,
      recs: (countryRecAffiliations[c.iso2] || []).join(' | '),
      visa_open_to_all_africa: visaOpenToAllAfrica[c.iso2]?.tier || '',
      ilo_conventions_total: c.normlex?.total,
      au_treaties_deposited: c.au_treaties ? Object.entries(c.au_treaties).filter(([, v]) => v).map(([k]) => k).join(' | ') : '',
      ...nationalProvenance(c),
    }));
    downloadCSV('african_mobility_country_indicators_'+activeSubRegion+'.csv', toCSV(rows));
  };

  const exportEvidenceCSV = selected => {
    const rows = selected.map(e => ({
      id: e.id, category_fr: e.category?.fr, category_en: e.category?.en,
      confidence: null, verdict_group: e.confidence_level, evidence_confidence: 'not_assessed', verdict_fr: e.verdict?.fr, verdict_en: e.verdict?.en,
      claim_fr: e.narrative?.fr, claim_en: e.narrative?.en,
      reality_fr: e.reality?.fr, reality_en: e.reality?.en,
      sources: (e.sources?.fr || []).join(' | '),
      source_urls: (e.source_links||[]).map(r=>r.url).join(' | '),
      limits_fr:e.limits?.fr,limits_en:e.limits?.en,sources_en:(e.sources?.en||[]).join(' | '),
    }));
    downloadCSV('african_mobility_evidence_check.csv', toCSV(rows));
  };

  const exportCensusCSV = () => {
    const rows = censusQuestionDepth.map(q => ({
      question_fr: q.label.fr, question_en: q.label.en,
      states_of_47: q.states, base:base2010, strict_2005_2014_country_count:strict2010,
      round:2010, included_in_2015:'GQ;SL', source:'Ben Mokhtar 2024 / UNSD', source_url:exportSources.census, unit:'countries and percent',
      pct_of_censusing_states: q.pctRound,
      pct_of_54_african_states: q.pct54,
    }));
    downloadCSV('african_mobility_census_question_depth_2010round.csv', toCSV(rows));
  };

  const exportGlossaryCSV = (selected,selection=false) => {
    const rows = selected.flatMap(cat => cat.terms.map(t => ({
      category_fr: cat.category?.fr, category_en: cat.category?.en,
      term_fr: t.term, term_en: t.en_term,
      definition_fr: t.fr, definition_en: t.en,
      source_fr: typeof t.source === "string" ? t.source : t.source?.fr || '', source_en: typeof t.source === "string" ? t.source : t.source?.en || '', source_url: t.source?.url || '',
      stakes_fr: t.stakes?.fr || '', stakes_en: t.stakes?.en || '',
    })));
    downloadCSV(selection?'african_mobility_glossary_selection.csv':'african_mobility_glossary.csv', toCSV(rows));
  };

  const exportLibraryCSV = (selected,selection=false) => {
    const rows = selected.flatMap(sec => sec.items.map(i => ({
      section_fr: sec.section?.fr, section_en: sec.section?.en,
      title: i.title, year: i.year,
      type_fr: i.type?.fr, type_en: i.type?.en,
      description_fr:i.desc?.fr,description_en:i.desc?.en, url: i.url || '',
      access_fr:i.accessNote?.fr||'',access_en:i.accessNote?.en||'',
      essential: i.essential ? 'yes' : 'no',
    })));
    downloadCSV(selection?'african_mobility_library_selection.csv':'african_mobility_library.csv', toCSV(rows));
  };

  // Les preuves viennent juste après la note de l'accueil ; l'Atlas permet
  // ensuite de situer les phénomènes, avant les analyses et les engagements.
  // Les anciennes routes et états des volets restent inchangés.
  const navigation = [
    // L’accueil présente le projet et renvoie aux sources de chaque exemple.
    { id: 'home', icon: Compass, label: { fr: 'Accueil', en: 'Home' } },
    { id: 'data', icon: BarChart3, label: { fr: 'Preuves & données', en: 'Evidence & data' } },
    { id: 'atlas', icon: MapIcon, label: { fr: 'Atlas', en: 'Atlas' } },
    { id: 'mobilites', icon: ShieldAlert, label: { fr: 'Mobilités', en: 'Mobilities' } },
    { id: 'governance', icon: Landmark, label: { fr: 'Gouvernance', en: 'Governance' } },
    { id: 'about', icon: Info, label: { fr: 'À propos', en: 'About' } },
  ];

  // Knowledge Hub : les onglets de lecture (essai éditorial, à propos, bibliothèque) adoptent une
  // colonne plus resserrée qu’un simple dashboard de données ; l’explorateur et la gouvernance,
  // denses en grilles/tableaux, conservent la pleine largeur.
  // Une seule largeur pour tout le site. Trois onglets tenaient dans 1152 px et
  // six dans 1271 px : la page changeait de laize a chaque changement d’onglet,
  // ce qui se voit et desoriente. La mesure du confort de lecture se joue au
  // niveau du paragraphe (voir `.text-start` et `p` dans theme.css), pas au
  // niveau du conteneur : c’est la que la largeur doit etre bridee.
  const mainMaxWidth = 'max-w-7xl';

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans text-slate-800 text-sm print:bg-white print:text-black">
      {/* Lien d’evitement : au clavier, la premiere tabulation saute les neuf
          onglets de navigation et mene directement au contenu. */}
      <a href="#contenu" className="skip-link">
        {tr({ fr: 'Aller au contenu', en: 'Skip to content' }, lang)}
      </a>
      <style type="text/css">
        {`
          /* Les polices et la palette sont definies dans theme.css (DA « atlas editorial »). */
        `}
      </style>
      <style type="text/css" media="print">
        {`
          @page { size: A4; margin: 11mm 12mm 13mm 12mm; }
          body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; background: white !important; }
          .print\\:hidden { display: none !important; }
          .break-inside-avoid, .print\\:break-inside-avoid { break-inside: avoid; page-break-inside: avoid; }
          a { text-decoration: none; }
          h1, h2, h3, h4 { break-after: avoid; page-break-after: avoid; }

          /* --- Dossier PDF dédié : mise en page propre, indépendante de l’écran --- */
          .pdf-doc { display: block !important; font-size: 8.2pt; line-height: 1.34; color: #0f172a; }
          .pdf-doc .pdf-cols { column-count: 2; column-gap: 6.5mm; }
          .pdf-doc .pdf-block { break-inside: avoid; page-break-inside: avoid; margin-bottom: 3.2mm; }
          /* LA COULEUR ENTRE PAR CE QU ELLE DISTINGUE.
             Le dossier etait entierement en gris ardoise : le meme trait pour un
             titre, une regle, un chiffre et un verdict. Chaque teinte posee ici
             porte une information, et aucune n est decorative. Les valeurs sont
             celles du site, reprises en dur : la feuille d impression vit hors
             de <main>, donc hors de la teinte de section. */
          .pdf-doc h2 { font-size: 8.6pt; letter-spacing: .07em; text-transform: uppercase; margin: 0 0 1.4mm; padding-bottom: .8mm; border-bottom: .5pt solid #3F4654; color: #272E3B; }
          .pdf-doc .pdf-drapeau { width: 11mm; height: auto; border: .4pt solid #cbd5e1; border-radius: .8mm; }
          /* Ratifie, non ratifie : le mot le dit deja, la couleur le confirme.
             Un verdict qui ne tient qu a la couleur serait illisible en
             photocopie ; ici elle double le mot, elle ne le remplace pas. */
          .pdf-doc td.v[data-etat="oui"] { color: #0E6B45; }
          .pdf-doc td.v[data-etat="non"] { color: #8A5510; }
          .pdf-doc table { width: 100%; border-collapse: collapse; }
          .pdf-doc :is(td, th) { padding: .7mm 0; vertical-align: top; border-bottom: .3pt dotted #e2e8f0; }
          /* La cle est passee en <th scope="row"> pour qu'un lecteur d'ecran sache
             de quoi la valeur est la valeur. Un <th> etant gras et centre par
             defaut, on lui rend l'aspect qu'elle avait en <td>. */
          .pdf-doc th.k { color: #64748b; padding-right: 2mm; text-align: left; font-weight: 400; }
          .pdf-doc td.v { text-align: right; font-weight: 700; white-space: nowrap; }
          /* Les six tuiles portent a l impression l assise qu ont les chiffres a
             l ecran : un lavis tres pale, borde d un filet d accent a gauche. Le
             nombre cesse de flotter, et le papier retrouve la grammaire de la
             fiche au lieu d en inventer une seconde. */
          /* Les six tuiles font la meme hauteur, mais deux libelles sur six
             passent a la ligne — « Stock migrant (2024) », « Ouverture visa
             (AVOI) » — et leur valeur tombait onze pixels plus bas que les
             quatre autres. Sur une rangee de six chiffres, la ligne de base se
             voit. Le libelle occupe le haut, la valeur se cale en pied, et les
             six se lisent sur un meme fil quelle que soit la longueur du mot. */
          .pdf-doc .kpi { border: 0; border-left: 1.6pt solid #3F4654; background: #F1F0F3; border-radius: 0; padding: 1.5mm 1.8mm 1.5mm 1.6mm; display: flex; flex-direction: column; justify-content: space-between; }
          .pdf-doc .kpi .lbl { font-size: 5.9pt; letter-spacing: .09em; text-transform: uppercase; color: #615B55; display: block; }
          .pdf-doc .kpi .val { font-size: 12pt; font-weight: 700; font-family: Merriweather, serif; line-height: 1.1; color: #272E3B; }
          /* La reserve ferme la planche : un lavis d alerte tres pale, borde
             a gauche comme les chiffres le sont a l accent. Elle n est pas une
             rubrique parmi les autres — elle porte sur toutes. */
          .pdf-doc .pdf-reserve { margin: 1.5mm 0 0; padding: 1.6mm 2mm 1.6mm 1.8mm; border-left: 1.6pt solid #C8892B; background: #FBF6EE; font-size: 7.2pt; line-height: 1.35; color: #342F29; break-inside: avoid; }
          .pdf-doc .chip { display: inline-block; border: .4pt solid #3F4654; background: #F1F0F3; border-radius: 6pt; padding: .35mm 1.4mm; margin: 0 1mm .8mm 0; font-size: 6.4pt; font-weight: 600; color: #272E3B; }
        `}
      </style>
      <style>{`
        .flag-emoji {
          font-family: "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
          font-size: 1.2em;
          display: inline-block;
          vertical-align: middle;
        }
        body {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        ::selection {
          background-color: #bfdbfe;
          color: #1e3a8a;
        }
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #cbd5e1 transparent;
        }
        .custom-scrollbar::-webkit-scrollbar {
          height: 6px;
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 9999px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #94a3b8;
        }
      `}</style>

      {/* data-section porte la teinte jusqu’a la barre. Elle vit hors de <main>,
          donc sans cet attribut la marque de l’en-tete resterait a l’emeraude
          general pendant que la page entiere change de couleur. Le pied de page,
          lui, n’en porte pas : c’est voulu, il garde l’emeraude en toute
          circonstance puisqu’il signe le site et non la section. */}
      <nav data-section={activeTab} aria-label={tr({fr:"Navigation principale",en:"Main navigation"},lang)}
           className="bg-[#0f172a] text-white sticky top-0 z-50 shadow-md print:hidden nav-chrome">
        <div className="border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between h-[76px] items-center">
            {/* min-w-0 : sans lui, le bloc de marque refuse de se comprimer et
                pousse la barre au-dela de l’ecran. A 375 px, elle debordait de
                35 px sur toutes les pages — le selecteur de langue sortait du
                cadre et le document entier glissait lateralement. */}
            <RouteChoice
              href={viewPath({lang,tab:'home'})}
              current={activeTab==='home'?'page':undefined}
              onChoose={() => allerVers('home')}
              aria-label={tr({ fr: 'Accueil', en: 'Home' }, lang)}
              className="marque-accueil flex items-center space-x-3 min-w-0"
            >
              {/* Le logotype empile, ici aussi. La barre s’ouvre de 56 a 76 px
                  pour l’accueillir : le nom sur une ligne rendait la marque
                  differente de celle du pied de page, et une identite qui change
                  de forme d’un bout a l’autre de la page n’en est plus une.
                  La ligne de nature reste au pied de page — dans une barre de
                  navigation, elle serait du remplissage. */}
              <BrandLockup corps={19} tone="dark" nature={false} ecart={0.42} className="shrink-0" />
            </RouteChoice>
            <div className="barre-outils flex items-center gap-2 shrink-0">
              {/* La recherche precede les reglages : c’est l’action, eux sont
                  le confort. Elle mene a une URL reelle, donc partageable. */}
              <RechercheGlobale lang={lang}/>
              <PrefsLecture lang={lang} />
              <LanguagePicker lang={lang} setLang={setLang} />
            </div>
          </div>
        </div>

        <SectionNav preload={id=>routePreloads[id]?.()} items={navigation} hrefFor={id=>viewPath({lang,tab:id==='data'?'evidence':id,detail:id==='mobilites'?'corridors':null})} page={showModal?null:activeTab==='evidence'?'data':['sources','data'].includes(activeTab)||(activeTab==='about'&&activeResourceTab!=='about')||(activeTab==='mobilites'&&voletMobilites!=='corridors')||(activeTab==='governance'&&activeSdgzTab!=='au')?null:activeTab} active={['sources','evidence'].includes(activeTab)?'data':activeTab} go={id=>{if(id==='mobilites')setVoletMobilites('corridors');if(id==='governance')setActiveSdgzTab('au');if(id==='about')setActiveResourceTab('about');setShowModal(false);setActiveTab(id==='data'?'evidence':id)}} lang={lang}>
          {!showModal && <ReadingIndex key={[activeTab, activeResourceTab, activeSdgzTab, voletMobilites, lang].join('/')}
            section={activeTab==='evidence'?tr({fr:'Vérification',en:'Evidence check'},lang):
              activeTab==='sources'?tr({fr:'Base de données',en:'Database'},lang):
              activeTab==='data'?tr({fr:'Comparateur',en:'Compare indicators'},lang):
              activeTab==='governance'?governanceTitle(activeSdgzTab,lang):
              activeTab==='mobilites'?tr(VOLETS_MOBILITES[voletMobilites],lang):
              activeTab==='about'?(activeResourceTab==='projectNote'?tr({fr:'Note de cadrage',en:'Framing essay'},lang):activeResourceTab==='methodology'?tr({fr:'Méthode',en:'Methods'},lang):activeResourceTab==='library'?tr({fr:'Bibliothèque',en:'Library'},lang):activeResourceTab==='glossary'?tr({fr:'Glossaire',en:'Glossary'},lang):tr({fr:'Présentation',en:'Overview'},lang)):
              tr(navigation.find(row=>row.id===activeTab)?.label,lang)}
            lang={lang} />}
        </SectionNav>
      </nav>
      {/* data-section : c’est lui qui redefinit --accent pour toute la section.
          Aucun composant n’a besoin de connaitre la couleur de l’onglet. */}
      <main id={showModal?'atlas-context':'contenu'} hidden={showModal} tabIndex={-1} data-section={activeTab} className={`${mainMaxWidth} mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 ${showModal ? 'print:hidden' : ''}`}>
        <PageExports lang={lang} sharePath={viewPath({lang,tab:activeTab,detail:segmentDetail})} afterDownloads={<NextReading lang={lang} tab={activeTab} continuation={nextSubsection(lang,activeTab,activeTab==='mobilites'?voletMobilites:activeTab==='governance'?activeSdgzTab:activeResourceTab)} go={(tab,topic)=>{
          if(tab==='mobilites')setVoletMobilites(topic||'corridors');
          if(tab==='governance')setActiveSdgzTab(topic||'au');
          if(tab==='about')setActiveResourceTab(topic||'about');
          allerVers(tab);
        }}/> }><AtlasNavigation.Provider value={allerAtlas}>
        {activeTab === 'atlas' && (!showModal || atlasVisited.current) && (
          <DeferredPage lang={lang} id="atlas"><TabAtlas
            lang={lang} text={text} allerVers={allerVers}
            coucheAtlas={coucheAtlas} setCoucheAtlas={setCoucheAtlas}
            /* La fiche complete s’ouvre sur place, dans le dossier qui porte
               deja l’export PDF — plus de saut vers une autre section. */
            ouvrirPays={(id) => { setActiveSubTab(id); setShowModal(true); }}
            setVoletMobilites={setVoletMobilites}
            setSousOngletGouvernance={(view,rec)=>{setActiveSdgzTab(view);setExpandedRec(rec||null)}}
            activeSubRegion={activeSubRegion} setActiveSubRegion={setActiveSubRegion}
            searchTerm={searchTerm} setSearchTerm={setSearchTerm}
            scope={currentCountries} display={overview}
            exportCountriesCSV={exportCountriesCSV}
          /></DeferredPage>
        )}
        {activeTab === 'home' && (
          <DeferredPage lang={lang} id="home"><TabHome text={text} lang={lang} /></DeferredPage>
        )}
        {activeTab === 'evidence' && (
          <DeferredPage lang={lang} id="evidence"><CorpusView kind="evidence" Component={TabEvidenceCheck} preload={loadEvidencePage} selectedId={claimId} setSelectedId={setClaimId} go={allerVers} text={text} lang={lang} exportEvidenceCSV={exportEvidenceCSV} /></DeferredPage>
        )}
        {activeTab === 'mobilites' && (
          <DeferredPage lang={lang} id="mobilites" label={tr(VOLETS_MOBILITES[voletMobilites],lang)}><TabMobilites text={text} lang={lang} volet={voletMobilites} setVolet={setVoletMobilites} /></DeferredPage>
        )}
        {activeTab === 'governance' && (
          <DeferredPage lang={lang} id="governance" label={governanceTitle(activeSdgzTab,lang)}><TabGovernance expandedRec={expandedRec} setExpandedRec={setExpandedRec} text={text} lang={lang} activeSdgzTab={activeSdgzTab} setActiveSdgzTab={setActiveSdgzTab} /></DeferredPage>
        )}
        {activeTab === 'about' && (
          <div className="space-y-8">
            {(() => {
              const resourceSwitch = (
                <nav className="bascule-groupe section-switch resource-subnav" aria-label={tr({fr:'À propos',en:'About'},lang)}>
                  {[['about','Présentation','Overview'],['projectNote','Note de cadrage','Framing essay'],['methodology','Méthode','Methods'],['library','Bibliothèque','Library'],['glossary','Glossaire','Glossary']].map(([id,fr,en])=>
                    <RouteChoice key={id} href={viewPath({lang,tab:'about',detail:segmentDuVolet('about',id,lang)})} className="couche-btn" data-about-view={id} data-actif={activeResourceTab===id} current={activeResourceTab===id?'page':undefined} onChoose={()=>setActiveResourceTab(id)}>{tr({fr,en},lang)}</RouteChoice>)}
                </nav>

              );
              if (['about','methodology','projectNote'].includes(activeResourceTab))
                return <DeferredPage lang={lang} id="about"><TabAbout text={text} lang={lang} methodOpen={activeResourceTab==='methodology'} noteOpen={activeResourceTab==='projectNote'}>{resourceSwitch}</TabAbout></DeferredPage>;
              return activeResourceTab === 'library'
                ? <DeferredPage lang={lang} id="library"><CorpusView kind="library" Component={TabLibrary} preload={loadLibraryPage} text={text} lang={lang} exportLibraryCSV={exportLibraryCSV}>{resourceSwitch}</CorpusView></DeferredPage>
                : <DeferredPage lang={lang} id="glossary"><CorpusView kind="glossary" Component={TabGlossary} preload={loadGlossaryPage} lang={lang} text={text} exportGlossaryCSV={exportGlossaryCSV}>{resourceSwitch}</CorpusView></DeferredPage>;
            })()}
          </div>
        )}
        {['data','sources'].includes(activeTab) && (
          <DeferredPage lang={lang} id="data" label={activeTab==='sources'?tr({fr:"Base de données",en:"Database"},lang):tr({fr:"Comparaison des indicateurs",en:"Comparison of indicators"},lang)}><TabDataStats mode={activeTab} go={allerVers}
            text={text} lang={lang} exportCensusCSV={exportCensusCSV}
            expandedIndicator={expandedIndicator} setExpandedIndicator={setExpandedIndicator}
            exportIndicatorsCSV={exportIndicatorsCSV}
          /></DeferredPage>
        )}


        </AtlasNavigation.Provider></PageExports>
        {/* Un seul pied de citation pour toute la page. Il nomme le volet quand la
            section en a un : sans cela, un tirage des « Corridors » se citait
            « Mobilités », et l’on ne retrouvait pas ce qu’on avait imprimé. */}
        <PrintCitationFooter
          lang={lang} siteUrl={citationURL}
          sectionLabel={(() => {
            const section = activeTab==='evidence'?tr({fr:'Vérification',en:'Evidence check'},lang):activeTab==='sources'?tr({fr:'Base de données',en:'Database'},lang):tr(navigation.find(i => i.id === activeTab)?.label, lang);
            if (activeTab==='governance') return governanceTitle(activeSdgzTab,lang);
            if(activeTab==='about')return tr(({library:{fr:'Bibliothèque',en:'Reference library'},glossary:{fr:'Glossaire',en:'Glossary'},methodology:{fr:'Méthode et sources',en:'Methods and sources'},projectNote:{fr:'Compter depuis l’Afrique · Note de cadrage',en:'Counting from Africa · Project note'},about:{fr:'À propos et méthode',en:'About and method'}})[activeResourceTab],lang);
            const volet = activeTab === 'mobilites' ? tr(VOLETS_MOBILITES[voletMobilites], lang) : null;
            // « Mobilités — Mobilités contraintes » bégaie : quand le volet porte
            // déjà le nom de la section, il se suffit.
            if (!volet) return section;
            return volet.startsWith(section) ? volet : section + ' — ' + volet;
          })()}
        />
      </main>

      {/* Dossier PDF dédié : seul élément imprimé quand la fiche pays est ouverte. */}
      {showModal && <React.Suspense fallback={null}><DeferredPdfCountryDossier siteUrl={citationURL} display={display} lang={lang} text={text} continentalAvoiAvg={continentalAvoiAvg} /></React.Suspense>}

      {showModal && (
        <main id="contenu" tabIndex={-1} aria-labelledby="country-name" data-section="atlas"
          className="reader profile-page print:hidden">
          <DeferredPage lang={lang} id="profile" label={display.name}><PageProfile lang={lang} coucheAtlas={coucheAtlas} activeSubRegion={activeSubRegion} setShowModal={setShowModal} display={display} text={text} mouvementLu={mouvementLu} allerAuMouvement={allerAuMouvement} corpsFiche={corpsFiche} nationalRecord={nationalRecord} nationalRecordError={nationalRecordError} exportCountryProfileCSV={exportCountryProfileCSV} profileExportError={profileExportError} paysSlug={paysSlug}/></DeferredPage>
        </main>
      )}

      {/* Le vide avant le pied faisait deux cents pixels — quatre-vingts de
          marge plus les marges du dernier bloc. Il prend le pas d'écart entre
          cartes, qui est celui de tout le reste de la page. */}
      <AudienceAnalytics lang={lang}/>
      <footer className="print:hidden" style={{ backgroundColor: 'var(--plan-encre)', marginTop: 'var(--pas-3)' }}>
        {/* Le filet de signature portait un indigo écrit en dur : le même dans
            les neuf sections, quelle que soit leur teinte. Il prend l'accent. */}
        <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, var(--accent), color-mix(in oklab, var(--accent) 38%, transparent) 40%, transparent)' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">

            {/* Marque : le pied a la hauteur qu'il faut au logotype complet,
                ce que la barre de navigation n'a pas. */}
            <div className="md:col-span-5">
              <BrandLockup corps={26} tone="dark" className="mb-5" />
              <Prose className="text-sm leading-relaxed max-w-sm" style={{ color: 'var(--reserve-douce)' }} lang={lang}>{text.footer.tag}</Prose>
            </div>

            {/* CITER PLUTÔT QUE NAVIGUER. Une seconde liste des sept onglets, à
                trois cents pixels du menu resté collé en haut, n'apprenait rien.
                La référence, elle, ne se trouve nulle part ailleurs au moment où
                on en a besoin — c'est-à-dire quand on vient de finir de lire. */}
            <div className="md:col-span-4">
              <span className="surtitre surtitre--clair">
                {tr({ fr: 'Citer cette plateforme', en: 'Cite this platform' }, lang)}
              </span>
              <Prose className="text-xs leading-relaxed" style={{ color: 'var(--reserve-douce)' }} lang={lang}>
                {text.about.citation_text}
              </Prose>
            </div>

            {/* Provenance & contact */}
            <div className="md:col-span-3">
              <span className="surtitre surtitre--clair">
                {tr({ fr: 'Sources & contact', en: 'Sources & contact' }, lang)}
              </span>
              <div className="grid gap-2 mb-4 text-sm" style={{color:'var(--reserve-douce)'}}>
                {[
                  ['sources',null,'Sources et indicateurs','Sources and indicators'],
                  ['about','projectNote','Note de cadrage','Framing essay'],
                  ['about','library','Bibliothèque','Library'],
                  ['about','methodology','Méthode et calculs','Methods and calculations']
                ].map(([tab,section,fr,en])=>
                  <a className="underline underline-offset-4 w-fit" key={section||tab}
                    href={viewPath({lang,tab,detail:segmentDuVolet(tab,section,lang)})}>
                    {tr({fr,en},lang)}
                  </a>)}
              </div>
              <a className="underline underline-offset-4 block mb-2 text-sm" href={lang==='fr'?'/fr/a-propos/methode#method-privacy':'/en/about/method#method-privacy'} style={{color:'var(--reserve-douce)'}}>{lang==='fr'?'Confidentialité':'Privacy'}</a>
              <ProjectContact compact className="inline-flex items-center gap-2 text-sm transition-colors hover:text-[var(--accent-light)]"
                style={{ color: 'var(--reserve-tenue)' }} />
            </div>
          </div>

          <div className="mt-10 pt-6 flex flex-col sm:flex-row justify-between gap-3" style={{ borderTop: '1px solid color-mix(in oklab, var(--reserve) 10%, transparent)' }}>
            <p className="text-[13px]" style={{ color: 'var(--reserve-tenue)' }}>
              © 2026 Yassine Ben Mokhtar — {tr({ fr: 'recherche indépendante', en: 'independent research' }, lang)}
            </p>
            <Prose className="text-[13px]" style={{ color: 'var(--reserve-tenue)' }} lang={lang}>{tr({ fr: 'Pour citer un chiffre, précisez sa source, sa date et le périmètre retenu.', en: 'When citing a figure, give its source, reference period and scope.' }, lang)}</Prose>
          </div>
        </div>
      </footer>
    </div>
  );
}

export {AfricanCounterpoint,AtlasJump,AtlasRoutes,BandeChiffres,BarreSection,Chapitre,CompareRegions,CountryFlag,CsvButton,DataSwitch,EditorialDepth,MOBILITY_ORDER,NationalComparisonExplorer,NationalSourceRegistry,PageHeader,Prose,QuickContents,Reperes,ReservePerimetre,Reveal,RouteChoice,VOLETS_MOBILITES,censusMark,downloadCSV,exportRows,formatNumber,governanceViews,indicatorThemes,pourCent,segmentDuVolet,slugPays,t,toCSV,treatyLabel,treatyStatus,useReadingChoice,viewPath,visaOpenTiers,visaOpenToAllAfrica,sansAccents,prefersReducedMotion,ReportButton,poserLesChiffres,ardoise,BrandMark,DeferredPage,ProjectAnalysis,ProjectContact,LinkedInIcon,countryById,localeOf,countryRegionMap,cadreDuPays,atlasLayers,atlasReference,layerSource,NationalThemeEvidence,Num,countryRecNotes,continentalAvoiAvg,NationalProfileSources,nombreOuNull,ordinal,markLegend};
