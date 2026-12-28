import DataTableViewport from './DataTableViewport.jsx';
import PermanentLink from './PermanentLink.jsx';
import {readCorridor,corridorPath} from './data/deepLinks.js';
import { useMemo, useState, useId, useEffect, useRef } from 'react';
import { countryData } from './data/countries';
import { africaCountryPaths, AFRICA_VIEWBOX } from './africaMapPaths';
import { BILATERAL_YEARS, BILATERAL_META } from './data/bilateralMeta.js';
import {selectCorridors,reversePair,pairKey,validStock as valid,allowedEndpoint,compatibleFilters} from './data/corridorSelection.js';
import { faireL, tr } from './i18n/tr';
import Sources from './Sources';
import {regionLabels} from './data/atlasScope.js';
import {regionalCorridors,destinationShare2024,corridorPairCsvRows} from './data/corridorViews.js';
import {CsvButton,exportRows} from './App.jsx';
export {rankedCorridors,corridorCsvRows} from './data/corridorViews.js';
import './bilateral-explorer.css';

// Geographic convention comes exclusively from the existing projected shapes.
// Largest component centroid makes endpoints stable without using city coordinates.
function centre(path) {
  let best=null;
  for (const ring of path.match(/M[^M]+/g)||[]) {
    const pts=[...ring.matchAll(/(?:M|L)(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g)].map(m=>[Number(m[1]),Number(m[2])]);
    let twiceArea=0,x=0,y=0;
    for (let i=0;i<pts.length;i++) {
      const a=pts[i], b=pts[(i+1)%pts.length];
      const cross=a[0]*b[1]-b[0]*a[1];
      twiceArea+=cross; x+=(a[0]+b[0])*cross; y+=(a[1]+b[1])*cross;
    }
    if (Math.abs(twiceArea)>Math.abs(best?.area||0)) best={area:twiceArea,xy:[x/(3*twiceArea),y/(3*twiceArea)]};
  }
  return best?.xy;
}
const anchors=Object.fromEntries(Object.entries(africaCountryPaths).map(([id,path])=>[id,centre(path)]));
const countries=Object.entries(countryData).flatMap(([region,rows])=>rows.map(c=>({...c,region})));
const byId=Object.fromEntries(countries.map(c=>[String(c.id),c]));
function arc(row) {
  const a=anchors[row[0]],b=anchors[row[1]];
  if (!a||!b||String(row[0])===String(row[1]))return null;
  const dx=b[0]-a[0],dy=b[1]-a[1];
  return `M${a[0]} ${a[1]} Q${(a[0]+b[0])/2-dy*.19} ${(a[1]+b[1])/2+dx*.19} ${b[0]} ${b[1]}`;
}
const REGIONS=['af_med','af_west','af_central','af_east','af_south'];
const regionShort={af_med:{fr:'Nord',en:'North'},af_west:{fr:'Ouest',en:'West'},af_central:{fr:'Centre',en:'Central'},af_east:{fr:'Est',en:'East'},af_south:{fr:'Sud',en:'South'}};
const source=BILATERAL_META.url;

function RegionalMatrix({lang,year}){
  const L=faireL(lang);
  const data=useMemo(()=>regionalCorridors(year),[year]);
  const fmt=v=>v===null?'—':v>0&&v<10000?L('<0,01','<0.01'):new Intl.NumberFormat(lang,{maximumFractionDigits:2}).format(v/1e6);
  const max=Math.max(1,...data.map(r=>r.total??0));
  return <section className="regional-corridor-matrix regional-corridor-visible">
    <h3 data-chapter>{L('Matrice des stocks entre les cinq régions africaines','Stock matrix across the five African regions')} · {year}</h3>
    <div className="depth-content">
      <p>{L('Pour lire la matrice, choisissez une région d’origine dans les lignes et une région de résidence dans les colonnes. Chaque cellule indique, en millions de personnes, la somme des stocks disponibles. La diagonale mesure les stocks entre pays différents d’une même région ; elle n’inclut pas les migrations internes à un pays.','To read the matrix, choose an origin region from the rows and a residence region from the columns. Estimated stocks are expressed in millions of people. Each cell adds available values only. The diagonal covers stocks between different countries within one region, excluding internal migration within a country.')}</p>
      <DataTableViewport lang={lang} className="regional-corridor-scroll" label={faireL(lang)('Matrice des stocks entre régions','Stock matrix across regions')} sticky>
        <table>
        <caption>{L('Matrice régionale · périmètre continental, indépendamment des filtres pays','Regional matrix · continental scope, independently of country filters')}</caption>
        <thead><tr><th scope="col">{L('Origine ↓ / Résidence →','Origin ↓ / Residence →')}</th>{REGIONS.map(r=><th scope="col" key={r}>{tr(regionShort[r],lang)}</th>)}</tr></thead>
        <tbody>{REGIONS.map(o=><tr key={o}><th scope="row">{tr(regionShort[o],lang)}</th>{REGIONS.map(d=>{
          const c=data.find(x=>x.origin===o&&x.destination===d);
          if(!c)return <td key={d}>—</td>;
          return <td key={d} title={L('Couples renseignés : ','Reported pairs: ')+c.reported+'/'+c.pairs+' · '+(c.total===null?'—':new Intl.NumberFormat(lang).format(c.total))} style={{'--heat':String(Math.round((c.total??0)/max*35))+'%'}}>
            <b>{fmt(c.total)}</b><small>{c.reported}/{c.pairs}</small>
          </td>;
        })}</tr>)}</tbody>
      </table></DataTableViewport>
      <p className="bilateral-limit">{L('Sous chaque valeur figure le nombre de couples renseignés sur le nombre possible. La couleur représente le total estimé, et non la couverture ; une case manquante ne signifie pas zéro.','Below each value is the number of pairs reported out of those possible. Colour shows the estimated total, not coverage; a missing cell does not mean zero.')}</p>
    </div>
  </section>;
}

export default function BilateralExplorer({lang='fr',focal=false}) {
  const L=faireL(lang);
  const uid=useId();
  const [initial]=useState(()=>typeof window==='undefined'?null:readCorridor(location.search));
  const [year,setYear]=useState(initial?.year||BILATERAL_YEARS.at(-1));
  const [origin,setOrigin]=useState(initial?.origin||'all');
  const [region,setRegion]=useState('all');
  const [destination,setDestination]=useState(initial?.destination||'all');
  const [selection,setSelection]=useState(initial?.pair||null)
  const [inbound,setInbound]=useState(false);
  const at=BILATERAL_YEARS.indexOf(year)+2;
  const formatter=useMemo(()=>new Intl.NumberFormat(lang),[lang]);
  const fmt=v=>valid(v)?formatter.format(v):'—';
  const name=id=>tr(byId[id]?.name,lang)||String(id);
  const label=r=>name(r[0])+' → '+name(r[1]);
  const ordered=useMemo(()=>[...countries].sort((a,b)=>(tr(a.name,lang)||'').localeCompare(tr(b.name,lang)||'',lang)),[lang]);
  const result=useMemo(()=>selectCorridors({year,origin,destination,region,selection}),[year,origin,destination,region,selection]);
  const {candidates,positive,top,selected,listed,covered,zero}=result;
  const drawn=listed.filter(r=>positive.includes(r)&&arc(r));
  const pickCountry=id=>{
    touched.current=true;
    setRegion('all');setSelection(null);
    setOrigin(inbound?'all':id);setDestination(inbound?id:'all');
  };
  const single=origin!=='all'&&destination==='all'?origin:origin==='all'&&destination!=='all'?destination:null;
  const changeDirection=next=>{
    setInbound(next);
    if(next!==inbound&&single){
      touched.current=true;setOrigin(next?'all':single);setDestination(next?single:'all');setSelection(null);
    }
  };
  // One continental scale per year, so changing the filters cannot make an
  // unchanged stock appear larger or smaller.
  const max=useMemo(()=>Math.max(1,selectCorridors({year}).positive[0]?.[at]??0),[year,at]);
  const reverse=reversePair(selected);
  const detailRef=useRef(null);
  const touched=useRef(false);
  const choose=key=>{touched.current=true;setSelection(key)};
  const chooseFromList=key=>{
    choose(key);
    requestAnimationFrame(()=>{
      const detail=detailRef.current;
      if(!detail)return;
      const b=detail.getBoundingClientRect(),top=document.querySelector('.nav-chrome')?.getBoundingClientRect().bottom||0;
      if(b.top<top||b.top>window.innerHeight-100){
        detail.focus({preventScroll:true});
        detail.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      }
    });
  };
  const setFilter=(fn,value)=>{touched.current=true;fn(value);setSelection(null);if(value!=='all')setInbound(fn===setDestination);else setInbound(fn===setOrigin&&destination!=='all');};
  const changeYear=value=>{touched.current=true;setSelection(selected?pairKey(selected):null);setYear(value);};
  const changeRegion=value=>{
    touched.current=true;
    const [o,d]=compatibleFilters(origin,destination,value);
    setOrigin(o);setDestination(d);setRegion(value);setSelection(null);if(d==='all'&&o!=='all')setInbound(false);
  };
  const reverseDirection=()=>{
    if(!reverse)return;
    touched.current=true;setInbound(!inbound);setOrigin(destination);setDestination(origin);setSelection(pairKey(reverse));
  };
  const reset=()=>{
    touched.current=false;
    setOrigin('all');setDestination('all');setRegion('all');setYear(BILATERAL_YEARS.at(-1));setSelection(null);setInbound(false);
    const q=new URLSearchParams(location.search);q.delete('pair');q.delete('year');
    history.replaceState(history.state,'',location.pathname+(q.toString()?'?'+q:'')+location.hash);
  };
  // The address records the pair and year actually being viewed, not an
  // outdated pair inherited from a copied link. Use replaceState to avoid
  // adding a browser-history step for every chart interaction.
  useEffect(()=>{
    if(!touched.current)return;
    const q=new URLSearchParams(location.search);
    if(selected)q.set('pair',pairKey(selected));else q.delete('pair');
    q.set('year',String(year));
    const url=location.pathname+'?'+q+'#corridor-maps';
    if(url!==location.pathname+location.search+location.hash)history.replaceState(history.state,'',url);
  },[selected,year,origin,destination,region]);
  useEffect(()=>{
    const restore=()=>{
      const q=new URLSearchParams(location.search);
      if(!/\/(?:mobilites|mobilities)\/corridors\/?$/.test(location.pathname)&&q.get('couche')!=='corridors')return;
      const next=readCorridor(location.search);
      touched.current=false;
      setInbound(false);setYear(next?.year||BILATERAL_YEARS.at(-1));setOrigin(next?.origin||'all');setDestination(next?.destination||'all');setRegion('all');setSelection(next?.pair||null);
    };
    window.addEventListener('popstate',restore);
    return()=>window.removeEventListener('popstate',restore);
  },[]);
  const narrowed=year!==BILATERAL_YEARS.at(-1)||origin!=='all'||destination!=='all'||region!=='all'||selection!==null;
  const time=selected? BILATERAL_YEARS.map((y,i)=>({y,v:selected[i+2]})): [];
  const reverseTime=focal&&reverse?BILATERAL_YEARS.map((y,i)=>({y,v:reverse[i+2]})):[];
  const dual=reverseTime.length>0;
  const maxTime=Math.max(1,...[...time,...reverseTime].map(t=>valid(t.v)?t.v:0));
  // Leave a little more room for localized compact tick labels, without
  // changing either the time domain or the common zero-based stock scale.
  const plotLeft=62,plotRight=322;
  const px=i=>plotLeft+(time[i].y-BILATERAL_YEARS[0])*(plotRight-plotLeft)/(BILATERAL_YEARS.at(-1)-BILATERAL_YEARS[0]);
  const py=v=>118-v*90/maxTime;
  const chartSegments=time.map((p,i)=>i>0&&valid(p.v)&&valid(time[i-1].v)?`M${px(i-1)},${py(time[i-1].v)}L${px(i)},${py(p.v)}`:null);
  const reverseSegments=reverseTime.map((p,i)=>i>0&&valid(p.v)&&valid(reverseTime[i-1].v)?`M${px(i-1)},${py(reverseTime[i-1].v)}L${px(i)},${py(p.v)}`:null);
  const chartAreas=time.map((p,i)=>i>0&&valid(p.v)&&valid(time[i-1].v)?`M${px(i-1)},118 L${px(i-1)},${py(time[i-1].v)} L${px(i)},${py(p.v)} L${px(i)},118 Z`:null);
  const yearIndex=time.findIndex(t=>t.y===year);
  const share=selected&&year===2024?destinationShare2024(selected[1],selected[at]):null;
  const controls=<div className="bilateral-controls print:hidden">
      <label><span>{L('Année de référence','Reference year')}</span><select value={year} onChange={e=>changeYear(Number(e.target.value))}>{BILATERAL_YEARS.map(y=><option key={y}>{y}</option>)}</select></label>
      <label><span>{L('Pays d’origine','Country of origin')}</span><select value={origin} onChange={e=>setFilter(setOrigin,e.target.value)}><option value="all">{L('Tous les pays','All countries')}</option>{ordered.map(c=><option value={c.id} key={c.id} disabled={!allowedEndpoint(c.id,destination,region)}>{name(c.id)}</option>)}</select></label>
      <label><span>{L('Pays de résidence','Country of residence')}</span><select value={destination} onChange={e=>setFilter(setDestination,e.target.value)}><option value="all">{L('Tous les pays','All countries')}</option>{ordered.map(c=><option value={c.id} key={c.id} disabled={!allowedEndpoint(c.id,origin,region)}>{name(c.id)}</option>)}</select></label>
      <label><span>{L('Région (origine ou résidence)','Region (origin or residence)')}</span><select value={region} onChange={e=>changeRegion(e.target.value)}><option value="all">{L('Toute l’Afrique','All Africa')}</option>{Object.entries(regionLabels).map(([key,v])=><option key={key} value={key}>{tr(v,lang)}</option>)}</select></label>
      {narrowed&&<div className="bilateral-reset"><button type="button" onClick={reset}>{L('Réinitialiser les filtres','Reset filters')}</button></div>}
    </div>;
  const trend=[...time,...reverseTime].some(t=>valid(t.v))?<figure className="bilateral-trend">
            <figcaption>{dual?L('Évolution des deux stocks · personnes','Both stocks over time · people'):L('Évolution du stock estimé · personnes','Estimated stock over time · people')}</figcaption>
            {dual&&<div className="bilateral-trend-legend"><span><i className="trend-line-direct" aria-hidden="true"/>{label(selected)}</span><span><i className="trend-line-reverse" aria-hidden="true"/>{label(reverse)}</span></div>}
            <svg viewBox="0 0 350 152" role="img" aria-label={dual?L('Deux séries historiques sur une échelle commune. Les valeurs exactes figurent dans le tableau.','Two historical series on a common scale. Exact values are in the table.'):L('Courbe historique. Les valeurs exactes figurent dans le tableau.','Historical line chart. Exact values are in the table.')}>
              <defs><linearGradient id={uid+'-trend-area'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--accent)" stopOpacity=".3"/><stop offset="1" stopColor="var(--accent)" stopOpacity=".025"/></linearGradient></defs>
              {[0,.5,1].map(f=><g key={f}><line x1={plotLeft} x2={plotRight} y1={py(maxTime*f)} y2={py(maxTime*f)} className="bilateral-gridline"/><text x={plotLeft-5} y={py(maxTime*f)+3} textAnchor="end">{new Intl.NumberFormat(lang,{notation:'compact', maximumFractionDigits:1}).format(maxTime*f)}</text></g>)}
              {!dual&&chartAreas.map((d,i)=>d&&<path key={i+'-area'} d={d} fill={`url(#${uid}-trend-area)`}/>)}
              {yearIndex>=0&&<line x1={px(yearIndex)} x2={px(yearIndex)} y1="23" y2="118" className="bilateral-year-marker"/>}
              {chartSegments.map((d,i)=>d&&<path key={i} d={d} className="bilateral-sparkline" fill="none"/>)}
              {time.map((t,i)=>valid(t.v)&&<circle cx={px(i)} cy={py(t.v)} r={t.y===year?5:3} key={t.y} className={dual?'bilateral-point-direct'+(t.y===year?' bilateral-point-current':''):t.y===year?'bilateral-point-active':'bilateral-point'}/>)}
              {reverseSegments.map((d,i)=>d&&<path key={'reverse-'+i} d={d} className="bilateral-sparkline-reverse" fill="none"/>)}
              {reverseTime.map((t,i)=>valid(t.v)&&<circle cx={px(i)} cy={py(t.v)} r={t.y===year?5:3} key={'reverse-'+t.y} className={'bilateral-point-reverse'+(t.y===year?' bilateral-point-current':'')}/>)}
              {time.map((t,i)=>(i===0||i===time.length-1||i===Math.floor(time.length/2))&&<text key={t.y} x={px(i)} y="139" textAnchor="middle">{t.y}</text>)}
            </svg>
            <p className="bilateral-limit" data-chart-reading="bilateral-trend">{dual?L('Les deux sens se lisent sur une même échelle, de zéro au plus grand stock des deux séries. L’écart éclaire la géographie des populations résidentes ; il ne mesure ni un solde migratoire ni des entrées et sorties.','Both directions use the same scale, from zero to the largest stock in the two series. Differences describe resident populations; they measure neither net migration nor arrivals and departures.'):L('La courbe suit le nombre estimé de résidents originaires du même pays aux dates disponibles. Une hausse ou une baisse du stock ne mesure pas directement les entrées ou sorties.','The line tracks estimated residents from the same origin country at available dates. An increase or decrease in the stock does not directly measure arrivals or departures.')}</p>
            <small className="bilateral-trend-source"><a href={source} target="_blank" rel="noreferrer">UN DESA · IMS 2024 · Table 1</a> · {L('Lacunes non interpolées','Missing values not interpolated')}</small>
            <div className="bilateral-year-values"><h4>{L('Valeurs par année','Values by year')}</h4>{dual?<table className="bilateral-history-table"><thead><tr><th scope="col">{L('Année','Year')}</th><th scope="col">{label(selected)}</th><th scope="col">{label(reverse)}</th></tr></thead><tbody>{time.map((t,i)=><tr key={t.y}><th scope="row">{t.y}</th><td>{fmt(t.v)}</td><td>{fmt(reverseTime[i].v)}</td></tr>)}</tbody></table>:<dl>{time.map(t=><div key={t.y}><dt>{t.y}</dt><dd>{fmt(t.v)}</dd></div>)}</dl>}</div>
          </figure>:<p className="bilateral-limit">{L('Aucun millésime renseigné pour ce couple.','No reference year is reported for this pair.')}</p>;
  const mapPanel=<figure className="bilateral-map">
          {!focal&&selected&&<div className="bilateral-map-selected"><span>{label(selected)} · {year}</span><bdi>{fmt(selected[at])}</bdi></div>}
        <svg viewBox={AFRICA_VIEWBOX} role="group" aria-label={L('Carte des stocks bilatéraux sélectionnés. Les liens peuvent être sélectionnés dans la liste.','Map of selected bilateral stocks. Links can be selected in the list.')}>
          <defs>
            <marker id={uid+'-arrow'} markerWidth="21" markerHeight="21" refX="17" refY="10" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L21 10 L0 20 Z" fill="#24634e"/></marker>
            <marker id={uid+'-active'} markerWidth="22" markerHeight="22" refX="19" refY="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L22 11 L0 22 Z" fill="#976128"/></marker>
          </defs>
          {/* Extend touch targets into open water only. Country paths always win on land. */}
          <g aria-hidden="true">{Object.entries(anchors).map(([id,xy])=>xy&&<circle key={id} cx={xy[0]} cy={xy[1]} r="5" fill="transparent" stroke="transparent" strokeWidth="22" vectorEffect="non-scaling-stroke" onClick={()=>pickCountry(id)}/>)}</g>
          <g className="bilateral-land">{Object.entries(africaCountryPaths).map(([id,path])=>{
            const active=id===origin||id===destination;
            return <path key={id} d={path} data-country={id} role="button" tabIndex={0} aria-label={name(id)}
              aria-pressed={active} onClick={()=>pickCountry(id)}
              onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pickCountry(id)}}}
              data-highlight={id===origin?'origin':id===destination?'destination':selected&&String(selected[0])===id?'origin':selected&&String(selected[1])===id?'destination':undefined}>
              <title>{name(id)}</title></path>
          })}</g>
          {drawn.filter(r=>r!==selected).concat(drawn.includes(selected)?[selected]:[]).map(r=>{
            const active=r===selected;
            return <g key={pairKey(r)} className="bilateral-link" data-active={active} aria-hidden="true" style={{pointerEvents:"none"}}>
              <title>{label(r)} · {fmt(r[at])}</title><path d={arc(r)} vectorEffect="non-scaling-stroke" fill="none" stroke="transparent" strokeWidth="0"/>
              <path d={arc(r)} vectorEffect="non-scaling-stroke" className="bilateral-trace" fill="none"
                strokeWidth={1.4+4.5*Math.sqrt(r[at]/max)} markerEnd={`url(#${uid}-${active?'active':'arrow'})`}/>
              {active&&[r[0],r[1]].map((id,i)=><circle key={i} cx={anchors[id][0]} cy={anchors[id][1]} r="9"/>)}
            </g>;
          })}
        </svg>
        <figcaption>

          <div className="bilateral-legend"><span><i className="origin-swatch"/>{L('Origine sélectionnée','Selected origin')}</span><span><i className="residence-swatch"/>{L('Résidence sélectionnée','Selected residence')}</span></div>
          <p><b>{L('Stocks, non flux','Stocks, not flows')}</b> · {L('La carte représente '+fmt(drawn.length)+' des '+fmt(positive.length)+' stocks positifs de la sélection. La largeur des flèches suit une échelle en racine carrée relative au stock maximal continental de l’année sélectionnée.','The map represents '+fmt(drawn.length)+' of the '+fmt(positive.length)+' positive stocks in the selection. Arrow widths follow a square-root scale relative to the largest continental stock for the selected year.')}</p>

          <p className="bilateral-coverage-caption">{fmt(covered)} / {fmt(candidates.length)} {L('couples renseignés','reported pairs')} · {year}</p>
          <div className="bilateral-coverage-track" aria-hidden="true">{[positive.length,zero,candidates.length-covered].map((v,i)=><i key={i} className={'coverage-segment-'+i} style={{flexGrow:v,flexBasis:0}}/>)}</div>
          <div className="bilateral-coverage" aria-label={L('Couverture des données','Data coverage')}>
            <span><bdi>{fmt(positive.length)}</bdi><small>{L('stocks positifs','positive stocks')}</small></span>
            <span><bdi>{fmt(zero)}</bdi><small>{L('zéros explicites','explicit zeros')}</small></span>
            <span><bdi>{fmt(candidates.length-covered)}</bdi><small>{L('sans valeur','unavailable')}</small></span>
          </div>
          
        </figcaption>
      </figure>;
  const detailPanel=<aside className="bilateral-detail" ref={detailRef} tabIndex={-1} aria-label={L("Liaison sélectionnée","Selected pair")}>
        {selected ? <>
          <div className="bilateral-feature" aria-live="polite">
            <span className="surtitre">{year} · {L('Stock bilatéral estimé','Estimated bilateral stock')}</span>
            <h3 className="bilateral-endpoints" aria-label={label(selected)}>
              <span className="pair-origin"><small>{L('Origine','Origin')}</small><b>{name(selected[0])}</b></span>
              <span className="pair-arrow" aria-hidden="true">→</span>
              <span className="pair-residence"><small>{L('Résidence','Residence')}</small><b>{name(selected[1])}</b></span>
            </h3>
            <strong>{fmt(selected[at])}</strong>
            <p>{!valid(selected[at])?L('Valeur indisponible pour cette année.','Value unavailable for this year.'):L('Personnes originaires du premier pays et résidentes dans le second, selon UN DESA.','People originating in the first country and living in the second, according to UN DESA.')}</p>
            {share?.share!=null && <div className="bilateral-share"><div><b>{share.share.toLocaleString(lang,{maximumFractionDigits:2})} %</b><span>{L('du stock migrant du pays de résidence','of the destination’s migrant stock')}</span></div>
              <div className="bilateral-share-track" aria-hidden="true"><i style={{width:share.share+'%'}}/></div>
              <small>{L('Toutes origines confondues','All origins')} · {fmt(share.denominator)} · 2024.{String(selected[1])==='504'&&' '+L('Codes 504 et 732 regroupés.','Codes 504 and 732 combined.')}</small>
            </div>}
            {focal&&year!==2024&&<small className="bilateral-share-note">{L('La part du stock du pays de résidence est disponible pour 2024.','The share of the destination country’s migrant stock is available for 2024.')}</small>}
            {reverse&&<button type="button" className="bilateral-reverse" onClick={reverseDirection}>
              <span><small>{L('Sens inverse · même année','Reverse direction · same year')}</small><b>{label(reverse)}</b></span>
              <bdi>{valid(reverse[at])?fmt(reverse[at]):L('Non renseigné','Unavailable')}</bdi>
            </button>}
            {focal&&<p className="bilateral-inline-source"><a href={source} target="_blank" rel="noreferrer">UN DESA · IMS 2024 · Table 1</a></p>}
            <PermanentLink key={pairKey(selected)+year+lang} lang={lang} path={corridorPath(lang,pairKey(selected),year)} label={L('Lien de cette liaison','Link to this pair')}/>
          </div>
          {!focal&&trend}
        </>:<p role="status">{L('Aucun couple disponible.','No available pair.')}</p>}

      </aside>;
  const heading=single?(origin==='all'?L('Origines des résidents','Origins of residents'):L('Pays de résidence','Countries of residence'))+' · '+name(single):L('Origine → résidence','Origin → residence');
  const largestStock=Math.max(0,...top.map(r=>r[at]));
  const ranking=<section className="corridor-ranking" aria-live="polite">
    <h3>{heading}</h3>
    <p>{year} · {L('Personnes · estimations UN DESA','People · UN DESA estimates')}</p>
    {top.length===0&&<p role="status">{L('Aucun stock positif renseigné pour cette sélection.','No positive stock reported for this selection.')}</p>}
    <ol>{top.map((r,i)=><li key={pairKey(r)}>
      <button type="button" aria-label={label(r)+' · '+fmt(r[at])} aria-pressed={r===selected} onClick={()=>chooseFromList(pairKey(r))}>
        <span aria-hidden="true">{i+1}</span><span>{single?name(origin==='all'?r[0]:r[1]):label(r)}</span><bdi>{fmt(r[at])}</bdi>
        {largestStock>0&&<span aria-hidden="true" className="stock-scale"><i style={{width:100*r[at]/largestStock+'%'}}/></span>}
      </button></li>)}</ol>
    {single&&top.length<10&&<p>{L('Seuls les stocks positifs renseignés sont classés.','Only reported positive stocks are ranked.')}</p>}
  </section>;
  return <section className={"bilateral-explorer"+(focal?" bilateral-focal":"")} aria-label={L('Explorer les stocks entre pays africains','Explore stocks between African countries')}>
    <header>
      <h2 id={focal?L('deux-pays-deux-populations-de-migrants-residents','two-countries-two-resident-migrant-populations'):undefined}> {L('Les dix principaux corridors par pays','Top ten corridors by country')}</h2>
      <p>{L('Touchez un pays pour afficher ses principales destinations. Choisissez « Voir les origines » pour inverser la lecture. Chaque flèche relie un pays d’origine à un pays de résidence, sans retracer le trajet suivi.','Select a country to see its main destinations. Choose “Show origins” to reverse the view. Each arrow connects a country of origin to a country of residence without tracing the journey.')}</p>
    </header>
    <div className="bilateral-primary-controls print:hidden" role="group" aria-label={L('Filtres de la comparaison','Comparison filters')}>
      {controls}
      {region!=='all'&&<p className="bilateral-region-note">{L('Ce filtre retient les couples dont au moins un des deux pays appartient à la région sélectionnée.','This filter retains pairs where at least one of the countries belongs to the selected region.')}</p>}
      <div className="corridor-direction" role="group" aria-label={L('Sens de lecture au clic','Map selection direction')}>
        <button type="button" aria-pressed={!inbound} onClick={()=>changeDirection(false)}>{L('Voir les destinations','Show destinations')}</button>
        <button type="button" aria-pressed={inbound} onClick={()=>changeDirection(true)}>{L('Voir les origines','Show origins')}</button>
      </div>
    </div>
    <div className="corridor-overview">{mapPanel}{ranking}</div>
    {selected&&<div className="corridor-inspect">{detailPanel}{focal&&trend}</div>}
    <details className="control-disclosure bilateral-explore">
      <summary>{L('Comment lire ce classement ?','How should I read this ranking?')}</summary>
      <p>{L('Sans filtre, le classement porte sur les 54 pays. Avec un pays, il montre jusqu’à dix liaisons par effectif décroissant. Choisissez une ligne pour comparer les deux sens et suivre leur évolution. Un tiret indique une valeur indisponible.','With no filters, the ranking covers all 54 countries. For one country it shows up to ten links in descending order of stock. Select a row to compare both directions over time. A dash indicates an unavailable value.')}</p>
    </details>
    {selected&&<CsvButton atEnd onClick={()=>exportRows('AMH-corridor-'+pairKey(selected)+'-'+year+'.csv',corridorPairCsvRows(selected,year))} label={L('Couple affiché · '+year+' (CSV)','Displayed pair · '+year+' (CSV)')}/>}
    <div className="bilateral-method">
      <Sources lang={lang} items={[{url:source,label:'UN DESA · International Migrant Stock 2024 · Destination and origin (Table 1)'},{url:'https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2025_intlmigstock_2024_key_facts_and_figures_advance-unedited.pdf',label:'UN DESA · Key facts and figures · methodology'}]} note={L('Les centres graphiques ne représentent pas des points de passage. L’origine repose généralement sur le pays de naissance, parfois sur la citoyenneté. Les séries utilisent le découpage de l’édition 2024 et le périmètre cartographique du Hub (code 732 regroupé). La couverture désigne les cellules numériques et non des observations directes.','Graphical centroids do not represent crossing points. Origin generally uses country of birth, sometimes citizenship. The series use the 2024 edition’s geography and the Hub’s cartographic scope (area code 732 grouped). Coverage means numeric cells, not direct observations.')}/>
    </div>
    <RegionalMatrix lang={lang} year={year}/>
  </section>;
}
