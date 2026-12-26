import AtlasRoutes from './AtlasRoutes.jsx';
import {globalContext,WORLD_CONTEXT} from './data/globalContext.js';
import DataTableViewport from './DataTableViewport.jsx';
import DestinationDistribution from './DestinationDistribution.jsx';
import EuropeanAdministrativeEvidence from './EuropeanAdministrativeEvidence.jsx';
import {tr,faireL} from "./i18n/tr";
import {MobilityStory} from "./SectionStory.jsx";
import React,{useMemo} from "react";
import {countryData} from "./data/countries";
import {unhcrByCountry,UNHCR_SOURCE} from "./unhcrData";
import {exportSources} from "./data/exportMetadata.js";
import {NORMLEX_SOURCE} from "./data/normlexSource.js";
import {treatyLists} from "./data/treatyLists.js";
import {ShieldAlert,ArrowRight,Leaf,GitMerge,Briefcase} from "lucide-react";
import Sources from "./Sources.jsx";
import {CompareBars} from "./SceneMotion.jsx";
import {mobilityAnalysis} from "./data/mobilityAnalysis.js";
import {Ghana,LabourTrend,FieldNotes} from "./EvidencePanels.jsx";
import {remittanceContext,remittanceReferences} from "./data/remittanceContext.js";
import {usdAt,USD_SOURCE} from "./data/pairedIndicators.js";
import {remittanceAt} from "./data/remittances.js";
import {useCorpusRecord} from "./LazyCorpus.jsx";
import {sectionIntro} from "./editorial.js";
import {SOURCE_MONDE,REGIONS_DESA,MONDE_2024,RESTE_DANS_SA_REGION,CORRIDORS_INTERREGIONAUX,SEUIL_AUTRES_CORRIDORS,INTRA_AFRICAIN_UA} from "./data/mondeData";
import {strategicMobility,youthLabourChange,strategicReferences} from "./data/strategicMobility.js";
import {AtlasJump,BandeChiffres,BarreSection,CompareRegions,CsvButton,EditorialDepth,MOBILITY_ORDER,PageHeader,Prose,QuickContents,Reperes,ReservePerimetre,Reveal,RouteChoice,VOLETS_MOBILITES,downloadCSV,exportRows,formatNumber,pourCent,segmentDuVolet,slugPays,toCSV,treatyStatus,useReadingChoice,viewPath} from "./App.jsx";

const StrategicMobilityReading = ({view,lang}) => {
  const L=faireL(lang), item=strategicMobility(view,lang);
  const refNumber=url=>item.refs.findIndex(r=>r.url===url)+1;
  const cite=refs=><sup className="strategic-citations">{refs.map(ref=><a key={ref.url} href={ref.url} title={ref.label} aria-label={ref.label} target="_blank" rel="noopener noreferrer">[{refNumber(ref.url)}]</a>)}</sup>;
  const renderPart=(part,i)=><React.Fragment key={part.title}>
      <div className="strategic-paragraph">
        <h3>{part.title}</h3>
        <p>{part.text} {cite(part.refs)}</p>
      </div>
      {view==='travail'&&i===0&&<figure className="strategic-figure" aria-labelledby="youth-labour-figure-title">
        <figcaption id="youth-labour-figure-title">
          <strong>{L('Variation projetée de la population active des 15–24 ans','Projected change in the labour force aged 15–24')}</strong>
          <span>{L('2023–2050 · millions de personnes · taux d’activité de 2023 maintenus','2023–2050 · million people · 2023 participation rates held constant')}</span>
        </figcaption>
        <div className="strategic-axis" aria-hidden="true"><span/><div><span>−40</span><span>0</span><span>+40</span><span>+80</span></div><span/></div>
        <ul className="strategic-bars">
          {youthLabourChange.map(([fr,en,n])=><li key={en} data-africa={fr.startsWith('Afrique')?'true':undefined}>
            <span>{L(fr,en)}</span>
            <span className="strategic-track" aria-hidden="true"><i style={{left:(n<0?(40+n):40)/120*100+'%',width:Math.abs(n)/120*100+'%',background:n<0?'var(--journey-bronze)':'var(--accent-deep)'}}/></span>
            <bdi>{n>0?'+':n<0?'−':''}{formatNumber(Math.abs(n),lang)}</bdi>
          </li>)}
        </ul>
        <p className="note-source">{L('Il s’agit d’un exercice conditionnel de l’OIT à partir de World Population Prospects 2022, et non d’un bilan de postes vacants ou de départs.','This ILO conditional exercise uses World Population Prospects 2022; it does not measure vacancies or departures.')} {cite([strategicReferences.youth])}</p>
      </figure>}
    </React.Fragment>;
  return <section className="strategic-reading" aria-labelledby={'strategic-'+view}>
    <h2 id={'strategic-'+view}>{item.title}</h2>
    {item.parts.map(renderPart)}
    <div className="strategic-references"><Sources lang={lang} items={item.refs.map((r,i)=>({...r,label:(i+1)+'. '+r.label}))}/></div>
  </section>;
};

function MobilityBars({items,ceiling,caption,lang,unit='people',sources=[]}){
  const known=items.filter(r=>Number.isFinite(r.value)&&r.value>=0);
  const limit=ceiling||Math.max(1,...known.map(r=>r.value));
  const scale=n=>unit==='usd-bn'?(n/1e9).toLocaleString(lang,{maximumFractionDigits:2})+' '+tr({fr:'Md USD',en:'bn USD'},lang):unit==='percent'?pourCent(Number(n.toFixed(1)),lang):formatNumber(n,lang);
  return <figure className="mobility-bars"><figcaption>{caption}</figcaption>
    {items.map(r=>{const reported=known.includes(r);return <div key={r.label} className="mobility-bar" data-variable={r.variable||'neutral'} data-missing={!reported}><span>{r.href?<a className="chart-country-link" href={r.href}>{r.label}</a>:r.label}</span><bdi>{reported?r.text:tr({fr:'Non renseigné',en:'Not reported'},lang)}</bdi><div aria-hidden="true">{reported&&<i style={{width:(r.value/limit*100)+'%'}}/>}</div></div>})}
    {known.length>0&&<div className="mobility-scale"><span>{scale(0)}</span><span>{scale(limit)}</span></div>}
    {sources.length>0&&<Sources lang={lang} items={sources}/>}
  </figure>;
}

const chartProfile=(lang,name,chapter='m3')=>viewPath({lang,tab:'atlas',detail:slugPays(name)})+'#fiche-'+chapter;

const idmcFigureSource={label:'IDMC · GRID 2026',url:'https://www.internal-displacement.org/global-report/grid2026/'};

const unhcrFigureSource={label:'UNHCR · Refugee Data Finder · 2024',url:UNHCR_SOURCE.url};

const TabForced = ({ text, lang, children }) => {
  const L = faireL(lang);
  const [series,setSeries]=useReadingChoice('population');
  const nm = (c) => (typeof c.name === 'string' ? c.name : (tr(c.name, lang) || c.name?.fr || ''));

  const data = useMemo(() => {
    const all = Object.values(countryData).flat();
    const conflict = all.filter(c => Number(c.idp_conflict) > 0)
      .map(c => ({ n: nm(c), v: Number(c.idp_conflict) })).sort((a, b) => b.v - a.v);
    const disaster = all.filter(c => Number(c.idp_disaster) > 0)
      .map(c => ({ n: nm(c), v: Number(c.idp_disaster) })).sort((a, b) => b.v - a.v);
    // Base HCR : couverture complete, la ou le champ interne n’etait renseigne
    // que pour une poignee de pays d’accueil.
    const un = (iso2, year, key) => unhcrByCountry[iso2]?.[year]?.[key] ?? null;
    const refugees = all.map(c => ({ n: nm(c), v: un(c.iso2, '2024', 'refugees') }))
      .filter(x => x.v > 0).sort((a, b) => b.v - a.v);
    const stateless = all.map(c => ({ n: nm(c), v: un(c.iso2, '2024', 'stateless') }))
      .filter(x => x.v > 0).sort((a, b) => b.v - a.v);
    const asylum = all.map(c => ({ n: nm(c), v: un(c.iso2, '2024', 'asylum') }))
      .filter(x => x.v > 0).sort((a, b) => b.v - a.v);
    const t = arr => arr.reduce((n, x) => n + x.v, 0);
    // L’asymetrie de protection, recalculee ici pour rester autonome.
    const withT = all.filter(c => c.au_treaties);
    const refOnly = withT.filter(c => c.au_treaties.refugees_1969 && !c.au_treaties.kampala).map(nm);
    return {
      conflict, disaster, refugees, stateless, asylum,
      totalConflict: t(conflict), totalDisaster: t(disaster), totalRefugees: t(refugees),
      coverageConflict:all.filter(c=>Number.isFinite(c.idp_conflict)).length,coverageDisaster:all.filter(c=>Number.isFinite(c.idp_disaster)).length,
      totalStateless: t(stateless), totalAsylum: t(asylum),
      refOnly,
      kampalaRatified: withT.filter(c => c.au_treaties.kampala).length,
      total: withT.length,
    };
  }, [lang]);

  // Un seul chemin pour tous les nombres du site : separateur normalise inclus.
  const fmt = (v) => formatNumber(v, lang);

  const exportCSV = () => {
    const all = Object.values(countryData).flat();
    downloadCSV('african_mobility_mobilites_contraintes.csv', toCSV(all.map(c => ({
      pays: nm(c), iso2: c.iso2 || '',
      deplaces_conflit:c.idp_conflict??'', idmc_stock_year:2025, idmc_source:'IDMC GRID 2026',
      deplaces_catastrophes:c.idp_disaster??'', idmc_source_url:exportSources.idmc, idmc_unit:'persons still displaced at year end', hcr_source:exportSources.hcr, hcr_stock_year:2024, hcr_unit:'persons', hcr_geography:'country of asylum or population location according to UNHCR category', 

      hcr_refugies_2024: unhcrByCountry[(c.iso2 || '').toLowerCase()]?.['2024']?.refugees ?? '',
      hcr_demandeurs_asile_2024: unhcrByCountry[(c.iso2 || '').toLowerCase()]?.['2024']?.asylum ?? '',
      hcr_apatrides_2024: unhcrByCountry[(c.iso2 || '').toLowerCase()]?.['2024']?.stateless ?? '',
      hcr_deplaces_internes_2024: unhcrByCountry[(c.iso2 || '').toLowerCase()]?.['2024']?.idps ?? '',
      hcr_refugies_2014:unhcrByCountry[c.iso2]?.[2014]?.refugees??'',
      hcr_demandeurs_asile_2014:unhcrByCountry[c.iso2]?.[2014]?.asylum??'',
      hcr_apatrides_2014:unhcrByCountry[c.iso2]?.[2014]?.stateless??'',
      hcr_deplaces_internes_2014:unhcrByCountry[c.iso2]?.[2014]?.idps??'',
      hcr_comparison_year:2014,
      convention_oua_1969:treatyStatus('refugees_1969',c.iso2), oua_as_of:treatyLists.refugees_1969.asOf,
      convention_kampala_2009:treatyStatus('kampala',c.iso2), kampala_as_of:treatyLists.kampala.asOf,
      oua_source_url:treatyLists.refugees_1969.url,kampala_source_url:treatyLists.kampala.url,
    }))));
  };

  // Barres de classement, echelle commune, teinte unique par jeu.


  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader
        badge={text.headers.forced.badge}
        plate={"Pl. V"}
        lang={lang}
        title={text.headers.forced.title}
        highlight={text.headers.forced.highlight}
        desc={text.headers.forced.desc}
        icon={ShieldAlert}
      />

      <BarreSection lang={lang} report={{id:'forced'}} />
      {children}
      <MobilityStory lang={lang} view='contraintes' compact heading={false}/>
      <p className="orientation-lead">{L('Le déplacement interne désigne une personne contrainte de quitter son lieu de résidence sans franchir de frontière internationale. La demande d’asile concerne une protection sollicitée à l’étranger et en attente de décision définitive ; le statut de réfugié relève de critères juridiques distincts. L’apatridie ne suppose pas nécessairement un déplacement.','Internal displacement concerns a person forced to leave their place of residence without crossing an international border. An asylum claim concerns protection sought abroad and awaiting a final decision; refugee status follows distinct legal criteria. Statelessness does not necessarily entail displacement.')}</p>
      <section id="forced-stock" className="mobility-proof dossier-anchor">
        <h2>{L('De l’échelle mondiale aux situations africaines','From global scale to African realities')}</h2>
        <p>{globalContext(lang).refugees}</p><p>{globalContext(lang).displacement}</p>
        <Sources lang={lang} items={[unhcrFigureSource,idmcFigureSource]}/>
        <h3>{L('Les personnes encore déplacées dans leur propre pays','People still displaced within their own country')}</h3>
        <MobilityBars lang={lang} items={[
          {label:L('Conflits','Conflict'),variable:'conflict',value:data.totalConflict,text:fmt(data.totalConflict)},
          {label:L('Catastrophes','Disasters'),variable:'disaster',value:data.totalDisaster,text:fmt(data.totalDisaster)}
        ]} caption={L(`Sommes observées de personnes encore déplacées fin 2025 · IDMC · conflits ${data.coverageConflict}/54 ; catastrophes ${data.coverageDisaster}/54 pays renseignés`,`Sums of observed people still displaced at end-2025 · IDMC · conflict ${data.coverageConflict}/54; disaster ${data.coverageDisaster}/54 countries reported`)} sources={[idmcFigureSource]}/>
        <p>{L('Les périmètres de couverture diffèrent ; ces sommes ne sont pas des totaux exhaustifs du continent. Les pays non renseignés ne sont pas considérés comme n’ayant aucun déplacement. Ces stocks ne sont pas des franchissements de frontière, ni des personnes à additionner sans contrôle des doubles comptes. Il serait donc trompeur d’en calculer une répartition par cause comme s’il s’agissait d’un total unique.','Coverage differs; these sums are not exhaustive continental totals. Countries without observations are not assumed to have no displacement. These stocks are not border crossings, nor counts to add without checking overlap. Calculating shares by cause as if they formed a single total would therefore be misleading.')}</p>
      </section>
      <section className="space-y-2">
        <h2 className="font-serif text-xl font-bold">{tr({"fr":"Déplacement forcé dans le monde","en":"Forced displacement worldwide"},lang)}</h2>
        <Prose lang={lang}>{tr({"fr":"Selon le rapport de novembre 2026 du HCR, 118,2 millions de personnes dans le monde demeuraient déplacées de force fin juin, du fait de persécutions, conflits, violences, violations des droits humains ou événements troublant gravement l’ordre public. Cette estimation provisoire n’inclut pas l’ensemble des déplacements dus aux catastrophes. L’apatridie est une catégorie juridique distincte, sans déplacement nécessaire. Les tableaux africains présentés ici mobilisent les millésimes 2014, 2024 et fin 2025, non ce total mondial.","en":"According to UNHCR’s November 2026 report, 118.2 million people worldwide remained forcibly displaced at the end of June due to persecution, conflict, violence, human rights violations or events seriously disturbing public order. This provisional estimate does not encompass all disaster displacement. Statelessness is a separate legal category and does not necessarily imply displacement. The African tables presented here use 2014, 2024 and end-2025 reference years, not this global total."},lang)}</Prose>
        <Sources lang={lang} items={[{"label":"UNHCR — Mid-Year Trends 2026","url":"https://www.unhcr.org/media/mid-year-trends-2026"},{"label":"UNHCR — Global Trends 2025","url":"https://www.unhcr.org/media/global-trends-report-2025"}]} />
      </section>
      <p className="orientation-lead" data-reading-bridge="forced">{L('Les effectifs mondiaux et africains précédents situent les ordres de grandeur. Leur répartition par pays permet d’examiner des situations différentes : celles des populations encore déplacées au sein de leur pays et celles des populations qui y sont accueillies ou enregistrées en quête de protection. Un même pays peut connaître plusieurs de ces situations.','The preceding global and African counts establish orders of magnitude. Their distribution by country brings distinct situations into view: populations still displaced within their country and populations registered or hosted there in need of protection. A country may face several of these situations.')}</p>
      {/* Classements */}
      <Reveal anchor="forced-country-ranking" delay={30} className="bg-white border border-slate-200 p-8 md:p-10 dossier-anchor">
        <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900 mb-2">
                 {tr({"fr": "Pays d’accueil et de déplacement", "en": "Countries of asylum and displacement"},lang)}
        </h2>
        <Prose className="text-sm text-slate-500 leading-relaxed max-w-4xl mb-6" lang={lang}>{L(
            "Le classement change selon la population choisie : réfugiés accueillis, personnes déplacées à l’intérieur de leur pays ou personnes apatrides. Les barres comparent les effectifs de la série sélectionnée à sa propre échelle. Les données non renseignées ne signifient pas zéro.",
            'The ranking changes with the selected population: refugees hosted, people displaced within their own country or stateless people. Bars compare counts on the selected series’ own scale. Missing data do not mean zero.'
          )}</Prose>

        <label className="control-select population-selector"><span>{L('Population à comparer','Population to compare')}</span><select value={series} onChange={e=>setSeries(e.target.value)}>
          {[[ 'refugees',L('Réfugiés accueillis','Refugees hosted')],['conflict',L('Déplacés internes · conflits','Internally displaced · conflict')],['disaster',L('Déplacés internes · catastrophes','Internally displaced · disasters')],['stateless',L('Apatridie','Statelessness')]].map(([key,label])=><option key={key} value={key}>{label}</option>)}
        </select></label>
        {series!=='stateless'&&<AtlasJump lang={lang} layer={series==='conflict'?'deplace':series==='disaster'?'climat':'refugies'}/>}
        <Sources lang={lang} items={[['conflict','disaster'].includes(series)?idmcFigureSource:unhcrFigureSource]}/>
<div className="metric-view" data-inactive={series!=='conflict'}>        <p className="surtitre" style={{ color: 'var(--warn-ink)' }}>
          {L('Personnes déplacées par un conflit · IDMC · fin 2025', 'People displaced by conflict · IDMC · end-2025')}
        </p>
        <CompareBars lang={lang} format={fmt} rows={data.conflict.slice(0, 10).map(r=>({name:r.n,value:r.v,color:'var(--warn-ink)',href:chartProfile(lang,r.n,'m1')}))} unitTotal={data.totalConflict} />

</div><div className="metric-view" data-inactive={series!=='disaster'}>        <p className="surtitre mt-8" style={{ color: 'var(--accent-2)' }}>
          {L('Personnes déplacées par une catastrophe · IDMC · fin 2025', 'People displaced by disaster · IDMC · end-2025')}
        </p>
        <CompareBars lang={lang} format={fmt} rows={data.disaster.slice(0, 8).map(r=>({name:r.n,value:r.v,color:'var(--accent-2)',href:chartProfile(lang,r.n,'m1')}))} unitTotal={data.totalDisaster} />

</div><div className="metric-view" data-inactive={series!=='refugees'}>        <p className="surtitre mt-8" style={{ color: 'var(--ok)' }}>
          {L('Réfugiés accueillis (HCR, 2024)', 'Refugees hosted (UNHCR, 2024)')}
        </p>
        <CompareBars lang={lang} format={fmt} rows={data.refugees.slice(0, 10).map(r=>({name:r.n,value:r.v,color:'var(--ok)',href:chartProfile(lang,r.n,'m1')}))}
          unitTotal={data.totalRefugees}
          note={L(
          `Le champ statistique « refugees » du HCR comprend aussi des protections complémentaires ou temporaires selon ses catégories, non les demandes d’asile pendantes. Sur 54 pays, 52 sont renseignés en 2024, dont ${data.refugees.length} avec un effectif positif. Le total des observations disponibles est de ${fmt(data.totalRefugees)} personnes. Les Seychelles et São Tomé-et-Príncipe sont absents de cet extrait.`,
          `UNHCR’s statistical refugees category also includes complementary or temporary protection under its categories, not pending asylum claims. Of 54 countries, 52 reported in 2024, including ${data.refugees.length} positive counts. Available observations sum to ${fmt(data.totalRefugees)} people. Seychelles and São Tomé and Príncipe are missing from this extract.`
          )}
        />

        <p>{mobilityAnalysis('contraintes',lang).nationalExample}</p>
        <Sources lang={lang} items={mobilityAnalysis('contraintes',lang).nationalRefs}/>
</div><div className="metric-view" data-inactive={series!=='stateless'}>        <p className="surtitre mt-8" style={{ color: 'var(--bad)' }}>
          {L('Apatrides recensés (HCR, 2024)', 'Recorded stateless persons (UNHCR, 2024)')}
        </p>
        <CompareBars lang={lang} format={fmt} rows={data.stateless.map(r=>({name:r.n,value:r.v,color:'var(--bad)',href:chartProfile(lang,r.n,'m1')}))}
          unitTotal={data.totalStateless}
          note={L(
            "La Côte d’Ivoire concentre une part importante des effectifs recensés. Les chiffres dépendent aussi des dispositifs d’identification et d’enregistrement ; une absence d’observation ne démontre pas l’absence d’apatridie.",
            "Côte d’Ivoire accounts for a large share of recorded cases. Counts also depend on identification and registration systems; missing observations do not establish the absence of statelessness."
          )}
        />
        <Prose lang={lang}>{L('Le protocole africain relatif au droit à la nationalité et à l’éradication de l’apatridie a été adopté le 18 février 2024. Son entrée en vigueur requiert quinze dépôts ; le registre officiel ne l’indique pas en vigueur.', 'The African protocol on the right to nationality and eradication of statelessness was adopted on 18 February 2024. Entry into force requires fifteen deposits; the official register does not indicate it is in force.')}</Prose>
        <Sources lang={lang} items={[{label:L('UA · Protocole sur la nationalité et l’apatridie','AU · Nationality and statelessness protocol'),url:'https://www.au.int/index.php/en/treaties/protocol-african-charter-human-and-peoples-rights-relating-specific-aspects-right'}]}/>
</div>
        {/* Ce qu’un etat instantane masquait : la pente sur dix ans. */}
        <EditorialDepth continuous title={L('Évolution des populations suivies par le HCR · 2014–2024','Change in populations monitored by UNHCR · 2014–2024')}>
        <div className="comparison-register">
          <Prose className="text-xs text-slate-500 mb-4" lang={lang}>{L('Pour comparer les effectifs du HCR, on retient les 49 pays renseignés aux deux dates. Les autres valeurs disponibles figurent dans le tableau PDF.','To compare UNHCR counts, we use the 49 countries reporting in both years. Other available values remain in the PDF table.')}</Prose>
          <div className="editorial-columns editorial-columns--four">
            {[
              { k: 'idps', l: L('Déplacés internes suivis', 'IDPs monitored'), tone: 'figure-warn' },
              { k: 'refugees', l: L('Réfugiés accueillis', 'Refugees hosted'), tone: 'figure-ok' },
              { k: 'asylum', l: L("Demandeurs d’asile", 'Asylum seekers'), tone: 'figure-inkblue' },
              { k: 'stateless', l: L('Apatrides recensés', 'Recorded stateless'), tone: 'figure-terra' },
            ].map(x => {
              const common=Object.values(unhcrByCountry).filter(r=>[2014,2024].every(y=>Number.isFinite(r[y]?.[x.k])));
              const [a,b]=[2014,2024].map(year=>common.reduce((s,r)=>s+r[year][x.k],0));
              const mult = a ? b / a : 0;
              return (
                <div key={x.k} className="editorial-column">
                  <p className="surtitre" style={{ color: 'var(--label)' }}>{x.l}</p>
                  <div className={`text-xl font-serif font-bold tabular-nums leading-none ${x.tone}`}>{fmt(b)}</div>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-[11px] tabular-nums" style={{ color: 'var(--label)' }}>{fmt(a)} <span>(2014)</span></span>
                    <span className="text-[11px] font-bold tabular-nums ms-auto" style={{ color: mult >= 2 ? 'var(--bad)' : 'var(--ink-soft)' }}>
                      ×{mult.toFixed(1).replace('.', tr({ fr: ',', en: '.' }, lang))}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <Prose className="text-[13px] text-slate-600 leading-relaxed text-start mt-4" lang={lang}>{L(
            "Ces écarts portent sur des personnes recensées à deux dates. Un changement de l’enregistrement, du mandat de suivi ou de l’accès aux populations peut modifier les chiffres. Les déplacés internes suivis par le HCR peuvent aussi figurer dans les séries de l’IDMC.",
            "These counts refer to two dates. Registration, monitoring mandates and access to populations can affect the figures. People monitored by UNHCR may also appear in IDMC data."
            )}</Prose>
          <Sources lang={lang} items={[{label:'UNHCR · Refugee Data Finder · 2014 / 2024',url:UNHCR_SOURCE.url}]}/>
        </div></EditorialDepth>
      </Reveal>



              <CsvButton atEnd onClick={exportCSV} label={L('Mobilités contraintes (CSV)', 'Forced mobility (CSV)')} />

      <p className="orientation-lead" data-reading-bridge="protection">{L('La répartition des populations concernées renvoie aux cadres qui organisent leur protection. Les engagements internationaux et africains des États, ainsi que les procédures nationales, renseignent sur les droits reconnus. Apprécier leur accès effectif requiert également des observations relatives à l’application de ces dispositions.','The distribution of affected populations raises questions about the frameworks governing protection. States’ international and African commitments, alongside national procedures, document the recognised rights. Assessing actual access also requires evidence on the application of those provisions.')}</p>
      <section id="forced-rights" className="mobility-legal dossier-anchor"><h2>{L('Les engagements conventionnels','Treaty commitments')}</h2>
        <BandeChiffres lang={lang} chiffres={[
          { valeur: `${data.kampalaRatified}/${data.total}`,
            quoi: {fr:'dépôts enregistrés pour la Convention de Kampala',en:'recorded deposits for the Kampala Convention'},
            source: 'UA · '+treatyLists.kampala.asOf },
          { valeur: `${data.refOnly.length}`,
            quoi: {fr:'pays avec dépôt pour la Convention de 1969 seulement, parmi ces deux textes',en:'countries with a deposit for the 1969 Convention alone among the two treaties'},
            source:L('Listes de l’UA · 2019 et 2024','AU status lists · 2019 and 2024') }
        ]} />
        <p className="note-source">{L('Les dépôts concernent deux listes officielles à des dates distinctes ; ils ne renseignent pas la mise en œuvre des droits.','Deposits refer to two official lists at different dates; they do not establish implementation of rights.')}</p>
        <Sources lang={lang} items={[{label:'OUA · 1969 · art. I',url:'https://achpr.au.int/en/node/890'},...['refugees_1969','kampala'].map(k=>({label:'UA · '+treatyLists[k].asOf,url:treatyLists[k].url}))]}/>
      </section>
      <StrategicMobilityReading view="contraintes" lang={lang} />

      {/* Solutions durables */}
      <section className="mobility-reading">
        <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900 mb-2">
                 {tr({"fr": "Solutions durables pour les personnes déplacées", "en": "Durable solutions for displaced people"},lang)}
        </h2>
        <p>{L('Dans le cadre de l’asile, trois solutions sont distinguées pour les réfugiés.','In the asylum context, three solutions are distinguished for refugees.')}</p>
        <div className="editorial-columns">
          {[
            { t: L('Rapatriement volontaire', 'Voluntary repatriation'), d: L("Le retour au pays d’origine, librement consenti et dans la sécurité. Suppose que la cause du départ ait cessé — condition rarement réunie dans les situations prolongées.", 'Return to the country of origin, freely consented and in safety. Presupposes that the cause of flight has ceased — a condition rarely met in protracted situations.') },
            { t: L('Intégration locale', 'Local integration'), d: L("L’installation durable dans le pays d’asile, avec accès à un statut, au travail et aux services. Fréquente dans les faits, rarement consacrée par le droit.", 'Durable settlement in the country of asylum, with access to status, work and services. Common in fact, seldom enshrined in law.') },
            { t: L('Réinstallation', 'Resettlement'), d: L("Le transfert vers un pays tiers. Les places offertes chaque année couvrent une fraction des besoins : un dispositif de protection ciblée.", 'Transfer to a third country. The places offered each year cover a fraction of the need: a targeted protection mechanism.') },
          ].map((x, i) => (
            <div key={i} className="editorial-column">
              <span className="block font-serif font-bold text-slate-900 mb-2">{x.t}</span>
              <p className="text-xs text-slate-600 leading-relaxed text-start">{x.d}</p>
            </div>
          ))}
        </div>

      </section>

    </div>
  );
};

const TabMobilites = ({ text, lang, volet, setVolet }) => {
  const L = faireL(lang);
  const volets = MOBILITY_ORDER.map(cle=>({cle,label:VOLETS_MOBILITES[cle]}));
  // La bascule est passee en enfant au volet, qui la place sous son bandeau :
  // au-dessus du titre, elle flottait sans rien a quoi se rattacher.
  const bascule = (
    <div className="mobility-selector">

    <nav className="bascule-groupe section-switch flow-subnav mobility-subnav" aria-label={L('Thèmes des mobilités', 'Mobility topics')}>
        {volets.map(v => (
          <RouteChoice
            key={v.cle}
            href={viewPath({lang,tab:'mobilites',detail:segmentDuVolet('mobilites',v.cle,lang)})}
            onChoose={() => setVolet(v.cle)}
            current={volet===v.cle?'page':undefined}
            className="couche-btn"
            data-actif={volet === v.cle ? 'true' : 'false'} aria-label={tr(v.label,lang)}
          >
            <span className="wide-theme-label">{tr(v.label,lang)}</span><span className="narrow-theme-label">{L(({corridors:'Corridors',travail:'Travail',contraintes:'Déplacements',climat:'Climat'})[v.cle],({corridors:'Corridors',travail:'Labour',contraintes:'Displacement',climat:'Climate'})[v.cle])}</span>
          </RouteChoice>
      ))}
    </nav>
    <QuickContents lang={lang} group="mobility" topic={volet}/>
    </div>
  );

  // Les définitions complètes sont réunies dans une seule section lisible.
  // Les distinctions nécessaires à chaque graphique restent dans le récit.
  const contexte = volet==='corridors'?null:(
    <div id={volet==='climat'?'climate-context':undefined} className="mobility-definitions">
      {volet === 'climat' ? (
        <Reperes
          lang={lang}
          titre={{ fr: "Mobilités environnementales : distinctions conceptuelles",
                   en: 'Environmental mobility: conceptual distinctions' }}
          chapeau={{
            fr: "L’analyse distingue les facteurs climatiques des facteurs environnementaux plus larges, ainsi que les formes volontaires et contraintes d’immobilité. Les réponses publiques peuvent relever de l’aménagement local ou de la coopération internationale.",
            en: 'The analysis distinguishes climatic factors from wider environmental factors, as well as voluntary and involuntary immobility. Public responses can involve local planning or international cooperation.',
          }}
          notions={[
            { mot: { fr: 'Climat', en: 'Climate' },
              sens: { fr: "L’état atmosphérique moyen d’une région sur le long terme : températures, précipitations, humidité. Une sécheresse pluriannuelle en relève.",
                      en: "A region’s long-run average atmospheric state: temperature, rainfall, humidity. A multi-year drought belongs here." } },
            { mot: { fr: 'Environnement', en: 'Environment' },
              sens: { fr: "Plus large : écosystèmes, sols, eau, qualité de l’air. Une nappe épuisée par surexploitation en relève.",
                      en: 'Broader: ecosystems, soil, water, air quality. A water table drained by over-extraction belongs here.' } },
            // LA DÉFINITION AVAIT ÉTÉ ÉCRITE DANS LE CHAMP DU MOT.
            // Cette entrée portait, en guise de terme, le paragraphe entier —
            // « Un événement soudain ou lent — inondation, sécheresse… » — que
            // `sens` répétait ensuite en plus court. Le lexique affichait donc
            // un paragraphe là où les quatre autres entrées affichent un mot,
            // puis le redisait. Le terme manquant est celui que la plateforme
            // emploie partout ailleurs, jusque dans l’Observatoire : le
            // déplacement lié aux catastrophes.
            //
            // Le sens, lui, ouvrait sur quatre noms sans verbe — « Une
            // inondation, une sécheresse, un cyclone, un séisme. » — puis
            // reprenait par « elle », qui ne s’accordait avec aucun d’eux. Une
            // phrase construite ne coûte pas plus de lignes et dit ce que le
            // fragment laissait deviner.
            //
            // Une première rédaction ajoutait ici que l’IDMC « compte des
            // déplacements, non des personnes ». C’est vrai de sa série de
            // nouveaux déplacements, mais le champ que cette plateforme affiche
            // est intitulé « Déplacés internes (catastrophe) » : il porte un
            // stock de personnes. La clause a donc été retirée plutôt que
            // vérifiée à la hâte.
            { mot: { fr: 'Déplacement lié aux catastrophes', en: 'Disaster displacement' },
              sens: { fr: "Déplacement interne lié à une catastrophe soudaine ou progressive, comme une inondation, un cyclone, un séisme ou une sécheresse. Le Hub présente le stock de personnes encore déplacées à la fin de l’année.",
                      en: 'Internal displacement due to a sudden or slow-onset disaster, such as flooding, cyclones, earthquakes or drought. The Hub reports people still displaced at year-end.' } },
            { mot: { fr: 'Mobilité induite', en: 'Induced mobility' },
              sens: { fr: "Mobilité à laquelle contribuent des changements environnementaux, en interaction avec les ressources, les conditions économiques et les institutions. À exposition comparable, les possibilités de partir et de rester diffèrent.",
                      en: 'Mobility influenced by environmental changes interacting with resources, economic conditions and institutions. At comparable exposure, opportunities to move or stay differ.' } },
            { mot: { fr: 'Populations immobilisées', en: 'Trapped populations' },
              sens: { fr: "Le manque de ressources peut empêcher certaines personnes de quitter des zones à risque. L’absence de déplacement enregistré ne renseigne pas sur la possibilité réelle de partir.",
                      en: 'A lack of resources may prevent some people from leaving at-risk areas. The absence of recorded displacement does not establish whether departure was genuinely possible.' } },
          ]}
          pied={{fr:'Sources · GIEC (2022), groupe II, chap. 9 · Black et al. (2011) · Foresight (2011)',en:'Sources · IPCC (2022), WGII, ch. 9 · Black et al. (2011) · Foresight (2011)'}}

        />
      ) : volet === 'travail' ? (
        <Reperes
          lang={lang}
          titre={{ fr: "Migration de travail : définitions et droits",
                   en: 'Labour migration: definitions and rights' }}
          chapeau={{
            fr: "Ce volet présente les statistiques de la population active migrante et les engagements conventionnels en matière de protection des travailleurs. Leur application effective nécessite des observations complémentaires.",
            en: 'This section presents statistics on the migrant labour force and treaty commitments to worker protection. Assessing their implementation requires additional evidence.'
          }}
          notions={[
            { mot: { fr: 'Travailleur migrant', en: 'Migrant worker' },
              sens: { fr: "Pour l’OIT, la définition varie selon l’instrument : les conventions n° 97 et n° 143 visent notamment les personnes se déplaçant entre pays pour occuper un emploi salarié. La première partie de la n° 143 prévoit aussi des protections en situation irrégulière, tandis que sa deuxième partie traite notamment des travailleurs légalement présents.",
                      en: 'For the ILO, the definition depends on the instrument: Conventions No. 97 and No. 143 concern, in particular, people moving across countries for paid employment other than self-employment. Part I of No. 143 also addresses protections for workers in an irregular situation, while Part II concerns workers lawfully present.' } },
            { mot: { fr: 'Emploi informel', en: 'Informal employment' },
              sens: { fr: "Emploi qui n’est pas couvert, en droit ou en pratique, par les dispositifs formels pertinents de protection ou d’enregistrement. La mesure dépend du statut professionnel et des critères statistiques utilisés.",
                      en: 'Employment not covered in law or practice by relevant formal protection or registration arrangements. Measurement depends on employment status and statistical criteria.' } },
            { mot: { fr: 'Convention ratifiée', en: 'Ratified convention' },
              sens: { fr: "La ratification d’une convention de l’OIT, enregistrée dans NORMLEX, exprime le consentement de l’État à être lié par cet instrument. Les obligations conventionnelles s’appliquent selon ses conditions d’entrée en vigueur. La ratification ne démontre ni l’application effective de ces droits ni leur opposabilité en droit interne ; ce volet mesure l’engagement conventionnel.",
                      en: 'Ratification of an ILO convention, recorded in NORMLEX, expresses a state’s consent to be bound by the instrument. Treaty obligations apply in accordance with its entry-into-force provisions. Ratification proves neither the effective implementation of these rights nor their domestic enforceability; this section measures formal treaty commitments.' } },
            { mot: { fr: 'Gaspillage de compétences', en: 'Brain waste' },
              sens: { fr: "Inadéquation entre les qualifications d’une personne migrante et l’emploi exercé, qui peut notamment tenir à leur reconnaissance ou à des restrictions d’accès au marché du travail.",
                      en: 'Mismatch between a migrant’s qualifications and occupation, which may reflect credential recognition or restrictions on labour-market access.' } },
          ]}
          pied={{
            fr: "Sources : OIT, conventions n° 97 et n° 143 et base NORMLEX ; Glossaire de la plateforme pour le gaspillage de compétences.",
            en: 'Sources: ILO Conventions No. 97 and No. 143 and the NORMLEX database; this platform’s Glossary for brain waste.'
          }}
        />
      ) : volet === 'corridors' ? null : (
      <Reperes
        lang={lang}
        titre={{ fr: "Catégories juridiques et statistiques",
                 en: 'Legal and statistical categories' }}
        chapeau={{
          fr: "Le franchissement d’une frontière internationale distingue le déplacement interne de la recherche d’asile à l’étranger.",
          en: "Crossing an international border distinguishes seeking asylum abroad from internal displacement.",
        }}
        notions={[
          { mot: { fr: 'Déplacé interne', en: 'Internally displaced person' },
            // Trois fragments sans verbe se suivaient — « Chassé de chez lui,
            // resté dans son pays. Convention de Kampala (2009), seul traité
            // contraignant au monde sur cette situation. Aucune frontière
            // franchie, donc aucune statistique d’entrée nulle part. » Le
            // lecteur devait relier lui-même le statut, le texte qui le régit
            // et la conséquence statistique ; c’est précisément ce travail
            // qu’une définition doit faire à sa place.
            // Les quatre notions de ce groupe ouvrent sur un verbe — « A franchi
            // une frontière », « Exerce une activité rémunérée ». Ma première
            // reprise commençait par « Une personne chassée de chez elle », et
            // rompait seule la forme des trois autres.
            sens: { fr: "Personne contrainte de quitter son foyer ou son lieu de résidence habituelle sans franchir de frontière internationalement reconnue. Les causes incluent les conflits et les catastrophes.",
                    en: "Someone forced to leave home or habitual residence without crossing an internationally recognised border. Causes include conflicts and disasters." } },
          { mot: { fr: 'Réfugié', en: 'Refugee' },
            sens: { fr: "L’article I de la Convention de l’OUA de 1969 reprend les critères de persécution et couvre aussi la fuite hors du pays sous la contrainte d’une agression extérieure, d’une occupation, d’une domination étrangère ou de troubles graves à l’ordre public.",
                    en: "Article I of the 1969 OAU Convention covers persecution grounds and also people compelled to seek refuge outside their country by external aggression, occupation, foreign domination or events seriously disturbing public order." } },
          { mot: { fr: 'Apatride', en: 'Stateless person' },
            // « Convention de 1954, Déclaration d’Abidjan (2015). » était posée
            // seule, sans verbe, entre deux phrases construites : deux titres
            // d’instruments jetés là, que le lecteur devait rattacher lui-même
            // au statut décrit avant et à son effet décrit après.
            sens: { fr: "Personne qu’aucun État ne considère comme son ressortissant par application de sa législation (Convention de 1954). La Déclaration d’Abidjan de 2015 inscrit cette question dans le cadre régional ouest-africain.",
                    en: 'A person whom no state considers its national under the operation of its law (1954 Convention). The 2015 Abidjan Declaration situates the issue in West Africa’s regional framework.' } },
          { mot: { fr: 'Demandeur d’asile', en: 'Asylum seeker' },
            sens: { fr: "Personne qui sollicite une protection internationale et dont la demande n’a pas encore fait l’objet d’une décision définitive.",
                    en: 'A person seeking international protection whose claim has not yet received a final decision.' } },
        ]}
        colonnes={[
          { fr: 'Producteur de données', en: 'Data producer' },
          { fr: 'Population ou mesure', en: 'Population or measure' },
          { fr: 'Limites de couverture', en: 'Coverage limitations' },
        ]}
        lignes={[
          { source: { fr: 'HCR', en: 'UNHCR' },
            mesure: { fr: "Réfugiés, demandeurs d’asile, apatrides recensés, et une part des personnes déplacées internes.", en: 'Refugees, asylum seekers, recorded stateless people, and part of the internally displaced.' },
            angle: { fr: "Personnes non enregistrées par les dispositifs couverts.", en: 'People not recorded by the systems covered.' } },
          { source: { fr: 'IDMC', en: 'IDMC' },
            mesure: { fr: "Personnes encore déplacées en fin d’année, par conflit et par catastrophe, séparément.", en: 'People still internally displaced at year-end, by conflict and disaster, separately.' },
            angle: { fr: "Conditions de réinstallation et accès aux services après le retour.", en: 'Resettlement conditions and access to services following return.' } },
        ]}
        pied={{
          fr: "Une même personne peut changer de statut au cours de son parcours. Additionner les effectifs de plusieurs dates risque de la compter plusieurs fois.",
          en: "A person’s status may change during a journey. Adding counts from different dates risks counting the same person more than once.",
        }}
      />
      )}
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {volet === 'climat' ? <TabClimat text={text} lang={lang}>{bascule}</TabClimat>
        : volet === 'corridors' ? <TabCorridors text={text} lang={lang}>{bascule}</TabCorridors>
        : volet === 'travail' ? <TabLabour text={text} lang={lang}>{bascule}</TabLabour>
        : <TabForced text={text} lang={lang}>{bascule}</TabForced>}
      {contexte}
      <p id="national-thematic-evidence" className="note-source" tabIndex={-1}><a href={lang==='fr'?'/fr/donnees/sources':'/en/data/sources'}>{L('Consulter et télécharger les dossiers par pays','Browse and download country dossiers')} →</a></p>
    </div>
  );
};

const TabLabour = ({ text, lang, children }) => {
  const L = faireL(lang);
  const nm = (c) => (typeof c.name === 'string' ? c.name : (tr(c.name, lang) || c.name?.fr || ''));

  const ilo = useMemo(() => {
    const all = Object.values(countryData).flat().filter(c => c.normlex);
    const rows = all.map(c => ({
      n: nm(c), iso2:c.iso2,
      total: Number(c.normlex.total) || 0,
      fund: Number(c.normlex.fundamental) || 0,
      gov: Number(c.normlex.governance) || 0,
      tech: Number(c.normlex.technical) || 0,
      link: c.normlex.link || null,
    })).sort((a, b) => b.total - a.total);
    const complet = rows.filter(r => r.fund >= 11);
    const buckets = {};
    rows.forEach(r => { buckets[r.fund] = (buckets[r.fund] || 0) + 1; });
    return {
      rows, complet,
      buckets: Object.entries(buckets).map(([k, v]) => ({ k: Number(k), v })).sort((a, b) => a.k - b.k),
      moyenne: (rows.reduce((n, r) => n + r.total, 0) / rows.length).toFixed(1),
      total: rows.length,
    };
  }, [lang]);

  const exportCSV = () => {
    downloadCSV('african_mobility_conventions_oit.csv', toCSV(ilo.rows.map(r => ({
      pays: r.n, conventions_total: r.total, fondamentales_sur_11: r.fund,
      gouvernance: r.gov, techniques: r.tech, iso2:r.iso2, reference_year:NORMLEX_SOURCE.year, source_consulted:NORMLEX_SOURCE.consulted, date_basis:'consultation date; update date not indicated', unit:'number of ratified instruments', source_url:r.link||exportSources.normlex, comparative_table_url:NORMLEX_SOURCE.url,
    }))));
  };

  const fmt = (v) => (tr({ fr: String(v).replace('.', ','), en: String(v) }, lang));


  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader
        badge={text.headers.labour.badge}
        plate={"Pl. VI"}
        lang={lang}
        title={text.headers.labour.title}
        highlight={text.headers.labour.highlight}
        desc={text.headers.labour.desc}
        icon={Briefcase}
      />

      <BarreSection lang={lang} report={{id:'labour'}} />
      {children}
      <CsvButton atEnd onClick={exportCSV} label={L('Conventions OIT (CSV)', 'ILO conventions (CSV)')} />

      <MobilityStory lang={lang} view='travail' compact heading={false}/>
      <p className="orientation-lead">{globalContext(lang).labour} <a href={WORLD_CONTEXT.labour.source}>OIT / ILO · 2022</a>.</p>
      <LabourTrend lang={lang} exportRows={exportRows} />
      <div className="inline-reading-note" id={L('comparabilite-des-editions-statistiques','comparability-across-statistical-editions')}>
        <Prose className="text-start" lang={lang}>{L(
            "La troisième édition estimait à 14,5 millions le nombre de migrants internationaux actifs en 2019. La quatrième révise cette même année à 12,9 millions. Dans cette série révisée, l’effectif atteint 13,1 millions en 2022. Comparer directement 14,5 et 13,1 millions confondrait évolution et révision.",
            "The third edition estimated 14.5 million international migrants in the labour force in 2019. The fourth revised that same year to 12.9 million. This revised series reaches 13.1 million in 2022. Comparing 14.5 and 13.1 million directly would mix change over time with revision."
            )}</Prose>
        <Sources lang={lang} items={[
            { label: L(
                "Commission de l’UA, OIT, OIM & CEA — « Report on Labour Migration Statistics in Africa », 3e édition (données 2019), publiée le 18 novembre 2021",
                "AU Commission, ILO, IOM & ECA — \"Report on Labour Migration Statistics in Africa\", 3rd edition (2019 data), published 18 November 2021"
              ), url: "https://au.int/sites/default/files/documents/41182-doc-254_261-EN06.pdf" },
            { label: L(
                "Commission de l’Union africaine, OIT et OIM (programme JLMP, appui technique de Statistics Sweden) — « Report on Labour Migration Statistics in Africa », 4e édition (données 2022), lancée le 31 juillet 2026 au Comité technique spécialisé développement social, travail et emploi, à Windhoek.",
                "African Union Commission, ILO and IOM (JLMP programme, technical support from Statistics Sweden) — Report on Labour Migration Statistics in Africa, 4th edition (2022 data), launched on 31 July 2026 at the Specialised Technical Committee on Social Development, Labour and Employment, in Windhoek."
              ), url: "https://www.au.int/sites/default/files/documents/4th_Edi_LMSRA_EN_WEB_20260626.pdf" },
          ]}/>
      </div>
      <EditorialDepth continuous title={L('Comparaison des deux éditions statistiques du JLMP','Comparison of the two JLMP statistical editions')}>
      {/* Migration de travail : exploitation directe des deux dernieres editions. */}
<Reveal delay={25}>
        <div className="labour-supplement">
          {/* Releve comparatif : uniquement les points effectivement publies. */}
          <DataTableViewport lang={lang} className="bg-white border border-slate-200 overflow-x-auto labour-edition-viewport" label={faireL(lang)('Comparaison des éditions JLMP','Comparison of JLMP editions')}>
        <table className="w-full text-[13px]">
              <caption className="table-titre">
                {L("Rapport continental sur les statistiques de migration de travail : 3e édition (données 2019) et 4e édition (données 2022).",
                   "Continental report on labour migration statistics: 3rd edition (2019 data) and 4th edition (2022 data).")}
              </caption>
              <thead>
                <tr style={{ backgroundColor: 'var(--paper-sunk)' }}>
                  <th scope="col" className="text-start font-semibold px-4 py-2.5 text-slate-700">{L("Indicateur", "Indicator")}</th>
                  <th scope="col" className="text-end font-semibold px-4 py-2.5 text-slate-700 whitespace-nowrap">{L("3e éd. — 2019", "3rd ed. — 2019")}</th>
                  <th scope="col" className="text-end font-semibold px-4 py-2.5 text-slate-700 whitespace-nowrap">{L("4e éd. — 2022", "4th ed. — 2022")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(tr({ fr: [
                  ["Migrants internationaux dans la population active", "14,5 M (9,5 M en 2010)", "13,1 M (9,3 M en 2010)"],
                  ["Migrants en âge de travailler", "20,2 M — 77 % des migrants", "20,4 M — au moins 78 %"],
                  ["Taux d’activité des migrants internationaux en âge de travailler", "72 %", "64 %"],
                  ["Part des femmes parmi les migrants internationaux actifs", "38 % en moyenne", "37 % en moyenne"],
                  ["Concentration régionale", "—", "Ouest, Est et Sud : 76 % des migrants internationaux actifs"],
                  ["Envois de fonds — régions dominantes", "Nord 43 % + Ouest 39 % = 82 %", "Nord 45 % + Ouest 34 % = 79 %"],
                ], en: [
                  ["International migrants in the labour force", "14.5 M (9.5 M in 2010)", "13.1 M (9.3 M in 2010)"],
                  ["Working-age migrants", "20.2 M — 77% of migrants", "20.4 M — at least 78%"],
                  ["Labour force participation rate of working-age international migrants", "72%", "64%"],
                  ["Women among international migrants in the labour force", "38% on average", "37% on average"],
                  ["Regional concentration", "—", "West, East and Southern: 76% of international migrants in the labour force"],
                  ["Remittances — leading regions", "North 43% + West 39% = 82%", "North 45% + West 34% = 79%"],
                ] }, lang)).map(([k, a, b], i) => (
                  <tr key={i}>
                    <td className="px-4 py-2.5 text-slate-700">{k}</td>
                    <td className="px-4 py-2.5 text-end tabular-nums text-slate-600 whitespace-nowrap">{a}</td>
                    <td className="px-4 py-2.5 text-end tabular-nums font-semibold text-slate-900 whitespace-nowrap">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DataTableViewport>

        </div>
      </Reveal>
      </EditorialDepth>
      <p className="mobility-reading">{L('La série du JLMP décrit une population active, pas le nombre de postes occupés ni les conditions d’emploi. Pour anticiper les besoins, il faut aussi examiner la démographie et les marchés du travail.','The JLMP series describes a labour force, not the number of jobs held or employment conditions. Anticipating needs also requires examining demography and labour markets.')}</p>
      <StrategicMobilityReading view="travail" lang={lang} />
      <p className="orientation-lead" data-reading-bridge="labour">{L('Les mobilités de travail ont aussi des implications pour les économies des territoires d’origine et de résidence. Les transferts personnels en constituent une dimension. Pour apprécier leur importance, il convient de distinguer le volume reçu dans chaque pays du poids de ce montant dans son produit intérieur brut : ces deux mesures éclairent des réalités complémentaires.','Labour mobility also has implications for the economies of places of origin and residence. Personal remittances constitute one dimension. To assess their importance, distinguish the volume received by a country from its weight in that country’s GDP: the measures illuminate complementary realities.')}</p>
      <div id="labour-remittances" tabIndex={-1} className="mobility-remittance-analysis max-w-4xl mx-auto text-sm leading-relaxed">
        <h2 className="font-serif text-xl font-bold mb-2">{L('Transferts reçus : montant et poids dans l’économie','Remittances: amount and economic weight')}</h2>
        <p>{L('Pour la comparaison à millésime commun de 2024, les WDI (Banque mondiale) additionnent les transferts personnels et la rémunération des salariés selon la balance des paiements. Ces séries harmonisées ne se limitent pas aux envois de fonds effectués par des migrants résidents.','For the common-year 2024 comparison, World Bank WDI include personal transfers and compensation of employees under balance-of-payments definitions. These harmonised series are not limited to remittances sent by resident migrants.')}</p>
        <p className="note-source">{L('Exemples parmi les '+remittanceContext(lang).coverage[0].both+' pays renseignés dans les deux séries en 2024. Les deux graphiques conservent le même ordre de pays : le premier compare les montants, le second leur poids dans le PIB. Chaque graphique possède sa propre échelle.','Examples from the '+remittanceContext(lang).coverage[0].both+' countries covered by both series in 2024. Both charts keep the same country order: the first compares amounts, the second their share of GDP. Each chart uses its own scale.')}</p>
        <div className="mobility-compare">
          <MobilityBars lang={lang} unit="usd-bn" items={['eg','ng','ma','gm'].map(iso=>{const name=nm(Object.values(countryData).flat().find(c=>c.iso2===iso)),v=usdAt(iso,2024);return {label:name,href:chartProfile(lang,name),value:v,text:Number.isFinite(v)?(v/1e9).toLocaleString(lang,{maximumFractionDigits:2})+' '+L('Md USD','bn USD'):'—'}})} caption={L('Montants reçus · USD courants · 2024','Amounts received · current USD · 2024')} sources={[USD_SOURCE]}/>
          <MobilityBars lang={lang} unit="percent" items={['eg','ng','ma','gm'].map(iso=>{const c=Object.values(countryData).flat().find(c=>c.iso2===iso),v=remittanceAt(c,2024),name=nm(c);return {label:name,href:chartProfile(lang,name),value:v,text:Number.isFinite(v)?pourCent(Number(v.toFixed(1)),lang):'—'}})} caption={L('Part du PIB · 2024','Share of GDP · 2024')} sources={[remittanceReferences[0]]}/>
        </div>
        <p>{L('En 2024, l’Égypte arrive en tête en montant parmi les pays comparables, suivie du Nigeria et du Maroc ; la Gambie représente la part du PIB la plus élevée. Les montants éclairent les besoins d’infrastructures de paiement ; le ratio au PIB situe le poids des transferts dans l’économie. Il ne constitue pas une décomposition du PIB : son complément à 100 % ne mesure pas les autres composantes de la richesse produite. Les deux mesures ne renseignent pas leur répartition entre ménages ni leur contribution au développement.','In 2024, Egypt leads in amount among comparable countries, followed by Nigeria and Morocco; The Gambia has the highest GDP share. Amounts inform payment infrastructure needs; the GDP ratio shows the weight of remittances in the economy. It is not a decomposition of GDP: its complement to 100% does not measure other components of economic output. Neither measure establishes distribution among households or the contribution to development.')}</p>
        <AtlasJump lang={lang} layer="argent-usd" label={L("Atlas · Transferts : montants et part du PIB","Atlas · Remittances: amounts and GDP share")}/>
        <h3 className="reading-subheading">{L('Mesures nationales et définitions','National measures and definitions')}</h3>
        <p>{mobilityAnalysis('remittances',lang).nationalExample}</p>
        <Sources lang={lang} items={mobilityAnalysis('remittances',lang).nationalRefs}/>
        <h3 className="reading-subheading">{L('Coût des envois et accès aux services','Transfer costs and access to services')}</h3>
        <p>{globalContext(lang).remittances} <a href={WORLD_CONTEXT.remittances.source}>WDI · 2024</a>.</p>
        {mobilityAnalysis('remittances',lang).lead.map((paragraph,i)=><p key={i}>{paragraph}</p>)}
        <Sources lang={lang} items={mobilityAnalysis('remittances',lang).refs.filter(r=>!mobilityAnalysis('remittances',lang).nationalRefs.some(n=>n.url===r.url))}/>
      </div>
      <section id="labour-rights" tabIndex={-1} className="labour-policy-reading">
        <h2>{L("Intégration régionale et droits sociaux","Regional integration and social rights")}</h2>
          <div>
            <p className="surtitre">
              {L("Libre circulation et ZLECAf", "Free movement and the AfCFTA")}
            </p>
            <Prose className="text-[13px] text-slate-600 leading-relaxed text-start" lang={lang}>{L(
                "La quatrième édition du rapport JLMP avance l’hypothèse que la facilitation des mobilités contribue à la progression de la population active migrante. Au sein de la Communauté d’Afrique de l’Est, les effectifs cités passent de 1,14 million en 2008 à 2,69 millions en 2019. Les régions Ouest, Est et Sud concentrent 77,3 % des migrants internationaux du continent. Ces observations ne suffisent pas à isoler l’effet des protocoles régionaux.",
                "The fourth JLMP edition suggests facilitated mobility may contribute to growth in the migrant labour force. In the East African Community, the cited figures rise from 1.14 million in 2008 to 2.69 million in 2019. West, East and Southern Africa account for 77.3% of the continent’s international migrants. These observations do not isolate the effect of regional protocols."
              )}</Prose>
            <Prose className="text-[13px] text-slate-600 leading-relaxed text-start mt-3" lang={lang}>{L(
                "Sur le périmètre des 54 pays documentés par le Hub, les listes officielles recensent 48 dépôts pour l’accord ZLECAf (22 mai 2026), contre quatre pour le protocole sur la libre circulation des personnes (8 août 2023). À l’échelle institutionnelle de l’Union africaine, la ZLECAf compte 49 dépôts sur 55. Le contraste indique un écart d’engagement conventionnel. Les droits et les pratiques de mobilité des travailleurs relèvent également des cadres régionaux et nationaux.",
                "Within the Hub’s 54-country scope, the official lists record 48 deposits for the AfCFTA agreement (22 May 2026), compared with four for the Protocol on Free Movement of Persons (8 August 2023). Across the African Union’s institutional membership, the AfCFTA has 49 deposits out of 55. The contrast reflects a gap in formal treaty commitments. Migrant workers’ rights and mobility practices also depend on regional and national frameworks."
              )}</Prose>
            <Sources lang={lang} items={[
              {label:'UA · JLMP · 4th edition',url:'https://www.au.int/sites/default/files/documents/4th_Edi_LMSRA_EN_WEB_20260626.pdf'},
              {label:L('UA · ZLECAf · liste du 22 mai 2026','AU · AfCFTA · list dated 22 May 2026'),url:'https://au.int/sites/default/files/treaties/36437-sl-AGREEMENT_ESTABLISHING_THE_AFRICAN_CONTINENTAL_FREE_TRADE_AREA_1.pdf'},
              {label:L('UA · Libre circulation · liste du 8 août 2023','AU · Free movement · list dated 8 August 2023'),url:'https://au.int/sites/default/files/treaties/36403-sl-PROTOCOL_TO_THE_TREATY_ESTABLISHING_THE_AFRICAN_ECONOMIC_COMMUNITY_RELATING_TO_FREE_MOVEMENT_OF_PERSONS-1.pdf'}
            ]}/>
          </div>

          <div className="policy-reading-part">
            <p className="surtitre">
              {L("Couverture et portabilité de la protection sociale", "Social protection coverage and portability")}
            </p>
            <MobilityBars lang={lang} unit="percent" items={[
              {label:L('Afrique','Africa'),value:19.1,text:L('19,1 %','19.1%')},
              {label:L('Monde','World'),value:52.4,text:L('52,4 %','52.4%')}
            ]} ceiling={100} caption={L('ODD 1.3.1 · population générale · 2023','SDG 1.3.1 · general population · 2023')} sources={[{label:'ILO · World Social Protection Report 2024–26 · Fig. 2.3a',url:'https://www.ilo.org/media/593496/download#page=71'}]}/>
            <Prose lang={lang}>{L(
                "L’indicateur mesure la couverture par au moins une prestation monétaire de protection sociale dans la population générale, pas chez les seuls travailleurs migrants. La portabilité des droits demande une observation distincte : par exemple, suivre une demande de pension, de la preuve des cotisations dans le pays d’emploi au paiement dans le pays de retour.",
                "The indicator measures coverage by at least one cash social protection benefit in the general population, not migrant workers alone. Portability requires separate evidence: for instance, tracking a pension claim from proof of contributions in the country of employment to payment in the country of return."
              )}</Prose>
          </div>
      {/* Les conventions de l’OIT : la suite de la lecture des droits. */}
      <section className="mobility-reading labour-ratification-reading">
            <div className="px-6 md:px-8 pt-6 pb-5 border-b border-slate-200">
              <h3 className="font-serif font-bold text-xl md:text-2xl text-slate-900 leading-snug">
                {L("Ratification des instruments de l’OIT par pays",
                   'Ratification of ILO instruments by country')}
              </h3>
            </div>
  
            <div className="px-6 md:px-8 py-5 space-y-5 text-sm text-slate-700 leading-relaxed">
              <Prose className="text-start" lang={lang}>{L(
                "L’OIT distingue dix conventions fondamentales et le protocole de 2014 relatif à la convention sur le travail forcé. Ces instruments portent sur la liberté syndicale, la négociation collective, le travail forcé, le travail des enfants, la discrimination et la sécurité et la santé au travail. Pour connaître les recours ouverts à une personne migrante, il faut aussi examiner le droit national et les procédures accessibles.",
                "The ILO identifies ten fundamental conventions and the 2014 Protocol to the Forced Labour Convention. They address freedom of association, collective bargaining, forced labour, child labour, discrimination and occupational safety and health. The remedies available to a migrant worker also depend on domestic law and access to procedures."
                )}</Prose>
  
              <div>
                <p className="surtitre">
                  {L('Nombre d’instruments fondamentaux ratifiés', 'Number of fundamental instruments ratified')}
                </p>
          <CompareBars lang={lang} format={fmt} unit={L('pays','countries')}
            rows={ilo.buckets.map(b=>({name:b.k+'/11',value:b.v,
              color:b.k>=11?'var(--ok)':b.k>=9?'var(--warn-ink)':'var(--bad)'}))} />


                <p className="text-[11px] mt-3 leading-relaxed" style={{ color: 'var(--label)' }}>
                  <span className="surtitre">{L(`${ilo.complet.length}/${ilo.total} pays avec 11 instruments :`,`${ilo.complet.length}/${ilo.total} countries with all 11 instruments:`)}</span>{' '}
                  {ilo.complet.map(r => r.n).join(', ')}.
                </p>
              </div>
  
              <div className="aparte aparte--reserve">
                <p className="surtitre" style={{ color: 'var(--warn-ink)' }}>
                  {L('Portée des ratifications', 'Scope of ratifications')}
                </p>
                <Prose className="text-[13px] leading-relaxed text-start" style={{ color: 'var(--ink-soft)' }} lang={lang}>{L(
          "Le total des ratifications varie aussi selon l’ancienneté de l’adhésion à l’OIT et les conventions considérées. Pour étudier les droits des travailleurs migrants, vérifiez les instruments pertinents et les observations des organes de contrôle.",
          "Ratification totals also reflect length of ILO membership and the instruments counted. To assess migrant workers’ rights, consult the relevant instruments and supervisory observations."
                  )}</Prose>
              </div>
  
              <EditorialDepth title={L('Tableau complet · 54 pays','Full table · 54 countries')}>
              <DataTableViewport lang={lang} className="overflow-x-auto border border-slate-200" label={faireL(lang)('Ratifications OIT par pays','ILO ratifications by country')} sticky long>
        <table className="w-full text-[12px]">
                  <caption className="table-titre">
                    {L("Ratifications des instruments de l’OIT par pays et par catégorie.",
                       "Ratifications of ILO instruments by country and category.")}
                  </caption>
                  <thead>
                    <tr style={{ backgroundColor: 'var(--paper-sunk)' }}>
                      <th scope="col" className="text-start font-semibold px-3 py-2 text-slate-700">{L('Pays', 'Country')}</th>
                      <th scope="col" className="px-2 py-2 font-semibold text-slate-700 text-end">{L('Fondamentales', 'Fundamental')}</th>
                      <th scope="col" className="px-2 py-2 font-semibold text-slate-700 text-end">{L('Gouvernance', 'Governance')}</th>
                      <th scope="col" className="px-2 py-2 font-semibold text-slate-700 text-end">{L('Techniques', 'Technical')}</th>
                      <th scope="col" className="px-3 py-2 font-semibold text-slate-700 text-end">{L('Total', 'Total')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {ilo.rows.map(r => (
                      <tr key={r.n} className="figure-row">
                        <td className="px-3 py-1.5 text-slate-800 whitespace-nowrap">{r.n}</td>
                        <td className="px-2 py-1.5 text-end tabular-nums font-bold"
                            style={{ color: r.fund >= 11 ? 'var(--ok)' : r.fund >= 9 ? 'var(--warn-ink)' : 'var(--bad)' }}>
                          {r.fund}/11
                        </td>
                        <td className="px-2 py-1.5 text-end tabular-nums text-slate-600">{r.gov}</td>
                        <td className="px-2 py-1.5 text-end tabular-nums text-slate-600">{r.tech}</td>
                        <td className="px-3 py-1.5 text-end tabular-nums font-bold text-slate-900">{r.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </DataTableViewport>
              </EditorialDepth>
            </div>
  
            <div className="px-6 md:px-8 pb-5">
              <Sources lang={lang} items={[{
                label: L('OIT — base NORMLEX (ratifications par pays)',
                         'ILO — NORMLEX database (ratifications by country)'),
                url: NORMLEX_SOURCE.url,
              }, {label: L('OIT · Guide NORMLEX', 'ILO · NORMLEX user guide'),url:'https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A71%3A0%3A%3ANO%3A%3A%3A'}]}
                note={tr(NORMLEX_SOURCE.note,lang)} />
            </div>
      </section>
      </section>

    </div>
  );
};

const TabClimat = ({ text, lang, children }) => {
  const L = faireL(lang);
  const [filtre, setFiltre] = useReadingChoice('displacement');

  const pays = useMemo(() => Object.values(countryData).flat()
    .map(c => ({
      id:c.id,iso2:c.iso2,
      nom: tr(c.name, lang) || c.name?.fr || c.name,
      cata: c.idp_disaster,
      conflit: c.idp_conflict,
      domine:Number.isFinite(c.idp_conflict)&&Number.isFinite(c.idp_disaster)?c.idp_disaster>c.idp_conflict:null,
    })), [lang]);

  const totalCata = useMemo(() => pays.filter(c=>Number.isFinite(c.cata)).reduce((s,c)=>s+c.cata,0),[pays]);
  const totalConflit = useMemo(() => pays.filter(c=>Number.isFinite(c.conflit)).reduce((s,c)=>s+c.conflit,0),[pays]);
  const coverageCata=pays.filter(c=>Number.isFinite(c.cata)).length;
  const coverageConflit=pays.filter(c=>Number.isFinite(c.conflit)).length;
  const nbComparables=pays.filter(c=>c.domine!==null).length;
  const nbDomine=pays.filter(c=>c.domine===true).length;

  // Le filtre agit sur le classement sans rechargement : on coche, le compte
  // et la liste se refont. C’est le seul mouvement de la page, et il sert.
  const filtres = [
    { cle: 'tous',    lbl: L('Tous les États', 'All states'),                    test: () => true },
    { cle: 'domine',  lbl: L('La catastrophe devance le conflit', 'Disaster ahead of conflict'), test: (c) => c.domine },
    { cle:'nonRenseigne',lbl:L('Conflit non renseigné','Conflict not reported'),test:c=>c.conflit==null },
    ...(pays.some(c=>c.conflit===0)?[{cle:'sansConflit',lbl:L('Effectif nul enregistré pour les conflits','Zero recorded for conflict'),test:c=>c.conflit===0}]:[]),
  ];
  const actif = filtres.find(f => f.cle === filtre) || filtres[0];
  const classement = useMemo(
    () => pays.filter(actif.test).filter(c => c.cata > 0).sort((a, b) => b.cata - a.cata),
    [pays, actif]
  );
  const maxCata = classement[0]?.cata || 1;

  const exporter = () => {
    downloadCSV('african_mobility_deplacements_2025.csv', toCSV(pays.filter(actif.test).map(c => ({
      pays:c.nom,iso2:c.iso2,filtre,
      deplaces_catastrophe: c.cata,
      deplaces_conflit: c.conflit,
      catastrophe_devance_conflit:c.domine===null?'':c.domine?'oui':'non',
      source:'IDMC, GRID 2026', annee_stock:2025, source_url:exportSources.idmc, unit:'persons still displaced at year end',
    }))));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader
        badge={text.headers.climat.badge}
        plate={"Pl. VIII"}
        lang={lang}
        title={text.headers.climat.title}
        highlight={text.headers.climat.highlight}
        desc={text.headers.climat.desc}
        icon={Leaf}
      />
      {children}
      <BarreSection lang={lang} report={{id:'climate',items:pays.filter(actif.test),filter:filtre}}>
        <CsvButton onClick={exporter} label={L('Pays du filtre · fin 2025 (CSV)', 'Filtered countries · end 2025 (CSV)')} />
      </BarreSection>


      <MobilityStory lang={lang} view='climat' compact heading={false}/>
      <p className="orientation-lead">{L('Les facteurs climatiques s’inscrivent dans un ensemble environnemental plus vaste. Ils interagissent avec les ressources, les conditions socioéconomiques et les institutions, qui influencent aussi les possibilités de rester ou de partir. Les données sur les catastrophes ne mesurent donc pas à elles seules les mobilités attribuables au climat.','Climatic factors belong to a wider environmental context. They interact with resources, socioeconomic conditions and institutions, which also influence the possibilities of staying or moving. Disaster-related data therefore do not by themselves measure mobility attributable to climate.')}</p>
      <section id="climate-stock" className="mobility-proof dossier-anchor">
        <h2>{L('Déplacements internes : catastrophes et conflits','Internal displacement: disasters and conflict')}</h2>
        <p>{globalContext(lang).displacement}</p>
        <p>{L(`Dans ${nbDomine} des ${nbComparables} pays renseignés pour les deux causes, le stock lié aux catastrophes dépasse celui lié aux conflits ; dans les ${nbComparables-nbDomine} autres, il est inférieur ou égal. Les ${pays.length-nbComparables} pays sans les deux observations sont exclus de cette comparaison. Les catastrophes comprennent aussi les séismes.`,`In ${nbDomine} of ${nbComparables} countries reporting both causes, disaster-related displacement exceeds conflict-related displacement; in the other ${nbComparables-nbDomine}, it is lower or equal. The ${pays.length-nbComparables} countries lacking both observations are excluded from this comparison. Disasters also include earthquakes.`)}</p>
        <MobilityBars lang={lang} items={[
          {label:L('Catastrophes','Disasters'),variable:'disaster',value:totalCata,text:formatNumber(totalCata,lang)},
          {label:L('Conflits','Conflict'),variable:'conflict',value:totalConflit,text:formatNumber(totalConflit,lang)}
        ]} caption={L(`IDMC · sommes observées de personnes encore déplacées fin 2025 · catastrophes ${coverageCata}/${pays.length} ; conflits ${coverageConflit}/${pays.length} pays renseignés`,`IDMC · sums of observed people still displaced at end-2025 · disasters ${coverageCata}/${pays.length}; conflict ${coverageConflit}/${pays.length} countries reported`)} sources={[idmcFigureSource]}/>
      </section>
      {/* Le classement, et son filtre en direct. */}
      <Reveal anchor="climate-country-ranking" className="bg-white border border-slate-200 p-8 md:p-10 dossier-anchor">
        <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900 mb-2">
          {L('Déplacements internes par pays', 'Internal displacement by country')}
        </h2>
        <Prose className="text-sm text-slate-700 leading-relaxed text-start max-w-4xl mb-5" lang={lang}>{L(
          "Le classement porte sur les personnes encore déplacées dans leur pays à la fin de 2025. Comme les catastrophes incluent les séismes, aucun lien climatique individuel ne peut en être déduit. La coexistence des deux causes ne démontre pas un cumul pour les mêmes ménages. Une donnée manquante ne signifie pas zéro.",
          "The ranking counts people still displaced within their country at the end of 2025. Because disasters include earthquakes, individual climate attribution is not possible. Both causes in a country do not establish overlap among households. Missing data do not mean zero."

        )}</Prose>

        <AtlasJump lang={lang} layer="climat"/>
        <div className="control-and-count">
          <label className="control-select"><span>{L('Filtrer le classement','Filter the ranking')}</span><select value={filtre} onChange={e=>setFiltre(e.target.value)}>{filtres.map(f=><option key={f.cle} value={f.cle}>{f.lbl}</option>)}</select></label>
          <span className="note-source" role="status">{L('Effectifs positifs','Positive counts')} · {classement.length} / {pays.filter(actif.test).length}</span>
        </div>
        {classement.length===0&&<p role="status">{L('Aucun effectif positif dans cette sélection.','No positive count in this selection.')}</p>}
        <p className="note-source">{L('Les barres classent les pays dont le stock lié aux catastrophes est positif. Sous chaque nom figure le stock lié aux conflits, lorsqu’il est renseigné : cette valeur est un repère distinct et ne s’ajoute pas à la barre.','The bars rank countries with a positive disaster-related stock. Below each country name is the conflict-related stock, where reported: it is a separate reference value and is not added to the bar.')}</p>
        <Sources lang={lang} items={[idmcFigureSource]}/>
        {[classement.slice(0,10),classement.slice(10)].map((rows,i)=>{
          const list=<ol className="space-y-1.5 climate-ranking-list" start={i?11:1}>
          {rows.map(c => (
            <li key={c.id} className="flex items-center gap-3">
              <span className="text-[11px] w-6 text-end shrink-0 tabular-nums" style={{ color: 'var(--label)' }}>{classement.findIndex(r=>r.cata===c.cata)+1}</span>
              <span className="text-xs font-bold text-slate-800 w-24 sm:w-40 shrink-0 break-words"><a className="chart-country-link" href={chartProfile(lang,c.nom,'m1')}>{c.nom}</a><small className="block font-normal text-slate-500">{L("Conflit : ","Conflict: ")}{Number.isFinite(c.conflit)?formatNumber(c.conflit,lang):"—"}</small></span>
              <span className="flex-1 h-2.5 rounded-sm overflow-hidden" style={{ backgroundColor: 'var(--paper-sunk)' }}>
                <span className="block h-full bar-fill" style={{ width: (100 * c.cata / maxCata) + '%', backgroundColor: 'var(--accent)' }} />
              </span>
              <span className="text-xs font-bold text-slate-700 w-16 sm:w-24 text-end shrink-0 tabular-nums">{formatNumber(c.cata, lang)}</span>
            </li>
          ))}
        </ol>;
          return i?(rows.length>0&&<EditorialDepth key={filtre} title={L('Autres pays renseignés','Other reported countries')+' ('+rows.length+')'}>{list}</EditorialDepth>):<React.Fragment key="first">{list}</React.Fragment>;
        })}
      </Reveal>

      <p>{mobilityAnalysis('climat',lang).nationalExample}</p>
      <Sources lang={lang} items={mobilityAnalysis('climat',lang).nationalRefs}/>
      <p className="orientation-lead" data-reading-bridge="climate">{L('La distribution des effectifs met en lumière des écarts nationaux, sans établir à elle seule leurs causes. Les sources nationales et les enquêtes de terrain permettent d’approfondir cette lecture en documentant les vulnérabilités, les ressources des ménages et les possibilités de rester ou de partir.','The distribution of counts highlights national differences without establishing their causes. National sources and field studies allow this analysis to be extended to vulnerabilities, household resources and opportunities to remain or leave.')}</p>
      <FieldNotes lang={lang} topic="climate"/>
      <StrategicMobilityReading view="climat" lang={lang} />

    </div>
  );
};

const TabCorridors = ({ text, lang, children }) => {
  const L = faireL(lang);

  const {data:corridorContent,failed:corridorFailed}=useCorpusRecord('corridors');
  const rangs=useMemo(()=>corridorContent?.rankedCorridors(2024,30)||[],[corridorContent]);
  const exporterCorridors=()=>{if(corridorContent)downloadCSV('amh_corridors_1990-2024.csv',toCSV(corridorContent.corridorCsvRows()))};
  return (
    <div className="corridor-reading-flow space-y-8 animate-in fade-in duration-500">
      <PageHeader {...sectionIntro("corridors",lang)} lang={lang} icon={GitMerge}/>

      {corridorContent&&<BarreSection lang={lang} report={{id:'corridors',items:rangs}}>
        <CsvButton onClick={exporterCorridors}
                   label={L('Matrice bilatérale complète (CSV)', 'Full bilateral matrix (CSV)')} />
      </BarreSection>}
      {children}
      {/* Ce que valent 64 % : la meme mesure, pour toutes les regions. La
          publication d'UN DESA la donne region par region ; on la pose sans
          trier, et l'ordre place l'Europe devant l'Afrique. */}
      <section id="corridor-global-context" tabIndex={-1} className="mobility-reading corridor-panorama">
        <span className="corridor-chapter-label">{L("01 · Échelle continentale","01 · Continental scale")}</span>
        <h2>{L('Les mobilités africaines dans le contexte mondial','African mobility in the global context')}</h2>
        <p>{globalContext(lang).originFull} {L('Pour situer cette majorité, il importe également de distinguer les destinations du reste du stock.','Understanding this majority also requires distinguishing the destinations of the remaining stock.')}</p>
        <figure className="corridor-panorama-figure">
          <figcaption>{L('Où résident les migrants internationaux originaires des 54 pays ?','Where do international migrants from the 54 countries live?')}</figcaption>
          <div className="corridor-panorama-total"><strong>{formatNumber(Math.round(INTRA_AFRICAIN_UA.partants/1e5)/10,lang)} {L('millions','million')}</strong><span>{L('de migrants internationaux à mi-2024, toutes destinations confondues','international migrants at mid-2024, across all destinations')}</span></div>
          <div className="corridor-panorama-share" role="img" aria-label={L(`${formatNumber(INTRA_AFRICAIN_UA.part,lang)} % dans un autre des 54 pays ; ${formatNumber(INTRA_AFRICAIN_UA.partHorsContinent,lang)} % hors des 54 pays.`,`${formatNumber(INTRA_AFRICAIN_UA.part,lang)}% in another of the 54 countries; ${formatNumber(INTRA_AFRICAIN_UA.partHorsContinent,lang)}% outside the 54 countries.`)}>
            <i style={{width:INTRA_AFRICAIN_UA.part+'%'}}/><i style={{width:INTRA_AFRICAIN_UA.partHorsContinent+'%'}}/>
          </div>
          <dl className="corridor-panorama-breakdown">
            <div><dt>{L('Dans un autre des 54 pays','In another of the 54 countries')}</dt><dd><strong>{formatNumber(INTRA_AFRICAIN_UA.part,lang)} %</strong><span>{formatNumber(Math.round(INTRA_AFRICAIN_UA.dansUnAutreEtatUA/1e5)/10,lang)} {L('millions de personnes','million people')}</span></dd></div>
            <div><dt>{L('Hors des 54 pays','Outside the 54 countries')}</dt><dd><strong>{formatNumber(INTRA_AFRICAIN_UA.partHorsContinent,lang)} %</strong><span>{formatNumber(Math.round(INTRA_AFRICAIN_UA.horsDuContinent/1e5)/10,lang)} {L('millions de personnes','million people')}</span></dd></div>
          </dl>
          <DestinationDistribution lang={lang} omitIntra/>
          <div className="corridor-panorama-history">
            <span>{L('Évolution de la part intra-africaine','Change in the intra-African share')}</span>
            <ol>{INTRA_AFRICAIN_UA.serie.map(({annee,part})=><li key={annee}><bdi>{formatNumber(part,lang)} %</bdi><small>{annee}</small></li>)}</ol>
          </div>
          <Sources lang={lang} items={[{label:L("Calculs du Hub à partir de UN DESA · International Migrant Stock 2024, tableau 1","Hub calculations from UN DESA · International Migrant Stock 2024, Table 1"),url:SOURCE_MONDE.url}]}/>
        </figure>
        <p>{L(`Le stock intra-africain a augmenté de ${formatNumber(INTRA_AFRICAIN_UA.croissanceIntra.de2020,lang)} % depuis 2020. Cette progression indique une hausse de la population migrante résidente, sans permettre de déduire le nombre de départs ou de passages frontaliers sur la période.`,`The intra-African stock increased by ${formatNumber(INTRA_AFRICAIN_UA.croissanceIntra.de2020,lang)}% since 2020. This growth indicates an increase in the resident migrant population; it does not establish the number of departures or border crossings over the period.`)}</p>
        <p className="corridor-measure-note">{L('Le dénominateur est l’ensemble des migrants internationaux originaires des 54 pays étudiés, et non la population totale du continent. La part de 64 % publiée par UN DESA pour l’Afrique subsaharienne correspond à un périmètre plus restreint.','The denominator is the entire international migrant population originating in the 54 countries studied, not the continent’s total population. The 64% share published by UN DESA for sub-Saharan Africa refers to a narrower geographical scope.')}</p>
      <EuropeanAdministrativeEvidence lang={lang}/>
</section>
      <section className="corridor-country-chapter">
      <span className="corridor-chapter-label">{L('02 · Relations entre pays','02 · Relations between countries')}</span>
      <h2>{L('Explorer les relations migratoires entre territoires','Explore migration relationships between territories')}</h2>
      <p>{L('À l’intérieur du continent, la géographie des mobilités peut être étudiée à trois niveaux : les populations résidentes entre pays, les destinations de protection et les espaces de circulation suivis. Chaque carte emploie une mesure distincte. Le premier mode permet de comparer les stocks dans les deux sens sur une même période, de 1990 à 2024.','Within the continent, the geography of mobility can be examined at three levels: populations residing across countries, protection destinations and monitored areas of circulation. Each map uses a distinct measure. The first view compares stocks in both directions over the same period, from 1990 to 2024.')}</p>
      <p className="orientation-lead">{L('Un stock bilatéral décrit les personnes d’une origine donnée qui résident dans un autre pays à une date précise. Le suivi de flux documente les passages pendant une période ; un itinéraire observé ne démontre pas une installation durable. Ces mesures se complètent, mais ne s’additionnent pas.','Bilateral stock describes people of a given origin who live in another country at a reference date. Flow monitoring records crossings during a period; an observed route does not establish long-term settlement. These measures complement one another, but cannot be added together.')}</p>

      <p className="orientation-lead" data-reading-bridge="corridors">{L('Du continent aux relations bilatérales, le regroupement régional de la première carte situe la distribution des stocks disponibles entre cinq régions. Les filtres par pays prolongent cette lecture en précisant les lieux d’origine et de résidence.','From continent to bilateral relationships, the first map’s regional grouping situates reported stocks across five regions. Country filters extend this analysis to particular places of origin and residence.')}</p>
      <AtlasRoutes lang={lang} corridorContent={corridorContent} corridorFailed={corridorFailed} focal/>
      </section>
      <section id="corridor-field-observations" tabIndex={-1} className="corridor-field-chapter">
      <span className="corridor-chapter-label">{L('03 · Données nationales','03 · National data')}</span>
      <h2>{L('Données nationales, mobilités et limites de mesure','National data, mobility and measurement limitations')}</h2>
      <p>{L('Les statistiques nationales complètent l’analyse des stocks bilatéraux en renseignant des dimensions distinctes : lieu de naissance ou nationalité, changements de résidence au sein des États, motifs de migration et franchissements des frontières.','National statistics complement bilateral stock analysis by documenting distinct dimensions: birthplace or citizenship, changes of residence within countries, reasons for migration, and border crossings.')}</p>
      <MobilityStory lang={lang} view="corridors" compact heading={false}/>
      <p>{L('Ces séries nationales relèvent de dispositifs d’observation différents. Leurs effectifs ne s’additionnent pas : la comparaison doit tenir compte de la population, de l’unité de compte et de la période retenues.','These national series draw on different observation systems. Their counts cannot be added together; comparisons must account for the population, counting unit and reference period.')}</p>
      <EditorialDepth continuous title={L('Mobilités observées sur le terrain · Afrique du Sud, Maroc, Ghana et Ouganda','Mobility observed on the ground · South Africa, Morocco, Ghana and Uganda')}>
        <FieldNotes lang={lang} topic="internal"/>
        <Ghana lang={lang} exportRows={exportRows}/>
        <FieldNotes lang={lang} topic="borders" exportRows={exportRows}/>
      </EditorialDepth>
      </section>
      <Reperes
        lang={lang}
        titre={{ fr: "Corridors, routes et stocks bilatéraux",
                 en: 'Corridors, routes and bilateral stocks' }}
        chapeau={{
          fr: "Un corridor est un espace de relations et de mobilités. Sa composante résidentielle peut être approchée par les stocks bilatéraux ; les trajets et circulations demandent d’autres observations.",
          en: 'A corridor is a space of relationships and mobilities. Its residential component can be approximated through bilateral stocks; journeys and circulation require other observations.'
        }}
        notions={[
          { mot: { fr: 'Corridor', en: 'Corridor' },
            sens: { fr: "Un espace de mobilité entre territoires. Le stock bilatéral estime le nombre de migrants d’une origine résidant dans une destination ; il laisse hors champ de nombreux séjours temporaires et allers-retours.",
                    en: 'A space of mobility between territories. Bilateral stock estimates migrants of a given origin living in a destination; it misses many temporary stays and round trips.' } },
          { mot: { fr: 'Route', en: 'Route' },
            sens: { fr: "Une route désigne un itinéraire ou un espace de circulation qui peut être étudié par des observations de terrain. Ces observations renseignent sur les mouvements, sans mesurer à elles seules l’installation dans un pays.",
                    en: 'A route is an itinerary or area of circulation that may be studied through field observations. Such observations describe movement rather than measuring settlement in a country.' } },
          { mot: { fr: 'Stock bilatéral', en: 'Bilateral stock' },
            sens: { fr: "Chaque cellule de la matrice origine × résidence publiée par UN DESA indique un effectif estimé. L’origine correspond généralement au pays de naissance, parfois à la citoyenneté. Les valeurs de l’édition 2024 sont des estimations à huit dates.",
                    en: 'Each cell of the UN DESA origin × residence matrix gives an estimated count. Origin generally uses birthplace, sometimes citizenship. The 2024 edition provides estimates at eight dates.' } },
          { mot: { fr: 'Suivi de flux', en: 'Flow monitoring' },
            sens: { fr: "Le suivi de flux repose sur le comptage ou l’échantillonnage répété des passages à des points suivis. Les dispositifs nationaux et de l’OIM couvrent aussi des circulations intracontinentales, avec des périmètres hétérogènes.",
                    en: 'Flow monitoring is based on repeated counts or samples of movements at monitored points. National and IOM monitoring also cover intra-continental circulation, with heterogeneous coverage.' } },
        ]}
        pied={{
          fr: "Un stock décrit une population résidente à une date ; un suivi de flux documente les passages pendant une période. Les deux grandeurs se complètent mais ne s’additionnent pas.",
          en: 'A stock describes a resident population at a reference date; flow monitoring documents crossings over a period. These measures complement each other but cannot be added.'
        }}
      >
        <p>{L('Une personne née au Mali et résidant en Côte d’Ivoire peut être comptabilisée dans le stock Mali–Côte d’Ivoire sans avoir franchi la frontière pendant l’année de référence. À l’inverse, un passage frontalier observé ne démontre pas une installation durable.','A person born in Mali and living in Côte d’Ivoire may be counted in the Mali–Côte d’Ivoire stock without having crossed the border during the reference year. Conversely, an observed border crossing does not establish long-term settlement.')}</p>
        <Prose className="orientation-lead" lang={lang}>{L('Pour comparer les passages observés, vérifiez les postes de suivi, les périodes et les itinéraires couverts. Les temps d’attente et les coûts éclairent notamment les circulations commerciales.','Comparing observed crossings requires knowing the monitored posts, periods and routes covered. Waiting times and costs help explain trade mobility.')}</Prose>
      <Sources
        lang={lang}
        items={[
          { label: L('UN DESA — International Migrant Stock 2024, tableaux de stocks bilatéraux',
                     'UN DESA — International Migrant Stock 2024, bilateral stock tables'),
            url: 'https://www.un.org/development/desa/pd/content/international-migrant-stock' },
          { label: L('OIM — Rapport sur les migrations dans le monde 2026, chapitre Afrique',
                     'IOM — World Migration Report 2026, Africa chapter'),
            url: 'https://worldmigrationreport.iom.int/' },
          { label: L('OIM — Global Overview of Migration Routes, janvier-avril 2026',
                     'IOM — Global Overview of Migration Routes, January-April 2026'),
            url: 'https://dtm.iom.int/global-overview-of-migration-routes-portal' },
          { label: L('MIDEQ — Corridor Burkina Faso – Côte d’Ivoire, programme de recherche',
                     'MIDEQ — Burkina Faso – Côte d’Ivoire corridor, research programme'),
            url: 'https://www.mideq.org/en/migration-corridors/burkina-faso-cote-divoire/' },
        ]}
      />
      </Reperes>
      <EditorialDepth continuous title={L('Comparaisons internationales : régions du monde et séries européennes','International comparisons: world regions and European series')}>
      <section className="mobility-reading">
        <h3 data-chapter="" id={L("rester-dans-sa-region-lafrique-parmi-les-autres","staying-within-ones-region-africa-among-the-others")} className="text-xl md:text-2xl font-serif font-bold text-slate-900 mb-2">
          {L("Part des migrants internationaux résidant dans leur région d’origine",
             "International migrants residing within their region of origin")}
        </h3>
        <Prose className="text-sm text-slate-600 mb-5" lang={lang}>{L(
          "UN DESA calcule, pour chacune des régions du monde, la part des migrants internationaux qui résident dans un autre pays de leur région d’origine. La moyenne mondiale s’établit à 45 %.",
          "For each world region, UN DESA calculates the share of international migrants residing in another country within their region of origin. The global share is 45%."
        )}</Prose>

        <ReservePerimetre lang={lang} />

        <CompareRegions
          lignes={RESTE_DANS_SA_REGION} champ="part" lang={lang}
          repere={MONDE_2024.intraRegional}
          titre={L("Parmi les migrants internationaux originaires de la région, part résidant dans un autre pays de cette région",
                   "Share of international migrants from the region living in another country of that region")}
        />

        <Prose className="text-sm text-slate-600 mt-5" lang={lang}>{L(
          "En 2024, 64 % des migrants internationaux originaires d’Afrique subsaharienne résidaient dans cette même région. En incluant l’Afrique du Nord parmi les pays d’origine et de destination, la part obtenue pour les 54 pays est de 54,4 %.",
          "In 2024, 64% of international migrants from sub-Saharan Africa lived within that region. Including North Africa among both origins and destinations gives a share of 54.4% across the 54 countries."
        )}</Prose>

        {/* LA PHRASE LA PLUS LONGUE DU SITE — soixante-douze mots — était une
            ÉNUMÉRATION forcée en une seule phrase : cinq corridors et leurs
            effectifs, séparés par des virgules. Une énumération se lit en
            liste, pas en période.
            Et elle recopiait à la main `CORRIDORS_INTERREGIONAUX`, importé mais
            jamais rendu : les cinq couples et leurs cinq chiffres existaient en
            donnée, et la prose les redisait — deux endroits à tenir d'accord,
            pour un texte qu'on ne pouvait pas lire d'un trait. */}
        <Prose className="text-sm text-slate-600 mt-4" lang={lang}>{L(
          "Les cinq plus grands stocks entre régions proviennent du même jeu de données. Ils sont classés selon le nombre de personnes résidant dans une région autre que leur région d’origine.",
          "The five largest stocks between regions come from the same dataset. They are ranked by the number of people living in a region other than their origin region."
        )}</Prose>
        <ol className="corridors-monde">
          {CORRIDORS_INTERREGIONAUX.map(({ de, vers, personnes }) => (
            <li key={`${de}-${vers}`}>
              <span className="corridors-monde-route">
                {tr(REGIONS_DESA[de], lang)} <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" /> {tr(REGIONS_DESA[vers], lang)}
              </span>
              <span className="corridors-monde-poids tabular-nums">
                {formatNumber(personnes / 1_000_000, lang)} {L('millions', 'million')}
              </span>
            </li>
          ))}
        </ol>
        <Prose className="text-sm text-slate-600 mt-4" lang={lang}>{L(
          `Pour tous les autres corridors interrégionaux, y compris celui qui relie l’Afrique subsaharienne à l’Europe, le stock de 2024 reste sous les ${formatNumber(SEUIL_AUTRES_CORRIDORS / 1_000_000, lang)} millions.`,
          `For every other inter-regional corridor — including the one linking Sub-Saharan Africa to Europe — the 2024 stock remains below ${formatNumber(SEUIL_AUTRES_CORRIDORS / 1_000_000, lang)} million.`
        )}</Prose>

        <Sources lang={lang} items={[{ label: tr(SOURCE_MONDE.label, lang), url: SOURCE_MONDE.url }]}
                 note={L("Le seuil de 7 millions est celui que la publication indique pour l’ensemble des corridors qu’elle ne détaille pas ; elle ne donne pas la valeur du corridor Afrique subsaharienne – Europe.",
                         "The 7-million threshold is the one the publication gives for all corridors it does not itemise; it does not report a value for the Sub-Saharan Africa – Europe corridor.")} />
      </section>
<section className="space-y-2">
        <h3 data-chapter="" className="font-serif text-xl font-bold">{tr({"fr":"Union européenne · titres de séjour et asile","en":"European Union · residence permits and asylum"},lang)}</h3>
        <Prose lang={lang}>{tr({"fr":"En 2025, les pays de l’UE ont délivré 3,9 millions de premiers titres de séjour à des ressortissants de pays tiers, dont 202 100 à des ressortissants marocains. Eurostat recense séparément 669 710 premières demandes d’asile, toutes nationalités confondues. Eurostat comptabilise les autorisations de séjour d’au moins trois mois. Ces séries administratives distinctes ne s’additionnent pas.","en":"In 2025, EU countries issued 3.9 million first residence permits to non-EU citizens, including 202,100 to Moroccan citizens. Eurostat separately recorded 669,710 first-time asylum applications across all nationalities. Eurostat counts authorisations to stay for at least three months. The two administrative series cannot be added together."},lang)}</Prose>
        <Sources lang={lang} items={[{"label":"Eurostat — First residence permits in the EU, 2025","url":"https://ec.europa.eu/eurostat/en/web/products-eurostat-news/w/ddn-20260911-2"},{"label":"Eurostat — Asylum and temporary protection trends, 2014–2025","url":"https://ec.europa.eu/eurostat/web/products-eurostat-news/w/edn-20260619-1"}]} />
      </section>
</EditorialDepth>
      <AtlasJump lang={lang} layer="corridors"/>






    </div>
  );
};

export default TabMobilites;
