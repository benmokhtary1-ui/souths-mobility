import DataTableViewport from './DataTableViewport.jsx';
import {PageExport} from './PageExports.jsx';
import {ghanaSeries,ghanaURL} from "./data/measurement.js";
import {ArrowUpRight} from 'lucide-react';
import React, {useState} from 'react';
import {faireL,tr} from './i18n/tr';
import {countryData} from './data/countries.js';
import './readings.css';
import './data-visuals.css';
import {median,fieldSources,voices,voicesURL,ugandaURL,ugandaBorders,statsSA,igadURL,labourURL,labourSeries,surveyCSV} from './data/africanEvidence.js';
import MenuSheet from './MenuSheet.jsx';
import {comparison,measures,pairs,producers,comparisonSources,questions,matchedMeasurePairs,measureUnit} from './data/comparisons.js';

const countries=Object.entries(countryData).flatMap(([region,list])=>list.map(c=>({...c,region})));
const name=(c,lang)=>tr(c.name,lang)||c.name.fr;
const link=(url,label)=><a href={url} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={15} aria-hidden="true" style={{display:"inline-block",verticalAlign:"middle"}}/></a>;
import Sources from './Sources.jsx';
const topics=[
  ['support','Soutien à la libre circulation régionale','Support for regional free movement'],
  ['difficult','Frontières difficiles à franchir pour travailler ou commercer','Crossing borders for work or trade seen as difficult'],
  ['lot','A beaucoup envisagé d’émigrer','Considered emigrating a lot']
];
export const opinionLayers=topics.map(([key,fr,en],i)=>({
  cle:['opinion','frontieres','aspirations'][i],
  question:[
    {fr:'Soutien à la libre circulation régionale',en:'Support for regional free movement'},
    {fr:'Difficultés perçues de franchissement des frontières',en:'Perceived difficulties crossing borders'},
    {fr:'Intentions d’émigration',en:'Emigration intentions'}
  ][i],
  ind:()=>({key,label:{fr,en},unit:'%',get:c=>voices[c.iso2]?.[key]??NaN,
    hint:{fr:'Afrobarometer · 2024–2025 · 38 pays · figure '+(7+i),en:'Afrobarometer · 2024–2025 · 38 countries · Figure '+(7+i)},
    plain:[
      {fr:'Part des adultes interrogés favorables à la liberté de vivre et de travailler dans un autre pays de la région. La question porte sur un principe, indépendamment des formalités en vigueur.',en:'Adults who favour the freedom to live and work elsewhere in the region. This is a policy preference, distinct from entry rules.'},
      {fr:'Part jugeant le passage difficile ou très difficile. Le pays est celui de l’enquête. La réponse ne désigne ni un poste-frontière ni une destination.',en:'Share describing crossing as difficult or very difficult. The map locates the survey, not a destination or border post.'},
      {fr:'Part ayant beaucoup réfléchi à une installation à l’étranger. Le calendrier, la destination et la réalisation du départ restent inconnus.',en:'Share who have thought a lot about moving abroad. Timing, destination and actual departure remain unknown.'}
    ][i]})
}));

export function SurveyPanel({lang,iso,exportRows}) {
  const L=faireL(lang);
  const [pick,setPick]=useState('ma');
  const selected=iso||pick;
  const row=voices[selected];
  const Tag=iso?'div':'section';
  const Heading=iso?'h3':'h2';
  return <Tag className="evidence-panel" id={iso?undefined:L('perceptions-des-mobilites','perceptions-of-mobility')}>
    <Heading data-chapter={iso?undefined:''}>{iso?L('Perceptions des mobilités','Perceptions of mobility'):L('Perceptions des mobilités · enquête Afrobarometer','Perceptions of mobility · Afrobarometer survey')}</Heading>
    {!iso && <>
      <p>{L('Dans les 38 pays enquêtés en 2024–2025, 45 % des adultes en moyenne ont envisagé d’émigrer, dont 25 % qui y ont beaucoup pensé. Les autres modalités et les éventuelles non-réponses représentent le complément de 55 %. Sur les 31 pays également interrogés en 2016–2018, cette dernière part est passée de 18 à 25 %.','Across 38 countries surveyed in 2024–2025, 45% of adults on average considered emigrating, including 25% who gave it a lot of thought. Other responses and any non-responses account for the remaining 55%. Across 31 countries also surveyed in 2016–2018, the latter share rose from 18% to 25%.')}</p>
      <select aria-label={L('Pays de l’enquête','Survey country')} value={pick} onChange={e=>setPick(e.target.value)}>
        {countries.filter(c=>voices[c.iso2]).sort((a,b)=>name(a,lang).localeCompare(name(b,lang))).map(c=><option key={c.iso2} value={c.iso2}>{name(c,lang)}</option>)}
      </select>
    </>}
    {row ? <dl className="voice-bars" aria-live="polite">{topics.map(([k,fr,en])=>{
      const mid=median(Object.values(voices).map(v=>v[k]));
      return <div key={k}>
        <dt>{L(fr,en)}</dt>
        <dd><bdi>{row[k]} %</bdi></dd>
        <dd className="voice-meter" aria-hidden="true">
          <span style={{width:row[k]+'%'}}/><i style={{insetInlineStart:mid+'%'}}/>
        </dd>
        <dd className="voice-key">{L('Médiane des 38 pays','38-country median')} · <bdi>{mid.toLocaleString(lang)} %</bdi></dd>
      </div>;
    })}</dl> :
      <p>{L('Ce pays ne figure pas dans les 38 enquêtes de cette série.','This country is outside this series of 38 surveys.')}</p>}
    {row && <p>{L('Le trait sur chaque barre indique la médiane des 38 pays ; il ne s’agit pas d’une moyenne pondérée par la population.','The marker on each bar indicates the 38-country median, rather than a population-weighted average.')}</p>}
    {row && <small>{L('Adultes interrogés en 2024–2025. Les petites différences peuvent relever de l’incertitude d’échantillonnage. Ces réponses ne permettent pas de compter les départs.','Adults surveyed in 2024–2025. Small gaps may reflect sampling uncertainty. Responses cannot be used to count departures.')}</small>}
    {iso && fieldSources.filter(s=>s[0]===iso).map(s=><p key={iso}>{link(s[3],s[1])} · {lang==="en"?s[5]:s[4]}</p>)}
    <Sources lang={lang} items={[{url:voicesURL+'#page=15',label:'Afrobarometer · African Insights 2026 · fig. 7–11'}]}/>
    {exportRows && <PageExport><button type="button" onClick={()=>exportRows('Afrobarometer_R10.csv',countries.map(c=>({iso2:c.iso2,country:name(c,lang),surveyed:!!voices[c.iso2],period:'2024-2025',...surveyCSV(c.iso2),source:voicesURL})))}>
      {L('Enquête · CSV','Survey · CSV')}</button></PageExport>}
    {!iso && <div className="evidence-inline-note"><strong>{L('Variables de l’enquête','Survey variables')}</strong>
      <p>{L('Les colonnes support et limit opposent libre circulation et limitation des passages. Easy et difficult regroupent les réponses faciles et difficiles, y compris les extrêmes. Lot, some et little indiquent combien les personnes ont pensé à émigrer. Chaque chiffre est un pourcentage publié, arrondi séparément. Les réponses résiduelles sont exclues des colonnes. Les 16 lignes vides signalent une absence de couverture.','Support and limit are preferences on regional movement. Easy and difficult include very easy and very difficult. Lot, some and little measure how much people have thought about emigrating. Each percentage is rounded separately. Other answers are omitted. Empty fields mark the 16 countries outside the survey.')}</p>
    </div>}
  </Tag>;
}

export function LabourTrend({lang,exportRows}){
  const L=faireL(lang);
  const [year,setYear]=useState(2022);
  const row=labourSeries.find(r=>r.year===year);
  function readYear(e){
    const box=e.currentTarget.getBoundingClientRect();
    setYear(2010+Math.round(12*Math.max(0,Math.min(1,(e.clientX-box.left)/box.width))));
  }
  const fmt=n=>n.toLocaleString(lang,{minimumFractionDigits:1});
  return <section id="labour-series" tabIndex={-1} className="evidence-panel">
    <h2>{L('Population active migrante en Afrique','Migrant labour force in Africa')}</h2>
    <p data-chart-reading="labour-composition">{L('La première figure situe la population active au sein des migrants en âge de travailler : elle inclut les personnes en emploi comme celles au chômage. La série chronologique permet ensuite de suivre l’évolution de ces effectifs, selon le sexe.','The first figure places the labour force within the working-age migrant population: it includes people in employment and those unemployed. The time series then shows how these counts have evolved, by sex.')}</p>
    <figure className="labour-composition">
      <figcaption>{L('Migrants internationaux en âge de travailler · 2022','Working-age international migrants · 2022')}</figcaption>
      <div className="labour-composition-value"><bdi>{L('13,1','13.1')} M</bdi><span>{L('actifs sur 20,4 M','in the labour force out of 20.4 M')}</span></div>
      <div className="labour-composition-track" aria-hidden="true"><i style={{width:'64%'}}/><span>64 %</span></div>
      <div className="labour-composition-key"><span>{L('En emploi ou au chômage','Employed or unemployed')}</span><span>{L('Hors population active','Outside the labour force')}</span></div>
      <small>{L('Taux d’activité publié : 64 % ; 36 % hors population active (environ 7,3 millions sur des effectifs arrondis).','Published labour force participation rate: 64%; 36% outside the labour force (around 7.3 million from rounded counts).')} {link(labourURL+'#page=47',L('UA · JLMP · 4e édition, fig. 3.6–3.7.','AU · JLMP · 4th edition, fig. 3.6–3.7.'))}</small>
    </figure>
    <p>{L('Parmi les 13,1 millions d’actifs, 6,1 millions avaient entre 15 et 35 ans (environ 47 %) ; environ 7 millions avaient plus de 35 ans, d’après les effectifs arrondis.','Of the 13.1 million economically active migrants, 6.1 million were aged 15–35 (around 47%); around 7 million were over 35, based on rounded counts.')}</p>
    <h3>{L('Évolution de la population active migrante · 2010–2022','Change in migrant labour force · 2010–2022')}</h3>
    <p id="labour-trend-reading" className="note-source" data-chart-reading="labour-trend">{L('Déplacez le curseur jusqu’à une année pour lire les trois effectifs correspondants. Les courbes représentent des personnes, et non des taux d’activité.','Move the slider to a year to read the three corresponding counts. The lines represent people, not labour force participation rates.')}</p>
    <div className="trend-stage">
      <div className="trend-values" aria-live="polite">
        <strong>{year}</strong>
        {['total','female','male'].map((k,i)=><span key={k} className={'trace-'+k}>
          {[L('Total','Total'),L('Femmes','Women'),L('Hommes','Men')][i]} <bdi>{fmt(row[k])} M</bdi>
        </span>)}
      </div>
      <div className="trend-canvas" dir="ltr" aria-hidden="true">
        {[0,5,10,15].map(n=><span key={n} style={{bottom:n/15*100+'%'}}>{n}{n===15?' M':''}</span>)}
        <svg viewBox="0 0 120 15" preserveAspectRatio="none" width="100%" height="100%">
          {['total','female','male'].map(k=><polyline key={k} className={'trace-'+k} vectorEffect="non-scaling-stroke"
            points={labourSeries.map(r=>[(r.year-2010)*10,15-r[k]].join(',')).join(' ')} />)}
        </svg>
        <div className="trend-probe" style={{left:(year-2010)/12*100+'%'}}>
          {['total','female','male'].map(k=><i key={k} className={'trace-'+k} style={{bottom:row[k]/15*100+'%'}}/>)}
        </div>
        <div className="trend-hit" onPointerMove={e=>{
          if(e.pointerType!=='touch' || e.buttons) readYear(e);
        }} onPointerDown={readYear}/>
      </div>
      <div className="trend-dates" dir="ltr">{[2010,2013,2016,2019,2022].map(t=><span key={t}>{t}</span>)}</div>
      <input type="range" dir="ltr" min="2010" max="2022" value={year} onChange={e=>setYear(+e.target.value)}
        aria-label={L('Année observée','Observation year')} aria-describedby="labour-trend-reading"/>
    </div>
    <small>{L('Série révisée de la quatrième édition, en millions. Les arrondis expliquent certains écarts de somme.','Revised fourth-edition series, in millions. Rounding can affect sums.')}</small>
    <Sources lang={lang} items={[{url:labourURL+'#page=47',label:'UA · JLMP · 2022 · fig. 3.6–3.7'}]}/>
    <PageExport><button type="button" onClick={()=>exportRows('JLMP_2010-2022.csv',labourSeries.map(r=>({...r,unit:'million',edition:4,figure:'3.6',source:labourURL})))}>2010–2022 · CSV</button></PageExport>
  </section>;
}

export function EvidenceLab({lang,text,exportRows,Exports}){
  const L=faireL(lang);
  const params=new URLSearchParams(window.location.search);
  const [pair,setPair]=useState(()=>Math.max(0,pairs.findIndex(([a,b])=>a+'-'+b===params.get('comparaison'))));
  const [region,setRegion]=useState(()=>Object.keys(countryData).includes(params.get('zone'))?params.get('zone'):'all');
  const [spot,setSpot]=useState(()=>params.get('pays'));
  const {x,y,fr,en,label,rows,valid,rho,tests,range,hit,path,question,example,interpretation,ranks,matched,extents,leaders}=comparison(pair,region,lang,spot);
  const areas=[{key:'all',label:L('Tous les pays','All countries')},
    ...Object.keys(countryData).map(key=>({key,label:tr(text.regions[key],lang)}))];
  const coeff=n=>Number.isFinite(n)?n.toLocaleString(lang,{maximumFractionDigits:3}):'—';
  const options=pairs.map(([a,b],key)=>({key,label:questions[a+'-'+b][lang==='en'?1:0],hint:label(a)+' × '+label(b),group:matchedMeasurePairs.has(a+'-'+b)?L('Volumes et proportions','Counts and proportions'):L('Indicateurs croisés','Cross-indicator comparisons')}));
  const groupedOptions=[...options.filter(o=>matchedMeasurePairs.has(pairs[o.key][0]+'-'+pairs[o.key][1])),...options.filter(o=>!matchedMeasurePairs.has(pairs[o.key][0]+'-'+pairs[o.key][1]))];
  const f=n=>Number.isFinite(n)?n.toLocaleString(lang,{maximumFractionDigits:3}):'—';
  const readingValue=(k,n)=>f(n)+(measureUnit(k,lang)?' '+measureUnit(k,lang):'');
  const readoutValue=(k,n)=><b className="lab-value"><bdi>{f(n)}</bdi>{measureUnit(k,lang)&&<> <small className="lab-value-unit">{measureUnit(k,lang)}</small></>}</b>;
  const rankLabel=n=>L('Rang','Rank')+' '+f(n)+' / '+valid.length;
  const excluded=rows.filter(r=>!valid.includes(r));
  const share=new URL(path,window.location.origin);
  const max=axis=>extents[axis];
  const scale=(axis,v)=>100*v/max(axis);
  function locate(e){
    const box=e.currentTarget.getBoundingClientRect();
    let near=null, distance=32;
    for (const r of valid){
      const d=Math.hypot(e.clientX-box.left-box.width*scale('x',r.x)/100,
        box.bottom-e.clientY-box.height*scale('y',r.y)/100);
      if(d<distance){near=r;distance=d;}
    }
    if(near) setSpot(near.iso);
  }
  const tick=n=>n.toLocaleString(lang,{notation:n>=100000?'compact':'standard',maximumFractionDigits:2});
  const regionControl=<label className="control-select comparison-region"><span>{L('Limiter à une région','Limit to a region')}</span><select value={region} onChange={e=>setRegion(e.target.value)}>{areas.map(r=><option key={r.key} value={r.key}>{r.label}</option>)}</select></label>;
  return <section id="comparateur" className="evidence-panel" tabIndex={-1}>
    <h2>{L('Comparer deux indicateurs','Compare two indicators')}</h2>
    <a className="note-source" href="#national-comparison">{L('Comparer des mesures par pays','Compare measures by country')} ↑</a>
    <div className="evidence-links">
      <MenuSheet lang={lang} kind="browse-pairs" current={pair} items={groupedOptions} onChoose={setPair}
        title={L('Choisir deux indicateurs','Choose two indicators')}
        label={L('Comparaison : ','Comparison: ')+question}/>
    </div>
    {regionControl}
    {!hit && <p role="status">{L('Aucun pays de cette région ne dispose des deux valeurs pour ces périodes.','No country in this region has both values for these periods.')}</p>}
    {hit && <>
      <p data-chart-reading="comparison">{L('Chaque point représente un pays disposant des deux valeurs : sa position horizontale correspond au premier indicateur, et sa hauteur au second. Sélectionnez un point ou un pays dans la liste pour consulter ses résultats.','Each dot represents a country with both values: its horizontal position corresponds to the first indicator, and its height to the second. Select a dot or a country in the list to read its results.')}</p>
      <div className="lab-scene">
      <figure className="pair-chart" aria-label={label(x)+' × '+label(y)}>
      <figcaption>{label(y)} ↑</figcaption>
      <div className="evidence-plot" onPointerMove={e=>{if(e.pointerType==="mouse") locate(e);}} onClick={locate} dir="ltr" aria-hidden="true">
        {[0,.5,1].map(p=><React.Fragment key={p}>
          <span className="pair-y" style={{bottom:p*100+'%'}}>{tick(p*max('y'))}</span>
          <span className="pair-x" style={{left:p*100+'%'}}>{tick(p*max('x'))}</span>
        </React.Fragment>)}
        {valid.map(r=><i key={r.iso} data-hit={r===hit}
          style={{left:scale('x',r.x)+'%',bottom:scale('y',r.y)+'%'}}/>)}
        <span className="probe-x" style={{left:scale('x',hit.x)+'%'}}/>
        <span className="probe-y" style={{bottom:scale('y',hit.y)+'%'}}/>
        <b className="probe-iso" style={{[scale('x',hit.x)>50?'right':'left']:(scale('x',hit.x)>50?100-scale('x',hit.x):scale('x',hit.x))+'%',bottom:scale('y',hit.y)+'%'}}>{hit.iso.toUpperCase()}</b>
      </div>
      <div>{label(x)} →</div>
      </figure>
      <div className="lab-readout">
        <MenuSheet lang={lang} kind="browse-point" current={hit.iso} onChoose={setSpot}
          title={L('Choisir un pays','Choose a country')} label={L('Pays : ','Country: ')+hit.name}
          items={valid.map(r=>({key:r.iso,label:r.name,hint:r.iso})).sort((a,b)=>a.label.localeCompare(b.label,lang))}/>
        <span>{label(x)} {readoutValue(x,hit.x)}<small className="plot-producer">{producers[x]}</small>{matched&&<small className="lab-rank">{rankLabel(ranks[hit.iso].x)}</small>}</span>
        <span>{label(y)} {readoutValue(y,hit.y)}<small className="plot-producer">{producers[y]}</small>{matched&&<small className="lab-rank">{rankLabel(ranks[hit.iso].y)}</small>}</span>
      </div></div>
      <p className="pair-example" aria-live="polite">{leaders
      ? <>{L('Sur les ','Among the ')}{valid.length}{L(' pays comparables : ',' comparable countries: ')}
      <strong>{leaders.x[0].name}{leaders.x.length>1?' ('+leaders.x.length+' '+L('ex æquo','tied')+')':''}</strong> ({readingValue(x,leaders.x[0].x)}) {L('pour le premier indicateur ; ','for the first indicator; ')}
      <strong>{leaders.y[0].name}{leaders.y.length>1?' ('+leaders.y.length+' '+L('ex æquo','tied')+')':''}</strong> ({readingValue(y,leaders.y[0].y)}) {L('pour le second.','for the second.')}</>
      : example}</p>
      <p>{L(fr,en)} {interpretation}</p>
    </>}

    <p className="note-source" data-chart-reading="comparison-correlation">{L('Le nombre de pays indique la couverture commune. La corrélation de rang mesure si les pays tendent à occuper des rangs similaires ou opposés dans les deux séries ; elle ne démontre pas une relation de cause à effet. La plage obtenue en retirant un pays à la fois indique la sensibilité du résultat.','The country count shows shared coverage. Rank correlation measures whether countries tend to occupy similar or opposite ranks in the two series; it does not establish a causal relationship. The range obtained by omitting one country at a time shows the sensitivity of the result.')}</p>
    <dl className="lab-stats" aria-live="polite">
      <div><dt>{L('Pays avec les deux valeurs','Countries with both values')}</dt><dd>{valid.length} / {rows.length}</dd></div>
      <div><dt>{L('Corrélation de rang','Rank correlation')} · Spearman</dt><dd dir="ltr">{coeff(rho)}</dd>{Number.isFinite(rho)&&<div className="rho-scale" aria-hidden="true"><div><i style={{left:((rho+1)/2*100)+'%'}}/></div><span>−1</span><span>0</span><span>+1</span></div>}</div>
      <div><dt>{L('En retirant un pays à la fois','Omitting one country at a time')}</dt><dd dir="ltr">{range?range.map(coeff).join(' … '):'—'}</dd></div>
    </dl>
    <details id={L('methode-et-valeurs-par-pays','method-and-country-values')} className="comparison-method-disclosure" open={typeof window!=='undefined'&&window.location.hash.slice(1)===L('methode-et-valeurs-par-pays','method-and-country-values')}>
      <summary>{L('Comment la corrélation est calculée','How the correlation is calculated')}</summary>
      <div className="comparison-method">
      <p>{L('Spearman compare les rangs sur les mêmes pays : +1 indique des rangs identiques, −1 des rangs inversés. Chaque pays pèse autant ; les ex æquo reçoivent le rang moyen. Le coefficient exige au moins huit observations appariées et deux séries non constantes.','Spearman compares ranks across the same countries: +1 indicates identical ranks and −1 reversed ranks. Each country has equal weight; ties receive the mean rank. The coefficient requires at least eight paired observations and two non-constant series.')}</p>
      <p>{L('À partir de neuf pays, la plage indique le minimum et le maximum du coefficient après retrait de chaque pays à tour de rôle. Elle ne constitue pas un intervalle de confiance. Une corrélation, même forte, n’établit pas de causalité ; une relation non monotone peut donner un coefficient proche de zéro.','From nine countries, the range shows the minimum and maximum coefficient after omitting each country in turn. It is not a confidence interval. Even a strong correlation does not establish causality; a non-monotonic relationship may yield a near-zero coefficient.')}</p>
      </div>
    </details>
    <details><summary data-chapter="">{L('Valeurs par pays','Country values')}{excluded.length>0 && ' · '+L(excluded.length+' hors calcul',excluded.length+' excluded')}</summary>
      <p>{L('Un tiret signale une valeur absente ou hors période.','A dash indicates a missing or out-of-period value.')}</p>
      <DataTableViewport lang={lang} label={L('Valeurs des indicateurs par pays','Indicator values by country')} sticky long><table className="compare-values"><thead><tr><th scope="col">{L('Pays · ISO','Country · ISO')}</th><th scope="col">{label(x)}</th><th scope="col">{label(y)}</th></tr></thead>
        <tbody>{[...rows].sort((a,b)=>a.name.localeCompare(b.name,lang)).map(r=><tr key={r.iso}><th scope="row">{r.name} · {r.iso.toUpperCase()}</th><td>{f(r.x)}{matched&&ranks[r.iso]&&<small>{rankLabel(ranks[r.iso].x)}</small>}</td><td>{f(r.y)}{matched&&ranks[r.iso]&&<small>{rankLabel(ranks[r.iso].y)}</small>}</td></tr>)}</tbody>
      </table></DataTableViewport>
    </details>
    <Sources lang={lang} items={[...new Map([x,y].flatMap(k=>comparisonSources[k]||[{label:producers[k]+' · '+label(k),url:measures[k][3]}]).map(m=>[m.url,m])).values()]}/>
    <div className="evidence-links">
    <a href={share.href} target="_blank" rel="noopener noreferrer">{L('Lien vers cette comparaison','Link to this comparison')} <ArrowUpRight size={15} aria-hidden="true" style={{display:"inline-block",verticalAlign:"middle"}}/></a>
    </div>
    <Exports lang={lang} report={{id:'comparison',pair,region,spot:hit?.iso}}>
    <button type="button" className="barre-section-csv" onClick={()=>exportRows('Hub_'+x+'_'+y+'_'+region+'.csv',rows.map(r=>({
      iso2:r.iso,country:r.name,x:label(x),x_value:r.x,x_source:(comparisonSources[x]||[{url:measures[x][3]}]).map(m=>m.url).join(' | '),y:label(y),y_value:r.y,y_source:(comparisonSources[y]||[{url:measures[y][3]}]).map(m=>m.url).join(' | '),
      comparison_url:share.href,included:valid.includes(r),rank_x:ranks[r.iso]?.x??null,rank_y:ranks[r.iso]?.y??null,n:valid.length,rho:valid.length>=8?rho:null,rho_excluding_this_country:valid.length>=9?tests.find(t=>t.iso===r.iso)?.value:null
    })))}>{L('Données et calculs · CSV','Data and calculations · CSV')}</button>
    </Exports>
  </section>;
}

export function FieldNotes({lang,topic,exportRows}){
  const L=faireL(lang);
  const [post,setPost]=useState('Busia');
  const row=ugandaBorders.find(r=>r.post===post);
  const label=r=>r.post==='Others'?L('Autres postes','Other posts'):r.post;
  if(topic==='borders')return <section className="evidence-panel">
    <h2>{L('Ouganda · Passages frontaliers enregistrés','Uganda · Recorded border crossings')}</h2>
    <p>{L('En 2024, les autorités ougandaises ont enregistré 2 060 795 entrées et 2 250 389 sorties aux points suivis par PISCES (tableau A.10). Une même personne peut traverser plusieurs fois ; l’écart ne donne donc pas le solde migratoire.','In 2024, Ugandan authorities recorded 2,060,795 arrivals and 2,250,389 departures at PISCES-monitored points (Table A.10). Repeat crossings count each time; the difference does not measure net migration.')}</p>
    <select aria-label={L('Point de passage','Crossing point')} value={post} onChange={e=>setPost(e.target.value)}>
      {ugandaBorders.map(r=><option value={r.post} key={r.post}>{label(r)}</option>)}
    </select>
    <dl aria-live="polite">
      <div><dt>{L('Entrées','Arrivals')}</dt><dd>{row.arrivals.toLocaleString(lang)} {L('milliers de passages','thousand crossings')}</dd></div>
      <div><dt>{L('Sorties','Departures')}</dt><dd>{row.departures.toLocaleString(lang)} {L('milliers de passages','thousand crossings')}</dd></div>
    </dl>
    <small>{L('Le tableau 6.3 détaille les passages par poste et sexe en milliers arrondis, distincts des effectifs annuels non arrondis du tableau A.10. La valeur des exportations informelles, estimée à 610,1 millions de dollars en 2024, ne renseigne pas sur le nombre de commerçantes et commerçants.','Table 6.3 breaks down crossings by post and sex in rounded thousands, distinct from the unrounded annual counts in Table A.10. Informal exports worth an estimated USD 610.1 million in 2024 do not tell us how many traders crossed.')}</small>
    <Sources lang={lang} items={[{url:ugandaURL+'#page=231',label:'UBOS · PISCES · A.10 (annual counts)'},{url:ugandaURL+'#page=100',label:'UBOS · PISCES · 6.3'},{url:ugandaURL+'#page=122',label:'UBOS · 8.2'}]}/>
    <PageExport><button type="button" onClick={()=>exportRows('Uganda_PISCES_2024.csv',ugandaBorders.map(r=>({...r,year:2024,unit:'thousand crossings',source:ugandaURL,table:'6.3'})))}>PISCES · CSV</button></PageExport>
  </section>;
  if(topic==='climate')return <section className="evidence-panel">
    <h2>{L('Mobilité transfrontalière et moyens de subsistance','Cross-border mobility and livelihoods')}</h2>
    <p>{L('Dans la Corne de l’Afrique, les accords de transhumance traitent aussi des itinéraires, des pâturages et des mesures sanitaires. Un trajet pastoral saisonnier ne suffit pas à établir un déplacement forcé. Après une sécheresse, comparer le calendrier habituel, la durée de l’absence et la possibilité de revenir.','In the Horn of Africa, transhumance agreements also cover routes, pasture and animal health. A seasonal journey alone does not establish displacement. After drought, compare usual timing, duration away and the ability to return.')}</p>
    <small>{L('Un suivi de troupeaux mesure des animaux. Pour identifier les personnes immobilisées, il faut aussi enquêter auprès des ménages restés sur place.','Herd monitoring counts animals. Identifying involuntary immobility also requires interviewing households that stayed behind.')}</small>
    <Sources lang={lang} items={[{url:igadURL,label:'IGAD · ICPALD · 2025'}]}/>
  </section>;
  return <section className="evidence-panel">
    <h2>{L('Afrique du Sud · Migrations interprovinciales','South Africa · Interprovincial migration')}</h2>
    <p>{L('Statistics South Africa estime que 9,1 millions de personnes avaient changé de province au cours de leur vie. Pour la période de novembre 2017 à novembre 2022, l’enquête recense au moins 1,53 million de migrants internes. Les périodes se recoupent. Les additionner compterait deux fois une partie des personnes.','Statistics South Africa estimates that 9.1 million people had moved between provinces in their lifetimes. At least 1.53 million moved between November 2017 and November 2022. Adding the estimates would double-count some people.')}</p>
    <small>{L('Pour planifier les transports ou les services urbains, compléter les stocks internationaux par les changements de résidence internes. Les navettes quotidiennes demandent encore une autre enquête.','For transport or urban planning, combine international stock analysis with internal changes of residence. Daily commuting requires a separate survey.')}</small>
    <Sources lang={lang} items={[{url:statsSA,label:'Stats SA · IES 2022/23'}]}/>
    <h3>{L('Maroc et Ghana · Échelles de mobilité interne','Morocco and Ghana · Scales of internal mobility')}</h3>
    <p>{L('Au Maroc, le RGPH 2024 retient le changement de commune et une condition de durée de résidence. Une personne qui déménage dans la même province peut donc entrer dans le décompte marocain et échapper à une mesure interprovinciale. Au Ghana, le recensement de 2021 permet aussi de croiser la mobilité et les conditions de vie.','Morocco’s 2024 census combines a change of municipality with a residence-duration criterion. A move within a province may count in Morocco but disappear from an interprovincial measure. Ghana’s 2021 census also relates mobility to living conditions.')}</p>
    <Sources lang={lang} items={fieldSources.slice(0,2).map(s=>({label:s[1],url:s[3]}))}/>
  </section>;
}

export function ContributionKit({lang,exportRows}){
  const L=faireL(lang);
  return <section className="evidence-panel">
    <h2>{L('Documenter une mobilité avec des partenaires locaux','Documenting mobility with local partners')}</h2>
    <p>{L('Une collectivité peut décrire un besoin de transport, une association préciser les personnes que le dispositif laisse de côté, et un institut statistique vérifier la définition et le dénominateur. Garder la source originale et la version harmonisée permet de retracer chaque correction.','A municipality can identify transport needs, a community group can identify who is missed and a statistics office can verify definitions and denominators. Keep both original and harmonised values to trace revisions.')}</p>
    <small>{L('Une ligne par observation agrégée. Écarter les noms, les itinéraires individuels et les petits effectifs identifiants. Vérifier les droits de réutilisation avant diffusion. Le fichier reste sur votre appareil.','Use one row per aggregate. Exclude names, individual routes and identifiable small cells. Check reuse rights before sharing. The file stays on your device.')}</small>
    <PageExport><button type="button" className="evidence-export" onClick={()=>exportRows('Hub_observation.csv',[{
      iso2:'',territory:'',boundary_level:'',producer:'',local_partner:'',source_url:'',source_table:'',access_date:'',licence:'',start:'',end:'',indicator:'',definition:'',unit:'',population:'',numerator:'',denominator:'',original_value:'',harmonised_value:'',missing_reason:'',coverage_bias:'',uncertainty:'',second_source:'',independence_check:'',local_review:'',revision_date:''
    }])}>{L('Grille de collecte · CSV','Data collection template · CSV')}</button></PageExport>
  </section>;
}

export function Ghana({lang,exportRows}){
  const L=faireL(lang);
  const [index,setIndex]=useState(0);
  const current=ghanaSeries[index];
  return <section className="evidence-panel">
    <h2>{L('Ghana · Motifs de migration et lieux de résidence','Ghana · Reasons for migration and places of residence')}</h2>
    <p>{L('Le recensement de 2021 distingue les motifs déclarés des émigrés de 15 ans ou plus et les destinations de l’ensemble des émigrés recensés.','The 2021 census reports reasons for emigrants aged 15 or older and destinations for all recorded emigrants.')}</p>
    <div className="bascule-groupe flex flex-wrap gap-2">
      {ghanaSeries.map((s,i)=><button type="button" key={s.key} className="couche-btn" aria-pressed={i===index} data-actif={i===index?'true':'false'} onClick={()=>setIndex(i)}>{tr(s,lang)}</button>)}
    </div>
    <dl className="voice-bars" aria-live="polite">
      {current.rows.map(([fr,en,v])=><div key={en}><dt>{L(fr,en)}</dt><dd><bdi>{v.toLocaleString(lang)} %</bdi></dd>
        <dd className="voice-meter" aria-hidden="true"><span style={{width:v+'%'}}/></dd>
      </div>)}
    </dl>
    <small>{L('Ces tableaux ne disent pas combien de personnes sont parties étudier dans un autre pays de la CEDEAO. Il faudrait croiser motif et destination à âge identique. Les arrondis peuvent porter le total au-delà de 100 %.','These tables cannot tell us how many people left to study in another ECOWAS country. That requires a joint breakdown of reason and destination for the same ages. Rounding can raise the total above 100%.')}</small>
    <Sources lang={lang} items={[{url:ghanaURL,label:'Ghana Statistical Service · Ghana in Numbers · 2021 PHC'}]}/>
    <PageExport><button type="button" onClick={()=>exportRows('GSS_Ghana_2021.csv',ghanaSeries.flatMap(s=>s.rows.map(([fr,en,pct])=>({
        origin:'GH',year:2021,series:s.key,population:'census-recorded emigrants',ages:s.key==='reason'?'15+':'all',
        category_fr:fr,category_en:en,pct,source:ghanaURL
      }))))}>{L('Les deux tableaux · CSV','Both tables · CSV')}</button></PageExport>
  </section>;
}

export function Coverage({lang,exportRows}){
  const L=faireL(lang);
  const series=Object.entries(measures).map(([key,[fr,en,get,url,period]])=>{
    const sources=comparisonSources[key]||[{url,label:producers[key]}];
    const values=countries.map(c=>({iso2:c.iso2,country:name(c,lang),indicator:key,definition:en,definition_fr:fr,period,raw:get(c),source:sources.map(s=>s.url).join(' | ')}));
    const missing=values.filter(d=>!Number.isFinite(d.raw));
    return {key,label:L(fr,en),period,url,sources,values,missing};
  });
  const coverage=series.map(s=>countries.length-s.missing.length);
  const gaps=new Map();
  for(const s of series.filter(s=>s.missing.length)){
    const key=s.missing.map(d=>d.iso2).sort().join('-');
    if(!gaps.has(key))gaps.set(key,{labels:[],missing:s.missing});
    gaps.get(key).labels.push(s.label+' · '+s.period);
  }
  const min=Math.min(...coverage),max=Math.max(...coverage);
  return <section className="evidence-panel">
    <h2>{L('Couverture géographique des séries','Geographical coverage of the series')}</h2>
    <p>{L('Selon l’indicateur, le nombre de pays documentés varie de '+min+' à '+max+'. Pour comparer deux séries, on ne retient que les pays présents dans les deux. Changer d’indicateur peut donc changer le groupe étudié.','Depending on the indicator, coverage varies from '+min+' to '+max+' countries. Only countries present in both series enter a comparison. Choosing another indicator can therefore change the group being studied.')}</p>
    <details><summary>{L('Couverture par indicateur','Coverage by indicator')} · {series.length}</summary>
    <p>{L('Le fichier couvre les 54 pays avant filtrage régional. Une cellule vide signale une valeur indisponible pour la période retenue. Les zéros sont conservés. Deux publications qui reprennent la même enquête ne constituent pas deux observations indépendantes.','The file includes all 54 countries before regional filtering. Blanks indicate no value for the selected period. Zeros are retained. Two publications using the same survey are not independent observations.')}</p>
    <DataTableViewport lang={lang} label={L('Couverture par indicateur','Coverage by indicator')}><table className="coverage-table"><thead><tr><th scope="col">{L('Indicateur · année','Indicator · year')}</th><th scope="col">{L('Pays renseignés','Reporting countries')}</th></tr></thead>
      <tbody>{series.map(s=><tr key={s.key}><th scope="row">{s.label} · {s.period}<small className="coverage-source">{s.sources.map(m=><React.Fragment key={m.url}>{link(m.url,m.label||producers[s.key])}{' '}</React.Fragment>)}</small></th><td>{s.values.length-s.missing.length} / {s.values.length}</td></tr>)}</tbody></table></DataTableViewport>
    <h3 className="coverage-subtitle">{L('Périmètres non renseignés','Unreported coverage')}</h3>
    <dl className="coverage-gaps">{[...gaps.values()].map(g=><div key={g.labels.join('|')}><dt>{g.labels.join(' ; ')}</dt><dd><small>{g.missing.map(d=>d.country).sort((a,b)=>a.localeCompare(b,lang)).join(' · ')}</small></dd></div>)}</dl>
    </details>
    <PageExport><button type="button" className="evidence-export" onClick={()=>exportRows('Hub_54.csv',series.flatMap(s=>s.values.map(({raw,...d})=>({...d,value:Number.isFinite(raw)?raw:null,status:Number.isFinite(raw)?'available':'unavailable_for_period'}))))}>{L('Indicateurs internationaux du comparateur · CSV','International comparator indicators · CSV')}</button></PageExport>
  </section>;
}
