import {ChevronLeft,Check,AlertTriangle,Star,ExternalLink,Info,Printer,ArrowRight,Globe,Users,Briefcase,Landmark,Database,Calendar} from "lucide-react";
import {tr,faireL} from "./i18n/tr";
import {africaCountryPaths} from "./africaMapPaths";
import {NationalProfileSummary} from "./NationalProfileCore.jsx";
import {POP_SOURCE,USD_SOURCE} from "./data/pairedIndicators.js";
import {SOURCE_MONDE} from "./data/mondeData";
import Sources from "./Sources.jsx";
import {countryReading} from "./data/interpretations.js";
import {SurveyPanel} from "./EvidencePanels.jsx";
import {REMITTANCE_SOURCE,remittanceAt} from "./data/remittances.js";
import {treatyLists} from "./data/treatyLists.js";
import {stayNotes} from "./data/stayNotes.js";
import {countryRecAffiliations} from "./data/recMembers.js";
import {recNames,recFullNames} from "./data/communities.js";
import {visa2026,visaSource} from "./data/visa2026.js";
import {NORMLEX_SOURCE} from "./data/normlexSource.js";
import {censusByCountry,census2020Status,censusRoundMeta} from "./censusData";
import CountryCSVLink from "./CountryCSVLink.jsx";
import SharePage from "./SharePage.jsx";
import {median as sampleMedian} from "./data/africanEvidence.js";
import SectionSeal from "./SectionSeal.jsx";
import {nationalIndex} from "./data/nationalIndex.js";
import {countryData} from "./data/countries";
import {useLayoutEffect} from "react";
import {RouteChoice,viewPath,cadreDuPays,CountryFlag,Prose,NationalThemeEvidence,pourCent,formatNumber,Num,treatyLabel,countryRecNotes,visaOpenToAllAfrica,visaOpenTiers,continentalAvoiAvg,NationalProfileSources,CsvButton,ReportButton,nombreOuNull,ordinal,censusMark,markLegend} from "./App.jsx";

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

function ProfileSummary({lang,go,iso2}) {
 const L=faireL(lang),entry=nationalIndex[iso2],basis=entry?.citizenship?'citizenship':entry?.birth?'birth':null;
 return <nav className="profile-register-link" aria-label={L('Actions de la fiche pays','Country profile actions')}><a href="#fiche-m5" onClick={e=>{if(e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();go('m5')}}}>{L('Données et sources','Data and sources')}</a><a href="#profile-downloads">{L('Télécharger','Download')}</a>{basis&&<a href={'/'+lang+'/'+L('donnees','data')+'?nmetric='+basis+'&na='+iso2+'#national-comparison'}>{L('Comparer','Compare')}</a>}</nav>;
}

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
              <span className="surtitre census-cycle-label">{tr(r.label, lang)}</span>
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

export default function PageProfile({lang,coucheAtlas,activeSubRegion,setShowModal,display,text,mouvementLu,allerAuMouvement,corpsFiche,nationalRecord,nationalRecordError,exportCountryProfileCSV,profileExportError,paysSlug}){
  useLayoutEffect(()=>{if(!location.hash)document.getElementById("country-name")?.focus({preventScroll:true});},[display.id]);
  return <>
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
                {!display.isRegion&&<p className="fiche-note profile-reading-note">{tr({fr:'La situation démographique constitue le premier contexte de lecture de la fiche. Les données de recensement et les estimations peuvent retenir des définitions distinctes de la population migrante, notamment la nationalité ou le lieu de naissance. Les mesures sont présentées avec leur producteur, leur date et leur périmètre, afin de pouvoir les rapprocher sans les confondre.',en:'Demography provides the first context for reading the profile. Census data and estimates may use distinct definitions of migrant populations, notably citizenship or birthplace. Each measure retains its producer, reference date and scope so that observations can be compared without conflating them.'},lang)} <a href="#national-profile-sources--theme-demography">{tr({fr:'Toutes les observations démographiques, définitions et limites',en:'All demographic observations, definitions and limitations'},lang)} →</a></p>}
                <dl className="fiche-releve profile-measures">
                  {!display.isRegion&&<><NationalProfileSummary record={nationalRecord} iso2={display.iso2} error={nationalRecordError} lang={lang} populationFallback={display.population_2025==null?null:{indicator:{fr:"Population à mi-année",en:"Mid-year population"},value:display.population_2025,unit:{fr:"personnes",en:"people"},referenceDate:"2025",institution:"Banque mondiale / World Bank · SP.POP.TOTL",url:POP_SOURCE.url}}><NationalThemeEvidence record={nationalRecord} lang={lang} theme="demography" rest/></NationalProfileSummary></>}
                  {!display.isRegion&&<div className="fiche-releve-ligne profile-observation"><dt>{tr({fr:'Migrants internationaux, part de la population résidente',en:'International migrants, share of resident population'},lang)}<small><a href={SOURCE_MONDE.url}>UN DESA</a> · 2024</small></dt><dd>{display.evolution==null?'—':pourCent(display.evolution,lang)}</dd></div>}
                  <div className="fiche-releve-ligne profile-observation"><dt>{tr({fr:'Part des femmes dans le stock migratoire',en:'Women as a share of migrant stock'},lang)}<small><a href={SOURCE_MONDE.url}>UN DESA</a> · 2024</small></dt><dd>{display.female==null?'—':pourCent(display.female,lang)}</dd></div>
                  {display.female_count!=null&&<div className="fiche-releve-ligne profile-observation"><dt>{tr({fr:'Femmes migrantes internationales',en:'International migrant women'},lang)}<small><a href={SOURCE_MONDE.url}>UN DESA</a> · 2024</small></dt><dd>{formatNumber(display.female_count,lang)}</dd></div>}
                  {display.stock>0&&display.female_count!=null&&display.female_count<=display.stock&&<div className="fiche-releve-ligne profile-observation"><dt>{tr({fr:'Complément masculin selon le sexe enregistré',en:'Male complement by recorded sex'},lang)}<small><a href={SOURCE_MONDE.url}>UN DESA</a> · 2024 · {tr({fr:'Calcul à partir des effectifs',en:'Calculated from counts'},lang)}</small></dt><dd>{formatNumber(display.stock-display.female_count,lang)} · {pourCent(100*(display.stock-display.female_count)/display.stock,lang)}</dd></div>}

                </dl>
                {!display.isRegion&&<><section className="profile-reading-appendix"><h3>{tr({fr:'Position dans les séries comparables',en:'Position in comparable series'},lang)}</h3><RangContinental valeur={display.evolution} serie={seriesContinentales.part} libelle={tr({fr:'Part des migrants dans la population',en:'Migrants as a share of population'},lang)} lang={lang}/><RangContinental valeur={display.female} serie={seriesContinentales.female} libelle={tr({fr:'Part des femmes dans le stock migratoire',en:'Women in the migrant stock'},lang)} lang={lang}/><Sources lang={lang} items={[{label:'UN DESA · International Migrant Stock · 2024',url:SOURCE_MONDE.url}]}/></section></>}
              </section>}
              {(display.isRegion||mouvementLu==='m1')&&<section id="fiche-m1" data-mvt="m1" className="fiche-mvt">
                <ProfileHeading index={0} lang={lang} />
                <p className="fiche-note profile-reading-note" data-profile-intro="0">{tr({"fr": "Pour situer les mobilités du pays dans le temps et dans l’espace, les séries de résidence décrivent des populations à une date donnée ; les relevés aux frontières, lorsqu’ils sont disponibles, documentent des passages. Les sources sur le déplacement forcé éclairent encore d’autres situations. Les comparer exige de tenir compte de leurs périodes, de leurs unités et de leurs périmètres respectifs.", "en": "To situate the country’s mobility in time and space, residence series describe populations at a reference date, while border records, where available, document crossings. Forced-displacement sources cover further situations. Comparing them requires attention to their reference periods, units and scope."},lang)}</p>
                {!display.isRegion&&<NationalThemeEvidence record={nationalRecord} lang={lang} theme="mobility" standalone/>}
                {!display.isRegion&&<p className="note-source"><a href="#national-profile-sources--theme-mobility">{tr({fr:"Toutes les observations sur la mobilité",en:"All mobility observations"},lang)} →</a></p>}
                <div className="fiche-paire">
                  <div className="fiche-bloc">
                    <span className="surtitre">
                    {tr({fr:'Série historique estimée · UN DESA',en:'Estimated historical series · UN DESA'},lang)}
                    </span>
                  <p className="fiche-note" data-chart-reading="profile-history">{tr({fr:'La série retrace les stocks estimés de migrants internationaux résidant dans ce territoire aux dates indiquées. L’écart entre deux dates ne mesure pas directement les entrées et les sorties de la période.',en:'The series tracks estimated stocks of international migrants residing in this territory at the stated dates. The difference between two dates does not directly measure arrivals and departures during the period.'},lang)}</p>
                  <HistoricalChart unit="count" data={display.history} colorClass="bar-fill" lang={lang} />
                    <Sources lang={lang} items={[{label:'UN DESA · International Migrant Stock · 2024',url:SOURCE_MONDE.url}]} />
                  </div>

                  {display.retention != null && <div className="fiche-bloc">
                  <span className="surtitre">{tr({fr:'Mobilité intra-africaine',en:'Intra-African mobility'},lang)}</span>
                    <p className="fiche-mesure"><span className="fiche-mesure-n">{pourCent(display.retention,lang)}</span></p>
                    <p className="fiche-note">{tr({fr:'Part des migrants internationaux originaires des 54 pays étudiés qui résident dans un autre de ces pays.',en:'Share of international migrants from the 54 countries studied who reside in another of these countries.'},lang)}</p>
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
                <p className="fiche-note profile-reading-note" data-profile-intro="2">{tr({"fr": "Les documents sur l’emploi, la participation économique et les transferts financiers éclairent plusieurs liens entre mobilités et économie nationale. Les effectifs, les montants monétaires et leurs poids relatifs dans la population ou dans le produit intérieur brut apportent des informations distinctes. Les mesures doivent être lues à définition et date explicites.", "en": "Evidence on employment, economic participation and financial transfers illuminates several connections between mobility and the national economy. Counts, monetary amounts and their relative weights within the population or GDP provide distinct information. Each measure retains its definition and reference date."},lang)}</p>
                <dl className="fiche-releve profile-measures">
                  {!display.isRegion&&<NationalThemeEvidence record={nationalRecord} lang={lang} theme="economy"/>}
                  <div className="fiche-releve-ligne profile-observation"><dt>{tr({fr:'Transferts reçus, part du PIB',en:'Remittances received, share of GDP'},lang)}<small><a href={REMITTANCE_SOURCE.url}>{tr({fr:'Banque mondiale',en:'World Bank'},lang)}</a> · {display.remittances_year||(display.isRegion?2024:'—')}</small></dt><dd>{display.remittances==null?'—':pourCent(display.remittances,lang)}</dd></div>
                  <div className="fiche-releve-ligne profile-observation"><dt>{tr({fr:'Transferts reçus, montant',en:'Remittances received, amount'},lang)}<small><a href={USD_SOURCE.url}>{tr({fr:'Banque mondiale',en:'World Bank'},lang)}</a> · {display.isRegion?2024:display.remittances_usd_year||'—'}</small></dt><dd>{display.remittances_usd==null?'—':formatNumber(display.remittances_usd/1e6,lang)} <small>{tr({fr:'M USD courants',en:'million current USD'},lang)}{display.isRegion?' · '+display.remittanceUSDCoverage+'/'+display.countryCount+' '+tr({fr:'pays (somme)',en:'countries (sum)'},lang):''}</small></dd></div>
                </dl>
                {!display.isRegion&&display.remittances_year!=null&&display.remittances_usd_year!=null&&display.remittances_year!==display.remittances_usd_year&&<p className="fiche-note">{tr({fr:'Dernières observations disponibles à des dates différentes ; elles ne constituent pas un couple comparable.',en:'Latest available observations have different reference years; they cannot be compared as a matched pair.'},lang)}</p>}
                {display.isRegion && <p className="fiche-note">{tr({fr:'Médiane des pays renseignés',en:'Median of reporting countries'},lang)} · {display.remittanceCoverage}/{display.countryCount}</p>}

                {!display.isRegion && display.remittances_year!=null && display.remittances_year<2020 && <p className="fiche-note">{tr({fr:'Cette observation ancienne est la dernière disponible dans la série. Elle ne décrit pas la situation actuelle.',en:'This earlier observation is the latest available in the series. It does not describe the current situation.'},lang)}</p>}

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
                <p className="fiche-note profile-reading-note" data-profile-intro="3">{tr({"fr": "Les dispositions juridiques et administratives déterminent en partie les conditions de circulation, de séjour et de travail. Les engagements internationaux, régionaux et nationaux précisent les droits et procédures applicables. La fiche documente leur existence ; les conditions d’exercice effectif de ces droits exigent d’autres observations.", "en": "Legal and administrative provisions partly determine the conditions of movement, residence and work. International, regional and national commitments define relevant rights and procedures. The profile documents their existence; actual access to those rights requires further observations."},lang)}</p>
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
                <p className="fiche-note profile-reading-note" data-profile-intro="4">{tr({"fr": "Les sources de cette fiche permettent de revenir aux données et à leurs conditions de production. Le registre donne accès aux références originales, à la définition, à la période et au champ de chaque observation. Lorsqu’une mesure n’a pas été localisée dans les documents consultés, elle est signalée comme telle : l’absence d’une valeur ne signifie pas que l’effectif est nul.", "en": "The sources in this profile trace the evidence and how it was produced. The register gives access to original references, definitions, periods and scope. When a measure was not located in the documents reviewed, it remains identified as such: a missing value does not establish a zero count."},lang)}</p>

                {display.iso2 && censusByCountry[display.iso2] ? (
                  <section className="profile-reading-appendix"><h3>{tr({fr:"Chronologie des recensements",en:"Census chronology"},lang)}</h3><CensusTimeline iso2={display.iso2} lang={lang} compact/></section>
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
        </>;
}
