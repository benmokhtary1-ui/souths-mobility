import {LIBRARY_TYPE_GROUPS,libraryMatches,glossaryDocumentMatches} from './data/documentSearch.js';
import useDocumentView from './useDocumentView.js';
import DataTableViewport from './DataTableViewport.jsx';
import {rememberReadingPosition,readerNavigationTarget,followReadingLink} from './navigationHistory.js';
import {atlasComparisonPath,pairedRanksFor} from './data/comparisons.js';
import {remittanceContext,remittanceReferences} from './data/remittanceContext.js';


import {estimationNote,estimateReferences} from './data/estimationNote.js';
import { PAIRED_LAYERS, pairedValue, pairByKey, pairedLeader, pairedCountryFields, USD_SOURCE, POP_SOURCE, IMS_SOURCE } from './data/pairedIndicators.js';
import {remittanceAt,REMITTANCE_SOURCE} from './data/remittances.js';
import {PLAIN_TERMS} from './data/plainTerms.js';
import {glossaryMatches} from './data/glossaryMatching.js';
import {exportSources,nationalProvenance} from './data/exportMetadata.js';
import {editorialAnchors} from './data/editorialAnchors.js';
import {NextReading} from './ReadingJourney.jsx';
import PermanentLink from './PermanentLink.jsx';
import {claimPath,readCorridor,resourceAnchor} from './data/deepLinks.js';
import {corridorCaveat,corridorReferences} from './data/knowledgeLimits.js';
import {PageExports,PageExport} from './PageExports.jsx';
import {readingFor,countryReading} from './data/interpretations.js';
import MenuSheet from './MenuSheet.jsx';
import {HomeNote} from './HomeOpening.jsx';
import CountryCSVLink from './CountryCSVLink.jsx';
import AudienceAnalytics,{AudiencePrivacy} from './AudienceAnalytics.jsx';
import {recordDownload,markGeneratedDownload,csvScope} from './analyticsEvents.js';
import {applyPageMetadata} from './pageMetadata.js';
import {searchMetadata} from './data/searchTopics.js';
import DossierIndex from './DossierIndex.jsx';
import {readChoice,writeChoice} from './data/readingControls.js';
import "./CorridorCases.jsx";

import {censusQuestionDepth, base2010, strict2010} from './data/measurement.js';
import { ContributionKit, SurveyPanel, opinionLayers } from './EvidencePanels.jsx';
import { surveyCSV, voicesURL, median as sampleMedian } from './data/africanEvidence.js';
import { useMapCamera } from './SceneMotion.jsx';
import { regionalCommunities, recNames, recFullNames } from './data/communities.js';
import { countryRecAffiliations } from './data/recMembers.js';
import { stayNotes } from './data/stayNotes.js';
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
import { sectionIntro, thresholds, interval, scaleLabel } from './editorial.js';
import { flushSync } from 'react-dom';
import { Globe, ShieldAlert, TrendingUp, Database, ArrowRight, Users, Scale, Leaf, Search, HeartPulse, ChevronRight, ChevronLeft, ChevronDown, X, BarChart3, GitMerge, Download, Printer, Map as MapIcon, Info, BookOpen, CheckCircle2, Landmark, Quote, ExternalLink, FileText, Copy, Check, Mail, XCircle, AlertTriangle, HelpCircle, MinusCircle, Briefcase, Brain, Compass, Star, Calendar, Mic, Type, PlayCircle } from 'lucide-react';
import CorpusView,{useCorpusRecord,CorridorLoading} from './LazyCorpus.jsx';
import {corpusManifest} from './data/corpusManifest.js';
import {cachedSearchCorpus,loadSearchCorpus} from './data/lazyCorpus.js';
import { ACTIVES, LANGUE_DEFAUT, tagDe } from './i18n/langues';
import { LanguagePicker, ReadingIndex, SectionNav } from './HubNavigation';
import './hub.css';
import './system.css';
import './flow.css';
import './national-sources.css';
import {NationalProfileSummary,useNationalProfile,loadNationalRecord,codeLabel,observationHref} from './NationalProfileCore.jsx';
// Preserve immediate, citation-backed country headlines. The registry,
// thematic detail, comparison and long source tables are route-level chunks.
const deferredNational=(name,rows=false)=>{
 const View=React.lazy(()=>import('./NationalSources.jsx').then(m=>({default:m[name]})));
 return function DeferredNational(props){return <React.Suspense fallback={rows?null:<p role="status" className="note-source">{props.lang==='en'?'Loading national sources…':'Chargement des sources nationales…'}</p>}><View {...props}/></React.Suspense>};
};
const NationalSourceRegistry=deferredNational('NationalSourceRegistry'),NationalProfileSources=deferredNational('NationalProfileSources'),NationalThemeEvidence=deferredNational('NationalThemeEvidence',true),NationalComparisonExplorer=deferredNational('NationalComparisonExplorer');
import { nationalIndex, nationalCountryCSVFields } from './data/nationalIndex.js';
import {requireNationalProfileRecord,nationalProfileExportFields,nationalAtlasCSVRow,nationalCoverage,nationalCoverageLabels} from './data/nationalExportFields.js';
import {nationalMetricKeyForObservation} from './data/nationalMetrics.js';
import {profileExtraRecords} from './data/profileExportSeries.js';
import {NORMLEX_SOURCE} from './data/normlexSource.js';
import {nationalValue,nationalObservations,readBi} from './data/nationalIndicators.js';
import './harmony.css'; // shared final visual grammar
import './editorial-design.css';
import './controls.css';
import './carousel-deck.css';
import './wayfinding.css';
import './data-discovery.css';
import './mobility-structure.css';
import './identity.css';
import SectionSeal from './SectionSeal.jsx';
import SharePage from './SharePage.jsx';
import {PROJECT_CONTACT_EMAIL} from './data/projectIdentity.js';
import Sources from './Sources.jsx';
import { tr, faireL, appliquerLangue, catalogue } from './i18n/tr';
import { africaCountryPaths, AFRICA_VIEWBOX, AFRICA_POINTS,
         AFRICA_CADRES_REGIONS, AFRICA_CADRES_PLANCHES, AFRICA_PETITS_ETATS } from './africaMapPaths';
import { censusByCountry, censusRoundMeta, census2020Status } from './censusData';
import { UNHCR_SOURCE } from './unhcrData';

import { countryData } from './data/countries';
import { visa2026, visaSource } from './data/visa2026.js';
import {scopeCountries,regionSummary,countryMatches,regionLabels} from './data/atlasScope.js';
import { SOURCE_MONDE, REGIONS_DESA, INTRA_AFRICAIN_UA } from './data/mondeData';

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
  { cle: 'align', defaut: 'fil',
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
      const brut = localStorage.getItem('lecture');
      return brut ? { ...base, ...JSON.parse(brut) } : base;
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
    try { localStorage.setItem('lecture', JSON.stringify(vals)); } catch { /* mode prive */ }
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
    return <img src={`/flags/${iso2}.svg`} alt="" className={`inline-block align-middle object-cover ${flagSizes[size] || flagSizes.md} ${className}`} />;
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
const HistoricalChart = ({ data, colorClass, lang = 'fr', unit = 'percent' }) => {
  if (!data || data.length === 0) return null;
  const valeurs = data.map(d => parseFloat(d.value));
  const maxVal = Math.max(1,...valeurs) * 1.08;
  const enBref = (v) => {
    if (unit === 'count') return formatNumber(v,lang);
    if (unit === 'millions') return formatNumber(v,lang) + ' M';
    return pourCent(v,lang);
  };

  if (data.length === 2) {
    const [a, b] = valeurs;
    // L ecart n a de sens que si le point de depart n est pas nul.
    const ecart = a > 0 ? Math.round(((b - a) / a) * 100) : null;
    return (
      <div className="evolution-deux">
        <span className="evolution-borne">
          <b>{enBref(a)}</b>
          <small>{data[0].year}</small>
        </span>
        <ArrowRight className="evolution-fleche" aria-hidden="true" />
        <span className="evolution-borne evolution-borne--fin">
          <b>{enBref(b)}</b>
          <small>{data[1].year}</small>
        </span>
        {ecart !== null && (
          <span className="evolution-ecart">
            {ecart > 0 ? '+' : ''}{formatNumber(ecart, lang)} % <small>{tr({fr:'variation relative',en:'relative change'},lang)}</small>
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-end justify-between h-28 w-full gap-2 mt-5 pt-6 border-b-2 border-slate-100 pb-2">
      {data.map((point, i) => {
        const v = parseFloat(point.value);
        const heightPct = (v / maxVal) * 100;
        const dernier = i === data.length - 1;
        return (
          <div key={i} className="flex flex-col items-center flex-1 relative h-full justify-end">
            <span className="absolute -top-5 start-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold tabular-nums"
                  style={{ color: dernier ? 'var(--accent-deep)' : 'var(--label)' }}>
              {enBref(v)}
            </span>
            <div
              className={`w-full max-w-[32px] rounded-t-sm transition-all duration-1000 ease-out ${colorClass}`}
              style={{ height: `${heightPct}%`, opacity: dernier ? 1 : .78 }}
            />
            <span className="text-[10px] font-bold tabular-nums mt-2" style={{ color: 'var(--label)' }}>{point.year}</span>
          </div>
        );
      })}
    </div>
  );
};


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
const RangContinental = ({ valeur, serie, libelle, lang }) => {
  const v = nombreOuNull(valeur);
  const valeurs = (serie || []).map(nombreOuNull).filter(x => x !== null).sort((a, b) => b - a);
  if (v === null || valeurs.length < 5) return null;

  const n = valeurs.length;
  const trouve = valeurs.findIndex(x => x <= v);
  const rang = trouve === -1 ? n : trouve + 1;
  const mediane = sampleMedian(valeurs);
  const pos = (i) => (n === 1 ? 50 : (i / (n - 1)) * 100);
  const posRang = pos((rang - 1 + Math.max(rang - 1, valeurs.lastIndexOf(v))) / 2);
  const posMed = 50;
  // Au-dessus comme au-dessous, le rang se dit par rapport a la mediane : c est
  // la seule comparaison que le lecteur peut faire sans connaitre les 54 valeurs.
  const cote = v > mediane
    ? tr({ fr: 'au-dessus de la médiane', en: 'above the median' }, lang)
    : v < mediane
      ? tr({ fr: 'au-dessous de la médiane', en: 'below the median' }, lang)
      : tr({ fr: 'à la médiane', en: 'at the median' }, lang);

  const lecture = tr({
    fr: `${libelle} : ${ordinal(rang, 'fr')} rang sur ${n} pays africains, ${cote}.`,
    en: `${libelle}: ranked ${ordinal(rang, 'en')} of ${n} African countries, ${cote}.`,
  }, lang);

  return (
    <div className="rang-figure mt-5 pt-4 border-t border-slate-100 print:mt-3 print:pt-2 print:break-inside-avoid">
      <div className="rang-heading flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
        <span className="surtitre">{libelle} · {tr({ fr: 'rang parmi les pays renseignés', en: 'rank among reporting countries' }, lang)}</span>
        <span className="rang-value text-sm font-serif font-bold tabular-nums text-slate-900">
          {ordinal(rang, lang)} <span className="text-slate-400 text-xs font-sans font-semibold">/ {n}</span>
          {' '}<span className="ms-1 text-[11px] font-sans font-semibold text-slate-500">{cote}</span>
        </span>
      </div>

      {/* Un rail, deux marques. Le point porte le rang ; l encoche porte la
          mediane, et elle est nommee — sinon c est un trait de plus. */}
      <div className="rang-rail" role="img" aria-label={lecture}>
        <span className="rang-piste" aria-hidden="true" />
        <span className="rang-mediane" aria-hidden="true" style={{ insetInlineStart: `${posMed}%` }} />
        <span aria-hidden="true" className="rang-point print:!bg-slate-900"
              style={{ insetInlineStart: `${posRang}%` }} />
      </div>

      {/* `surtitre` ne peut pas coiffer ce conteneur : il pose `display: block`
          et il est declare plus loin dans la feuille, donc il gagnait sur le
          `display: flex` — les deux bornes se retrouvaient collees a gauche,
          « 1ER54E ». La classe descend sur les enfants, ou elle ne decide rien. */}
      <div className="rang-bornes">
        <span className="surtitre">{ordinal(1, lang)}</span>
        <span className="rang-bornes-med surtitre" style={{ insetInlineStart: `${posMed}%` }}>
          {tr({ fr: 'médiane', en: 'median' }, lang)}
        </span>
        <span className="surtitre">{ordinal(n, lang)}</span>
      </div>
    </div>
  );
};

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
        {Object.entries(africaCountryPaths).map(([id, d]) => <path key={id} d={d} />)}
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
const MOUVEMENTS_FICHE = [
  {cle:'m1', court:{fr:'Mobilités',en:'Mobility'}, title:{fr:'Population migrante et déplacements',en:'Migrant population and displacement'}},
  {cle:'m2', court:{fr:'Population',en:'Population'}, title:{fr:'Population et composition',en:'Population and composition'}},
  {cle:'m3',court:{fr:'Économie',en:'Economy'},title:{fr:'Travail, économie et transferts',en:'Labour, economy and remittances'}},
  {cle:'m4', court:{fr:'Gouvernance',en:'Governance'}, title:{fr:'Traités, visas et droit du travail',en:'Treaties, visas and labour law'}},
  {cle:'m5', court:{fr:'Sources',en:'Sources'}, title:{fr:'Recensements et limites des données',en:'Censuses and data limitations'}},
];

const PROFILE_VIEWS=[
 {key:'demography',anchor:'m2',sections:['m2'],label:{fr:'Démographie',en:'Demography'}},
 {key:'geography',anchor:'m1',sections:['m1'],label:{fr:'Géographie & flux',en:'Geography & flows'}},
 {key:'economy',anchor:'m3',sections:['m3','m4'],label:{fr:'Économie & droits',en:'Economy & rights'}},
];
function ProfileHeading({index,lang}) {
  return <h2 className="profile-title amh-profile-heading" tabIndex={-1}><SectionSeal className="amh-section-seal--profile" icon={[Globe,Users,Briefcase,Landmark,Database][index]}/><span>{tr(MOUVEMENTS_FICHE[index].title,lang)}</span></h2>;
}

// Keep the already public contact independent of Search Console/JSON-LD metadata.
function ProjectContact({className,style,compact=false}){
  const address=PROJECT_CONTACT_EMAIL;
  return <a href={'mailto:'+address+'?subject=African%20Mobility%20Hub%20-%20Contact'} className={className} style={style}>
    <Mail className={compact?'w-3.5 h-3.5':'w-4 h-4'} aria-hidden="true"/>
    <span className={compact?'':'text-sm font-bold'}>{address}</span>
  </a>;
}

function ProfileSummary({lang,go,iso2}) {
 const L=faireL(lang),entry=nationalIndex[iso2],basis=entry?.citizenship?'citizenship':entry?.birth?'birth':null;
 return <nav className="profile-register-link" aria-label={L('Actions de la fiche pays','Country profile actions')}><a href="#fiche-m5" onClick={e=>{if(e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();go('m5')}}}>{L('Données et sources','Data and sources')}</a><a href="#profile-downloads">{L('Télécharger','Download')}</a>{basis&&<a href={'/'+lang+'/'+L('donnees','data')+'?nmetric='+basis+'&na='+iso2+'#national-comparison'}>{L('Comparer','Compare')}</a>}</nav>;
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
const PdfCountryDossier = ({ display, lang, text, continentalAvoiAvg,siteUrl }) => {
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

  const n=display.iso2?nationalIndex[display.iso2]:null;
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
const CHORO_RAMP = [
  'var(--choro-1)', 'var(--choro-2)', 'var(--choro-3)', 'var(--choro-4)', 'var(--choro-5)',
];
const CHORO_NODATA = 'var(--choro-vide)';
const cutsFor = indicator => thresholds(Object.values(countryById).map(indicator.get));
const shadeFor = (value, cuts) => CHORO_RAMP[interval(value,cuts)] ?? CHORO_NODATA;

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
const PETITS_ETATS = AFRICA_PETITS_ETATS;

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
const CIBLE_MAX = 26;
const RAYONS_TACTILES = Object.fromEntries(
  PETITS_ETATS.map(([id, x, y]) => {
    const voisin = Math.min(...PETITS_ETATS
      .filter(([a]) => a !== id)
      .map(([, bx, by]) => Math.hypot(x - bx, y - by)));
    return [id, Math.min(CIBLE_MAX, voisin / 2)];
  })
);

// Le cadrage d’une sous-région, calculé sur l’emprise réunie de ses pays plutôt
// que choisi à la main : ajouter un pays à une région recalcule son cadre.
// Marge de 4 % pour que les côtes ne collent pas au bord.
//
// Regarder l’Afrique de l’Ouest en affichant tout le continent oblige à
// chercher la région dans l’image à chaque fois. Une carte régionale doit
// cadrer sa région.
const CADRES_REGIONS = AFRICA_CADRES_REGIONS;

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
const AIRE_CARTE = 101000;
const hauteurDuCadre = (region) => {
  const c = CADRES_REGIONS[region];
  if (!c) return null;
  const r = c[2] / c[3];
  return Math.round(Math.min(470, Math.max(240, Math.sqrt(AIRE_CARTE / r))));
};

const AfricaChoropleth = ({ indicator, lang, selectedId, onSelect, compact = false, region = null, selectedPanel, overview, pairInfo }) => {
  const categoriel = Array.isArray(indicator.categories);
  const camera = useMapCamera((region && CADRES_REGIONS[region]) ? CADRES_REGIONS[region].join(' ') : AFRICA_VIEWBOX);
  const { buckets, valueOf } = useMemo(() => {
    if (categoriel) return { buckets: [], valueOf: (id) => (countryById[id] ? indicator.get(countryById[id]) : null) };
    return {
      buckets: cutsFor(indicator),
      valueOf: (id) => { const c = countryById[id]; return c ? indicator.get(c) : NaN; },
    };
  }, [indicator, categoriel]);

  // Les pays du cadre. Le cadrage par sous-region ne faisait que recadrer le
  // viewBox : les 54 pays restaient dessines et colories, de sorte que les
  // voisins tombant dans le rectangle s’affichaient avec la meme intensite que
  // ceux de la region choisie. La carte disait donc autre chose que la
  // question posee.
  const dansLeCadre = useMemo(() => {
    if (!region) return null;
    return new Set((countryData[region] || []).map(c => String(c.id)));
  }, [region]);

  const colorFor = (v) => {
    if (categoriel) return indicator.categories.find(c => c.key === v)?.color || CHORO_NODATA;
    return shadeFor(v, buckets);
  };

  const fmt = (v) => {
    if (categoriel) {
      const c = indicator.categories.find(x => x.key === v);
      return c ? tr(c.label, lang) : (tr({ fr: 'donnée indisponible', en: 'no data' }, lang));
    }
    if (!Number.isFinite(v)) return tr({ fr: 'donnée indisponible', en: 'no data' }, lang);
    // La branche avec unité sautait le formateur : « 13.2% » au lieu de
    // « 13,2 % ». Un séparateur décimal anglais sur une carte française se voit.
    if (indicator.unit === '') return formatNumber(v, lang);
    return `${formatNumber(v, lang)} ${indicator.unit}`;
  };

  // Le survol ne montrait rien et le clic ne faisait que selectionner en
  // silence : de l’exterieur, la carte paraissait morte. Elle repond desormais
  // immediatement, au doigt comme au clavier, et affiche a cote ce qu’elle sait
  // du pays pointe. On ne s’appuie plus sur l’infobulle native du navigateur,
  // qui se fait attendre une seconde et n’existe ni au toucher ni au clavier.
  const [survole, setSurvole] = useState(null);

  // LE BROSSAGE DE LA LÉGENDE.
  //
  // Une légende de choroplèthe dit à quoi correspond chaque teinte, et s'arrête
  // là. Elle laisse donc sans réponse la question qu'on se pose vraiment devant
  // une carte : QUI est dans cette bande ? On la lit alors teinte par teinte, en
  // balayant le continent des yeux, et l'on se trompe.
  //
  // Chaque cran devient un bouton. Le survol éteint tout ce qui n'est pas de la
  // classe ; le clic l'épingle, pour qu'on puisse lâcher la souris et lire. Le
  // cran porte aussi le NOMBRE de pays qu'il contient — une information que la
  // carte ne donne pas d'elle-même, et qu'il faudrait sinon compter à la main.
  const [classeSurvolee, setClasseSurvolee] = useState(null);
  const [classeEpinglee, setClasseEpinglee] = useState(null);
  const classeActive = classeSurvolee ?? classeEpinglee;

  // LA SONDE. Le relevé latéral est riche mais loin : l'œil fait l'aller-retour
  // entre le pays pointé et le panneau. Une étiquette au curseur garde la main et
  // le regard au même endroit ; le panneau reste pour le détail.
  const [sonde, setSonde] = useState(null);
  const cadre = useRef(null);
  const suivre = (e, id) => {
    const b = cadre.current?.getBoundingClientRect();
    if (!b) return;
    const x=e.clientX-b.left;
    setSonde({ x, y: e.clientY-b.top, id, side:x>b.width/2?'left':'right' });
  };

  const lu = survole || selectedId;
  const L = faireL(lang);

  // Le rang du pays lu sur la couche courante.
  //
  // Un chiffre seul ne situe pas : « 0,6 % » ne dit rien tant qu’on ignore si
  // c’est beaucoup. Le rang le dit d’un coup, et il change avec la couche —
  // c’est l’interaction qui produit l’information, pas un ornement pose dessus.
  const scope=region?countryData[region]||[]:Object.values(countryData).flat();
  // Label the actual disjoint intervals, not cumulative upper bounds.
  // The map's classification still uses the original unrounded thresholds.
  const legendUnit=indicator.unit==='/100'?L('score sur 100','score out of 100'):
    indicator.unit==='/6'?L('sur 6','out of 6'):
    indicator.unit==='/100 000'?L('pour 100 000 hab.','per 100,000 residents'):
    indicator.unit==='M USD'?L('millions USD','million USD'):
    indicator.unit||L('personnes','people');
  const preciseBound=v=>new Intl.NumberFormat(localeOf(lang),{maximumFractionDigits:20}).format(v);
  const displayedBound=v=>formatNumber(v,lang);
  const approximateBounds=buckets.some(v=>Math.round(v*1000)/1000!==v);
  const intervalLabel=(index,precise=false)=>scaleLabel(buckets,index,precise?preciseBound:displayedBound);
  // LA COMPARAISON À DEUX.
  //
  // Un atlas de cinquante-quatre États n'ouvre qu'une fiche à la fois, et le geste
  // analytique premier — mettre deux pays côte à côte — demandait deux onglets et
  // une mémoire. Elle vit dans le relevé plutôt que dans une surface de plus : le
  // panneau sait déjà lire un pays, il en lit deux.
  //
  // On s'arrête à DEUX. Trois colonnes dans une bande de quinze rem donnent des
  // chiffres qu'on ne compare plus, on les déchiffre ; et l'écart, qui est ce
  // qu'on vient chercher, n'a de sens qu'entre deux termes.
  const [duo, setDuo] = useState([]);
  const enDuo = duo.length === 2;
  const ajouterAuDuo = (id) => setDuo(d=>d.includes(id)?[]:[id]);
  useEffect(()=>{setDuo([]);setClasseEpinglee(null);setClasseSurvolee(null);},[region]);
  const selectOnMap=id=>{
    if(duo.length===1&&duo[0]!==id)setDuo([duo[0],id]);
    else if(duo.length===2)setDuo([]);
    onSelect?.(id);
  };
  useEffect(()=>{
    // A ranked list or country search also chooses the second country.
    if(!selectedId&&duo.length)setDuo([]);
    else if(duo.length===1&&selectedId&&selectedId!==duo[0])setDuo([duo[0],selectedId]);
    else if(duo.length===2&&selectedId!==duo[1])setDuo([]);
  },[selectedId,duo]);

  // À quelle classe appartient un pays, et combien sont-ils par classe.
  // On calcule sur les pays DU CADRE : sur une carte de sous-région, compter le
  // continent entier donnerait un nombre qui ne correspond à rien de visible.
  const classeDe = (id) => {
    const v = valueOf(id);
    if (categoriel) return Number.isFinite(v) || typeof v === 'string' ? String(v) : null;
    if (!Number.isFinite(v)) return null;
    return String(interval(v,buckets));
  };

  const comptes = useMemo(() => {
    const t = {};
    for (const id of Object.keys(africaCountryPaths)) {
      if (dansLeCadre && !dansLeCadre.has(String(id))) continue;
      const c = classeDe(id);
      if (c === null) continue;
      t[c] = (t[c] || 0) + 1;
    }
    return t;
  }, [valueOf, categoriel, buckets, dansLeCadre]);

  // Un pays s'éteint quand une classe est brassée et qu'il n'en est pas.
  const eteint = (id) => classeActive !== null && classeDe(id) !== classeActive;

  const brosser = (cle) => ({
    onMouseEnter: () => setClasseSurvolee(cle),
    onMouseLeave: () => setClasseSurvolee(null),
    onFocus: () => setClasseSurvolee(cle),
    onBlur: () => setClasseSurvolee(null),
    onClick: () => setClasseEpinglee(p => (p === cle ? null : cle)),
    'aria-pressed': classeEpinglee === cle,
    className: 'choro-cran',
    type: 'button',
  });

  // Les mêmes quatre lignes pour un pays, quel qu'il soit : le relevé simple les
  // affiche pour celui qu'on pointe, la comparaison pour chacun des deux.
  const lignesDe = (id) => {
    const c=countryById[id];if(!c)return [];
    const nationalBasis=['national-birth','national-citizenship'].includes(indicator.key)?indicator.key.slice(9):null;
    const nationalDate=nationalBasis?nationalIndex[c.iso2]?.[nationalBasis]?.source.referenceDate:null;
    const rows=[{l:tr(indicator.label,lang)+(nationalDate?' · '+nationalDate:''),v:fmt(valueOf(id)),brut:valueOf(id),unit:indicator.unit}];
    const other=pairInfo?.compInfo;
    if(other){const v=pairedValue(c,other.key);rows.push({l:tr(other.label,lang),v:v==null?'—':formatNumber(v,lang)+(other.unit?' '+other.unit:''),brut:v,unit:other.unit});}
    return rows;
  };

  return (
    <div className="carte-continent grid lg:grid-cols-[1fr_15rem] gap-4 items-start"
         ref={cadre}
         data-brossage={classeActive !== null ? 'true' : 'false'}>
      {/* Légende. Une rampe se lit « faible → élevé » ; des catégories se
          nomment une par une — les confondre ferait passer un statut pour
          une grandeur. */}
      <div className="atlas-legend flex flex-wrap items-center gap-x-3 gap-y-1.5" aria-label={tr(indicator.label,lang)}>
        <span className="surtitre" style={{ color: 'var(--label)' }}>
          {categoriel?L("Catégories · pays","Categories · countries"):L("Classes · ","Classes · ")+legendUnit+(approximateBounds?L(" · seuils arrondis"," · rounded cutoffs"):'')}
          {!categoriel&&<span className="atlas-legend-count-hint">{L('Pays par intervalle','Countries per interval')}</span>}
        </span>
        {categoriel ? (
          <span className="atlas-bins atlas-bins--categorical">{indicator.categories.map(c => (
            <button key={c.key} {...brosser(String(c.key))}>
              <span className="w-3.5 h-2.5 rounded-[1px] shrink-0" style={{ background: c.color }} />
              <span className="text-[11px]" style={{ color: 'var(--ink-soft)' }}>{tr(c.label, lang)}</span>
              <em className="choro-compte">{comptes[String(c.key)]||0}</em>
            </button>
          ))}</span>
        ) : (
          <>
            <span className="atlas-bins">
              {CHORO_RAMP.map((c, i) => i > 0 && i < buckets.length && buckets[i] === buckets[i-1] ? null : (
                <button key={i} {...brosser(String(i))}
                      title={intervalLabel(i,true)+' · '+legendUnit}
                      aria-label={intervalLabel(i,true)+' · '+legendUnit+' · '+L(`${comptes[String(i)] || 0} pays`,`${comptes[String(i)] || 0} countries`)}>
                  <span className="w-6 h-2.5 rounded-[1px]" style={{ background: c }} />
                    <em className="choro-compte">{comptes[String(i)] || 0}</em>
                    {buckets.length>0 && <bdi dir="ltr" className="atlas-break">{intervalLabel(i).split(' – ').map(bound=><span key={bound}>{bound}</span>)}</bdi>}
                </button>
              ))}
            </span>
            <span className="text-[11px] font-semibold atlas-scale-direction" style={{ color: 'var(--label)' }}>
              {L('faible → élevé', 'low → high')}
            </span>
          </>
        )}
        {/* Ce que le brossage vient de répondre, dit en toutes lettres : sans cela,
            l'utilisateur voit la carte s'éteindre sans savoir ce qu'il a demandé. */}
        {classeActive !== null && (
          <span className="choro-brosse-dit">
            {L(`${comptes[classeActive] || 0} pays dans cette classe`,
               `${comptes[classeActive] || 0} countries in this class`)}
            {classeEpinglee !== null && (
              <button type="button" className="choro-liberer"
                      onClick={() => setClasseEpinglee(null)}>
                {L('Afficher tous les pays', 'show all')}
              </button>
            )}
          </span>
        )}
        {Object.values(countryById).some(c=>(!dansLeCadre || dansLeCadre.has(String(c.id))) && classeDe(c.id)===null) && <span className="flex items-center gap-1.5 atlas-no-data">
          <span className="w-3.5 h-2.5 rounded-[1px]" style={{ background: CHORO_NODATA }} />
          <span className="text-[11px]" style={{ color: 'var(--label)' }}>{indicator.key?.startsWith('national-')?L('effectif non localisé','count not located'):L('sans donnée','no data')} · {scope.filter(c=>classeDe(c.id)===null).length}</span>
        </span>}
        {!compact&&<p className="atlas-reading-guide" data-chart-reading="atlas">{categoriel?L('Les couleurs distinguent des catégories, sans les classer. Sélectionnez une catégorie pour repérer les pays concernés.','Colours distinguish categories without ranking them. Select a category to identify its countries.'):L('Chaque teinte correspond à un intervalle. Sélectionnez une classe pour repérer les pays concernés.','Each colour corresponds to a range. Select a class to identify its countries.')}</p>}
      </div>
      <svg {...camera} preserveAspectRatio="xMidYMid meet" data-quantitative={!categoriel}
           className="w-full h-auto block"
           data-cadre={region ? 'region' : 'continent'}
           style={region ? { '--carte-h': `${hauteurDuCadre(region)}px` } : undefined}
           aria-label={L(`Carte de l’Afrique — ${indicator.label.fr}. Chaque pays est sélectionnable.`,
                         `Map of Africa — ${indicator.label.en}. Each country is selectable.`)}
           onMouseLeave={() => { setSurvole(null); setSonde(null); }}>
        {Object.entries(africaCountryPaths).map(([id, d]) => {
          const v = valueOf(id);
          const hors = dansLeCadre ? !dansLeCadre.has(String(id)) : false;
          const petit = PETITS_ETATS.some(([smallId])=>smallId===id);
          const isSel = selectedId === id;
          const isLu = lu === id;
          const nom = tr(countryById[id]?.name, lang) || id;
          return (
            <path
                key={id} data-current={isLu || isSel} data-duo={enDuo?(duo[0]===id?'first':duo[1]===id?'second':undefined):undefined}
              data-country-id={hors||petit?undefined:id}
              d={d}
              fill={hors ? CHORO_NODATA : colorFor(v)}
              stroke={isSel ? '#14161C' : isLu ? 'var(--accent)' : '#F7F6F2'}
              strokeWidth={isSel ? 2.6 : isLu ? 2 : 0.7}
              className={hors ? 'choro-pays choro-hors'
                              : `cursor-pointer choro-pays${eteint(id) ? ' choro-eteint' : ''}`}
              tabIndex={hors || petit ? -1 : 0}
              role={hors || petit ? 'presentation' : 'button'}
              aria-hidden={hors || petit ? 'true' : undefined}
              aria-label={hors || petit ? undefined : `${nom} — ${fmt(v)}`}
              onMouseMove={hors ? undefined : (e) => suivre(e, id)}
              onMouseEnter={hors ? undefined : () => setSurvole(id)}
              onFocus={hors ? undefined : () => setSurvole(id)}
              onBlur={hors ? undefined : () => setSurvole(null)}
              onClick={hors ? undefined : () => selectOnMap(id)}
              onKeyDown={hors ? undefined : (e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectOnMap(id); }
              }}
            />
          );
        })}

        {/* Les États trop petits pour être vus.
            Les Seychelles occupent 1,9 × 3,9 unités sur une planche de
            1006 × 1378 : à l’écran, une poussière. Treize pays sont dans ce cas,
            dont Cabo Verde, Maurice, les Comores et São Tomé — l’essentiel des
            États insulaires du continent. Une carte qui les rend invisibles les
            efface de la comparaison.

            Ils reçoivent une amorce : un cercle à leur position, de la teinte
            que porte leur valeur, cerné de blanc pour se détacher de la mer.
            Le cercle porte aussi l’interaction — le tracé, lui, est trop petit
            pour être visé. */}
        {PETITS_ETATS.map(([id, cx, cy]) => {
          const v = valueOf(id);
          if (dansLeCadre && !dansLeCadre.has(String(id))) return null;
          const isSel = selectedId === id;
          const isLu = lu === id;
          const nom = tr(countryById[id]?.name, lang) || id;
          return (
            <circle
              key={'amorce-' + id} data-country-id={id} data-duo={enDuo?(duo[0]===id?'first':duo[1]===id?'second':undefined):undefined}
              cx={cx} cy={cy} r={isSel || isLu ? 11 : 8.5}
              fill={colorFor(v)}
              stroke={isSel ? '#14161C' : isLu ? 'var(--accent)' : '#FFFFFF'}
              strokeWidth={isSel ? 2.6 : isLu ? 2.2 : 1.6}
              className={`cursor-pointer choro-pays choro-amorce${eteint(id) ? ' choro-eteint' : ''}`}
              tabIndex={0}
              role="button"
              aria-label={`${nom} — ${fmt(v)}`}
              onMouseMove={(e) => suivre(e, id)}
              onMouseEnter={() => setSurvole(id)}
              onFocus={() => setSurvole(id)}
              onBlur={() => setSurvole(null)}
              onClick={() => selectOnMap(id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectOnMap(id); }
              }}
            />
          );
        })}
        {/* La cible tactile des archipels. Le disque visible fait 8,5 unites —
            cinq pixels sur un ecran etroit, soit rien du tout pour un doigt.
            Celui-ci ne peint rien et ne sert qu'a etre touche ; il ne s'active
            qu'au pointeur grossier, la souris continuant de viser le disque.
            Il vient APRES les autres pour passer au-dessus, et les archipels
            sont assez ecartes pour que ces zones ne se recouvrent pas. */}
        {PETITS_ETATS.map(([id, cx, cy]) => {
          if (dansLeCadre && !dansLeCadre.has(String(id))) return null;
          return (
            <circle
              key={'toucher-' + id}
              cx={cx} cy={cy} r={RAYONS_TACTILES[id]}
              className="choro-toucher"
              aria-hidden="true" role="presentation"
              onMouseEnter={() => setSurvole(id)}
              onMouseMove={(e) => suivre(e, id)}
              onClick={() => selectOnMap(id)}
            />
          );
        })}
      </svg>

      {/* LA SONDE. Le relevé latéral est riche, mais il est loin : l'œil fait
          l'aller-retour entre le pays pointé et le panneau, et l'on perd le pays
          de vue en lisant son chiffre. Une étiquette au curseur garde la main et
          le regard au même endroit. Elle ne dit que le strict minimum — le nom et
          la valeur ; le détail reste au panneau, qui ne bouge pas. */}
      {sonde && countryById[sonde.id] && (
        <span className="carte-sonde" aria-hidden="true" data-side={sonde.side}
              style={{ insetInlineStart: `${sonde.x}px`, top: `${sonde.y}px` }}>
          <b>{tr(countryById[sonde.id].name, lang)}</b>
          <i>{fmt(valueOf(sonde.id))}</i>
        </span>
      )}

      <div className="atlas-map-note"><p className="atlas-definition">{tr(indicator.plain,lang)}</p></div>

      <div className="atlas-reading-panel">
        {enDuo ? <aside className="atlas-insight atlas-duo" aria-live="polite" aria-label={L('Comparaison de deux pays','Two-country comparison')}>
          <div className="atlas-insight-head"><h3>{L('Deux pays, mêmes mesures','Two countries, same measures')}</h3>
            <button type="button" className="panneau-fermer" aria-label={L('Fermer la comparaison','Close comparison')} onClick={()=>setDuo([])}><X size={17}/></button>
          </div>
          <div className="duo-tete">{duo.map((id,i)=><span key={id} data-duo={i===0?'first':'second'} className="duo-nom">{tr(countryById[id]?.name,lang)}</span>)}</div>
          <dl className="duo-corps">{lignesDe(duo[0]).map((ra,i)=>{
            const rb=lignesDe(duo[1])[i],a=ra.brut,b=rb?.brut;
            const both=Number.isFinite(a)&&Number.isFinite(b);
            const unit=ra.unit==='%'?L('points de pourcentage','percentage points'):ra.unit;
            return <div key={ra.l} className="duo-ligne"><dt>{ra.l}</dt><dd><b>{ra.v}</b><b>{rb?.v||'—'}</b></dd>
              {both&&<small className="duo-ecart">{L('Écart absolu','Absolute gap')} · {formatNumber(Math.abs(a-b),lang)} {unit}</small>}
            </div>;
          })}</dl>
          <p className="text-sm">{L('Les unités et millésimes restent ceux de la couche sélectionnée.','Units and reference years are those of the selected layer.')}</p>
        </aside>:selectedPanel?React.cloneElement(selectedPanel,{onCompare:indicator.key.startsWith('national-')?undefined:()=>ajouterAuDuo(selectedId),compareFirst:duo[0],onCancelCompare:()=>setDuo([])}):overview}
      </div>
    </div>
  );
};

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
  const [searchTop,setSearchTop]=useState(null);
  const dismiss=()=>{
    dialogRef.current?.close();setOuvert(false);
    requestAnimationFrame(()=>ref.current?.querySelector('.recherche-btn')?.focus({preventScroll:true}));
  };
  useLayoutEffect(()=>{
    if(!ouvert||!dialogRef.current)return;
    const dialog=dialogRef.current,header=ref.current?.closest('.nav-chrome');
    const measure=()=>setSearchTop(Math.ceil(header?.getBoundingClientRect().bottom||0));
    measure();
    const observer=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;
    if(header)observer?.observe(header);window.addEventListener('resize',measure);
    if(!dialog.open)dialog.showModal();champRef.current?.focus({preventScroll:true});
    return()=>{observer?.disconnect();window.removeEventListener('resize',measure);if(dialog.open)dialog.close();};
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
        e.preventDefault(); setOuvert(true); setTimeout(() => champRef.current?.focus(), 20);
      }
    };
    document.addEventListener('mousedown', dehors);
    document.addEventListener('keydown', clavier);
    return () => { document.removeEventListener('mousedown', dehors); document.removeEventListener('keydown', clavier); };
  }, []);

  return (
    <div className="recherche" ref={ref}>
      <button type="button" className="recherche-btn" aria-expanded={ouvert}
              aria-label={L('Rechercher','Search')} title={L('Rechercher','Search')}
              onClick={() => { setOuvert(o => !o); setTimeout(() => champRef.current?.focus(), 20); }}>
        <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{L('Rechercher','Search')}</span>
        <kbd className="recherche-kbd" aria-hidden="true">/</kbd>
      </button>

      {ouvert && (
        <dialog ref={dialogRef} className="recherche-panneau" aria-label={L('Recherche sur la plateforme','Search the platform')}
          style={searchTop?{'--search-panel-top':searchTop+'px'}:undefined}
          onCancel={e=>{e.preventDefault();dismiss()}} onClick={e=>{if(e.target===e.currentTarget)dismiss()}}>
          <div className="search-bar">
          <input
            ref={champRef}
            type="search"
            value={q}
            onChange={(e) => { setQ(e.target.value); setFiltre(null); setLimit(20); }}
            onKeyDown={e=>{if(e.nativeEvent.isComposing)return;if(e.key==='ArrowDown'&&vus.length){e.preventDefault();focusResult(0);}else if(e.key==='Enter'&&vus.length&&(searchCorpus||searchFailed)){e.preventDefault();if(vus.length===1||vus[0].rang===0)chooseResult(vus[0]);else focusResult(0);}}}
            aria-label={L('Rechercher dans toute la plateforme', 'Search the whole platform')}
            placeholder={L('Pays, thème, affirmation ou source…','Country, topic, claim or source…')}
            className="recherche-champ"
          />
          <button type="button" aria-label={L('Fermer la recherche','Close search')}
            onClick={dismiss}><X size={18}/></button>
          </div>

          {(!searchCorpus||!searchMeta) && <div className="corpus-search-status">
            {searchFailed?<><p role="status">{searchMeta?L('Recherche limitée aux pays et aux pages : les autres données sont indisponibles.','Search limited to countries and pages: other data unavailable.'):L('Recherche temporairement indisponible.','Search temporarily unavailable.')}</p><button type="button" onClick={()=>setAttempt(n=>n+1)}>{L('Réessayer','Try again')}</button></>:<p role="status">{L('Chargement des dossiers et des références…','Loading claims and references…')}</p>}
          </div>}
          {q.trim().length >= 2 && (
            <>
              <span className="sr-only" role="status">{L(`${vus.length} résultat${vus.length===1?'':'s'}`,`${vus.length} result${vus.length===1?'':'s'}`)}</span>
              <div className="recherche-filtres">
                <button type="button" aria-pressed={!filtre} onClick={() => {setFiltre(null);setLimit(20);}}>
                  {L('Tout','All')} <span className="num">{resultats.length}</span>
                </button>
                {Object.entries(TYPES).filter(([k]) => parType[k]).map(([k, lib]) => (
                  <button key={k} type="button" aria-pressed={filtre === k} onClick={() => { setFiltre(k); setLimit(20); }}>
                    {tr(lib, lang)} <span className="num">{parType[k]}</span>
                  </button>
                ))}
              </div>

              {vus.length === 0 ? (
                <Prose className="recherche-vide" lang={lang}>{(!searchMeta||!searchCorpus)&&!searchFailed?L('Recherche en cours…','Searching…'):L('Rien ne correspond dans les résultats disponibles.','No matches in the available results.')}</Prose>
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
                  {vus.length>limit && <li><button type="button" onClick={()=>setLimit(n=>n+20)}>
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
function AtlasInsight({lang,scope,region,indicateur,couche,onChoisir,onLayer}){
  const L=faireL(lang),categorical=Array.isArray(indicateur.categories);
  const valid=scope.filter(c=>categorical?indicateur.categories.some(k=>k.key===indicateur.get(c)):Number.isFinite(indicateur.get(c)));
  const p=PAIRED_LAYERS[couche.cle],other=p&&PAIRED_LAYERS[p.comp],contrast=p&&pairedLeader(scope,couche.cle);
  const top=!categorical?[...valid].sort((a,b)=>indicateur.get(b)-indicateur.get(a)):[],first=top[0];
  const n=contrast?.n||valid.length;
  const unit=(v,m)=>formatNumber(v,lang)+(m.unit?' '+m.unit:'');
  if(couche.cle.startsWith('national-')){
   const coverage=couche.cle==='national-coverage',basis=couche.cle.slice(9);
   const n=scope.filter(c=>{const x=nationalIndex[c.iso2];return coverage?nationalCoverage(x)!=='missing':x?.[basis]}).length;
   const example=coverage?null:scope.find(c=>c.iso2==='ma'&&nationalIndex[c.iso2]?.[basis])||scope.find(c=>nationalIndex[c.iso2]?.[basis]);
   const source=example&&nationalIndex[example.iso2]?.[basis]?.source;
   return <aside className="atlas-insight" aria-label={L('Lecture de la carte','Read the map')}>
    <h2>{coverage?L('Couverture documentaire','Documentary coverage'):L('Lire une observation','Read an observation')}</h2>{coverage&&<p className="atlas-insight-coverage"><b>{n} / {scope.length}</b> {L('pays avec une observation pertinente','countries with a relevant observation')}</p>}
    {!coverage&&!source&&<p>{L('Aucun effectif national localisé pour cette mesure dans ce périmètre.','No national count located for this measure within this scope.')}</p>}
    {source&&<div className="atlas-example">
      <small>{L('Exemple de lecture, sans classement','Illustrative observation, not a ranking')}</small>
      <button type="button" onClick={()=>onChoisir(example.id)}><span>{tr(example.name,lang)}</span> <b>{nationalValue(source,lang)}</b><ArrowRight size={14} aria-hidden="true"/></button>
      <small>{readBi(source.indicator,lang)} · {source.referenceDate} · <a href={source.url}>{source.institution}</a></small>
    </div>}
    <p>{L('Sélectionner un pays sur la carte ou dans la recherche.','Select a country on the map or in search.')}</p>
    <a className="atlas-insight-link" href={L('/fr/donnees/sources#national-sources','/en/data/sources#national-sources')}>{L('Dossiers complets','Full country dossiers')} <ArrowRight size={14}/></a>
   </aside>
  }
  return <aside className="atlas-insight" aria-label={L('Lecture de la carte','Read the map')}>
    <span className="surtitre">{region?tr(regionLabels[region],lang):L('Toute l’Afrique','All Africa')}</span>
    <h2>{tr(couche.question,lang)}</h2>
    <p className="atlas-insight-coverage"><b>{valid.length} / {scope.length}</b> {L('pays renseignés','countries reporting')}</p>
    {contrast?<div className="atlas-insight-pair">
      <div><span className="surtitre">{L('Premier pour cette mesure','Highest on this measure')}</span>
        <button type="button" onClick={()=>onChoisir(contrast.active.country.id)}><b>{tr(contrast.active.country.name,lang)}</b><strong>{unit(contrast.active.a,p)}</strong></button>
        {contrast.activeTies>1&&<small>{contrast.activeTies} {L('pays ex æquo','countries tied')}</small>}</div>
      <div><span className="surtitre">{tr(other.label,lang)}</span>
        <button type="button" onClick={()=>onChoisir(contrast.other.country.id)}><b>{tr(contrast.other.country.name,lang)}</b><strong>{unit(contrast.other.b,other)}</strong></button>
        {contrast.otherTies>1&&<small>{contrast.otherTies} {L('pays ex æquo','countries tied')}</small>}</div>
      <small>{L('Premiers sur les','Leaders among the')} {n} {L('pays renseignés pour les deux indicateurs.','countries reporting both measures.')}</small>
      <button className="atlas-insight-link" onClick={()=>onLayer(p.comp)}>{L('Afficher la mesure complémentaire','Show complementary measure')} <ArrowRight size={14}/></button>
    </div>:first?<div className="atlas-insight-pair"><span className="surtitre">{L('Valeur la plus élevée','Highest value')}</span>
      <button type="button" onClick={()=>onChoisir(first.id)}><b>{tr(first.name,lang)}</b><strong>{unit(indicateur.get(first),indicateur)}</strong></button>
      {top.filter(c=>indicateur.get(c)===indicateur.get(first)).length>1&&<small>{top.filter(c=>indicateur.get(c)===indicateur.get(first)).length} {L('pays ex æquo','countries tied')}</small>}
    </div>:null}
    <p>{L('Sélectionnez un pays sur la carte, dans la recherche ou le classement pour explorer ses données.','Select a country on the map, in search or in the ranking to explore its data.')}</p>
    {p&&<a className="atlas-insight-link" href={atlasComparisonPath(lang,couche.cle,region)}>{L('Comparer les deux classements','Compare the two rankings')} <ArrowRight size={14}/></a>}
  </aside>;
}

function NationalAtlasCountry({iso2,lang,basis,showEstimate=true}){
 const L=faireL(lang),entry=nationalIndex[iso2],p=(basis?entry?.[basis]:entry?.primary);
 const profile='/'+lang+'/atlas/'+slugPays(lang==='fr'?entry?.countryFr:entry?.countryEn);
 return <dl className="national-atlas-country atlas-measure-list" aria-label={L('Mesures et sources','Measures and sources')}>
  <div>{p?<><dt>{readBi(p.source.indicator,lang)}</dt><dd><strong>{nationalValue({...p.source,unit:''},lang)}</strong> <span>{nationalValue(p.source,lang).slice(nationalValue({...p.source,unit:''},lang).length).trim()}</span><small><a href={p.source.url}>{p.source.institution}</a> · {p.source.referenceDate} · <a href={profile+observationHref(p.source)}>{L('Observation exacte','Exact observation')}</a></small></dd></>:<><dt>{basis==='citizenship'?L('Effectif de nationalité étrangère','Foreign-national count'):basis==='birth'?L('Effectif selon le lieu de naissance','Count by birthplace'):L('Effectif selon la naissance ou la nationalité','Count by birthplace or citizenship')}</dt><dd>{L('Non localisé dans les sources consultées','Not located in the sources reviewed')}</dd></>}</div>
  {showEstimate&&<div><dt>{L('Migrants internationaux estimés','Estimated international migrants')}</dt><dd><strong>{Number.isFinite(entry?.unDesa2024)?formatNumber(entry.unDesa2024,lang):'—'}</strong> <span>{L('personnes','people')}</span><small><a href={SOURCE_MONDE.url}>UN DESA</a> · {entry?.unDesaReferenceDate||'2024'} · {codeLabel(entry?.unDesaType,lang)}</small></dd></div>}
 </dl>
}
const PanneauPays = ({ pays, lang, text, indicateur, onFermer, onFiche, onBrowse, pairInfo, onLayer, scope, onCompare, compareFirst, onCancelCompare }) => {
  const L = faireL(lang);
  const ref = useRef(null);

  // Le clavier doit pouvoir entrer dans le panneau et en sortir. On y place le
  // focus a l’ouverture, et Echap le referme comme n’importe quel tiroir.
  useEffect(() => {
    const panel=ref.current;
    if(panel&&!panel.contains(document.activeElement)){
      panel.focus({preventScroll:true});
      const bounds=panel.getBoundingClientRect();
      const header=document.querySelector('.nav-chrome')?.getBoundingClientRect().bottom||0;
      if(bounds.top<header+8||bounds.top>window.innerHeight-72)panel.scrollIntoView({block:'start',behavior:prefersReducedMotion()?'instant':'smooth'});
    }
    const surTouche = (e) => { if (e.key === 'Escape' && ref.current?.contains(document.activeElement) && !document.querySelector('[role="dialog"],dialog[open]')) {e.preventDefault();onFermer();} };
    window.addEventListener('keydown', surTouche);
    return () => window.removeEventListener('keydown', surTouche);
  }, [onFermer]);

  if (!pays) return null;
  const peers = [...(countryData[countryRegionMap[pays.id]] || [])]
    .sort((a,b)=>(tr(a.name,lang)||a.name.fr).localeCompare(tr(b.name,lang)||b.name.fr,tagDe(lang)));
  const cursor = peers.findIndex(c=>c.id===pays.id);
  const sibling = d => peers[(cursor+d+peers.length)%peers.length];
  const ouverture = visaOpenToAllAfrica[pays.iso2];
  const cer = countryRecAffiliations[pays.iso2] || [];
  const ratifies = pays.au_treaties
    ? ['constitutive', 'abuja', 'refugees_1969', 'zlecaf', 'kampala', 'free_movement']
        .reduce((n, k) => n + (pays.au_treaties[k] ? 1 : 0), 0)
    : null;
  // La valeur de la couche en cours vient en tete : c’est la question posee.
  const valeurCouche = indicateur?.get ? indicateur.get(pays) : null;
  const compareBasis=indicateur?.key==='national-birth'?'birth':indicateur?.key==='national-citizenship'?'citizenship':indicateur?.key==='national-coverage'?(nationalIndex[pays.iso2]?.citizenship?'citizenship':nationalIndex[pays.iso2]?.birth?'birth':null):null;
  const paired=pairInfo?pairedRanksFor(scope,pairByKey(indicateur.key)?.layer):null;
  const comp=pairInfo&&PAIRED_LAYERS[pairInfo.comp];
  const rank=paired?.ranks[pays.iso2];
  const rankLabel=v=>L('Rang','Rank')+' '+formatNumber(v,lang)+' / '+paired.count;
  const lisible = (v) => (v === null || v === undefined || Number.isNaN(v) ? '—' : formatNumber(v, lang));

  // Le releve ne repete pas la valeur mise en avant : lire deux fois le meme
  // chiffre a dix centimetres d’ecart fait douter qu’il s’agisse du meme.
  const releve = [
    { cle: 'evolution', l: L('Part de la population', 'Share of population'), v: `${formatNumber(pays.evolution, lang)} %`,source:'UN DESA · 2024',url:SOURCE_MONDE.url },
    { cle: 'avoi', l: L('Ouverture des visas', 'Visa openness'), v: pays.avoi == null ? '—' : `${formatNumber(pays.avoi, lang)}/100`,source:'AVOI · 2026',url:visaSource },
    {cle:'female',l:L('Part des femmes parmi les migrants','Women among migrants'),v:pourCent(pays.female,lang),source:'UN DESA · 2024',url:SOURCE_MONDE.url},
  ].filter(r => r.cle !== indicateur?.key && r.cle !== PAIRED_LAYERS[pairInfo?.comp]?.key);

  return (
    <aside ref={ref} tabIndex={-1} className="panneau-pays" aria-label={tr(pays.name, lang)}>
      <div className="flex items-start gap-3 mb-4">
        <CountryFlag iso2={pays.iso2} emoji={pays.flag} size="md" />
        <div className="min-w-0 flex-1">
          <h3 className="font-serif font-bold text-xl leading-tight text-slate-900 truncate">
            {tr(pays.name, lang)}
          </h3>
          <span className="surtitre" style={{ color: 'var(--label)' }}>
            {tr(text.regions?.[countryRegionMap[pays.id]], lang) || ''}
          </span>
        </div>
        <button type="button" onClick={onFermer} className="panneau-fermer"
                aria-label={L('Fermer le panneau', 'Close the panel')}>
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {cursor>=0 && peers.length>1 && <div className="atlas-neighbours print:hidden" dir="ltr">
        <button type="button" aria-label={L('Pays précédent','Previous country')+' · '+tr(sibling(-1).name,lang)}
          onClick={()=>onBrowse(String(sibling(-1).id))}><ChevronLeft size={18} aria-hidden="true"/></button>
        <span aria-live="polite" aria-atomic="true"><span className="sr-only">{tr(pays.name,lang)}</span>
          <svg key={pays.id} viewBox={cadreDuPays(pays.id)} aria-hidden="true"><path fill="currentColor" d={africaCountryPaths[pays.id]}/></svg>
          <bdi>{cursor+1} / {peers.length}</bdi>
        </span>
        <button type="button" aria-label={L('Pays suivant','Next country')+' · '+tr(sibling(1).name,lang)}
          onClick={()=>onBrowse(String(sibling(1).id))}><ChevronRight size={18} aria-hidden="true"/></button>
      </div>}
      {indicateur?.key.startsWith('national-')&&<NationalAtlasCountry iso2={pays.iso2} lang={lang} basis={['national-birth','national-citizenship'].includes(indicateur?.key)?indicateur.key.slice(9):null}/>}
      {/* La réponse à la question posée par la couche, mise en avant. */}
      {indicateur&&!indicateur.key.startsWith('national-') && (
        <div className="panneau-vedette">
          <span className="surtitre" style={{ color: 'var(--label)' }}>
            {tr(indicateur.label, lang)}
          </span>
          <span className="font-serif font-bold text-3xl tabular-nums leading-none" style={{ color: 'var(--accent-deep)' }}>
            {Array.isArray(indicateur.categories)
              ? (tr(indicateur.categories.find(c => c.key === valeurCouche)?.label, lang) || '—')
              : Number.isFinite(valeurCouche) ? <>{lisible(valeurCouche)}<span className="text-base font-semibold"> {indicateur.unit}</span></> : L('Non renseigné','Not reported')}
          </span>
          {indicateur.key==='effectif'&&<small><a href={SOURCE_MONDE.url}>UN DESA · 2024</a></small>}
          {rank&&<small>{rankLabel(rank.x)}</small>}
          {comp&&<button type="button" className="atlas-paired-value" onClick={()=>onLayer(pairInfo.comp)}
            aria-label={L('Afficher','Show')+' '+tr(comp.label,lang)}>
            <span>{tr(comp.label,lang)} <ArrowRight size={14} aria-hidden="true"/></span>
            <b>{lisible(pairedValue(pays,comp.key))} {comp.unit}</b>
            {rank&&<small>{rankLabel(rank.y)}</small>}
          </button>}
        </div>
      )}
      {rank&&<small className="atlas-pair-note">{L('Rangs sur les pays renseignés pour les deux mesures (rang moyen en cas d’égalité).','Ranks among countries reporting both measures (mean rank for ties).')}</small>}
      <div className="atlas-panel-actions">
      {onCompare&&<button type="button" className="atlas-insight-link" onClick={compareFirst?onCancelCompare:onCompare}>
        {compareFirst?L('Annuler la comparaison','Cancel comparison'):L('Comparer avec un autre pays','Compare with another country')} {compareFirst?<X size={14}/>:<ArrowRight size={14}/>}
      </button>}
      <button type="button" onClick={() => onFiche(pays.id)} className="panneau-fiche" aria-label={L('Ouvrir la fiche complète','Open the full profile')}>
        {L('Fiche pays','Country profile')}
        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
      <a className="atlas-insight-link" href={'/'+lang+'/atlas/'+slugPays(tr(pays.name,lang))+'#national-profile-sources'}>{L('Données et sources','Data and sources')} <ArrowRight size={14} aria-hidden="true"/></a>
      {compareBasis&&<a className="atlas-insight-link" href={'/'+lang+'/'+L('donnees','data')+'?nmetric='+compareBasis+'&na='+pays.iso2+'#national-comparison'}>{L('Comparer ce pays','Compare this country')} <ArrowRight size={14} aria-hidden="true"/></a>}
      </div>
      {compareFirst&&<p className="atlas-pair-note" role="status">{L('Choisissez un second pays sur la carte ou dans le classement.','Choose a second country on the map or in the ranking.')}</p>}
      {!indicateur?.key.startsWith('national-')&&<NationalAtlasCountry iso2={pays.iso2} lang={lang} showEstimate={indicateur?.key!=='effectif'}/>}
      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 mt-4">
        {releve.map((r, i) => (
          <div key={i}>
            <dt className="text-[10px] leading-snug" style={{ color: 'var(--label)' }}>{r.l}</dt>
            <dd className="font-serif font-bold text-[15px] tabular-nums text-slate-900">{r.v}{r.url&&<small className="atlas-panel-source"><a href={r.url}>{r.source}</a></small>}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 pt-3.5 border-t space-y-3" style={{ borderColor: 'var(--rule)' }}>
        {ratifies !== null && (
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[11px]" style={{ color: 'var(--label)' }}>
              {L("Dépôts auprès de l’UA", 'Deposits with the AU')}
            </span>
            <span className="font-serif font-bold tabular-nums text-slate-900">{ratifies}<span className="text-[11px] font-semibold" style={{ color: 'var(--muted)' }}> / 6</span></span>
          </div>
        )}
        {cer.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] me-1" style={{ color: 'var(--label)' }}>{L('CER', 'RECs')}</span>
            {cer.map(k => <span key={k} className="panneau-cer">{recNames[k] ? tr(recNames[k], lang) : k}</span>)}
          </div>
        )}
        {ouverture && (
          <div className="flex items-start gap-2">
            <Star className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${visaOpenTiers[ouverture.tier].dot}`} aria-hidden="true" />
            <span className="text-[11px] leading-snug" style={{ color: 'var(--ink-soft)' }}>
              {tr(visaOpenTiers[ouverture.tier].label, lang)}
            </span>
          </div>
        )}
      </div>

    </aside>
  );
};

// Le palmares de la couche affichee : les cinq premiers, les trois derniers.
//
// La carte dit ou ; elle ne dit pas qui. Or chaque question de l’Atlas commence
// par « qui ». Le classement repond directement, et chaque ligne ouvre le pays
// — la reponse devient un chemin, pas une image.
//
// Il se recompose a chaque changement de couche : c’est ce qui donne au bouton
// de question une consequence visible, au-dela du repeignage de la carte.
const ClassementCouche = ({ lang, indicateur, metricLabel, region = null, onChoisir, selection, pairInfo }) => {
  const L = faireL(lang);
  const categoriel = Array.isArray(indicateur?.categories);
  const rankingTitle=L('Classement des pays : ','Country ranking: ')+(metricLabel||tr(indicateur?.label,lang));

  // Un pays ne porte pas sa region : c’est `countryData` qui la lui donne, par
  // la cle sous laquelle il est range. On part donc du decoupage, pas du pays.
  const rangs = useMemo(() => {
    if (categoriel || !indicateur?.get) return null;
    const pays = region ? (countryData[region] || []) : Object.values(countryData).flat();
    return pays
      .map(c => ({ id: String(c.id), nom: tr(c.name, lang) || c.name?.fr, v: indicateur.get(c) }))
      .filter(x => Number.isFinite(x.v))
      .sort((a, b) => b.v - a.v);
  }, [indicateur, categoriel, region, lang]);

  const [complete,setComplete] = useState(false);
  if (!rangs?.length) return null;
  const showAll = complete || rangs.length<=8;

  const tete = rangs.slice(0, 5);
  const queue = rangs.slice(-3);
  const max = tete[0].v || 1;
  // La branche a unite concatenait la valeur BRUTE : « 17.7% » en francais, ou
  // la decimale se marque par une virgule. Le defaut ne se voyait pas tant que
  // ces valeurs restaient dans une colonne de chiffres ; il saute aux yeux des
  // qu une phrase les reprend. Les deux branches passent par le meme format.
  // Les deux branches passent par le même format : la branche à unité
  // concaténait la valeur brute, ce qui donnait « 17.7% » en français.
  const fmt = v => formatNumber(v,lang)+(indicateur.unit?' '+indicateur.unit:'');
  const scope = region ? countryData[region] || [] : Object.values(countryData).flat();
  const omitted = scope.filter(c=>!Number.isFinite(indicateur.get(c)));
  const pairLink=pairInfo&&atlasComparisonPath(lang,pairInfo.layer,region,scope.find(c=>String(c.id)===String(selection))?.iso2);

  const Ligne = ({ r }) => (
    <li>
      <button
        type="button"
        onClick={() => onChoisir?.(r.id)}
        aria-current={selection === r.id ? 'true' : undefined}
        className="classement-ligne w-full text-start"
      >
        <span className="classement-rang tabular-nums">{rangs.findIndex(x=>x.v===r.v)+1}</span>
        <span className="classement-nom">{r.nom}</span>
        <span className="classement-jauge" aria-hidden="true">
          <span style={{ width: `${Math.max(0, (r.v / max) * 100)}%` }} />
        </span>
        <span className="classement-valeur tabular-nums">{fmt(r.v)}</span>
      </button>
    </li>
  );

  return (
    <section className="bg-white border border-slate-200 overflow-hidden" aria-label={rankingTitle}>
      <div className="px-6 md:px-8 pt-5 pb-3 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-serif font-bold text-lg text-slate-900 leading-snug">
          {rankingTitle}
        </h2>
        <span className="text-[11px] tabular-nums" style={{ color: 'var(--label)' }}>
          {region?tr(regionLabels[region],lang):L('Afrique','Africa')} · {rangs.length} {L('pays classés', 'countries ranked')}
        </span>
      </div>
      <div className="px-6 md:px-8 pb-4 text-sm">
        <p>{L('Couverture','Coverage')} · {rangs.length} / {scope.length} · {L('Valeurs observées','Observed values')} · {fmt(rangs.at(-1).v)}{rangs.at(-1).v!==rangs[0].v && <> – {fmt(rangs[0].v)}</>}</p>
        {pairLink&&<p className="mt-2"><a className="underline font-semibold" href={pairLink}>{L('Comparer les deux classements','Compare the two rankings')}</a></p>}
        {omitted.length>0 && <details className="hub-disclosure">
          <summary>{L('Pays sans observation comparable','Countries without a comparable observation')} ({omitted.length})</summary>
          <p>{omitted.map(c=>tr(c.name,lang)||c.name.fr).sort((a,b)=>a.localeCompare(b,tagDe(lang))).join(' · ')}</p>
          <small>{L('Ces pays restent hors classement. Une donnée absente ne vaut pas zéro.','These countries are excluded from the ranking. Missing observations are not zeroes.')}</small>
        </details>}
      </div>
      {rangs.length>8 && <button type="button" className="rank-expand print:hidden" aria-expanded={complete} onClick={()=>setComplete(!complete)}>
        {complete ? L('Vue courte','Short view') : L('Voir tout le classement','View full ranking')}
        <ChevronDown aria-hidden="true" size={16}/>
      </button>}
      <ol className="px-6 md:px-8 pb-3 space-y-1">
        {(showAll ? rangs : tete).map(r => <Ligne key={r.id} r={r} />)}
      </ol>
      {!showAll && <div className="px-6 md:px-8 pb-5">
        <span className="surtitre">{L('En bas du classement', 'At the bottom')}</span>
        <ol className="space-y-1">{queue.map(r => <Ligne key={r.id} r={r}/>)}</ol>
      </div>}
    </section>
  );
};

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
  key:'national-coverage',label:{fr:'Observations nationales',en:'National observations'},unit:'',get:c=>nationalCoverage(nationalIndex[c.iso2]),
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
    get:c=>nationalIndex[c.iso2]?.[basis]?.source.value??NaN,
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
const atlasGroups=[
  [{fr:'Population et mobilité',en:'Population and mobility'},['national-citizenship','national-birth','accueil','effectif','femmes','femmes-effectif']],
  [{fr:'Économie',en:'Economy'},['argent','argent-usd']],
  [{fr:'Protection et déplacements',en:'Protection and displacement'},['refugies','refugies-taux','deplace','deplace-taux','climat','climat-taux','corridors']],
  [{fr:'Gouvernance et mesure',en:'Governance and measurement'},['ouvre','ratifie','compte']],
  [{fr:'Enquêtes',en:'Surveys'},opinionLayers.map(o=>o.cle)],
  [{fr:'Communautés régionales',en:'Regional communities'},Object.keys(recNames).map(k=>'cer-'+k)],
  [{fr:'Couverture documentaire',en:'Documentary coverage'},['national-coverage']]
];
function AtlasControl({lang,value,onChange}){
  const L=faireL(lang);
  const title=L('Vue de la carte','Map view');
  const groups=atlasGroups.map(([name,keys])=>({
    title:tr(name,lang),
    options:keys.map(key=>{
      const layer=atlasLayers.find(x=>x.cle===key);
      return {key,group:tr(name,lang),label:(layer.rec?tr(recNames[layer.rec],lang)+' · ':'')+tr(layer.question,lang),
        hint:key==='national-birth'?L('Naissance, pays de naissance, migration durée de vie','Birthplace, country of birth, lifetime migration'):key==='national-citizenship'?L('Nationalité, citoyenneté, étrangers','Citizenship, nationality, foreign nationals'):''};
    })
  }));
  const options=groups.flatMap(g=>g.options);
  return <MenuSheet kind="browse-atlas" lang={lang} title={L('Choisir une carte','Choose a map')} subtitle={title}
    label={L('Carte : ','Map: ')+(options.find(o=>o.key===value)?.label||title)} icon={MapIcon} items={options}
    current={value} onChoose={onChange}/>;

}
function AtlasRoutes({lang,go,corridorContent,corridorFailed,focal=false}){
  const L=faireL(lang);
  const [filter,setFilter]=useState('intra');
  const [running,play]=useState(false);
  return <section id="corridor-maps" tabIndex={-1} className="corridor-maps">
    <label className="control-select corridor-subject"><span>{L('Vue de la carte','Map view')}</span>
      <select value={filter} onChange={e=>{setFilter(e.target.value);play(false)}}>
        <option value="intra">{L('Stocks de résidents','Resident stocks')}</option>
        <option value="deplacement">{L('Destinations de protection','Protection destinations')}</option>
        <option value="routes">{L('Routes observées','Monitored routes')}</option>
      </select>
    </label>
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
      {!go&&<a className="case-jump" href="#corridor-cases">{L('Voir les études de cas','See case studies')}<ArrowRight size={16} aria-hidden="true"/></a>}
    {go&&<button className="atlas-jump" type="button" onClick={go}>{L('Lire les études de cas et l’analyse des corridors','Read the case studies and corridor analysis')}<ArrowRight size={16}/></button>}
  </section>;
}

const TabAtlas = ({ lang, text, allerVers, ouvrirPays, coucheAtlas, setCoucheAtlas, setVoletMobilites, setSousOngletGouvernance,
                    activeSubRegion, setActiveSubRegion, searchTerm, setSearchTerm,
                    scope, display, exportCountriesCSV }) => {
  const L = faireL(lang);
  // La couche est pilotée depuis l'application : une carte d'accueil doit
  // pouvoir l'avoir déjà choisie quand l'Atlas s'ouvre.
  const [coucheCle, setCoucheCle] = [coucheAtlas, setCoucheAtlas];
  const [paysOuvert, setPaysOuvert] = useState(null);
  const panelOrigin=useRef(null);
  useEffect(()=>{
    if(paysOuvert && !scope.some(c=>c.id===paysOuvert))setPaysOuvert(null);
  },[scope,paysOuvert]);
  const browseCountry = id => {
    if(!document.activeElement?.closest('.panneau-pays'))panelOrigin.current=document.activeElement;
    setPaysOuvert(id);
    if (activeSubRegion!=='all' && countryRegionMap[id]!==activeSubRegion) setActiveSubRegion('all');
  };
  const closePanel=useCallback(()=>{
    const id=paysOuvert, origin=panelOrigin.current;
    setPaysOuvert(null);
    requestAnimationFrame(()=>{
      if(origin?.isConnected&&origin!==document.body&&typeof origin.focus==='function')origin.focus({preventScroll:true});
      else document.querySelector('[data-country-id="'+id+'"]')?.focus({preventScroll:true});
    });
  },[paysOuvert]);
  const couche = atlasLayers.find(c => c.cle === coucheCle) || atlasLayers[0];
  const routes = couche.cle==='corridors';
  const community = couche.rec && regionalCommunities(lang).find(c=>c.id===couche.rec);
  const indicateur = (routes ? atlasLayers[0] : couche).ind();
  const {data:corridorContent,failed:corridorFailed}=useCorpusRecord('corridors',routes);
  const corridorRows=useMemo(()=>routes&&corridorContent?corridorContent.rankedCorridors(2024,30):[],[routes,corridorContent]);
  const chooseLayer=key=>{setCoucheCle(key);setSearchTerm('');if(key==='corridors'){setPaysOuvert(null);setActiveSubRegion('all')}};
  const nationalLayer=couche.cle.startsWith('national-');
  const atlasReport=routes?{id:'corridors',items:corridorRows}:nationalLayer?{id:'national-map',layer:couche.cle,items:scope}:{id:'atlas',layer:couche.cle,items:scope,community};

  const plain = couche.plain || indicateur.plain;
  const hint = couche.hint || indicateur.hint;

  // Changer de sous-region recadre la planche : on ne regarde plus le continent
  // en entier avec cinq pays eclaires, on regarde la region seule.
  const regions = Object.keys(regionLabels);
  const cadre = activeSubRegion === 'all' ? null : activeSubRegion;

  // Country search always covers all 54 countries; selecting outside the
  // current region returns the map to the continental scope.
  const suggestions = useMemo(()=> searchTerm.trim().length<2 ? [] :
    countryMatches(scopeCountries('all'),searchTerm,lang).slice(0,6),[searchTerm,lang]);
  const pickCountry=c=>{browseCountry(c.id);setSearchTerm('')};

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader {...sectionIntro('atlas',lang)} lang={lang} icon={MapIcon}/>
      <div className="atlas-tools">
        <AtlasControl lang={lang} value={couche.cle} onChange={chooseLayer}/>
        {!routes && <>
          <label className="atlas-scope">
            <span>{L('Région','Region')}</span>
            <select value={activeSubRegion} onChange={e=>{setActiveSubRegion(e.target.value);setPaysOuvert(null);setSearchTerm('')}}>
              {['all',...regions].map(r=><option key={r} value={r}>{r==='all'?L('Toute l’Afrique','All Africa'):tr(regionLabels[r],lang)}</option>)}
            </select>
          </label>

        <div className="atlas-search">
          <label htmlFor="atlas-country">{L('Pays','Country')}</label>
          <div className="relative">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none"
                  style={{ color: 'var(--label)' }} aria-hidden="true" />
          <input id="atlas-country"
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={e=>{
              if(e.nativeEvent.isComposing)return;
              if(e.key==='Escape')setSearchTerm('');
              if(e.key==='Enter' && suggestions.length===1)pickCountry(suggestions[0]);
            }}
            aria-label={L('Chercher un pays sur la carte', 'Search for a country on the map')}
            placeholder={L('Nom ou code…', 'Name or code…')}
            className="w-full text-[13px] ps-9 pe-3 py-2 border"
            
          />
          {searchTerm.trim().length>=2 && !suggestions.length && <p className="atlas-no-match" role="status">
            {L('Aucun pays trouvé.','No country found.')}
          </p>}
          {suggestions.length > 0 && (
            <ul className="absolute z-20 mt-1 w-full overflow-hidden border shadow-sm"
                style={{ backgroundColor: 'var(--paper-raised)', borderColor: 'var(--rule)', borderRadius: 10 }}>
              {suggestions.map(c => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => pickCountry(c)}
                    className="w-full text-start px-3 py-2 text-[13px] hover:bg-slate-50"
                  >
                    {tr(c.name, lang) || c.name?.fr}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        </div>
        </>}
      </div>
      {['national-birth','national-citizenship'].includes(couche.cle)&&<p className="atlas-coverage-note note-source">{scope.filter(c=>Number.isFinite(indicateur.get(c))).length}/{scope.length} {L('pays renseignés. Les dates varient selon les recensements ; le gris indique un effectif non localisé, et non zéro.','countries reported. Dates vary by census; grey indicates an unlocated count, not zero.')}</p>}
      {routes ? <AtlasRoutes lang={lang} corridorContent={corridorContent} corridorFailed={corridorFailed} go={()=>{setVoletMobilites('corridors');allerVers('mobilites')}}/> : <>

      {/* La carte et sa lecture. Choisir un pays ouvre le panneau a cote au
          lieu de quitter l’ecran : le continent reste sous les yeux, le pays
          choisi reste eclaire, et la comparaison d’un pays a l’autre se fait
          sans aller-retour. */}
      <div className="atlas-scene atlas-reading-scene" data-panneau={paysOuvert ? 'ouvert' : 'ferme'}>
        <div className="atlas-carte">
          <AfricaChoropleth key={couche.cle}
            indicator={{ ...indicateur, plain, hint }}
            lang={lang} region={cadre} selectedId={paysOuvert}
            onSelect={(id)=>id===paysOuvert ? closePanel() : browseCountry(id)}
            pairInfo={pairByKey(indicateur.key)}
            overview={<AtlasInsight lang={lang} scope={scope} region={cadre} indicateur={indicateur} couche={couche} onChoisir={browseCountry} onLayer={chooseLayer}/>}
            selectedPanel={paysOuvert&&countryById[paysOuvert]?<PanneauPays pays={countryById[paysOuvert]} lang={lang} text={text} indicateur={indicateur}
              onBrowse={browseCountry} onFermer={closePanel} pairInfo={PAIRED_LAYERS[couche.cle]} onLayer={chooseLayer} onFiche={ouvrirPays} scope={scope}/>:null}
          />
        </div>
      </div>

      {/* Ce que la couche montre, d’ou elle le tient, et par ou continuer.

          La provenance manquait. Chaque couche portait pourtant la sienne —
          « UN DESA, 2024 », « BAD/CUA, 2024 », « IDMC » — passee a la carte et
          jamais affichee. La porte d’entree du site montrait donc un chiffre
          par pays sans dire d’ou il venait ni de quand il datait, sur une
          plateforme dont la premiere regle est qu’un chiffre sans annee ne se
          lit pas. */}
      <div className="atlas-source-row flex flex-wrap items-baseline justify-between gap-4 pt-1 border-t" style={{ borderColor: 'var(--rule)' }}>
        {/* La consigne de lecture et la provenance en UNE note, pas en deux
            paragraphes. C’est la forme `.note-source` employée partout
            ailleurs sur le site : un filet fin, un corps de note, la couleur
            d’étiquette. Elles disaient comment lire un aplat et d’où il vient
            — cela se met en note, pas en texte courant. */}
          <div className="map-reading">
            {community ? <Sources lang={lang} items={community.sources}/> :
              PAIRED_LAYERS[couche.cle] ? <Sources lang={lang} items={PAIRED_LAYERS[couche.cle].source}/> : hint && <Sources lang={lang} items={[{label:atlasReference(couche.cle,lang) || tr(hint,lang), url:nationalLayer?L('/fr/donnees/sources#national-sources','/en/data/sources#national-sources'):layerSource(couche.cle)}]}/>}

          </div>
        {/* Une couche sans destination repond ici meme : le bouton ne s’affiche
            que s’il mene reellement quelque part. */}
        {couche.mene && (
          <button
            type="button"
            onClick={() => {
              // La question posee sur la carte doit retomber sur le volet qui y
              // repond, pas sur la premiere page de la section.
              if (couche.volet) setVoletMobilites?.(couche.volet);
              if (couche.sousOnglet) setSousOngletGouvernance?.(couche.sousOnglet,couche.rec);
              allerVers(couche.mene);
            }}
            className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent-deep)' }}
          >
            {community ? L('Fiche de la communauté','Community profile')+' · '+tr(recNames[community.id],lang) : L('Analyse thématique', 'Thematic analysis')}
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
      </>}
      {(!routes||corridorContent)&&<BarreSection lang={lang} report={atlasReport}>
        {routes ? <CsvButton label={L('Matrice bilatérale complète (CSV)','Full bilateral matrix (CSV)')} onClick={()=>downloadCSV('amh_corridors_1990-2024.csv',toCSV(corridorContent.corridorCsvRows()))}/> :
        community ? <CsvButton label={L('Composition (CSV)','Membership (CSV)')} onClick={()=>downloadCSV(community.id+'.csv',toCSV(scope.map(c=>({iso2:c.iso2,country:tr(c.name,lang),group:community.id,member:indicateur.get(c)==='in',avoi_year:2026,avoi_0_1:visa2026[c.iso2].score,source:visaSource}))))}/> :
        nationalLayer?<><CsvButton label={L('Carte nationale et sources (CSV)','National map and sources (CSV)')} onClick={()=>downloadCSV(couche.cle+'.csv',toCSV(scope.map(c=>nationalAtlasCSVRow(c.iso2,tr(c.name,lang),nationalIndex[c.iso2],couche.cle,lang))))}/><a href="/data/national-sources/observations.zip" download className="barre-section-csv">{L('Toutes les observations nationales (ZIP : CSV)','All national observations (ZIP: CSV)')}</a></>:<CsvButton onClick={exportCountriesCSV} label={L('Séries internationales par pays (CSV)','International series by country (CSV)')}/>}
      </BarreSection>}
      {!routes && <>
      {/* Le palmares de la couche courante.

          Une carte repond « ou », un classement repond « qui » — et la question
          posee en haut de page commence par « qui ». Les cinq premiers et les
          trois derniers, cliquables : la reponse devient un chemin vers le pays
          plutot qu’une image a contempler. Il se recompose a chaque changement
          de couche, ce qui donne au bouton une consequence visible. */}
      {!nationalLayer&&<ClassementCouche
        lang={lang}
        indicateur={indicateur}
        metricLabel={tr(couche.question,lang)}
        pairInfo={pairByKey(indicateur.key)}
        region={cadre}
        onChoisir={browseCountry}
        selection={paysOuvert}
      />}

      {/* L’ensemble, sous le detail. La carte repond pays par pays ; ce releve
          repond pour le cadrage choisi — le continent, ou la sous-region qu’on
          vient de selectionner. */}
      <section className="bg-white border border-slate-200 overflow-hidden">
        <div className="flex flex-wrap items-baseline justify-between gap-3 px-6 md:px-8 pt-6 pb-4">
          <div>
            <span className="surtitre">
              {activeSubRegion === 'all'
                ? L("Vue d’ensemble du continent", 'Continental overview')
                : L("Vue d’ensemble de la sous-région", 'Sub-regional overview')}
            </span>
            <h2 className="font-serif font-bold text-xl md:text-2xl text-slate-900 leading-snug">{L("Indicateurs démographiques et économiques","Demographic and economic indicators")} · {display.name}</h2>
          </div>
          <span className="text-[11px] tabular-nums" style={{ color: 'var(--label)' }}>
            {display.countryCount}{' '}
            {L('pays','countries')} · 2024
          </span>
        </div>

        <dl className="atlas-summary grid md:grid-cols-4 border-t border-slate-100">
          {[
            {v:formatNumber(display.stock,lang),l:L('Migrants internationaux résidents','Resident international migrants')},
            {v:pourCent(display.female,lang),l:L('Femmes parmi ces résidents','Women among these migrants')+' · '+formatNumber(display.female_count,lang)},
            {v:pourCent(display.remittances,lang),l:L('Transferts reçus, médiane en % du PIB','Remittances received, median % of GDP')},
            {v:display.remittances_usd==null?'—':formatNumber(display.remittances_usd/1e9,lang)+' '+L('Md USD','bn USD'),l:L('Transferts reçus, somme observée','Remittances received, observed sum')+' · '+display.remittanceUSDCoverage+'/'+display.countryCount+' '+L('pays','countries')},
          ].map((k, i) => (
            <div key={i} className="tuile-agregat">
              <dt>{k.l}</dt>
              <dd className="font-serif font-bold tabular-nums">{k.v}</dd>
            </div>
          ))}
        </dl>

        {display.distribution && (
          <div className="px-6 md:px-8 py-4 border-t border-slate-100">
            <p className="mb-2">{L('Répartition géographique des migrants originaires des 54 pays', 'Geographical distribution of migrants from the 54 countries')}</p>
            <div className="flex flex-wrap justify-between gap-2 text-[11px] font-bold mb-2">
              <span style={{ color: 'var(--accent-deep)' }}>
                {tr(display.distribution[0].label, lang)} ({pourCent(display.distribution[0].value,lang)})
              </span>
              <span style={{ color: 'var(--label)' }}>
                {tr(display.distribution[1].label, lang)} ({pourCent(display.distribution[1].value,lang)})
              </span>
            </div>
            <div className="h-2.5 w-full flex overflow-hidden" style={{ backgroundColor: 'var(--rule)', borderRadius: 999 }}>
              <div style={{ width: display.distribution[0].value+'%', backgroundColor: 'var(--accent)' }} />
              <div style={{ width: display.distribution[1].value+'%', backgroundColor: 'var(--rule-strong)' }} />
            </div>
          </div>
        )}

        <div className="px-6 md:px-8 py-4 border-t border-slate-100" style={{ backgroundColor: 'var(--paper-sunk)' }}>
          <Prose className="text-[12px] leading-relaxed" style={{ color: 'var(--ink-soft)' }} lang={lang}>
            {text.comparative_view_desc}{' '}
            {L(`La médiane retient les valeurs observées en 2024 (${display.remittanceCoverage} pays sur ${display.countryCount}). Le montant additionne uniquement les ${display.remittanceUSDCoverage} pays renseignés ; il ne constitue pas un total exhaustif.`,
              `The median uses the 2024 observations (${display.remittanceCoverage} of ${display.countryCount} countries). The amount sums only the ${display.remittanceUSDCoverage} reporting countries; it is not an exhaustive total.`)}
          </Prose>
          <Sources lang={lang} items={[
            {label:'UN DESA · International Migrant Stock 2024',url:SOURCE_MONDE.url},
            {label:L('Banque mondiale · Transferts personnels reçus','World Bank · Personal remittances received'),url:'https://data.worldbank.org/indicator/BX.TRF.PWKR.DT.GD.ZS'},USD_SOURCE
          ]}/>
        </div>
      </section>
      <EditorialDepth title={L('Indicateurs et sources des fiches pays','Country profile indicators and sources')}><Reperes hideTitle
        lang={lang}
        chapo={{ fr: "Comment lire cette section", en: 'How to read this section' }}
        titre={{ fr: "Indicateurs et sources des fiches pays",
                 en: 'Country profile indicators and sources' }}
        chapeau={{
          fr: "Choisissez un pays pour ses données ou une région pour les agrégats harmonisés. Les observations nationales gardent leur champ.",
          en: "Choose a country to see its figures or a region to see how harmonised series are combined. National observations retain their own scope.",
        }}
        notions={[
          {mot:{fr:"Stock de migrants internationaux",en:"International migrant stock"},sens:{fr:"Nombre de résidents à une date donnée. Une variation du stock ne mesure pas les entrées de l’année.",en:"Residents at a given date. A change in stock does not measure annual arrivals."}},
          {mot:{fr:"Part intra-africaine",en:"Intra-African share"},sens:{fr:"Le calcul porte sur les migrants originaires des 54 pays. La proportion continentale ne permet pas de déduire celle d’un pays.",en:"The calculation covers migrants from the 54 countries. The continental share cannot be used to infer a national share."}},
          {mot:{fr:"Ouverture des visas",en:"Visa openness"},sens:{fr:"Le score national AVOI est multiplié par 100. Il décrit les conditions de visa pour les autres nationalités africaines.",en:"National AVOI scores are multiplied by 100. They describe visa requirements for other African nationalities."}},

        ]}
        colonnes={[
          { fr: "Famille d’indicateurs", en: 'Family of indicators' },
          { fr: 'Source statistique', en: 'Statistical source' },
          { fr: 'Précisions méthodologiques', en: 'Methodological notes' },
        ]}
        lignes={[
          { source: { fr: 'Démographie', en: 'Demography' },
            mesure: { fr: 'Instituts et administrations nationales ; UN DESA, révision 2024 (série harmonisée).', en: 'National statistical offices and administrations; UN DESA, 2024 revision (harmonised series).' },
            angle: { fr: "Naissance, nationalité et résidence selon la source ; les stocks de deux années ne s’additionnent pas pour calculer un flux.", en: 'Birthplace, citizenship and residence depend on the source; stocks from two years cannot be added to calculate a flow.' } },
          { source: { fr: 'Mobilité contrainte', en: 'Forced mobility' },
            mesure: { fr: 'IDMC et HCR.', en: 'IDMC and UNHCR.' },
            angle: { fr: "Périmètres distincts. Effectifs et ratios pour 100 000 habitants ; populations à mi-année UN DESA 2024 et Banque mondiale 2025.", en: 'Distinct monitoring scopes. Counts and rates per 100,000 residents; mid-year populations from UN DESA 2024 and World Bank 2025.' } },
          { source: { fr: 'Économie', en: 'Economy' },
            mesure: { fr: 'Banque mondiale.', en: 'World Bank.' },
            angle: {fr:"Transferts personnels et rémunération des salariés : montant en USD courants et part du PIB.",en:"Personal transfers and compensation of employees: current USD amount and GDP share."} },
          { source: { fr: 'Droit', en: 'Law' },
            mesure: { fr: "Listes officielles de statut de l’Union africaine.", en: 'Official African Union status lists.' },
            angle: { fr: "La matrice comptabilise les dépôts, distincts des signatures.", en: 'The matrix counts deposits separately from signatures.' } },
        ]}
        pied={{
          fr: "Les fiches pays indiquent les années disponibles. Les comparaisons entre cartes doivent retenir les pays renseignés dans les deux séries et tenir compte des unités et populations de référence.",
          en: "Country profiles show observation years. Map comparisons should retain countries reported in both series and account for units and reference populations.",
        }}
      /></EditorialDepth>
      </>}

    </div>
  );
};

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
const seriesContinentales = (() => {
  const tous = Object.values(countryData).flat();
  return {
    stock:        tous.map(c => c.stock),
    part:         tous.map(c => c.evolution),
    female:       tous.map(c => c.female),

    remittances: year => tous.map(c=>remittanceAt(c,year)).filter(Number.isFinite),
    labour:       tous.map(c => c.labour_participation),
  };
})();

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

const EVIDENCE_TIERS = {
  "🟢": { rank: 4, color: 'var(--tier-4)', Icon: CheckCircle2, label:{fr:'Étayé',en:'Supported'} },
  "🟡": { rank: 3, color: 'var(--tier-3)', Icon: HelpCircle, label:{fr:'À nuancer',en:'Needs qualifying'} },
  "🟠": { rank: 2, color: 'var(--tier-2)', Icon: AlertTriangle, label:{fr:'Insuffisamment étayé / à préciser',en:'Insufficient support / needs clarification'} },
  "🔴": { rank: 1, color: 'var(--tier-1)', Icon: XCircle, label:{fr:'Non étayé / contredit',en:'Not substantiated / contradicted'} },
};
const tierOf = (level) => EVIDENCE_TIERS[level] || { rank: 0, color: 'var(--ink-mute)', Icon: MinusCircle };

// Verdict icon: categorical, not a numerical score of evidence quality.
const VerdictMark = ({ level, className = "" }) => {
  const { Icon, color } = tierOf(level);
  return <Icon className={`w-3.5 h-3.5 shrink-0 ${className}`} style={{color}} aria-hidden="true" />;
};

const evidenceCategoryIcons = {
  "G\u00e9ographie & Flux": Globe,
  "D\u00e9mographie": Users,
  "R\u00e9fugi\u00e9s & S\u00e9curit\u00e9": ShieldAlert,
  "Politiques & Gouvernance": Scale,
  "\u00c9conomie & Diasporas": Briefcase,
  "Climat & Environnement": Leaf,
  "Concepts & Aspirations": Brain,
  "M\u00e9thodologie & Donn\u00e9es": Database,
};

// Pastille de filtre : filet fin sur papier, encre pleine lorsqu’elle est retenue.


// Dossier d’une affirmation : citation, verdict, donnees, puis l’appareil critique.
const ClaimHeading = ({fiche,lang,printComplete=false,plate=false}) => {
  const t=tierOf(fiche.confidence_level);
  const VerdictIcon=t.Icon;
  const CatIcon=evidenceCategoryIcons[fiche.category.fr]||Globe;
  const L=faireL(lang);
  return <header className="claim-heading px-6 md:px-8 pt-6 pb-5">
        <div className="claim-metadata">
          <span className="claim-category">{!plate&&<CatIcon size={15} aria-hidden="true"/>}{tr(fiche.category,lang)}</span>
          <span className="claim-verdict" style={{'--verdict-tone':t.color}}>
            <VerdictIcon size={16} aria-hidden="true"/> {tr(fiche.verdict,lang)}
          </span>
        </div>
        <blockquote className="citation-examinee font-serif font-bold text-xl md:text-2xl leading-snug text-slate-900">{tr(fiche.narrative,lang)}</blockquote>
        {!plate&&<p className="text-xs text-slate-500 mt-2">{L('Robustesse de la preuve : non évaluée séparément.','Evidence strength: not assessed separately.')}</p>}
        {!plate&&!printComplete&&<PermanentLink key={fiche.id+lang} lang={lang} path={claimPath(lang,fiche.id)} label={L('Lien de cette affirmation','Link to this claim')}/>}
  </header>;
};

const ClaimResult = ({fiche,lang,plate=false}) => {
  const L=faireL(lang);
  return <section className={'claim-result'+(plate?' claim-result--plate':' px-6 md:px-8 py-5')} aria-label={L('Ce que montrent les données','What the data show')}>
    <p className="surtitre">{L('Ce que montrent les données','What the data show')}</p>
    <Prose className="text-[15px] leading-relaxed text-slate-800" lang={lang}>{tr(fiche.reality,lang)}</Prose>
    {String(fiche.id)==='001'&&<figure className="claim-share claim-share--split"><figcaption><span>{L('Destinations des migrants originaires des 54 pays · 2024','Destinations of migrants from the 54 countries · 2024')}</span></figcaption><div className="claim-share-labels"><div><strong>{formatNumber(INTRA_AFRICAIN_UA.part,lang)} %</strong><span>{L('Dans un autre des 54 pays','In another of the 54 countries')}</span></div><div><strong>{formatNumber(INTRA_AFRICAIN_UA.partHorsContinent,lang)} %</strong><span>{L('Hors des 54 pays','Outside the 54 countries')}</span></div></div><div aria-hidden="true" className="analytic-share" style={{'--share':INTRA_AFRICAIN_UA.part+'%'}}/></figure>}
    {String(fiche.id)==='002'&&<figure className="claim-populations"><figcaption>{L('Deux populations qui se recoupent · 2024','Two overlapping populations · 2024')}</figcaption><div><strong>{formatNumber((INTRA_AFRICAIN_UA.residentsPerimetreBilateral/1e6).toFixed(1),lang)} M</strong><span>{L('Résidents dans les 54 pays','Residents in the 54 countries')}</span></div><div><strong>{formatNumber((INTRA_AFRICAIN_UA.partants/1e6).toFixed(1),lang)} M</strong><span>{L('Originaires des 54 pays','Originating from the 54 countries')}</span></div><small>{L('Stocks de migrants internationaux · ne pas additionner','International migrant stocks · do not add')}</small></figure>}
    
  </section>;
};
// Reuse document URLs already cited elsewhere in the Hub, but only when
// the title/year (and chapter or protocol where applicable) match exactly.
const knownClaimSource=label=>label.includes('International Migrant Stock 2024')?IMS_SOURCE.url:
  label.includes('Global Report on Internal Displacement 2026, country data, end of 2025')?PAIRED_LAYERS.deplace.source[0].url:
  /\(2026\)\. Africa Visa Openness Report, annexe?x? 2\./i.test(label)?visaSource:
  label.includes('Climate Change 2022: Impacts, Adaptation and Vulnerability, ch. 9, Africa')?'https://www.ipcc.ch/report/ar6/wg2/chapter/chapter-9/':
  /(?:CEDEAO|ECOWAS) \(1979\)\. (?:Protocole|Protocol) A\/P\.1\/5\/79\./.test(label)?'https://ecowas.int/wp-content/uploads/2024/08/PROTOCOL-RELATING-TO-FREE-MOVEMENT-OF-PERSONS.pdf':null;
const ClaimSources = ({fiche,lang})=><Sources lang={lang} items={[...(fiche.source_links||[]),...tr(fiche.sources,lang).map(label=>{
  const url=!label.includes('https://')&&knownClaimSource(label);
  return url?label+' · '+url:label;
})]} qualifyUnlinked/>;

const EvidenceDossier = ({ fiche, lang, onBack, showBack, printComplete=false, withoutHeading=false, withoutResult=false }) => {
  const L = faireL(lang);
  return (
    <article className="evidence-dossier bg-white border border-slate-200 break-inside-avoid">
      {showBack && onBack && (
        <button onClick={onBack} className="lg:hidden flex items-center gap-1.5 px-6 pt-5 text-[10px] font-bold uppercase tracking-widest text-slate-500">
          <ChevronRight className="w-3 h-3 rotate-180" /> {L("Retour au registre", "Back to register")}
        </button>
      )}
      {!withoutHeading&&<ClaimHeading fiche={fiche} lang={lang} printComplete={printComplete}/>}
      {!withoutResult&&<ClaimResult fiche={fiche} lang={lang}/>}
      <div className="claim-evidence-body">
        {!withoutResult&&<ClaimSources fiche={fiche} lang={lang}/>}
        <section className="claim-limits" aria-label={L('Limites de la preuve','Limits of the evidence')}>
          <p className="surtitre flex items-center gap-1.5"><ShieldAlert size={15} aria-hidden="true"/>{L('Limites de la preuve','Limits of the evidence')}</p>
          <Prose lang={lang}>{tr(fiche.limits,lang)}</Prose>
        </section>
        <section className="claim-notes">
          <div className="depth-content">
            <section><p className="surtitre">{L('Indicateurs mobilisés','Indicators used')}</p>
              <ul className="claim-bullets">{tr(fiche.indicators,lang).map((ind,i)=><li key={i}>{ind}</li>)}</ul>
            </section>
            {!!tr(fiche.why_persists,lang)?.length&&<section><p className="surtitre">{L('Pistes d’interprétation du Hub','The Hub’s possible explanations')}</p>
              <p className="claim-interpretation" data-editorial-hypothesis>{tr(fiche.why_persists,lang).join(' ')}</p>
              <p className="note-source">{L('Ces pistes constituent des hypothèses de lecture. Elles ne mesurent ni la fréquence des affirmations dans le débat public ni les mécanismes de leur diffusion.','These are interpretative hypotheses. They measure neither the frequency of claims in public debate nor the mechanisms through which they circulate.')}</p>
            </section>}
          </div>
        </section>
        {!printComplete&&<p className="note-source print:hidden"><a href={lang==='fr'?'/fr/donnees/sources#national-sources':'/en/data/sources#national-sources'}>{L('Vérifier dans les dossiers nationaux','Check against national dossiers')}</a> · <a href={lang==='fr'?'/fr/donnees#national-comparison':'/en/data#national-comparison'}>{L('Comparer les mesures','Compare measures')}</a></p>}
      </div>
    </article>
  );
};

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
function EvidenceCarousel({items,selected,choose,lang}) {
  const L=faireL(lang);
  const index=items.findIndex(f=>f.id===selected.id);
  const previous=items[index-1],next=items[index+1];
  const touch=useRef(null),stage=useRef(null);
  const direction=useRef('forward');
  const move=(i,fromSlide=false)=>{
    if(!items[i]||i===index)return;direction.current=i<index?'back':'forward';choose(items[i].id);
    if(fromSlide)requestAnimationFrame(()=>stage.current?.querySelector('.claim-carousel-current')?.focus({preventScroll:true}));
    else if(i===0||i===items.length-1)requestAnimationFrame(()=>{if(document.activeElement?.matches('.claim-neighbor:disabled')||document.activeElement===document.body)stage.current?.focus({preventScroll:true});});
  };
  const edge=(fiche,direction)=>{
    const isNext=direction===1;
    const label=isNext?L('Affirmation suivante','Next claim'):L('Affirmation précédente','Previous claim');
    const Arrow=isNext?ChevronRight:ChevronLeft;
    return <button type="button" className="claim-neighbor" data-side={isNext?'next':'previous'}
      disabled={!fiche} aria-label={label} onClick={()=>move(index+direction)}>
      <span className="claim-neighbor-direction"><Arrow size={21} aria-hidden="true"/><span>{isNext?L('Suivante','Next'):L('Précédente','Previous')}</span></span>
      {fiche&&<span className="claim-neighbor-title">{tr(fiche.narrative,lang)}</span>}
    </button>;
  };
  return <section className="claim-carousel print:hidden" id="evidence-deck" ref={stage} role="region" aria-roledescription={L('carrousel','carousel')}
    aria-label={L('Parcourir les affirmations','Browse claims')} tabIndex={-1}
    onKeyDown={e=>{
      if(!e.target.closest('.claim-neighbor')&&e.target!==e.currentTarget&&!e.target.matches('.claim-carousel-current'))return;
      const dest={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:items.length-1}[e.key];
      if(dest==null)return;e.preventDefault();move(dest,e.target.matches('.claim-carousel-current'));
    }}>
    <div className="claim-carousel-top claim-carousel-nav" data-single={items.length===1}>
      {items.length>1&&edge(previous,-1)}
      <span role="status" className="claim-position" aria-live="polite" aria-atomic="true">{L('Dossier','Claim')} <strong>{String(index+1).padStart(2,'0')}</strong> / {items.length}<span className="sr-only">. {tr(selected.narrative,lang)}</span></span>
      {items.length>1&&edge(next,1)}
    </div>
    <div className="claim-carousel-track" data-single={items.length===1}>
      <div className="claim-carousel-current" key={selected.id} data-direction={direction.current} data-result={selected.id} role="group" tabIndex={-1}
        aria-roledescription={L('diapositive','slide')} aria-label={L('Affirmation','Claim')+' '+(index+1)+' / '+items.length}
        onTouchStart={e=>{const p=e.changedTouches[0];touch.current=e.target.closest('a,button')?null:[p.clientX,p.clientY];}}
        onTouchCancel={()=>{touch.current=null;}}
        onTouchEnd={e=>{if(!touch.current)return;const p=e.changedTouches[0],dx=p.clientX-touch.current[0],dy=p.clientY-touch.current[1];touch.current=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)move(index+(dx<0?1:-1));}}>
        <ClaimHeading fiche={selected} lang={lang} plate/>
        <ClaimResult fiche={selected} lang={lang} plate/>
        <div className="claim-plate-sources"><ClaimSources fiche={selected} lang={lang}/><p className="claim-strength">{L('Robustesse de la preuve : non évaluée séparément.','Evidence strength: not assessed separately.')}</p><PermanentLink key={selected.id+lang} lang={lang} path={claimPath(lang,selected.id)} label={L('Lien de cette affirmation','Link to this claim')}/></div>
      </div>
    </div>
  </section>;
}

const TabEvidenceCheck = ({ text, lang, corpus:evidenceCheckData, exportEvidenceCSV,go, entry, selectedId, setSelectedId }) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTier, setActiveTier] = useState('All');
  const [sortMode, setSortMode] = useState('sequence');   // legacy sort key 'robustness' groups editorial verdicts

  // Les 70 dossiers de la version imprimee ne sont montes que le temps de
  // l’impression : les garder en permanence coutait ~5 900 noeuds pour un
  // onglet qui n’en affiche qu’un. flushSync garantit que le DOM est a jour
  // avant que le navigateur ne capture la page.
  const [isPrinting, setIsPrinting] = useState(false);
  useEffect(() => {
    const before = () => flushSync(() => setIsPrinting(true));
    const after = () => setIsPrinting(false);
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, []);

  const categories = useMemo(() => [...new Set(evidenceCheckData.map(i => i.category.fr))], []);
  const categoryLabel = (key) => {
    const found = evidenceCheckData.find(i => i.category.fr === key);
    return found ? tr(found.category, lang) : key;
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return evidenceCheckData
      .filter(f => activeCategory === 'All' || f.category.fr === activeCategory)
      .filter(f => activeTier === 'All' || f.confidence_level === activeTier)
      .filter(f => !q
        || sansAccents(tr(f.narrative, lang)).includes(sansAccents(q))
        || sansAccents(tr(f.reality, lang)).includes(sansAccents(q))
        || sansAccents(tr(f.category, lang)).includes(sansAccents(q)))
      .sort((a, b) => {
        if(sortMode==='sequence')return a.id.localeCompare(b.id);
        if (sortMode === 'theme') {
          const c = tr(a.category, lang).localeCompare(tr(b.category, lang));
          if (c !== 0) return c;
        }
        return tierOf(a.confidence_level).rank - tierOf(b.confidence_level).rank;
      });
  }, [query, activeCategory, activeTier, lang, sortMode]);

  // Le dossier n’est jamais vide : la premiere fiche du rail filtre est
  // ouverte d’office, a toutes les largeurs. Le visiteur arrive donc sur une
  // lecture, et non sur une invitation a choisir.
  useEffect(() => {
    if (!results.some(r => r.id === selectedId)) setSelectedId(results[0]?.id ?? null);
  }, [results, selectedId]);

  const selected = results.find(r => r.id === selectedId) || null;
  const tierFilters = ["🟢", "🟡", "🟠", "🔴"];
  const L = faireL(lang);
  const tierName = level => tr(EVIDENCE_TIERS[level]?.label,lang)||level;

  const selectedIndex=results.findIndex(r=>r.id===selectedId);
  const following=results[selectedIndex+1];
  const continueReading=()=>{
    if(!following)return;
    setSelectedId(following.id);
    requestAnimationFrame(()=>{
      const el=document.getElementById('evidence-deck');
      el?.focus({preventScroll:true});
      el?.scrollIntoView({block:'start',behavior:prefersReducedMotion()?'instant':'smooth'});
    });
  };
  return (
    <div className="verification-flow space-y-8 animate-in fade-in duration-500">
      <PageHeader
        badge={text.headers.evidence.badge}
        plate={"Pl. III"}
        lang={lang}
        title={text.headers.evidence.title}
        highlight={text.headers.evidence.highlight}
        desc={text.headers.evidence.desc}
        icon={Search}
      />
      <DataSwitch mode="evidence" lang={lang} go={go}/>
      <div className="claim-workspace">

        <div className="claim-tools print:hidden">
        <div className="claim-search-row">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute start-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="claim-query" type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={L('Rechercher parmi les affirmations v\u00e9rifi\u00e9es', 'Search the fact-checked claims')}
              placeholder={L("Rechercher…", "Search…")}
              className="w-full ps-9 pe-3 py-2.5 text-sm bg-transparent border border-slate-200 focus:outline-none"
            />
          </div>
          <span className="claim-filter-count" role="status" aria-label={L('Affirmations correspondantes','Matching claims')}>{results.length}/{evidenceCheckData.length}</span>
          {(query || activeCategory !== 'All' || activeTier !== 'All' || sortMode !== 'sequence') && (
            <button className="filter-clear claim-reset" type="button" onClick={() => {
              setQuery(''); setActiveCategory('All'); setActiveTier('All'); setSortMode('sequence');
            }}><X size={15} aria-hidden="true" /><span>{L('Réinitialiser','Reset')}</span></button>
          )}
        </div>
        <details className="claim-filter-disclosure">
          <summary aria-label={L('Filtres et classement','Filters and sorting')}><span className="claim-filter-full">{L('Filtres et classement','Filters and sorting')}</span><span className="claim-filter-short" aria-hidden="true">{L('Filtres','Filters')}</span><ChevronDown size={17} aria-hidden="true"/></summary>
        <div className="claim-selects">
          <label><span>{L('Verdict éditorial','Editorial verdict')}</span>
            <select aria-label={L('Verdict éditorial','Editorial verdict')} value={activeTier} onChange={e=>setActiveTier(e.target.value)}>
              <option value="All">{L('Tous les verdicts','All verdicts')}</option>
              {tierFilters.map(lv=><option key={lv} value={lv}>{tierName(lv)}</option>)}
            </select>
          </label>
          <label><span>{L('Thème','Theme')}</span>
            <select aria-label={L('Thème','Theme')} value={activeCategory} onChange={e=>setActiveCategory(e.target.value)}>
              <option value="All">{L('Tous les thèmes','All themes')}</option>
              {categories.map(c=><option key={c} value={c}>{categoryLabel(c)}</option>)}
            </select>
          </label>
          <label><span>{L('Classer par','Sort by')}</span>
            <select aria-label={L('Classer par','Sort by')} value={sortMode} onChange={e=>setSortMode(e.target.value)}>
              <option value="sequence">{L('Ordre de lecture','Reading order')}</option>
              <option value="theme">{L('Thème','Theme')}</option>
              <option value="robustness">{L('Verdict éditorial','Editorial verdict')}</option>
            </select>
          </label>
        </div>
        </details>
        </div>
        {selected&&<EvidenceCarousel items={results} selected={selected} choose={setSelectedId} lang={lang}/>}
        <p className="claim-scope">{L('Sélection éditoriale, non mesure de la fréquence des affirmations. Les verdicts portent sur les données examinées.','Editorial selection, not a measure of how widely claims are held. Verdicts refer to the evidence examined.')}</p>
      </div>

      {results.length === 0 ? (
        <div className="bg-white border border-slate-200 p-10 text-center">
          <Search className="w-6 h-6 mx-auto mb-3 text-slate-300" />
          <Prose className="text-sm text-slate-500" lang={lang}>{L("Aucune affirmation ne correspond \u00e0 cette recherche.", "No claim matches this search.")}</Prose>
        </div>
      ) : (
        <div className="print:hidden evidence-dossier-wrap" id="evidence-dossier" tabIndex={-1}>
          {selected&&<div key={selected.id} className="fiche-entree">
            <EvidenceDossier fiche={selected} lang={lang} onBack={null} showBack={false} withoutHeading withoutResult/>
          </div>}
          {selected&&following&&<button type="button" className="claim-continue" onClick={continueReading}>
            <span>{L('Dossier suivant','Next claim')}<strong>{tr(following.narrative,lang)}</strong></span><ArrowRight size={20} aria-hidden="true"/>
          </button>}
        </div>
      )}

      <BarreSection lang={lang} report={{id:'evidence',items:selected?[selected]:[]}}>
        {results.length>1 && <ReportButton secondary lang={lang} report={{id:'evidence',items:results}}/>}
        {results.length>0 && <CsvButton onClick={()=>exportEvidenceCSV(results)} label={tr({fr:'Résultats · CSV',en:'Results · CSV'},lang)}/>}
      </BarreSection>

      <Reperes
        lang={lang}
        titre={{ fr: "Critères d’appréciation des affirmations",
                 en: 'Claim assessment criteria' }}
        chapeau={{
          fr: "Chaque fiche confronte une affirmation aux données examinées. Le verdict indique ce que ces données permettent d’en dire. La robustesse des preuves n’est pas cotée séparément. Les pistes d’interprétation demeurent des hypothèses.",
          en: 'Each entry tests a claim against the evidence examined. The verdict describes what the evidence supports. Evidence strength is not rated separately. Suggested explanations remain hypotheses.'
        }}
        notions={[
          { mot: EVIDENCE_TIERS['🟢'].label,
            sens: { fr: "Les éléments examinés étayent l’affirmation telle qu’elle est formulée.", en: 'The evidence examined supports the claim as formulated.' } },
          { mot: EVIDENCE_TIERS['🟡'].label,
            sens: { fr: "Le fond tient, mais la formulation généralise, exagère ou omet une condition.", en: 'The substance holds, but the formulation generalises, overstates or drops a condition.' } },
          { mot: EVIDENCE_TIERS['🟠'].label,
            sens: { fr: "Les données disponibles sont insuffisantes, ou la formulation doit être précisée pour pouvoir trancher.", en: 'The available evidence is insufficient, or the claim needs clarification before it can be assessed.' } },
          { mot: EVIDENCE_TIERS['🔴'].label,
            sens: { fr: "Les résultats examinés ne soutiennent pas l’affirmation telle qu’elle est formulée. Selon la fiche, ils peuvent la contredire ou ne pas permettre de l’établir.", en: 'The results examined do not substantiate the claim as formulated. Depending on the entry, they may contradict it or fail to establish it.' } },
        ]}
>
        <p className="orientation-lead">{L('Le rapport Afrobarometer et la carte du Hub sur la libre circulation reprennent la même enquête dans 38 pays. Leur concordance vérifie la transcription,','The Afrobarometer report and the Hub’s free movement map draw on the same survey in 38 countries. Their agreement verifies transcription,')} <mark className="editorial-emphasis">{L('sans constituer une confirmation indépendante.','not independent corroboration.')}</mark></p>
        <Sources lang={lang} items={readingFor('evidence',lang).refs}/>
      </Reperes>


      {/* Version imprimee : le registre filtre se deplie en dossiers successifs,
          pour que l’export PDF reste exhaustif. */}
      <div className="hidden print:block space-y-6">
        {isPrinting && results.map(f => (
          <EvidenceDossier key={f.id} fiche={f} lang={lang} onBack={null} showBack={false} printComplete/>
        ))}
      </div>
    </div>
  );
};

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

const LibraryCard = ({ item, lang, essential = false }) => {
  const CardTag = item.url ? 'a' : 'div';
  const cardProps = item.url ? { href: item.url, target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <CardTag id={resourceAnchor('library',item.title)} data-reference="" data-result={item.title}
      {...cardProps}
      className={essential
        ? `p-5 rounded-lg border border-amber-200 bg-amber-50 flex flex-col gap-2 transition-colors duration-200 ${item.url ? 'hover:border-amber-500 group cursor-pointer' : ''}`
        : `p-4 rounded-lg border border-slate-200 bg-slate-50 flex flex-col gap-1.5 transition-colors ${item.url ? 'hover:border-amber-300 hover:bg-amber-50/50 group cursor-pointer' : ''}`}
    >
      {/* La nature et l’année passent en pied de fiche. La grille égalise la
          hauteur d’une rangée ; le vide tombait donc sous la description des
          fiches courtes — jusqu’à 95 px pendants. Poussées en bas, elles
          alignent leur ligne d’une fiche à l’autre et le vide se range entre
          le texte et elles, ce qui se lit comme une intention. L’ordre du
          document ne bouge pas : on lit toujours la nature avant le titre. */}
      <div className="fiche-nature flex items-center justify-between gap-2">
        <span className="text-[9px] font-bold text-amber-700 bg-amber-100 border border-amber-200 px-1.5 py-0.5 rounded-sm uppercase tracking-widest">{tr(item.type, lang)}</span>
        {essential ? <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" /> : <span className="text-[9px] font-bold text-slate-400">{item.year}</span>}
      </div>
      <div className="flex items-start justify-between gap-2">
        <span className={`font-bold text-slate-800 leading-snug group-hover:text-amber-900 ${essential ? 'text-sm' : 'text-xs'}`}>{item.title}</span>
        {item.url && !essential && <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-600 shrink-0 mt-0.5" />}
      </div>
      <Prose className={`text-slate-500 leading-relaxed text-xs ${essential ? 'flex-1' : ''}`} lang={lang}>{tr(item.desc, lang)}</Prose>
      {essential && (
        <span className="text-[10px] font-bold text-amber-700 flex items-center gap-1 mt-1">
          {item.url ? <>{tr({ fr: 'Consulter', en: 'View source' }, lang)} <ExternalLink className="w-3 h-3" /></> : (tr({ fr: `Année ${item.year}`, en: `Year ${item.year}` }, lang))}
        </span>
      )}
      {!item.url && <small className="text-xs">{tr(item.accessNote||{fr:'Lien public non identifié',en:'No public link identified'},lang)}</small>}
    </CardTag>
  );
};

const TabLibrary = ({ text, lang, corpus:libraryData, exportLibraryCSV, children, entry=null }) => {
  const [view,updateView]=useDocumentView('library',libraryData.length,Boolean(entry));
  const {query:searchTerm,collection:activeFilter,type:filtreType,period:filtrePeriode,scope:activeScope}=view;
  const seulementEssentielles=activeScope==='essential';
  const FAMILLES_TYPE=LIBRARY_TYPE_GROUPS;
  const PERIODES = {
    recent: { fr: 'Depuis 2020', en: 'Since 2020', test: (a) => a >= 2020 },
    dix:    { fr: '2010–2019', en: '2010–2019', test: (a) => a >= 2010 && a < 2020 },
    avant:  { fr: 'Avant 2010', en: 'Before 2010', test: (a) => a < 2010 },
  };

  const totalDocs = libraryData.reduce((sum, s) => sum + s.items.length, 0);
  const essentials = libraryData.flatMap(s => s.items.filter(i => i.essential));
  // Le panneau de lecture annoncait « douze essentielles » ; elles sont
  // quatorze. Le compte se prend sur la liste, comme le total juste au-dessus.
  const nbEssentiels = essentials.length;

  const query = searchTerm.trim().toLowerCase();
  const matchesSearch=(item,section)=>!query||libraryMatches(item,section,query);

  const passeType = (it) => {
    if (filtreType === 'tous') return true;
    return (FAMILLES_TYPE[filtreType]?.types || []).includes(it.type?.fr);
  };
  const passePeriode = (it) => {
    if (filtrePeriode === 'toutes') return true;
    const a = Number(it.year);
    return !Number.isNaN(a) && PERIODES[filtrePeriode].test(a);
  };
  const retenu = (it,section) => matchesSearch(it,section) && passeType(it) && passePeriode(it)
    && (!seulementEssentielles || it.essential);

  const filteredSections = libraryData
    .map((section, idx) => ({ ...section, idx, items: section.items.filter(it=>retenu(it,section.section)) }))
    .filter(section => (activeFilter === 'all' || activeFilter === String(section.idx)) && section.items.length > 0);
  const nbResultats = filteredSections.reduce((n, s) => n + s.items.length, 0);

  const noResults = filteredSections.length === 0;

  const L = faireL(lang);
  const hasFilters = !!query || activeFilter!=='all' || filtreType!=='tous' || filtrePeriode!=='toutes';
  const clearFilters=()=>updateView({query:'',collection:'all',type:'tous',period:'toutes',scope:'all'});
  const scope=essential=>updateView({query:'',collection:'all',type:'tous',period:'toutes',scope:essential?'essential':'all'});
  return (
    <section className="library-editorial animate-in fade-in duration-500">
      {children}
      <header className="library-heading project-intro-heading">
        <h1 className="amh-title-with-seal"><SectionSeal icon={BookOpen}/><span>{text.headers.library.title} {text.headers.library.highlight}</span></h1>
        <p className="project-lead">{poserLesChiffres(text.headers.library.desc)}</p>
        <p className="library-access-note">{L(`${libraryData.flatMap(s=>s.items).filter(i=>i.url).length}/${totalDocs} références avec lien ; certains textes nécessitent un abonnement.`,`${libraryData.flatMap(s=>s.items).filter(i=>i.url).length}/${totalDocs} references have a link; some texts require a subscription.`)} <a href={L('/fr/donnees/sources','/en/data/sources')}>{L('Données et sources par pays','Country data and sources')} →</a></p>
      </header>

      <section className="library-search" aria-label={L('Rechercher dans la bibliothèque','Search the library')}>
        <label htmlFor="library-search-input" className="library-search-label">{L('Rechercher une référence','Find a reference')}</label>
        <div className="library-search-input">
          <Search size={20} aria-hidden="true"/>
          <input
            id="library-search-input"
            type="search"
            placeholder={L("Une source, un auteur, un mot-clé…","A source, author, keyword…")}
            value={searchTerm}
            onChange={e=>updateView({query:e.target.value,...(e.target.value.trim()?{scope:'all'}:{})})}
          />
        </div>
        <div className="resource-index library-scope" role="group" aria-label={L('Étendue de la bibliothèque','Library scope')}>
          <button type="button" aria-pressed={seulementEssentielles} onClick={()=>scope(true)}><span>{L('Pour commencer','Start here')}</span><b>{nbEssentiels}</b></button>
          <button type="button" aria-pressed={!seulementEssentielles&&!hasFilters} onClick={()=>scope(false)}><span>{L('Toutes les références','All references')}</span><b>{totalDocs}</b></button>
        </div>
        <div className="library-result-bar">
          <div className="library-result-count">
            <span aria-live="polite">{nbResultats===totalDocs?L(`${totalDocs} références`,`${totalDocs} references`):L(`${nbResultats} sur ${totalDocs} références`,`${nbResultats} of ${totalDocs} references`)}</span>
            {hasFilters&&<button type="button" className="library-clear print:hidden" onClick={clearFilters}><X size={15} aria-hidden="true"/>{L('Effacer les filtres','Clear filters')}</button>}
            {(hasFilters||!seulementEssentielles)&&<PermanentLink lang={lang} path={location.pathname+location.search} label={L('Lien de la sélection','Link to this selection')}/>}
          </div>
        </div>
        <details className="library-filters-disclosure">
          <summary>{L('Filtres : famille, type, période','Filters: collection, type, period')}</summary>
        <div className="library-filter-fields">
          <label>
            <span>{L('Famille','Collection')}</span>
            <select value={activeFilter} onChange={e=>updateView({collection:e.target.value,scope:'all'})}>
              <option value="all">{L('Toutes les familles','All collections')} ({totalDocs})</option>
              {libraryData.map((section,idx)=><option key={idx} value={String(idx)}>{tr(section.section,lang)} ({section.items.length})</option>)}
            </select>
          </label>
          <label>
            <span>{L('Type','Type')}</span>
            <select value={filtreType} onChange={e=>updateView({type:e.target.value,scope:'all'})}>
              <option value="tous">{L('Tous les types','All types')}</option>
              {Object.entries(FAMILLES_TYPE).map(([cle,f])=><option key={cle} value={cle}>{tr(f,lang)}</option>)}
            </select>
          </label>
          <label>
            <span>{L('Période','Period')}</span>
            <select value={filtrePeriode} onChange={e=>updateView({period:e.target.value,scope:'all'})}>
              <option value="toutes">{L('Toutes les périodes','All periods')}</option>
              {Object.entries(PERIODES).map(([cle,f])=><option key={cle} value={cle}>{tr(f,lang)}</option>)}
            </select>
          </label>
        </div>
        </details>
      </section>

      <div className="library-results">
        {noResults?(
          <div className="etat-vide">
            <Search aria-hidden="true"/>
            <Prose lang={lang}>{L("Aucune source ne correspond à votre recherche.","No source matches your search.")}</Prose>
          </div>
        ):filteredSections.map(section=>(
          <section key={section.idx} className="library-collection" aria-labelledby={'library-collection-'+section.idx}>
            <header className="library-collection-heading">
              <h2 id={'library-collection-'+section.idx}>{tr(section.section,lang)}</h2>
              <span data-hors-ancre>{section.items.length}</span>
            </header>
            <div className="library-reference-list">
              {section.items.map((item,iIdx)=><LibraryCard key={item.title+iIdx} item={item} lang={lang}/>)}
            </div>
          </section>
        ))}
      </div>
      <BarreSection lang={lang} report={{id:'library',items:libraryData}}>
        {nbResultats!==totalDocs&&filteredSections.length>0&&<>
          <CsvButton onClick={()=>exportLibraryCSV(filteredSections,true)} label={L('Références affichées (CSV)','Shown references (CSV)')}/>
          <ReportButton lang={lang} secondary report={{id:'library',items:filteredSections,selection:true}}/>
        </>}
        <CsvButton onClick={()=>exportLibraryCSV(libraryData)} label={L('Bibliothèque intégrale (CSV)','Full library (CSV)')}/>
      </BarreSection>
    </section>
  );
};

// ----------------------------------------------------------------------------
// Données & statistiques : la production statistique africaine, ses volumes réels
// et l’endroit exact où se situe le déficit. Compilation de l’auteur d’après l’UNSD.
// ----------------------------------------------------------------------------

// Frise des cycles de recensement d’un pays (base : compilation de l’auteur d’apres l’UNSD).
const CensusTimeline = ({ iso2, lang, compact = false }) => {
  const rec = iso2 ? censusByCountry[iso2] : null;
  if (!rec) return null;
  const L = faireL(lang);
  const st = census2020Status[rec.status2020] || census2020Status.none;

  return (
    <div className={compact ? 'census-register' : 'bg-white p-7 rounded-lg border border-slate-200 shadow-sm'}>
      {!compact && (
        <>
          <h3 className="font-serif font-bold text-slate-900 mb-1.5 flex items-center text-lg">
            <Calendar className="w-5 h-5 me-2.5 text-slate-400" /> {L("Recensements de la population", "Population censuses")}
          </h3>
          <Prose className="text-sm text-slate-600 mb-5" lang={lang}>{L("Dates des recensements nationaux par cycle décennal. Le recensement reste la source la plus complète sur les migrants présents sur un territoire.",
               "National census dates by decennial round. The census remains the most comprehensive source on migrants present in a territory.")}</Prose>
        </>
      )}
      {/* Sept cases fixes : dans la colonne étroite du rapport pays, chacune
          tombait à 120 px et la date — 10/10/1996 — débordait de vingt-quatre
          pixels sur sa voisine. La grille s’adapte désormais à la place qu’elle a. */}
      <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(84px, 1fr))' }}>
        {censusRoundMeta.map((r) => {
          const c = censusMark(rec[r.key]);
          // Le statut ne teinte que la case du cycle qu’il decrit : 2020, ou 2030
          // pour les Etats qui ont recense apres la cloture du cycle precedent.
          const carries = r.key === (rec.status2020 === 'late' ? 'r2030' : 'r2020');
          const tone = carries ? st.cls
            : c.counted ? 'bg-slate-50 border-slate-200 text-slate-800'
            : c.empty ? 'bg-slate-50 border-slate-200 text-slate-300'
            : 'border-dashed';  // indiquee, non comptabilisee
          return (
            <div key={r.key} className={`rounded-md border px-2 py-2 text-center ${tone}`}
                 style={!carries && !c.counted && !c.empty
                   ? { backgroundColor: 'var(--paper-sunk)', borderColor: 'var(--rule-strong)', color: 'var(--label)' }
                   : undefined}
                 title={!c.counted && !c.empty ? markLegend(c.mark, lang) : undefined}>
              <span className="surtitre opacity-70">{tr(r.label, lang)}</span>
              <span className="block text-[11px] font-bold tabular-nums mt-0.5 leading-tight">
                {c.year ? (
                  <>{c.raw.replace(/\*+/, '')}<sup className="font-normal">{c.mark}</sup></>
                ) : c.mark ? (
                  <>—<sup className="font-normal">{c.mark}</sup></>
                ) : '—'}
              </span>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3">
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-sm border ${st.cls}`}>
          {rec.status2020 === 'late'
            ? tr(st, lang)
            : `${L("Cycle 2020 : ", "2020 round: ")}${tr(st, lang)}`}
        </span>
        {rec.updated2026 && (
          <span className="text-[10px] font-medium" style={{ color: 'var(--label)' }}>
            <span className="font-bold" style={{ color: 'var(--accent-2)' }}>
              {rec.verifiedAt?L('Vérifié en décembre 2026 — ','Verified December 2026 — '):L("Vérifié en août 2026 — ", "Verified August 2026 — ")}
            </span>
            {typeof rec.updated2026 === 'string' ? rec.updated2026 : tr(rec.updated2026, lang)} {rec.source2026&&<a href={rec.source2026} className="underline">{L('Source nationale','National source')}</a>}
          </span>
        )}
      </div>
      {/* La legende ne liste que les marques reellement presentes chez ce pays —
          elle ne portait que sur r1970, l’Erythree et la Namibie n’en voyaient aucune. */}
      {(() => {
        const marks = [...new Set(censusRoundMeta
          .map(r => censusMark(rec[r.key]).mark)
          .filter(Boolean))].sort((a, b) => a.length - b.length);
        if (!marks.length) return null;
        return (
          <ul className="mt-2 space-y-0.5">
            {marks.map(mk => (
              <li key={mk} className="text-[10px] leading-snug" style={{ color: 'var(--label)' }}>
                <sup className="not-italic font-bold">{mk}</sup> {markLegend(mk, lang)}
              </li>
            ))}
          </ul>
        );
      })()}
      <Sources
        lang={lang}
        items={[{label:'UNSD · Population and housing censuses',url:'https://unstats.un.org/unsd/demographic-social/census/censusdates/'},{label:'UN DESA · International Migrant Stock 2024',url:SOURCE_MONDE.url}]}
        note={L("Compilation de l’auteur (Ben Mokhtar, 2024) ; statuts du cycle 2020 vérifiés en août 2026 auprès des instituts nationaux.",
                "Author’s own compilation (Ben Mokhtar, 2024); 2020-round statuses verified in August 2026 against national statistical institutes.")}
      />
    </div>
  );
};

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


const GLOSSARY_START=new Set(['Migration','Migration internationale','Migration interne','Migration de travail','Migrant international','Réfugié','Demandeur d’asile','Personne déplacée interne (PDI)','Apatride','Corridor migratoire','Gouvernance des migrations','Transferts de fonds (Remittances)']);
const TabGlossary = ({ lang, text, corpus:glossaryData, exportGlossaryCSV, children,entry=null }) => {
  const [view,updateView]=useDocumentView('glossary',0,Boolean(entry));
  const {query:searchTerm,scope:glossaryScope}=view;
  const query = searchTerm.trim().toLowerCase();
  const [expanded,setExpanded] = useState(false);
  const L = faireL(lang);
  const filteredCategories = glossaryData
    .map(cat => ({
      ...cat,
      terms: cat.terms
        .filter(t => query?glossaryDocumentMatches(t,cat.category,query):(glossaryScope==='all'||GLOSSARY_START.has(t.term)))
        .sort((a, b) => (tr({ fr: a.term, en: a.en_term }, lang)).localeCompare(tr({ fr: b.term, en: b.en_term }, lang)))
    }))
    .filter(cat => cat.terms.length > 0);

  const totalTerms = glossaryData.reduce((sum, c) => sum + c.terms.length, 0);
  const noResults = filteredCategories.length === 0;
  const shownTerms=filteredCategories.reduce((count,cat)=>count+cat.terms.length,0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {children}
      <header className="library-heading project-intro-heading glossary-heading">
        <h1 className="amh-title-with-seal"><SectionSeal icon={Quote}/><span>{text.headers.glossary.title} {text.headers.glossary.highlight}</span></h1>
        <p className="project-lead">{poserLesChiffres(text.headers.glossary.desc)}</p>
        <p className="glossary-intro">{L('Une même personne peut relever de plusieurs catégories. Il faut donc vérifier leur périmètre avant d’additionner des effectifs.','One person may fall into several categories. Their scope must therefore be checked before adding counts.')}</p>
      </header>

      <section className="library-search glossary-search" aria-label={L('Rechercher dans le glossaire','Search the glossary')}>
        <label className="library-search-label" htmlFor="glossary-search-input">{L('Rechercher un terme','Find a term')}</label>
        <div className="library-search-input">
          <Search size={20} aria-hidden="true"/>
          <input id="glossary-search-input" type="search"
            placeholder={L('Un terme, une définition, un mot-clé…','A term, definition or keyword…')}
            value={searchTerm} onChange={e=>updateView({query:e.target.value,...(e.target.value.trim()?{scope:'all'}:{})})}/>
        </div>
        <div className="resource-index glossary-scope" role="group" aria-label={L('Étendue du glossaire','Glossary scope')}>
          <button type="button" aria-pressed={!query&&glossaryScope==='essential'} onClick={()=>{updateView({query:'',scope:'essential'});setExpanded(false);}}><span>{L('Pour commencer','Start here')}</span><b>{GLOSSARY_START.size}</b></button>
          <button type="button" aria-pressed={!query&&glossaryScope==='all'} onClick={()=>{updateView({query:'',scope:'all'});setExpanded(false);}}><span>{L('Toutes les notions','All terms')}</span><b>{totalTerms}</b></button>
        </div>
        <div className="glossary-search-foot">
          <div className="library-result-count glossary-result-count" role="status">{L(`${shownTerms} sur ${totalTerms} termes`,`${shownTerms} of ${totalTerms} terms`)}</div>
          {query&&<button type="button" className="library-clear print:hidden" onClick={()=>updateView({query:'',scope:'all'})}>{L('Effacer','Clear')}</button>}
          {(query||glossaryScope==='all')&&<PermanentLink lang={lang} path={location.pathname+location.search} label={L('Lien de la sélection','Link to this selection')}/>}
          {!query&&<button type="button" className="gloss-toggle print:hidden" aria-pressed={expanded} onClick={()=>setExpanded(v=>!v)}>{expanded?L('Replier les définitions','Collapse definitions'):L('Afficher les définitions','Show definitions')}</button>}
        </div>
      </section>
      {/* LE SOMMAIRE.
          Il ne parait qu en pleine liste : des qu une recherche restreint le
          corpus, la page se lit d un coup et un sommaire de sept entrees pour
          trois resultats serait du bruit. Chaque lien porte le compte de sa
          rubrique — on sait ce qu on va trouver avant d y aller. Les
          identifiants sont ceux que l ancrage de citation pose deja sur les
          titres ; le sommaire ne fait que les relier. */}
      {!noResults && !query && glossaryScope==='all' && (
        <nav className="glossaire-sommaire print:hidden" aria-label={tr({ fr: 'Les rubriques du glossaire', en: 'Glossary sections' }, lang)}>
          {filteredCategories.map((cat, cIdx) => (
            <a key={cIdx} href={'#' + ardoise(tr(cat.category, lang))} className="glossaire-rubrique">
              {tr(cat.category, lang)}
              <span className="glossaire-compte">{cat.terms.length}</span>
            </a>
          ))}
        </nav>
      )}

      {noResults ? (
        <div className="etat-vide">
          <Search aria-hidden="true" />
          <Prose className="text-slate-500 text-sm" lang={lang}>{tr({ fr: "Aucun terme ne correspond à votre recherche.", en: "No term matches your search." }, lang)}</Prose>
        </div>
      ) : (
        filteredCategories.map((cat, cIdx) => (
          <div key={cIdx} className="glossary-collection bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm">
            <h2 id={ardoise(tr(cat.category,lang))} className="gloss-category-title flex items-center text-lg font-serif font-bold text-slate-800 mb-5 border-b border-slate-100 pb-3">
              <cat.icon className="w-5 h-5 me-2.5 text-teal-700" />
              {tr(cat.category, lang)}
              <span data-hors-ancre className="ms-2.5 text-[10px] font-bold text-slate-400 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-full">{cat.terms.length}</span>
            </h2>
            <div className="glossary-term-list">
              {cat.terms.map((t) => (
              <details id={resourceAnchor('glossary',t.term)} data-result={t.term} key={t.term+String(expanded)+String(!!query)} className="term-card" open={expanded || !!query || location.hash==='#'+resourceAnchor('glossary',t.term)}>
                  <summary><h3 className="gloss-term-title font-serif font-bold text-slate-900 text-[15px] mb-2">{tr({ fr: t.term, en: t.en_term }, lang)}</h3></summary>
                  <Prose className="text-xs text-slate-600 leading-relaxed text-start" lang={lang}>{tr({ fr: t.fr, en: t.en }, lang)}</Prose>

                  {/* Ce que le choix du mot produit : la definition n’est pas descriptive,
                      elle ouvre ou ferme des droits. */}
                  {t.stakes && (
                    <div className="aparte mt-3">
                      <p className="surtitre" style={{ color: 'var(--accent-deep)' }}>
                        {tr({ fr: "Portée de la définition", en: "Implications of the definition" }, lang)}
                      </p>
                      <Prose className="text-xs text-slate-600 leading-relaxed" lang={lang}>{tr(t.stakes, lang)}</Prose>
                    </div>
                  )}

                  {t.source && <Sources lang={lang} items={[{label:typeof t.source==="string"?t.source:tr(t.source,lang),url:t.source.url}]}/>}

              </details>
              ))}
            </div>
          </div>
        ))
      )}
      <BarreSection lang={lang} report={{id:'glossary',items:glossaryData}}>
        {shownTerms!==totalTerms&&filteredCategories.length>0&&<>
          <CsvButton onClick={()=>exportGlossaryCSV(filteredCategories,true)} label={L('Termes affichés (CSV)','Shown terms (CSV)')}/>
          <ReportButton lang={lang} secondary report={{id:'glossary',items:filteredCategories,selection:true}}/>
        </>}
        <CsvButton onClick={()=>exportGlossaryCSV(glossaryData)} label={L('Glossaire intégral (CSV)','Full glossary (CSV)')}/>
      </BarreSection>
    </div>
  );
};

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
const DispersionMillesimes = ({ lang }) => {
  const L = faireL(lang);
  const context=remittanceContext(lang);
  return (
    <div className="method-vintage-example" role="group" aria-labelledby="vintage-example-title">
      <h4 id="vintage-example-title">{L('Transferts reçus : années et couverture','Remittances received: reference years and coverage')}</h4>
      <Prose className="method-vintage-lead" lang={lang}>{context.vintage}</Prose>
      <table className="method-vintage-table">
        <caption>{L('Dernière observation disponible depuis 2015, nombre de pays','Latest available observation since 2015, number of countries')}</caption>
        <thead><tr><th scope="col">{L('Année de référence','Reference year')}</th><th scope="col">{L('% du PIB','% of GDP')}</th><th scope="col">{L('USD courants','Current USD')}</th></tr></thead>
        <tbody>{context.distribution.map(r=><tr key={r.year}><th scope="row">{r.year==='none'?L('Non renseigné','Not reported'):r.year}</th><td>{r.shares}</td><td>{r.amounts}</td></tr>)}</tbody>
        <tfoot><tr><th scope="row">{L('Total des pays','Total countries')}</th><td>{context.total}</td><td>{context.total}</td></tr></tfoot>
      </table>
      <Sources lang={lang} items={remittanceReferences}/>
    </div>
  );
};

const TabMethodology = ({ text, lang, children, embedded=false }) => {
  const [methodData,setMethodData]=useState(null);
  useEffect(()=>{let active=true;import('./data/methodConventions').then(data=>{if(active)setMethodData(data)},()=>{if(active)setMethodData(false)});return()=>{active=false}},[]);
  const {methodConventions=[],methodNarrative=[]}=methodData||{};
  return (
  <div className={embedded?'method-content':'space-y-8 animate-in fade-in duration-500'}>
    {!embedded && <PageHeader
      badge={text.headers.methodology.badge}
      plate={"Pl. XI"}
      lang={lang}
      title={text.headers.methodology.title}
      highlight={text.headers.methodology.highlight}
      desc={text.headers.methodology.desc}
      icon={Database}
    />}

    <BarreSection lang={lang} report={{id:'method'}} sectionId={embedded?'method-exports':'section-exports'}/>
    {children}

    <div className="framing-copy method-narrative">
      {!methodData&&<p role="status">{tr(methodData===false?{fr:'Méthode temporairement indisponible.',en:'Method temporarily unavailable.'}:{fr:'Chargement de la méthode…',en:'Loading the method…'},lang)}</p>}
      {methodNarrative.map((paragraph,i)=><p key={i}>{tr(paragraph,lang)}</p>)}
      <p>{tr(estimationNote,lang)}</p>
      <Sources lang={lang} items={estimateReferences}/>
    </div>
    <section id="method-conventions" className="framing-conventions dossier-anchor">
      <h3 id="conventions-de-lecture"><span id="reading-conventions">{tr({fr:"Conventions de lecture",en:"Reading conventions"},lang)}</span></h3>
      <dl>{[
        {title:{fr:'Périmètre géographique et institutionnel',en:'Geographic and institutional coverage'},items:[0,1,7]},
        {title:{fr:'Définitions et règles juridiques',en:'Definitions and legal rules'},items:[3,6]},
        {title:{fr:'Unités, dates et valeurs manquantes',en:'Units, reference years and missing values'},items:[2,4,5],wdi:true},
        {title:{fr:'Vérification et indicateurs de recherche',en:'Evidence check and research indicators'},items:[8,9]}
      ].map(group=><div key={group.title.fr}><dt>{tr(group.title,lang)}</dt><dd>{group.items.map(i=><p key={i} className="mb-1.5">{tr(methodConventions[i]?.detail,lang)}</p>)}{group.wdi&&<DispersionMillesimes lang={lang}/>}</dd></div>)}</dl>
    </section>
    
  </div>
);
};

const mediaKindStyle = {
  tv: { dot: 'bg-rose-500', chip: 'bg-rose-50 text-rose-700 border-rose-200' },
  podcast: { dot: 'bg-violet-500', chip: 'bg-violet-50 text-violet-700 border-violet-200' },
  press: { dot: 'bg-slate-500', chip: 'bg-slate-100 text-slate-700 border-slate-300' },
};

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
const MARQUE_SENS = [
  ['afrique', ['Le continent','The continent'],
    ['Les contours des 54 pays dessinent une seule silhouette.','The outlines of 54 countries form one silhouette.']],
  ['anneau', ['L’anneau ouvert','The open ring'],
    ['Le tracé délimite un espace tout en laissant un passage.','The ring marks a boundary and leaves a passage open.']],
  ['pointes', ['Les deux flèches','The two arrows'],
    ['Les flèches évoquent les départs, les retours et les circulations.','The arrows evoke departures, returns and movement in both directions.']],
  ['point', ['Le point de convergence','The meeting point'],
    ['Le point représente ce que les États africains construisent ensemble.','The dot represents what African states build together.']],
  ['fond', ['L’ouverture','The opening'],
    ['L’ouverture du disque évoque les liens de l’Afrique avec le reste du monde.','The opening evokes Africa’s connections with the rest of the world.']],
];

function MarqueExpliquee({lang = 'fr'}) {
  const [part, select] = useState(null);
  const L = faireL(lang);
  const col = lang === 'en' ? 1 : 0;
  const entry = MARQUE_SENS.find(([key]) => part === key);
  return <section className="brand-study" aria-labelledby="marque-sens-titre">
    <div className="brand-canvas">
      <BrandMark tone="dark" className="study-symbol" isoler={part} />
    </div>
    <div>
      <span className="essay-kicker">{L("L’identité visuelle du Hub","The Hub’s visual identity")}</span>
      <h3 id="marque-sens-titre"><i lang="la">E pluribus unum</i></h3>
      <p>{L('De plusieurs, un. Découvrez les cinq éléments de l’emblème.', 'Out of many, one. Explore the five parts of the emblem.')}</p>
      <div className="study-controls">
        {[[null,['Ensemble','All']], ...MARQUE_SENS].map(([key,labels]) =>
          <button type="button" key={key || 'all'} aria-pressed={part === key} onClick={() => select(key)}>{labels[col]}</button>)}
      </div>
      <p aria-live="polite">{entry ? entry[2][col] : L('L’emblème réunit les 54 pays en une seule Afrique.', 'The emblem brings 54 countries together in one Africa.')}</p>
    </div>
  </section>;
}


const TabAbout = ({ text, lang, children, methodOpen=false, noteOpen=false }) => {
  const L=faireL(lang);
  const denominatorNote=readingFor('methodology',lang);
  const [isCopied, setIsCopied] = useState(false);
  // Rien d’ouvert au depart : les travaux de l’auteur se consultent, ils ne
  // s’exposent pas.
  const [voletAuteur, setVoletAuteur] = useState(null);
  const {data:authorWorks,failed:authorWorksFailed}=useCorpusRecord('authorWorks',Boolean(voletAuteur));
  const authorPublications=authorWorks?.authorPublications||[],authorMedia=authorWorks?.authorMedia||[];


  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(text.about.citation_text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Erreur lors de la copie de la citation : ", err);
    }
  };

  return (
    <section className="space-y-8 animate-in fade-in duration-500">
      {children}
      {!methodOpen&&!noteOpen&&<section className="framing-essay about-project-overview" aria-labelledby="about-project-title">
        <header className="project-intro-heading">
          <h1 id="about-project-title" className="amh-title-with-seal"><SectionSeal icon={Compass}/><span>{L('Le projet African Mobility Hub','The African Mobility Hub project')}</span></h1>
          <p className="project-lead">{sectionIntro('about',lang).desc}</p>
        </header>
        <div className="framing-copy">
          <p>{L('Le projet part des réalités des mobilités sur le continent, des données produites par les institutions africaines et des engagements formulés par leurs États et communautés régionales. Il propose ainsi un espace de recherche et de consultation ouvert, où les données, les textes et leurs interprétations peuvent être examinés ensemble.','The project begins with the realities of mobility across the continent, the evidence produced by African institutions and the commitments formulated by their states and regional communities. It thus offers an open space for research and consultation, where data, legal texts and their interpretations can be examined together.')}</p>
          <p>{L('Pour comprendre le raisonnement qui fonde le Hub,','To understand the argument underpinning the Hub,')} <a href={L('/fr/a-propos/note-de-projet','/en/about/project-note')}>{L('lisez la note de cadrage','read the framing essay')}</a>. {L('Vous pouvez ensuite consulter','You can then consult')} <a href={L('/fr/a-propos/methode','/en/about/method')}>{L('la méthode de collecte et d’analyse','the data collection and analysis methods')}</a> {L('pour connaître les sources, les définitions et les limites de chaque mesure. La bibliothèque et le glossaire complètent cette démarche.','to understand the sources, definitions and limitations of each measure. The library and glossary support that inquiry.')}</p>
        </div>
      </section>}
      {noteOpen&&<DeferredPage lang={lang} id="projectNote"><ProjectAnalysis lang={lang} exportsBar={<BarreSection lang={lang} report={{id:'home',fullNote:true}} sectionId='note-exports'><ReportButton lang={lang} report={{id:'home'}} secondary/></BarreSection>}/></DeferredPage>}
      {methodOpen&&<section id="methode" className="framing-method method-section">
        <header className="project-intro-heading">
          <h1 className="amh-title-with-seal"><SectionSeal icon={Database}/><span>{L('Méthode de collecte et d’analyse','Data collection and analysis methods')}</span></h1>
          <p className="project-lead">{sectionIntro('methodology',lang).desc}</p>
        </header>
        <DossierIndex lang={lang} items={[
          ['method-conventions','Conventions de lecture','Reading conventions'],
          ['method-data-sources','Sources des données','Data sources'],
          ['method-contribution','Collecte locale','Local data collection'],
          ['method-privacy','Confidentialité','Privacy'],
          ['telechargements','Téléchargements','Downloads']
        ]}/>
        <TabMethodology text={text} lang={lang} embedded/>
        <section id="method-data-sources" className="framing-conventions method-source-section dossier-anchor">
          <h3 id="producteurs-de-donnees"><span id="data-producers">{text.about.data_title}</span></h3>
          <p>{denominatorNote.body} {denominatorNote.question}</p>
          <Sources lang={lang} items={[...text.about.data_list.map(item=>({label:item.name,url:item.url||L('/fr/donnees/sources#national-sources','/en/data/sources#national-sources')})),...denominatorNote.refs]}/>
          <p className="method-independence">{L('Le Hub est indépendant. La citation de ces institutions n’implique aucun partenariat ni soutien de leur part.','The Hub is independent. Citing these institutions does not imply partnership or endorsement.')}</p>
        </section>
        <div id="method-contribution" className="dossier-anchor"><ContributionKit lang={lang} exportRows={exportRows}/></div>
        <AudiencePrivacy lang={lang}/>
      </section>}


      {noteOpen&&<p className="project-method-return">{L('Pour prolonger cette lecture, consultez','To continue exploring the argument, consult')} <a href={L('/fr/a-propos/methode','/en/about/method')}>{L('la méthode détaillée et les sources des données','the detailed methods and data sources')}</a> {L('ou retrouvez','or learn more about')} <a href={L('/fr/a-propos#identity-panel-title','/en/about#identity-panel-title')}>{L('le Hub et son auteur','the Hub and its author')}</a>.</p>}
      {methodOpen?<p className="project-method-return">{L('Pour replacer ces choix dans la démarche du Hub, vous pouvez lire','To situate these choices within the Hub’s approach, read')} <a href={L('/fr/a-propos/note-de-projet','/en/about/project-note')}>{L('la note de projet','the project note')}</a> {L('ou retrouver','or learn more about')} <a href={L('/fr/a-propos#identity-panel-title','/en/about#identity-panel-title')}>{L('le Hub et son auteur','the Hub and its author')}</a>.</p>:!noteOpen&&<section className="hub-identity-panel" aria-labelledby="identity-panel-title">
        <header className="hub-identity-heading">
          <span className="essay-kicker">{L('African Mobility Hub','African Mobility Hub')}</span>
          <h2 id="identity-panel-title">{L('Le Hub et son auteur','The Hub and its author')}</h2>
        </header>
        <MarqueExpliquee lang={lang}/>
        <div className="hub-identity-columns">
          <div className="hub-identity-bio">
            <h3 id="auteur-du-projet"><span id="project-author">{text.about.founder_title}</span></h3>
            <Prose lang={lang}>{text.about.founder_p1}</Prose>
            <Prose lang={lang}>{text.about.founder_p2}</Prose>
            <Prose lang={lang}>{text.about.founder_p3}</Prose>
            <Prose className="identity-note" lang={lang}>{text.about.founder_p4}</Prose>
          </div>
          <div className="hub-identity-contact">
            <h3 id="collaboration-et-contact"><span id="collaboration-and-contact">{text.about.collab_title}</span></h3>
            <Prose lang={lang}>{text.about.collab_p1}</Prose>
            <Prose className="identity-note" lang={lang}>{text.about.contact_p}</Prose>
            <div className="identity-contact-links">
              <ProjectContact className="identity-link"/>
              <a href="https://www.linkedin.com/in/yassine-b-m" target="_blank" rel="noopener noreferrer" className="identity-link">
                <LinkedInIcon className="w-4 h-4" /><span>Yassine Ben Mokhtar</span><ExternalLink size={13} aria-hidden="true"/>
              </a>
            </div>
            <p className="identity-note">{text.about.disclaimer}</p>
          </div>
        </div>
      {/* Travaux de l’auteur : replies par defaut.

          Les deux registres s’affichaient en grand, cote a cote, en
          permanence. Sur la page qui explique d’ou vient la plateforme, un
          palmares deploye passe avant la methode qu’on est venu lire. Ils
          gardent leur place et tout leur contenu, mais ne s’ouvrent que si on
          le demande — un volet a la fois. */}
      <div className="hub-identity-works">
        <div className="identity-works-heading">
          <h3>{L('Travaux de l’auteur','Author’s work')}</h3>
          {/* Le cadre serre les boutons, pas l’étiquette de la rangée. */}
          <span className="bascule-groupe">
          {[
            { cle: 'publications', Icone: FileText, n: 7,
              label: { fr: 'Publications', en: 'Publications' } },
            { cle: 'medias', Icone: Mic, n: 13,
              label: { fr: 'Interventions médiatiques', en: 'Media appearances' } },
          ].map(({ cle, Icone, n, label }) => (
            <button
              key={cle}
              type="button"
              onClick={() => setVoletAuteur(voletAuteur === cle ? null : cle)}
              aria-expanded={voletAuteur === cle}
              className="couche-btn"
              data-actif={voletAuteur === cle ? 'true' : 'false'}
            >
              <Icone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {tr(label, lang)}
              <span className="tabular-nums opacity-55">{n}</span>
              <ChevronDown className={`w-3 h-3 shrink-0 transition-transform ${voletAuteur === cle ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
          ))}
          </span>
        </div>

        {voletAuteur&&!authorWorks&&<p className="note-source" role={authorWorksFailed?'alert':'status'}>{authorWorksFailed?L('Chargement impossible. Fermez et rouvrez ce volet pour réessayer.','Unable to load. Close and reopen this section to retry.'):L('Chargement des références…','Loading references…')}</p>}
        {voletAuteur === 'publications' && authorWorks && (
          <div className="identity-works-body animate-in fade-in duration-300">
            <div className="identity-work-profile">
              <a href="https://shs.cairn.info/publications-de-yassine-ben-mokhtar--773358?lang=fr" target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-blue-700 hover:underline">
                {tr({ fr: "Profil Cairn.info", en: "Cairn.info profile" }, lang)} <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
            <ol className="identity-publications">
            {[...authorPublications].sort((a, b) => Number(Boolean(b.featured))-Number(Boolean(a.featured)) || b.year-a.year).map((pub, idx) => (
            <li key={pub.ref} className="identity-publication-row" data-featured={pub.featured||undefined}>
            <span className="identity-publication-year shrink-0 w-10 pt-0.5 font-serif font-bold text-sm tabular-nums">
            {pub.year}
            </span>
            <div className="min-w-0">
            <p className="text-xs text-slate-700 leading-relaxed">{lang==='en'&&pub.refEn?pub.refEn:pub.ref}</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2">
            <span className="surtitre">{tr(pub.kind, lang)}</span>
            {pub.url && (
            <a href={pub.url} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-blue-700 hover:underline">
            {tr(pub.linkLabel||{fr:'Consulter',en:'View'},lang)} <ExternalLink className="w-2.5 h-2.5" />
            </a>
            )}
            {pub.extraUrl&&<a href={pub.extraUrl} target="_blank" rel="noopener noreferrer" className="identity-work-link">{tr(pub.extraLabel,lang)} <ExternalLink size={12} aria-hidden="true"/></a>}
            {pub.accessNote&&<span className="identity-access-note">{tr(pub.accessNote,lang)}</span>}
            </div>
            </div>
            </li>
            ))}
            </ol>
          </div>
        )}

        {voletAuteur === 'medias' && authorWorks && (
          <div className="identity-works-body animate-in fade-in duration-300">
            {[...new Set(authorMedia.map(m => m.year))].map((yr) => (
            <div key={yr} className="identity-media-year">
            <div className="flex items-center gap-3 mb-2.5">
            <span className="font-serif font-bold text-slate-800 text-sm tabular-nums">{yr}</span>
            <span className="h-px flex-1 bg-slate-100"></span>
            </div>
            <ul className="identity-media-list">
            {authorMedia.filter(m => m.year === yr).map((m, idx) => {
            const st = mediaKindStyle[m.kind] || mediaKindStyle.press;
            return (
            <li key={idx} className="identity-media-row">
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
            <span className={`text-[9px] font-bold uppercase tracking-widest border px-1.5 py-0.5 rounded-sm ${st.chip}`}>{m.outlet}</span>
            <span className="text-[10px] font-bold text-slate-400 tabular-nums">{tr(m.date, lang)}</span>
            </div>
            {m.url ? (
            /* Une video ne se signale pas comme un article : quand le lien
               mene a YouTube, le libelle le dit et l’icone change. */
            <a href={m.url} target="_blank" rel="noopener noreferrer"
            className="text-xs text-slate-700 leading-relaxed hover:text-rose-800 hover:underline inline-flex items-start gap-1.5">
            {tr(m.title, lang)}
            {m.kind==='tv'||m.kind==='podcast'||/youtu\.?be/.test(m.url)
              ? <span className="surtitre not-italic inline-flex items-center gap-1 shrink-0 mt-0.5" style={{ color: 'var(--accent-deep)' }}>
                  <PlayCircle className="w-3 h-3" aria-hidden="true" />
                  {m.kind==='podcast'?L('Écouter','Listen'):L('Voir','Watch')}
                </span>
              : <ExternalLink className="w-2.5 h-2.5 shrink-0 mt-1" />}
            </a>
            ) : (
            <><Prose className="text-xs text-slate-700 leading-relaxed" lang={lang}>{tr(m.title, lang)}</Prose><span className="identity-access-note">{L('Lien public non identifié','Public link not identified')}</span></>
            )}
            {m.extraUrl&&<div className="identity-media-excerpt"><a className="identity-work-link" href={m.extraUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={13} aria-hidden="true"/>{tr(m.extraLabel,lang)}</a></div>}
            </li>
            );
            })}
            </ul>
            </div>
            ))}
          </div>
        )}
      </div>

      <div className="hub-identity-citation">
        <div className="identity-citation-heading">
          <div className="flex items-center space-x-2">
            <Quote className="w-5 h-5" aria-hidden="true" />
            <h3>{text.about.citation_title}</h3>
          </div>
          
          <button 
            onClick={handleCopyCitation}
            className="identity-copy" data-copied={isCopied}
          >
            {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{isCopied ? (tr({ fr: 'Copié !', en: 'Copied!' }, lang)) : (tr({ fr: 'Copier', en: 'Copy' }, lang))}</span>
          </button>
        </div>
        <Prose className="identity-citation-text" lang={lang}>{text.about.citation_text}</Prose>
      </div>
      </section>}
    </section>
  );
};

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
  const noteAnchor=/^#(?:full-note-title|note|note-exports|reading-guide(?:-title)?|framing-evidence-title|framing-references-title|story-(?:title-)?(?:geography|rights|integration|knowledge|conclusion)(?:-[a-zA-Z0-9]+)?)$/.test(location.hash);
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
  if(topic==='about'||topic==='projectNote')return target('methodology',L('Méthode de collecte et d’analyse','Data collection and analysis methods'));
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
  const keepHash=sameTopic&&(Boolean(hash&&(document.getElementById(decodeRoute(hash.slice(1)))||Object.hasOwn(editorialAnchors,decodeRoute(hash.slice(1)))))||localAnchor||(tab==='home'&&(/^#(?:note|parcours|reading-guide(?:-title)?|story-(?:title-)?(?:geography|rights|integration|knowledge|conclusion)(?:-[a-zA-Z0-9]+)?)$/.test(hash)))||
    (tab==='about'&&(['bibliotheque','library'].includes(detail)&&/^#source-[a-z0-9-]+$/.test(hash)||['glossaire','glossary'].includes(detail)&&/^#term-[a-z0-9-]+$/.test(hash)))||
    (tab==='sources'&&(['#data','#national-sources','#source-methods','#national-lot-history','#census-coverage'].includes(hash)||/\/(donnees|data)\/sources$/.test(location.pathname)&&hash))||(tab==='atlas'&&!!detail&&((['#national-profile-sources','#profile-downloads'].includes(hash)||/^#national-profile-sources--(?:references|theme|category)-[a-z_]+$/.test(hash))||/^#fiche-m[1-5]$/.test(hash)||/^#national-observation-[a-z]{2}-(?:census|migration_survey_report|administrative)-\d+$/.test(hash)))||(tab==='data'&&['#comparateur','#national-comparison','#national-divergences'].includes(hash))||(corridorView&&hash==='#corridor-maps')||(['mobilites','governance'].includes(tab)&&hash==='#national-thematic-evidence')||
    (tab==='about'&&(!detail||['presentation','overview','note-de-projet','project-note','methode','method'].includes(detail))&&/^#(?:note|note-exports|telechargements|reading-contents|methode|method-(?:conventions|data-sources|contribution|privacy|exports)|producteurs-de-donnees|data-producers|qui-produit-les-donnees|who-produces-the-data|conventions-de-lecture|reading-conventions|reading-guide(?:-title)?|full-note-title|framing-evidence-title|framing-references-title|identity-panel-title|marque-sens-titre|auteur-du-projet|project-author|author-of-the-project|collaboration-et-contact|collaboration-and-contact|qui-porte-ce-projet|who-carries-this-project|story-(?:title-)?(?:geography|rights|integration|knowledge|conclusion)(?:-[a-zA-Z0-9]+)?)$/.test(hash)));
  const cible = url.pathname + url.search + (keepHash?hash:'');
  if (url.pathname===location.pathname && url.search===location.search) return;
  window.history[remplacer||(tab==='evidence'&&!detail&&current.detail===corpusManifest.claimIds[0])?'replaceState':'pushState']({lang,tab,detail,couche,region,...(sameTopic&&topic==='matrix'&&typeof history.state?.staySearch==='string'?{staySearch:history.state.staySearch}:{}),...(sameTopic&&tab==='sources'&&history.state?.nationalRegister?{nationalRegister:history.state.nationalRegister}:{})},'',cible);
};

const paysParSlug = s => s && Object.values(countryById).find(x =>
  slugPays(x.name.fr)===s || slugPays(x.name.en)===s);

function PageLoading({lang}){return <p className="note-source" role="status" aria-live="polite">{tr({fr:"Chargement de la rubrique…",en:"Loading section…"},lang)}</p>}

class PageLoadBoundary extends React.Component {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true}}
  render(){
    if(!this.state.failed)return this.props.children;
    const L=faireL(this.props.lang);
    return <section className="corpus-loading" role="alert"><h1>{L('Rubrique indisponible','Section unavailable')}</h1><p>{L('La rubrique n’a pas pu être chargée. Les données n’ont pas été modifiées.','The section could not be loaded. No data has been changed.')}</p><button type="button" className="couche-btn" onClick={()=>window.location.reload()}>{L('Réessayer','Try again')}</button></section>;
  }
}

function DeferredPage({lang,id,children}){
  return <PageLoadBoundary key={id} lang={lang}><React.Suspense fallback={<PageLoading lang={lang}/>}>{children}</React.Suspense></PageLoadBoundary>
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

  const currentCountries=scopeCountries(activeSubRegion);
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
  const exportCountriesCSV = () => {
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

        <SectionNav items={navigation} hrefFor={id=>viewPath({lang,tab:id==='data'?'evidence':id,detail:id==='mobilites'?'corridors':null})} page={showModal?null:activeTab==='evidence'?'data':['sources','data'].includes(activeTab)||(activeTab==='about'&&activeResourceTab!=='about')||(activeTab==='mobilites'&&voletMobilites!=='corridors')||(activeTab==='governance'&&activeSdgzTab!=='au')?null:activeTab} active={['sources','evidence'].includes(activeTab)?'data':activeTab} go={id=>{if(id==='mobilites')setVoletMobilites('corridors');if(id==='governance')setActiveSdgzTab('au');if(id==='about')setActiveResourceTab('about');setShowModal(false);setActiveTab(id==='data'?'evidence':id)}} lang={lang}>
          {!showModal && <ReadingIndex key={[activeTab, activeResourceTab, activeSdgzTab, voletMobilites, lang].join('/')}
            section={activeTab==='evidence'?tr({fr:'Vérification',en:'Evidence check'},lang):
              activeTab==='sources'?tr({fr:'Base de données',en:'Database'},lang):
              activeTab==='data'?tr({fr:'Comparateur',en:'Compare indicators'},lang):
              activeTab==='governance'?governanceTitle(activeSdgzTab,lang):
              activeTab==='mobilites'?tr(VOLETS_MOBILITES[voletMobilites],lang):
              activeTab==='about'?(activeResourceTab==='projectNote'?tr({fr:'Note de projet',en:'Project note'},lang):activeResourceTab==='library'?tr({fr:'Bibliothèque',en:'Library'},lang):activeResourceTab==='glossary'?tr({fr:'Glossaire',en:'Glossary'},lang):tr({fr:'À propos et méthode',en:'About and method'},lang)):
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
        {activeTab === 'atlas' && (
          <TabAtlas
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
          />
        )}
        {activeTab === 'home' && (
          <DeferredPage lang={lang} id="home"><TabHome text={text} lang={lang} /></DeferredPage>
        )}
        {activeTab === 'evidence' && (
          <CorpusView kind="evidence" Component={TabEvidenceCheck} selectedId={claimId} setSelectedId={setClaimId} go={allerVers} text={text} lang={lang} exportEvidenceCSV={exportEvidenceCSV} />
        )}
        {activeTab === 'mobilites' && (
          <DeferredPage lang={lang} id="mobilites"><TabMobilites text={text} lang={lang} volet={voletMobilites} setVolet={setVoletMobilites} /></DeferredPage>
        )}
        {activeTab === 'governance' && (
          <DeferredPage lang={lang} id="governance"><TabGovernance expandedRec={expandedRec} setExpandedRec={setExpandedRec} text={text} lang={lang} activeSdgzTab={activeSdgzTab} setActiveSdgzTab={setActiveSdgzTab} /></DeferredPage>
        )}
        {activeTab === 'about' && (
          <div className="space-y-8">
            {(() => {
              const resourceSwitch = (
                <nav className="bascule-groupe section-switch resource-subnav" aria-label={tr({fr:'À propos',en:'About'},lang)}>
                  {[['about','À propos','About'],['library','Bibliothèque','Library'],['glossary','Glossaire','Glossary']].map(([id,fr,en])=>
                    <RouteChoice key={id} href={viewPath({lang,tab:'about',detail:segmentDuVolet('about',id,lang)})} className="couche-btn" data-actif={activeResourceTab===id||(id==='about'&&['methodology','projectNote'].includes(activeResourceTab))} current={activeResourceTab===id?'page':id==='about'&&['methodology','projectNote'].includes(activeResourceTab)?'location':undefined} onChoose={()=>setActiveResourceTab(id)}>{tr({fr,en},lang)}</RouteChoice>)}
                </nav>

              );
              if (['about','methodology','projectNote'].includes(activeResourceTab))
                return <TabAbout text={text} lang={lang} methodOpen={activeResourceTab==='methodology'} noteOpen={activeResourceTab==='projectNote'}>{resourceSwitch}</TabAbout>;
              return activeResourceTab === 'library'
                ? <CorpusView kind="library" Component={TabLibrary} text={text} lang={lang} exportLibraryCSV={exportLibraryCSV}>{resourceSwitch}</CorpusView>
                : <CorpusView kind="glossary" Component={TabGlossary} lang={lang} text={text} exportGlossaryCSV={exportGlossaryCSV}>{resourceSwitch}</CorpusView>;
            })()}
          </div>
        )}
        {['data','sources'].includes(activeTab) && (
          <DeferredPage lang={lang} id="data"><TabDataStats mode={activeTab} go={allerVers}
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
      {showModal && <PdfCountryDossier siteUrl={citationURL} display={display} lang={lang} text={text} continentalAvoiAvg={continentalAvoiAvg} />}

      {showModal && (
        <main id="contenu" tabIndex={-1} aria-labelledby="country-name" data-section="atlas"
          className="reader profile-page print:hidden">
          <RouteChoice href={viewPath({lang,tab:'atlas',couche:coucheAtlas,region:activeSubRegion})} className="profile-return" onChoose={()=>setShowModal(false)}>
            <ChevronLeft size={19} aria-hidden="true"/>{tr({fr:'Revenir à l’Atlas',en:'Back to the Atlas'},lang)}
          </RouteChoice>
          <article className="fiche-boite w-full">
            {/* L EN-TÊTE MESURAIT 200 px SUR UNE FICHE DE 855.
                Avec le pied de page, un tiers de la fenêtre partait en chrome et
                il ne restait que 522 px pour le contenu — chaque onglet demandait
                alors deux à trois écrans de défilement. La gouttière verticale
                passe donc de 32 à 16 px, et l’étiquette « Fiche de données
                brutes » remonte à côté du nom au lieu de tenir une ligne à elle
                seule. La gouttière latérale, elle, ne bouge pas : c’est celle qui
                aligne l’en-tête sur le corps. */}
            {/* L’EN-TÊTE ÉTAIT UNE BANDE BLANCHE, ET LA FICHE ÉTAIT PLATE.
                Elle avait gagné en clarté et perdu toute présence : un profil
                de pays qui ne montre jamais le pays, sur une bande de la même
                matière que son corps. Elle prend le plan d’encre du site — la
                même coulée que les bandeaux de section, pas une invention — et
                la silhouette du pays s’y déverse par la droite, tirée des mêmes
                tracés que la carte de l’Atlas. L’identité, la matière et le sens
                arrivent d’un seul geste, et c’est le pays lui-même qui les
                porte. */}
            <div className="fiche-tete px-6 py-4 flex flex-col md:flex-row md:justify-between md:items-center print:border-b-2 print:border-slate-900 print:pb-4 gap-4 print:break-inside-avoid">
              {display.id && africaCountryPaths[display.id] && (
                <svg className="fiche-tete-silhouette" viewBox={cadreDuPays(display.id)}
                     preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
                  <path d={africaCountryPaths[display.id]} />
                </svg>
              )}
              <div className="flex items-center gap-4">
                {display.flagIcon ? (
                  <span className={`border border-slate-200 rounded-sm bg-slate-50 p-2 shadow-sm print:border-none shrink-0 ${display.flagColor || 'text-blue-700'}`}>
                    <display.flagIcon className="w-7 h-7 md:w-8 md:h-8" />
                  </span>
                ) : (
                  <CountryFlag iso2={display.iso2} emoji={display.flag} size="lg" className="border border-slate-200 rounded-sm bg-slate-50 p-1 shadow-sm print:border-none shrink-0" />
                )}
                {/* L etiquette est revenue SOUS le nom. Posee a cote, elle
                    elargissait le bloc de gauche assez pour que la barre des
                    quatre onglets passe a la ligne — l en-tete gagnait alors
                    une rangee, soit plus que ce que l etiquette faisait
                    economiser. La gouttiere verticale, elle, reste a 16. */}
                <div className="min-w-0">
                  <h1 id="country-name" tabIndex={-1} className="font-serif font-bold">{display.name}</h1>
                  {/* L etiquette ne parait que lorsqu elle apprend quelque chose.
                      Sous le nom d un pays elle disait « Fiche de donnees brutes »
                      -- on venait de cliquer ce pays pour ouvrir sa fiche, et le
                      document s ouvre trois lignes plus bas sur « 01/05 ». Elle
                      coutait 213 px sur une rangee qui en manquait vingt, et
                      c est elle qui renvoyait « Reserve » a la ligne. Au-dessus
                      d une region, en revanche, elle dit ce que le titre ne dit
                      pas : que la fiche est une lecture d ensemble et non un
                      Etat. Elle y reste. */}
                  {display.isRegion && text.modal.south_view && (
                    <Prose className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1.5 border border-slate-200 inline-block px-2 py-0.5 rounded-sm" lang={lang}>{text.modal.south_view}</Prose>
                  )}
                </div>
              </div>
                
            </div>
            <nav id="profile-chapters" className="profile-tabs profile-three" aria-label={tr({fr:'Les trois chapitres de la fiche',en:'Three profile chapters'},lang)}>
              {PROFILE_VIEWS.map(v=><button key={v.key} type="button" aria-controls={v.sections.includes(mouvementLu)?v.sections.map(m=>'fiche-'+m).join(' '):undefined}
                aria-current={v.sections.includes(mouvementLu)?'location':undefined}
                onClick={()=>allerAuMouvement(v.anchor,true)}>{tr(v.label,lang)}</button>)}
            </nav>
            <div key={display.id || 'region'} data-reading={mouvementLu} ref={corpsFiche} className="fiche-corps">

              {/* The country views retain one register and independent exports. */}
              {!display.isRegion&&<ProfileSummary lang={lang} go={allerAuMouvement} iso2={display.iso2}/>}
              {display.isRegion&&<p className="note-source px-4"><a href="#fiche-m5">{tr({fr:'Sources et limites',en:'Sources and limitations'},lang)} ↓</a> · <a href="#profile-downloads">{tr({fr:'Téléchargements',en:'Downloads'},lang)} ↓</a></p>}
              {(display.isRegion||mouvementLu==='m2')&&<section id="fiche-m2" data-mvt="m2" className="fiche-mvt">
                <ProfileHeading index={1} lang={lang}/>
                {!display.isRegion&&<p className="fiche-note profile-reading-note">{tr({fr:'L’examen de la situation démographique constitue un préalable à l’étude de la mobilité. Les recensements et les estimations documentent les populations résidentes selon des catégories qui peuvent différer, notamment la nationalité ou le lieu de naissance. Il convient donc de rapprocher ces observations sans additionner des effectifs établis selon des définitions, des dates ou des périmètres distincts.',en:'Understanding the demographic context is a prerequisite for studying mobility. Censuses and estimates document resident populations using categories that may differ, notably citizenship and birthplace. These observations should therefore be compared without adding counts established under different definitions, dates or scopes.'},lang)} <a href="#national-profile-sources">{tr({fr:'Définitions et limites',en:'Definitions and limitations'},lang)} →</a></p>}
                <dl className="fiche-releve profile-measures">
                  {!display.isRegion&&<><NationalProfileSummary record={nationalRecord} iso2={display.iso2} error={nationalRecordError} lang={lang} populationFallback={display.population_2025==null?null:{indicator:{fr:"Population à mi-année",en:"Mid-year population"},value:display.population_2025,unit:{fr:"personnes",en:"people"},referenceDate:"2025",institution:"Banque mondiale / World Bank · SP.POP.TOTL",url:POP_SOURCE.url}}><NationalThemeEvidence record={nationalRecord} lang={lang} theme="demography" rest/></NationalProfileSummary></>}
                  {!display.isRegion&&<div className="fiche-releve-ligne profile-observation"><dt>{tr({fr:'Migrants internationaux dans la population',en:'International migrants in the population'},lang)}<small><a href={SOURCE_MONDE.url}>UN DESA</a> · 2024</small></dt><dd>{display.evolution==null?'—':pourCent(display.evolution,lang)}</dd></div>}
                  <div className="fiche-releve-ligne profile-observation"><dt>{tr({fr:'Part des femmes dans le stock migratoire',en:'Women as a share of migrant stock'},lang)}<small><a href={SOURCE_MONDE.url}>UN DESA</a> · 2024</small></dt><dd>{display.female==null?'—':pourCent(display.female,lang)}</dd></div>
                  {display.female_count!=null&&<div className="fiche-releve-ligne profile-observation"><dt>{tr({fr:'Femmes migrantes internationales',en:'International migrant women'},lang)}<small><a href={SOURCE_MONDE.url}>UN DESA</a> · 2024</small></dt><dd>{formatNumber(display.female_count,lang)}</dd></div>}
                </dl>
                {!display.isRegion&&<><details className="national-inline-detail"><summary>{tr({fr:'Position dans les séries comparables',en:'Position in comparable series'},lang)}</summary><RangContinental valeur={display.evolution} serie={seriesContinentales.part} libelle={tr({fr:'Part des migrants dans la population',en:'Migrants as a share of population'},lang)} lang={lang}/><RangContinental valeur={display.female} serie={seriesContinentales.female} libelle={tr({fr:'Part des femmes dans le stock migratoire',en:'Women in the migrant stock'},lang)} lang={lang}/><Sources lang={lang} items={[{label:'UN DESA · International Migrant Stock · 2024',url:SOURCE_MONDE.url}]}/></details></>}
              </section>}
              {(display.isRegion||mouvementLu==='m1')&&<section id="fiche-m1" data-mvt="m1" className="fiche-mvt">
                <ProfileHeading index={0} lang={lang} />
                <p className="fiche-note profile-reading-note" data-profile-intro="0">{tr({"fr": "L’étude des mobilités à l’échelle du territoire implique de distinguer plusieurs temporalités et formes de déplacement. Les séries de résidence retracent des populations à une date donnée, tandis que les opérations de suivi aux frontières renseignent sur des passages et que les sources relatives au déplacement forcé éclairent d’autres situations. Leur rapprochement doit respecter les périmètres propres à chaque mesure.", "en": "The study of mobility at the territorial level involves distinct time frames and forms of movement. Residence series describe populations at a given date, border monitoring documents crossings, and forced-displacement sources illuminate other situations. Comparing them requires attention to the scope of each measure."},lang)}</p>
                {!display.isRegion&&<NationalThemeEvidence record={nationalRecord} lang={lang} theme="mobility" standalone/>}
                <div className="fiche-paire">
                  <div className="fiche-bloc">
                    <span className="surtitre">
                    {tr({fr:'Série historique estimée · UN DESA',en:'Estimated historical series · UN DESA'},lang)}
                    </span>
                  <p className="fiche-note" data-chart-reading="profile-history">{tr({fr:'La série retrace les effectifs de migrants internationaux résidant dans ce territoire aux dates indiquées. Une variation de stock ne correspond pas directement au nombre d’entrées ou de sorties.',en:'The series tracks counts of international migrants residing in this territory at the stated dates. A change in stock does not directly equal the number of arrivals or departures.'},lang)}</p>
                  <HistoricalChart unit="count" data={display.history} colorClass="bar-fill" lang={lang} />
                    <Sources lang={lang} items={[{label:'UN DESA · International Migrant Stock · 2024',url:SOURCE_MONDE.url}]} />
                  </div>

                  {display.retention != null && <div className="fiche-bloc">
                  <span className="surtitre">{tr({fr:'Mobilité intra-africaine',en:'Intra-African mobility'},lang)}</span>
                    <p className="fiche-mesure"><span className="fiche-mesure-n">{pourCent(display.retention,lang)}</span></p>
                    <p className="fiche-note">{tr({fr:'Part des migrants originaires d’Afrique qui résident dans un autre pays africain.',en:'Share of migrants from Africa who reside in another African country.'},lang)}</p>
                    <Sources lang={lang} items={['African Mobility Hub · UN DESA (2024)']} />

                  </div>}
                </div>
{!display.isRegion&&<p className="fiche-note">{countryReading(display,lang,true)}</p>}

                {!display.isRegion && <div className="fiche-sous">
                  <span className="surtitre">{text.modal.idp_title}</span>
                  <dl className="fiche-releve profile-measures">
                    <NationalThemeEvidence record={nationalRecord} lang={lang} theme="protection"/>
                    {[[text.modal.hcr_hosted,display.refugees_hosted,tr({fr:'HCR (2024)',en:'UNHCR (2024)'},lang),display.refugees_per100k],
                      [text.modal.idp_conflict,display.idp_conflict,'IDMC · 2025 (GRID 2026)',display.idp_conflict_per100k],
                      [text.modal.idp_disaster,display.idp_disaster,'IDMC · 2025 (GRID 2026)',display.idp_disaster_per100k]].map(([label,value,source,rate]) =>
                      <div className="fiche-releve-ligne" key={label}>
                        <dt>{label}<small>{source}</small></dt>
                        <dd>{value == null ? tr({fr:'Non renseigné',en:'Not reported'},lang) : <Num value={value} lang={lang} />}{rate!=null && <small className="block font-normal">{formatNumber(rate,lang)} {tr({fr:'pour 100 000 habitants',en:'per 100,000 residents'},lang)}</small>}</dd>
                      </div>)}
                  </dl>
                </div>}

{!display.isRegion && <p className="fiche-note">{tr({fr:"Le HCR dénombre les réfugiés accueillis en 2024. L’IDMC recense les personnes encore déplacées dans leur propre pays fin 2025. Ces effectifs ne s’additionnent pas. Les ratios utilisent la population à mi-année (UN DESA 2024 et Banque mondiale 2025) et décrivent une présence relative.",en:"UNHCR counts refugees hosted in 2024. IDMC counts people still displaced within their own country at the end of 2025. These figures cannot be added together. Ratios use mid-year population (UN DESA 2024 and World Bank 2025) and describe relative presence."},lang)}</p>}

                {!display.isRegion && <SurveyPanel lang={lang} iso={display.iso2} />}
              </section>}

              {/* 03 — CE QUE ÇA PÈSE --------------------------------------- */}
              {(display.isRegion||['m3','m4'].includes(mouvementLu))&&<section id="fiche-m3" data-mvt="m3" className="fiche-mvt">
                <ProfileHeading index={2} lang={lang} />
                <p className="fiche-note profile-reading-note" data-profile-intro="2">{tr({"fr": "Les mobilités entretiennent des relations étroites avec les marchés du travail et les économies des territoires. Les données relatives à l’emploi, à la participation économique et aux transferts financiers éclairent différentes dimensions de ces relations, sous réserve de distinguer les effectifs, les montants monétaires et leurs poids relatifs dans la population ou dans le produit intérieur brut.", "en": "Mobility is closely connected to labour markets and territorial economies. Evidence on employment, economic participation and financial transfers illuminates different aspects of those relationships, provided that counts, monetary amounts and their relative weights within the population or gross domestic product are distinguished."},lang)}</p>
                <dl className="fiche-releve profile-measures">
                  {!display.isRegion&&<NationalThemeEvidence record={nationalRecord} lang={lang} theme="economy"/>}
                  <div className="fiche-releve-ligne profile-observation"><dt>{tr({fr:'Transferts reçus, part du PIB',en:'Remittances received, share of GDP'},lang)}<small><a href={REMITTANCE_SOURCE.url}>{tr({fr:'Banque mondiale',en:'World Bank'},lang)}</a> · {display.remittances_year||(display.isRegion?2024:'—')}</small></dt><dd>{display.remittances==null?'—':pourCent(display.remittances,lang)}</dd></div>
                  <div className="fiche-releve-ligne profile-observation"><dt>{tr({fr:'Transferts reçus, montant',en:'Remittances received, amount'},lang)}<small><a href={USD_SOURCE.url}>{tr({fr:'Banque mondiale',en:'World Bank'},lang)}</a> · {display.isRegion?2024:display.remittances_usd_year||'—'}</small></dt><dd>{display.remittances_usd==null?'—':formatNumber(display.remittances_usd/1e6,lang)} <small>{tr({fr:'M USD courants',en:'million current USD'},lang)}{display.isRegion?' · '+display.remittanceUSDCoverage+'/'+display.countryCount+' '+tr({fr:'pays (somme)',en:'countries (sum)'},lang):''}</small></dd></div>
                </dl>
                {!display.isRegion&&display.remittances_year!=null&&display.remittances_usd_year!=null&&display.remittances_year!==display.remittances_usd_year&&<p className="fiche-note">{tr({fr:'Dernières observations disponibles à des dates différentes ; elles ne constituent pas un couple comparable.',en:'Latest available observations have different reference years; they cannot be compared as a matched pair.'},lang)}</p>}
                {display.isRegion && <p className="fiche-note">{tr({fr:'Médiane des pays renseignés',en:'Median of reporting countries'},lang)} · {display.remittanceCoverage}/{display.countryCount}</p>}

                {!display.isRegion && display.remittances_year!=null && display.remittances_year<2020 && <p className="fiche-note">{tr({fr:'Dernière observation ancienne : elle ne décrit pas la situation actuelle.',en:'Older last observation: it does not describe the current situation.'},lang)}</p>}

                {!display.isRegion && display.remittances != null && display.remittances_year != null && (
                  <RangContinental valeur={display.remittances} serie={seriesContinentales.remittances(display.remittances_year)}
                                   libelle={tr({ fr: 'Transferts reçus, en part du PIB', en: 'Remittances received as a share of GDP' }, lang)}
                                   lang={lang} />
                )}

                <Sources lang={lang} items={[{label:tr({fr:'Banque mondiale',en:'World Bank'},lang)+' · BX.TRF.PWKR.DT.GD.ZS · '+tr({fr:'mise à jour du 16 décembre 2026',en:'updated 16 December 2026'},lang),url:REMITTANCE_SOURCE.url},USD_SOURCE]} />
                <p className="fiche-note">{tr({fr:'La série inclut les transferts personnels et la rémunération des salariés. Les circuits informels peuvent être sous-estimés.',en:'The series includes personal transfers and compensation of employees. Informal transfers may be undercounted.'},lang)}</p>


              </section>}

              {/* 04 — CE QUE L’ÉTAT A SIGNÉ -------------------------------- */}
              {(display.isRegion||['m3','m4'].includes(mouvementLu))&&<section id="fiche-m4" data-mvt="m4" className="fiche-mvt">
                <ProfileHeading index={3} lang={lang} />
                <p className="fiche-note profile-reading-note" data-profile-intro="3">{tr({"fr": "Les conditions dans lesquelles les mobilités se déploient dépendent également des dispositions juridiques et administratives. Les engagements internationaux, régionaux et nationaux contribuent à définir les droits et les procédures applicables ; leur existence ne suffit toutefois pas à établir les conditions de leur exercice effectif.", "en": "The conditions in which mobility takes place also depend on legal and administrative provisions. International, regional and national commitments help define applicable rights and procedures; their existence alone does not establish the conditions in which those rights are exercised in practice."},lang)}</p>
                {!display.isRegion&&<dl className="fiche-releve profile-measures"><NationalThemeEvidence record={nationalRecord} lang={lang} theme="administration"/></dl>}

                {display.au_treaties && (() => {
                  const INSTRUMENTS = [
                    { key: 'constitutive',  fr: 'Acte constitutif de l’Union africaine', en: 'Constitutive Act of the African Union' },
                    { key: 'abuja',         fr: 'Traité d’Abuja (Communauté économique africaine)', en: 'Abuja Treaty (African Economic Community)' },
                    { key: 'refugees_1969', fr: 'Convention de l’OUA sur les réfugiés (1969)', en: 'OAU Refugee Convention (1969)' },
                    { key: 'kampala',       fr: 'Convention de Kampala (personnes déplacées internes)', en: 'Kampala Convention (internally displaced persons)' },
                    { key: 'free_movement', fr: 'Protocole sur la libre circulation des personnes', en: 'Protocol on Free Movement of Persons' },
                    { key: 'zlecaf',        fr: 'Accord portant création de la ZLECAf', en: 'Agreement establishing the AfCFTA' },
                  ];
                  // Ratifies d abord, chaque groupe dans l ordre canonique. La
                  // grille precedente suivait l ordre des cles : ratifies et
                  // non-ratifies y alternaient au hasard, et le compte — la
                  // seule question qu on pose a ce bloc — n etait ecrit nulle
                  // part. Il fallait parcourir six cases et les additionner.
                  const ranges = [...INSTRUMENTS].sort((a, b) =>
                    (display.au_treaties[b.key] ? 1 : 0) - (display.au_treaties[a.key] ? 1 : 0));
                  const n = INSTRUMENTS.filter(t => display.au_treaties[t.key]).length;
                  return (
                    <div className="fiche-bloc">
                      <span className="surtitre">{text.modal.au_instruments}</span>
                      <p className="ratif-compte">
                        <span className="ratif-n">{n}</span>
                        <span className="ratif-sur"> / {INSTRUMENTS.length}</span>
                          <span className="ratif-dit">{tr({ fr: 'dépôts enregistrés', en: 'recorded deposits' }, lang)}</span>
                      </p>
                      <ul className="ratif-liste profile-treaty-register">
                        {ranges.map((t) => {
                          const ratified = !!display.au_treaties[t.key];
                          return (
                            <li key={t.key} className="ratif-ligne" data-ratifie={ratified ? 'oui' : 'non'}>
                              <span className="ratif-marque" aria-hidden="true">{ratified ? <Check className="w-3.5 h-3.5" /> : null}</span>
                                <span className="ratif-nom"><a href={treatyLists[t.key].url} target="_blank" rel="noopener noreferrer">{tr({fr:t.fr,en:t.en},lang)} ↗</a><small style={{display:'block'}}>{tr({fr:'Liste de l’UA du',en:'AU list dated'},lang)} {treatyLists[t.key].asOf}</small></span>
                              <span className="ratif-etat">
                                  {treatyLabel(t.key,display.iso2,lang)}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                      <p className="fiche-note">{tr({fr:'Chaque lien ouvre la liste officielle. Un dépôt plus récent peut ne pas y figurer.',en:'Each link opens the official list. Later deposits may be missing.'},lang)}</p>
                    </div>
                  );
                })()}
                {display.iso2 && stayNotes[display.iso2] && (
                  <div className="fiche-bloc">
                    <span className="surtitre">{tr({fr:'Entrée et séjour · Cas documenté',en:'Entry and stay · Documented case'},lang)}</span>
                    <p className="fiche-note">{tr(stayNotes[display.iso2].tableNotes,lang)}</p>
                    <Sources lang={lang} items={[{label:tr(stayNotes[display.iso2].instrument,lang),url:stayNotes[display.iso2].url}]} />
                  </div>
                )}
                {display.iso2 && countryRecAffiliations[display.iso2] && (
                  <div className="fiche-sous">
                    <span className="surtitre">{tr({ fr: 'Communautés économiques régionales', en: 'Regional economic communities' }, lang)}</span>
                    {/* La pastille précédente répétait le sigle dans un
                        monogramme — « UMA UMA », « CS CEN-SAD » — et ne donnait
                        le nom complet nulle part. */}
                    <ul className="ratif-liste">
                      {countryRecAffiliations[display.iso2].map((recId) => (
                        <li key={recId} className="ratif-ligne ratif-ligne--cer">
                          <span className="ratif-sigle">{tr(recNames[recId], lang)}</span>
                          <span className="ratif-nom">{recFullNames[recId] ? tr(recFullNames[recId], lang) : ''}</span>
                        </li>
                      ))}
                    </ul>
                    {countryRecNotes[display.iso2] && (
                      <p className="fiche-reserve">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{tr(countryRecNotes[display.iso2], lang)}</span>
                      </p>
                    )}
                    {visaOpenToAllAfrica[display.iso2] && (
                      <p className="fiche-reserve fiche-reserve--bonne">
                        <Star className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          <b>{tr(visaOpenTiers[visaOpenToAllAfrica[display.iso2].tier].label, lang)}</b>{' — '}
                          {tr(visaOpenToAllAfrica[display.iso2].note, lang)}
                        </span>
                      </p>
                    )}
                  </div>
                )}

                {!display.isRegion && display.avoi !== null && (
                  <div className="fiche-sous">
                    <span className="surtitre">{text.modal.avoi_title}</span>
                    <p className="fiche-mesure">
                      <span className="fiche-mesure-n">{formatNumber(display.avoi, lang)}<span className="fiche-mesure-sur"> / 100</span></span>
                      {continentalAvoiAvg !== null && (
                        <span className="fiche-mesure-quoi">
                          {tr({ fr: `moyenne continentale : ${formatNumber(continentalAvoiAvg, lang)} / 100`, en: `continental average: ${formatNumber(continentalAvoiAvg, lang)} / 100` }, lang)}
                        </span>
                      )}
                    </p>
                  <p className="fiche-note">{tr({fr:'Sur 53 nationalités africaines',en:'Of 53 African nationalities'},lang)} · {[
                    ['free',{fr:'sans visa',en:'visa-free'}],
                    ['arrival',{fr:'visa à l’arrivée',en:'visa on arrival'}],
                    ['before',{fr:'formalité préalable',en:'prior clearance'}]
                  ].map(([key,label])=>tr(label,lang)+' '+formatNumber(visa2026[display.iso2][key],lang)).join(' · ')}</p>
                  {display.iso2==='sc' && <p className="fiche-note">{tr({fr:"Les Seychelles exigent une autorisation électronique. L’indice la classe parmi les formalités préalables. Le score nul ne signifie pas que l’entrée est interdite.",en:"The index treats Seychelles’ electronic travel authorisation as prior clearance. A zero score does not mean an entry ban."},lang)}</p>}
                  <Sources lang={lang} items={[{label:'AfDB / AUC · Africa Visa Openness Report 2026, Annex 2, p. 53',url:visaSource}]} />
                  </div>
                )}

                {display.normlex && (
                  <div className="fiche-sous">
                    <span className="surtitre">{tr({ fr: 'Instruments ratifiés (OIT, NORMLEX, consulté le 25/12/2026)', en: 'Ratified instruments (ILO NORMLEX, consulted 25 Dec 2026)' }, lang)}</span>
                    {/* Quatre nombres tenaient dans quatre pavés bordés et
                        centrés. Ils prennent le relevé — la forme des déplacés,
                        plus haut — et le total se détache, parce qu’il
                        additionne les trois autres au lieu de se ranger à côté
                        d’eux. */}
                    <dl className="fiche-releve">
                      <div className="fiche-releve-ligne">
                        <dt>{tr({ fr: 'Instruments fondamentaux', en: 'Fundamental instruments' }, lang)}</dt>
                        <dd>{display.normlex.fundamental} <span className="fiche-releve-sur">/ 11</span></dd>
                      </div>
                      <div className="fiche-releve-ligne">
                        <dt>{tr({ fr: 'Conventions de gouvernance', en: 'Governance conventions' }, lang)}</dt>
                        <dd>{display.normlex.governance} <span className="fiche-releve-sur">/ 4</span></dd>
                      </div>
                      <div className="fiche-releve-ligne">
                        <dt>{tr({ fr: 'Instruments techniques', en: 'Technical instruments' }, lang)}</dt>
                        <dd>{display.normlex.technical}</dd>
                      </div>
                      <div className="fiche-releve-ligne fiche-releve-ligne--somme">
                        <dt>{tr({ fr: 'Total ratifié', en: 'Total ratified' }, lang)}</dt>
                        <dd>{display.normlex.total}</dd>
                      </div>
                    </dl>
                    <Sources lang={lang} items={[{label:tr({fr:'OIT · Tableau comparatif NORMLEX',en:'ILO · NORMLEX comparative table'},lang),url:NORMLEX_SOURCE.url}]} note={tr(NORMLEX_SOURCE.note,lang)}/>
                    {display.normlex.link && (
                      <a href={display.normlex.link} target="_blank" rel="noopener noreferrer" className="fiche-lien">
                        {tr({ fr: 'Consulter le profil national NORMLEX', en: 'View the NORMLEX national profile' }, lang)}
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </section>}

              {/* 05 — CE QU’ON SAIT EN SAVOIR ------------------------------ */}
              {(display.isRegion||mouvementLu==='m5')&&<section id="fiche-m5" data-mvt="m5" className="fiche-mvt">
                <ProfileHeading index={4} lang={lang} />
                <p className="fiche-note profile-reading-note" data-profile-intro="4">{tr({"fr": "Les sources réunies dans ce dossier renseignent sur les conditions de production des données auxquelles les analyses font référence. Le registre permet de retrouver les observations originales et de préciser leur définition, leur période et leur champ. Les mesures non localisées sont signalées afin de préserver la distinction entre une donnée manquante et un effectif nul.", "en": "The sources assembled in this file document the conditions under which the evidence used in the analyses was produced. The register provides access to original observations and clarifies their definitions, periods and scope. Measures that have not been located are identified to preserve the distinction between missing data and zero."},lang)}</p>

                {display.iso2 && censusByCountry[display.iso2] ? (
                  <details className="national-inline-detail"><summary>{tr({fr:"Chronologie des recensements",en:"Census chronology"},lang)}</summary><CensusTimeline iso2={display.iso2} lang={lang} compact/></details>
                ) : (
                  <Prose className="fiche-note" lang={lang}>{tr({
                    fr: 'Aucune série de recensements n’est enregistrée pour cette entité.',
                    en: 'No census series is recorded for this entity.',
                  }, lang)}</Prose>
                )}

                {display.iso2&&<NationalProfileSources iso2={display.iso2} lang={lang} initialData={nationalRecord}/>}

                <p className="fiche-reserve">
                  <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{tr({
                    fr:'Les années varient selon les sources. Un zéro indique une valeur publiée. Un tiret ou la mention « Non renseigné » signale une donnée absente.',
                    en:'Reference years vary. Zero is a reported value. A dash or “Not reported” indicates missing data.',
                  }, lang)}</span>
                </p>
              </section>}
            </div>

            {/* Le pied prenait 130 px pour une ligne de sources et deux boutons,
                sur une fiche où le contenu n’en avait que 522. Sa gouttière
                verticale passe de 32 à 16 : les sources restent visibles en
                permanence — c’est leur raison d’être ici — sans coûter la
                hauteur d’un bloc de lecture. */}
            {/* Le pied reprend le plan de l’en-tête. Une fiche encadrée par deux
                bandes d’encre se lit comme une planche : le papier devient un
                objet posé, et non le fond de la fenêtre. C’est aussi ce qui rend
                les deux boutons d’export lisibles — ils flottaient sur un gris
                à peine distinct du corps. */}
            <div id="profile-downloads" className="fiche-pied px-6 py-3 flex flex-col sm:flex-row justify-between items-center gap-3 print:hidden">
              <span className="hidden md:block">{tr({fr:'Télécharger la fiche',en:'Download profile'},lang)}</span>
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
                <CsvButton onClick={exportCountryProfileCSV} label={tr({fr:"Profil complet (CSV)",en:"Full profile (CSV)"},lang)} className="flex-1 sm:flex-none justify-center" />{display.iso2&&profileExportError===display.iso2&&<p className="note-source w-full" role="alert">{tr({fr:'Dossier national indisponible.',en:'National dossier unavailable.'},lang)} <a href={'/data/national-sources/'+display.iso2+'.csv'} download>{tr({fr:'CSV national',en:'National CSV'},lang)}</a>.</p>}
                {display.iso2 && <><CountryCSVLink className="barre-section-csv" iso={display.iso2} lang={lang}>{tr({fr:'CSV national',en:'National CSV'},lang)}</CountryCSVLink><ReportButton lang={lang} compact report={{id:'country',iso:display.iso2,nationalData:nationalRecord}}/><ReportButton lang={lang} secondary report={{id:'country',iso:display.iso2,nationalData:nationalRecord,fullNational:true}}/></>}
                <SharePage path={viewPath({lang,tab:'atlas',detail:display.iso2?paysSlug:null})} lang={lang} profile/>
                {!display.iso2&&<button type="button" onClick={() => window.print()} className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm border text-xs font-bold"><Printer className="w-4 h-4" aria-hidden="true" />{tr({fr:'Imprimer',en:'Print'},lang)}</button>}
              </div>
            </div>
          </article>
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

export {AfricanCounterpoint,AtlasJump,AtlasRoutes,BandeChiffres,BarreSection,Chapitre,CompareRegions,CountryFlag,CsvButton,DataSwitch,EditorialDepth,MOBILITY_ORDER,NationalComparisonExplorer,NationalSourceRegistry,PageHeader,Prose,QuickContents,Reperes,ReservePerimetre,Reveal,RouteChoice,VOLETS_MOBILITES,censusMark,downloadCSV,exportRows,formatNumber,governanceViews,indicatorThemes,pourCent,segmentDuVolet,slugPays,t,toCSV,treatyLabel,treatyStatus,useReadingChoice,viewPath,visaOpenTiers,visaOpenToAllAfrica};
