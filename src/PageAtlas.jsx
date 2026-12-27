import AtlasRoutes from './AtlasRoutes.jsx';
import {globalContext} from './data/globalContext.js';
import DestinationDistribution from './DestinationDistribution.jsx';
import {thresholds,interval,scaleLabel,sectionIntro} from "./editorial.js";
import {AFRICA_PETITS_ETATS,AFRICA_CADRES_REGIONS,AFRICA_VIEWBOX,africaCountryPaths} from "./africaMapPaths";
import {useMapCamera} from "./SceneMotion.jsx";
import React,{useMemo,useState,useRef,useEffect,useCallback} from "react";
import {countryData} from "./data/countries";
import {tr,faireL} from "./i18n/tr";
import {nationalIndex} from "./data/nationalIndex.js";
import {pairedValue,PAIRED_LAYERS,pairedLeader,pairByKey,USD_SOURCE} from "./data/pairedIndicators.js";
import {X,ArrowRight,ChevronLeft,ChevronRight,Star,ChevronDown,Map as MapIcon,Search} from "lucide-react";
import {nationalCoverage,nationalAtlasCSVRow} from "./data/nationalExportFields.js";
import {nationalValue,readBi} from "./data/nationalIndicators.js";
import {regionLabels,countryMatches,scopeCountries} from "./data/atlasScope.js";
import {atlasComparisonPath,pairedRanksFor} from "./data/comparisons.js";
import {observationHref,codeLabel} from "./NationalProfileCore.jsx";
import {SOURCE_MONDE,MONDE_2024} from "./data/mondeData";
import {tagDe} from "./i18n/langues";
import {countryRecAffiliations} from "./data/recMembers.js";
import {visaSource,visa2026} from "./data/visa2026.js";
import {recNames,regionalCommunities} from "./data/communities.js";
import {opinionLayers} from "./data/opinionLayers.js";
import MenuSheet from "./MenuSheet.jsx";
import {useCorpusRecord} from "./LazyCorpus.jsx";
import Sources from "./Sources.jsx";
import {atlasReadingQuestion} from "./data/atlasQuestions.js";
import {countryById,formatNumber,localeOf,slugPays,prefersReducedMotion,countryRegionMap,visaOpenToAllAfrica,pourCent,CountryFlag,cadreDuPays,visaOpenTiers,atlasLayers,PageHeader,atlasReference,layerSource,BarreSection,CsvButton,downloadCSV,toCSV,Prose,EditorialDepth,Reperes} from "./App.jsx";

const CHORO_RAMP = [
  'var(--choro-1)', 'var(--choro-2)', 'var(--choro-3)', 'var(--choro-4)', 'var(--choro-5)',
];

const CHORO_NODATA = 'var(--choro-vide)';

const cutsFor = indicator => thresholds(Object.values(countryById).map(indicator.get));

const shadeFor = (value, cuts) => CHORO_RAMP[interval(value,cuts)] ?? CHORO_NODATA;

const PETITS_ETATS = AFRICA_PETITS_ETATS;

const CIBLE_MAX = 26;

const RAYONS_TACTILES = Object.fromEntries(
  PETITS_ETATS.map(([id, x, y]) => {
    const voisin = Math.min(...PETITS_ETATS
      .filter(([a]) => a !== id)
      .map(([, bx, by]) => Math.hypot(x - bx, y - by)));
    return [id, Math.min(CIBLE_MAX, voisin / 2)];
  })
);

const CADRES_REGIONS = AFRICA_CADRES_REGIONS;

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
  // viewBox : les 54 pays africains restaient dessines et colories, de sorte que les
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
            Les Seychelles occupent environ 2 × 4 unités sur le
            fond du continent : à l’écran, une poussière. Treize pays sont dans ce cas,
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

// A common zero-based scale, as in the early version, calculated from
// current resident stocks and the matching UN DESA population denominator.
function AtlasContinentalShare({scope,lang}){
 const L=faireL(lang);
 if(scope.length!==54||!scope.every(c=>c.stock!==null&&c.stock!==undefined&&c.stock!==''&&Number.isFinite(Number(c.stock))&&Number.isFinite(Number(c.population_2024))&&Number(c.population_2024)>0))return null;
 const stock=scope.reduce((sum,c)=>sum+Number(c.stock),0),pop=scope.reduce((sum,c)=>sum+Number(c.population_2024),0);
 const share=100*stock/pop,world=MONDE_2024.partPopulation,maximum=Math.max(5,Math.ceil(Math.max(share,world)));
 const rows=[[L('Monde','World'),world],[L('54 pays africains','54 African countries'),share]];
 return <figure className="atlas-world-share" aria-labelledby="atlas-world-share-title">
  <figcaption id="atlas-world-share-title">{L('Comparaison avec le monde · 2024','Comparison with the world · 2024')}</figcaption>
  {rows.map(([label,value])=><div className="atlas-world-share-row" key={label}><span>{label}</span><strong>{new Intl.NumberFormat(lang,{maximumFractionDigits:1}).format(value)}{lang==='fr'?' %':'%'}</strong><div className="atlas-world-share-track" aria-hidden="true"><i style={{width:(100*value/maximum)+'%'}}/></div></div>)}
  <div className="atlas-world-share-scale" aria-hidden="true"><span>0</span><span>{maximum}{lang==='fr'?' %':'%'}</span></div>
  <p>{L('Part des migrants internationaux dans la population résidente à mi-2024, et non proportion d’émigrants. Agrégation des 54 pays africains à partir des tables 1 et 2 ; valeur mondiale publiée.','International migrants as a share of the mid-2024 resident population, not the proportion who have emigrated. Aggregation of the 54 African countries from Tables 1 and 2; published world figure.')} <a href={SOURCE_MONDE.url}>UN DESA · IMS 2024</a>.</p>
 </figure>;
}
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
    {couche.cle==='accueil'&&!region&&<AtlasContinentalShare scope={scope} lang={lang}/>}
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

const ClassementCouche = ({ lang, indicateur, metricLabel, region = null, onChoisir, selection, pairInfo }) => {
  const L = faireL(lang);
  const categoriel = Array.isArray(indicateur?.categories);
  const rankingTitle=L('Classement des pays : ','Country ranking: ')+(metricLabel||tr(indicateur?.label,lang));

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
        {omitted.length>0 && <div className="atlas-coverage-note">
          <p className="note-source"><strong>{L('Pays sans observation comparable','Countries without a comparable observation')} ({omitted.length})</strong></p>
          <p>{omitted.map(c=>tr(c.name,lang)||c.name.fr).sort((a,b)=>a.localeCompare(b,tagDe(lang))).join(' · ')}</p>
          <small>{L('Ces pays restent hors classement. Une donnée absente ne vaut pas zéro.','These countries are excluded from the ranking. Missing observations are not zeroes.')}</small>
        </div>}
      </div>
      {rangs.length>8 && <button type="button" className="rank-expand print:hidden" aria-expanded={complete} onClick={()=>setComplete(!complete)}>
        {complete ? L('Vue courte','Short view') : L('Voir tout le classement','View full ranking')}
        <ChevronDown aria-hidden="true" size={16}/>
      </button>}
      <ol className="px-6 md:px-8 pb-3 space-y-1">
        {(showAll ? rangs : tete).map(r => <Ligne key={r.id} r={r} />)}
      </ol>
      {!showAll && <div className="px-6 md:px-8 pb-5">
        <h4 className="surtitre amh-subheading">{L('En bas du classement', 'At the bottom')}</h4>
        <ol className="space-y-1">{queue.map(r => <Ligne key={r.id} r={r}/>)}</ol>
      </div>}
    </section>
  );
};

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
    label={L('Carte : ','Map: ')+(options.find(o=>o.key===value)?.label||title)} icon={MapIcon} items={options}
    current={value} onChoose={onChange}/>;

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

  // Country search always covers all 54 African countries; selecting outside the
  // current region returns the map to the continental scope.
  const suggestions = useMemo(()=> searchTerm.trim().length<2 ? [] :
    countryMatches(scopeCountries('all'),searchTerm,lang).slice(0,6),[searchTerm,lang]);
  const pickCountry=c=>{browseCountry(c.id);setSearchTerm('')};

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader {...sectionIntro('atlas',lang)} lang={lang} icon={MapIcon}/>
      <p className="orientation-lead atlas-global-context">{globalContext(lang).origin} {globalContext(lang).resident} <a href={SOURCE_MONDE.url}>UN DESA · 2024</a>.</p>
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
      {atlasReadingQuestion(couche.cle,lang)&&<p className="atlas-reading-question" aria-live="polite">{atlasReadingQuestion(couche.cle,lang)}</p>}
      {['national-birth','national-citizenship'].includes(couche.cle)&&<p className="atlas-coverage-note note-source">{scope.filter(c=>Number.isFinite(indicateur.get(c))).length}/{scope.length} {L('pays renseignés. Les dates varient selon les recensements ; le gris indique un effectif non localisé, et non zéro.','countries reported. Dates vary by census; grey indicates an unlocated count, not zero.')}</p>}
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

            <p className="note-source"><a href={L('/fr/a-propos/methode#method-cartography','/en/about/method#method-cartography')}>{L('Projection Equal Earth · Natural Earth','Equal Earth projection · Natural Earth')}</a></p>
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
        {routes ? <CsvButton label={L('Matrice bilatérale complète · 1990–2024 (CSV)','Full bilateral matrix · 1990–2024 (CSV)')} onClick={()=>downloadCSV('amh_corridors_1990-2024.csv',toCSV(corridorContent.corridorCsvRows()))}/> :
        community ? <CsvButton label={L('Composition (CSV)','Membership (CSV)')} onClick={()=>downloadCSV(community.id+'.csv',toCSV(scope.map(c=>({iso2:c.iso2,country:tr(c.name,lang),group:community.id,member:indicateur.get(c)==='in',avoi_year:2026,avoi_0_1:visa2026[c.iso2].score,source:visaSource}))))}/> :
        nationalLayer?<><CsvButton label={L('Carte nationale et sources (CSV)','National map and sources (CSV)')} onClick={()=>downloadCSV(couche.cle+'.csv',toCSV(scope.map(c=>nationalAtlasCSVRow(c.iso2,tr(c.name,lang),nationalIndex[c.iso2],couche.cle,lang))))}/><a href="/data/national-sources/observations.zip" download className="barre-section-csv">{L('Toutes les observations nationales (ZIP : CSV)','All national observations (ZIP: CSV)')}</a></>:<CsvButton onClick={exportCountriesCSV} label={L('Séries internationales par pays (CSV)','International series by country (CSV)')}/>}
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
      <section className="atlas-overview-register bg-white border border-slate-200 overflow-hidden">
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
            {L('pays africains','African countries')} · 2024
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

        {Number.isFinite(display.stock)&&display.stock>0&&Number.isFinite(display.female_count)&&<p className="note-source px-6 md:px-8 pt-2">{L('Dans ce stock de résidents internationaux, les hommes représentent','In this international migrant resident stock, men account for')} {pourCent(Number((100*(display.stock-display.female_count)/display.stock).toFixed(1)),lang)} · {formatNumber(display.stock-display.female_count,lang)} {L('personnes (classification par sexe de la série UN DESA).','people (sex classification in the UN DESA series).')}</p>}
        {display.distribution && (
          <div className="px-6 md:px-8 py-4 border-t border-slate-100">
            <p className="mb-2">{L('Répartition géographique des migrants originaires des 54 pays africains', 'Geographical distribution of migrants from the 54 African countries')}</p>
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
            <DestinationDistribution lang={lang} omitIntra/>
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
      <EditorialDepth continuous title={L('Indicateurs et sources des fiches pays','Country profile indicators and sources')}><Reperes hideTitle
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
          {mot:{fr:"Part intra-africaine",en:"Intra-African share"},sens:{fr:"Le calcul porte sur les migrants originaires des 54 pays africains. La proportion continentale ne permet pas de déduire celle d’un pays.",en:"The calculation covers migrants from the 54 African countries. The continental share cannot be used to infer a national share."}},
          {mot:{fr:"Ouverture des visas",en:"Visa openness"},sens:{fr:"Le score national AVOI est multiplié par 100. Il décrit les conditions de visa pour les autres nationalités africaines.",en:"National AVOI scores are multiplied by 100. They describe visa requirements for other African nationalities."}},

        ]}
        colonnes={[
          { fr: "Famille d’indicateurs", en: 'Family of indicators' },
          { fr: 'Source statistique', en: 'Statistical source' },
          { fr: 'Précisions méthodologiques', en: 'Methodological notes' },
        ]}
        lignes={[
          { source: { fr: 'Démographie', en: 'Demography' },
            mesure: { fr: 'Instituts et administrations nationales ; UN DESA, révision 2024 (série harmonisée).', en: 'National statistical offices and administrations; UN DESA, 2024 revision (harmonised series).' },
            angle: { fr: "Naissance, nationalité et résidence selon la source ; les stocks de deux années ne s’additionnent pas pour calculer un flux.", en: 'Birthplace, citizenship and residence depend on the source; stocks from two years cannot be added to calculate a flow.' } },
          { source: { fr: 'Mobilité contrainte', en: 'Forced mobility' },
            mesure: { fr: 'IDMC et HCR.', en: 'IDMC and UNHCR.' },
            angle: { fr: "Périmètres distincts. Effectifs et ratios pour 100 000 habitants ; populations à mi-année UN DESA 2024 et Banque mondiale 2025.", en: 'Distinct monitoring scopes. Counts and rates per 100,000 residents; mid-year populations from UN DESA 2024 and World Bank 2025.' } },
          { source: { fr: 'Économie', en: 'Economy' },
            mesure: { fr: 'Banque mondiale.', en: 'World Bank.' },
            angle: {fr:"Transferts personnels et rémunération des salariés : montant en USD courants et part du PIB.",en:"Personal transfers and compensation of employees: current USD amount and GDP share."} },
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

export default TabAtlas;
