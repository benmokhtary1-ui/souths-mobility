import PermanentLink from './PermanentLink.jsx';
import {readCorridor,corridorPath} from './data/deepLinks.js';
import { useMemo, useState, useId } from 'react';
import { countryData } from './data/countries';
import { africaCountryPaths, AFRICA_VIEWBOX } from './africaMapPaths';
import { BILATERAL_YEARS, BILATERAL_ROWS, BILATERAL_META } from './data/bilateralCorridors';
import { faireL, tr } from './i18n/tr';
import Sources from './Sources';
import {regionLabels} from './data/atlasScope.js';
import {regionalCorridors} from './data/corridorViews.js';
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
const pairKey=r=>String(r[0])+'-'+String(r[1]);
const valid=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
const TOP_COUNT=12;
const REGIONS=['af_med','af_west','af_central','af_east','af_south'];
const regionShort={af_med:{fr:'Nord',en:'North'},af_west:{fr:'Ouest',en:'West'},af_central:{fr:'Centre',en:'Central'},af_east:{fr:'Est',en:'East'},af_south:{fr:'Sud',en:'South'}};
const source=BILATERAL_META.url;

function RegionalMatrix({lang,year}){
  const L=faireL(lang);
  const data=regionalCorridors(year);
  const fmt=v=>v===null?'—':v>0&&v<10000?L('<0,01','<0.01'):new Intl.NumberFormat(lang,{maximumFractionDigits:2}).format(v/1e6);
  const max=Math.max(1,...data.map(r=>r.total??0));
  return <details className="editorial-depth regional-corridor-matrix">
    <summary data-chapter>{L('Comparer les cinq régions africaines','Compare the five African regions')} · {year}</summary>
    <div className="depth-content">
      <p>{L('Stocks estimés en millions de personnes : lignes = régions d’origine, colonnes = régions de résidence. Chaque cellule additionne uniquement les valeurs disponibles ; aucun mouvement à l’intérieur d’un même pays n’est compté sur la diagonale.','Estimated stocks in millions of people: rows = origin regions, columns = residence regions. Each cell adds available values only; the diagonal excludes movement within a country.')}</p>
      <div className="regional-corridor-scroll"><table>
        <caption>{L('Matrice régionale · périmètre continental, indépendamment des filtres pays','Regional matrix · continental scope, independently of country filters')}</caption>
        <thead><tr><th scope="col">{L('Origine ↓ / Résidence →','Origin ↓ / Residence →')}</th>{REGIONS.map(r=><th scope="col" key={r}>{tr(regionShort[r],lang)}</th>)}</tr></thead>
        <tbody>{REGIONS.map(o=><tr key={o}><th scope="row">{tr(regionShort[o],lang)}</th>{REGIONS.map(d=>{
          const c=data.find(x=>x.origin===o&&x.destination===d);
          if(!c)return <td key={d}>—</td>;
          return <td key={d} title={L('Couples renseignés : ','Reported pairs: ')+c.reported+'/'+c.pairs+' · '+(c.total===null?'—':new Intl.NumberFormat(lang).format(c.total))} style={{'--heat':String(Math.round((c.total??0)/max*35))+'%'}}>
            <b>{fmt(c.total)}</b><small>{c.reported}/{c.pairs}</small>
          </td>;
        })}</tr>)}</tbody>
      </table></div>
      <p className="bilateral-limit">{L('Sous chaque valeur : nombre de couples renseignés / possibles. La couleur représente le total estimé, pas la couverture. Les cases manquantes ne sont pas des zéros.','Below each value: pairs reported / possible. Colour shows the estimated total, not coverage. Missing cells are not zeros.')}</p>
    </div>
  </details>;
}

export default function BilateralExplorer({lang='fr'}) {
  const L=faireL(lang);
  const uid=useId();
  const [initial]=useState(()=>typeof window==='undefined'?null:readCorridor(location.search));
  const [year,setYear]=useState(initial?.year||BILATERAL_YEARS.at(-1));
  const [origin,setOrigin]=useState(initial?.origin||'all');
  const [region,setRegion]=useState('all');
  const [destination,setDestination]=useState(initial?.destination||'all');
  const [selection,setSelection]=useState(initial?.pair||null);
  const at=BILATERAL_YEARS.indexOf(year)+2;
  const fmt=v=>valid(v)?new Intl.NumberFormat(lang).format(v):'—';
  const name=id=>tr(byId[id]?.name,lang)||String(id);
  const label=r=>name(r[0])+' → '+name(r[1]);
  const ordered=useMemo(()=>[...countries].sort((a,b)=>(tr(a.name,lang)||'').localeCompare(tr(b.name,lang)||'',lang)),[lang]);
  const candidates=useMemo(()=>BILATERAL_ROWS.filter(r=>String(r[0])!==String(r[1])&&
      (origin==='all'||String(r[0])===origin)&&(destination==='all'||String(r[1])===destination)&&
      (region==='all'||byId[r[0]]?.region===region||byId[r[1]]?.region===region))
      .sort((a,b)=>(valid(b[at])?b[at]:-1)-(valid(a[at])?a[at]:-1)),[origin,destination,region,at]);
  const matching=candidates.filter(r=>valid(r[at])&&r[at]>0&&arc(r));
  const top=matching.slice(0,TOP_COUNT);
  const covered=candidates.filter(r=>valid(r[at])).length;
  const zero=candidates.filter(r=>r[at]===0).length;
  const selected=candidates.find(r=>pairKey(r)===selection)||top[0]||candidates[0];
  const drawn=selected&&matching.includes(selected)&&!top.includes(selected)?[...top,selected]:top;
  const max=Math.max(1,...matching.map(r=>r[at]));
  const setFilter=(fn,value)=>{fn(value);setSelection(null);};
  const time=selected? BILATERAL_YEARS.map((y,i)=>({y,v:selected[i+2]})): [];
  const maxTime=Math.max(1,...time.map(t=>valid(t.v)?t.v:0));
  const px=i=>52+(time[i].y-BILATERAL_YEARS[0])*270/(BILATERAL_YEARS.at(-1)-BILATERAL_YEARS[0]);
  const py=v=>118-v*90/maxTime;
  const chartSegments=time.map((p,i)=>i>0&&valid(p.v)&&valid(time[i-1].v)?`M${px(i-1)},${py(time[i-1].v)}L${px(i)},${py(p.v)}`:null);
  const chartAreas=time.map((p,i)=>i>0&&valid(p.v)&&valid(time[i-1].v)?`M${px(i-1)},118 L${px(i-1)},${py(time[i-1].v)} L${px(i)},${py(p.v)} L${px(i)},118 Z`:null);
  const yearIndex=time.findIndex(t=>t.y===year);
  return <section className="bilateral-explorer" aria-label={L('Explorer les stocks entre pays africains','Explore stocks between African countries')}>
    <header>
      <span className="surtitre">{L('Atlas des liens bilatéraux','Atlas of bilateral links')}</span>
      <h2>{L('Où vivent les migrants originaires d’un autre pays africain ?','Where do migrants originating in another African country live?')}</h2>
      <p>{L('Sélectionnez une année, un pays ou une région concernée. Les flèches relient le pays d’origine au pays de résidence ; elles ne représentent ni des trajets ni des flux annuels.','Select a year, country or region involved. Arrows connect origin and residence countries; they represent neither journeys nor annual flows.')}</p>
    </header>
    <div className="bilateral-controls print:hidden">
      <label><span>{L('Année de référence','Reference year')}</span><select value={year} onChange={e=>setYear(Number(e.target.value))}>{BILATERAL_YEARS.map(y=><option key={y}>{y}</option>)}</select></label>
      <label><span>{L('Origine','Origin')}</span><select value={origin} onChange={e=>setFilter(setOrigin,e.target.value)}><option value="all">{L('Tous les pays','All countries')}</option>{ordered.map(c=><option value={c.id} key={c.id} disabled={String(c.id)===destination}>{name(c.id)}</option>)}</select></label>
      <label><span>{L('Région concernée','Region involved')}</span><select value={region} onChange={e=>{setRegion(e.target.value);setSelection(null);setOrigin('all');setDestination('all');}}><option value="all">{L('Toute l’Afrique','All Africa')}</option>{Object.entries(regionLabels).map(([key,v])=><option key={key} value={key}>{tr(v,lang)}</option>)}</select></label>
      <label><span>{L('Résidence','Residence')}</span><select value={destination} onChange={e=>setFilter(setDestination,e.target.value)}><option value="all">{L('Tous les pays','All countries')}</option>{ordered.map(c=><option value={c.id} key={c.id} disabled={String(c.id)===origin}>{name(c.id)}</option>)}</select></label>
    </div>
    <div className="bilateral-grid">
      <figure className="bilateral-map">
        <svg viewBox={AFRICA_VIEWBOX} role="img" aria-label={L('Carte des stocks bilatéraux sélectionnés. Les liens peuvent être sélectionnés dans la liste.','Map of selected bilateral stocks. Links can be selected in the list.')}>
          <defs>
            <linearGradient id={uid+'-terrain'} x1="0" y1="0" x2=".85" y2="1"><stop offset="0" stopColor="#315c50"/><stop offset=".56" stopColor="#1b443c"/><stop offset="1" stopColor="#12332f"/></linearGradient>
            <marker id={uid+'-arrow'} markerWidth="16" markerHeight="16" refX="13" refY="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L16 8 L0 16 Z" fill="#76c0a5"/></marker>
            <marker id={uid+'-active'} markerWidth="22" markerHeight="22" refX="19" refY="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L22 11 L0 22 Z" fill="#ffcc86"/></marker>
          </defs>
          <g className="bilateral-land" style={{'--bilateral-fill':`url(#${uid}-terrain)`}}>{Object.entries(africaCountryPaths).map(([id,path])=><path key={id} d={path} data-highlight={selected&&String(selected[0])===id?"origin":selected&&String(selected[1])===id?"destination":undefined}/>)}</g>
          {drawn.filter(r=>r!==selected).concat(drawn.includes(selected)?[selected]:[]).map(r=>{
            const active=r===selected;
            return <g key={pairKey(r)} className="bilateral-link" data-active={active} onClick={()=>setSelection(pairKey(r))}>
              <title>{label(r)} · {fmt(r[at])}</title><path d={arc(r)} vectorEffect="non-scaling-stroke" fill="none" stroke="transparent" strokeWidth="22"/>
              <path d={arc(r)} vectorEffect="non-scaling-stroke" className="bilateral-trace" fill="none"
                strokeWidth={1+4.5*Math.sqrt(r[at]/max)} markerEnd={`url(#${uid}-${active?'active':'arrow'})`}/>
              {active&&[r[0],r[1]].map((id,i)=><circle key={i} cx={anchors[id][0]} cy={anchors[id][1]} r="9"/>)}
            </g>;
          })}
        </svg>
        <figcaption><b>{L('Stock, non flux','Stock, not flow')}</b> · {L(drawn.length+' liens affichés parmi '+matching.length+' liens de stock positif dans la sélection. Largeur à échelle racine carrée, relative au plus grand stock de la sélection.',drawn.length+' links shown among '+matching.length+' positive-stock links in the selection. Square-root stroke width relative to the largest stock in the selection.')}<br/>{L(fmt(covered)+' / '+fmt(candidates.length)+' couples renseignés, dont '+fmt(zero)+' zéros ; '+fmt(candidates.length-covered)+' sans valeur.',fmt(covered)+' / '+fmt(candidates.length)+' pairs reported, including '+fmt(zero)+' zeros; '+fmt(candidates.length-covered)+' unavailable.')}</figcaption>
      </figure>
      <aside className="bilateral-detail">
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
            <PermanentLink key={pairKey(selected)+year+lang} lang={lang} path={corridorPath(lang,pairKey(selected),year)} label={L('Lien de cette liaison','Link to this pair')}/>
          </div>
          {time.some(t=>valid(t.v))?<figure className="bilateral-trend">
            <figcaption>{L('Évolution du stock, millésimes estimés','Change in stock, estimate years')}</figcaption>
            <svg viewBox="0 0 350 152" role="img" aria-label={L('Courbe historique. Les valeurs exactes figurent dans le tableau.','Historical line chart. Exact values are in the table.')}>
              <defs><linearGradient id={uid+'-trend-area'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--accent)" stopOpacity=".3"/><stop offset="1" stopColor="var(--accent)" stopOpacity=".025"/></linearGradient></defs>
              {[0,.5,1].map(f=><g key={f}><line x1="52" x2="322" y1={py(maxTime*f)} y2={py(maxTime*f)} className="bilateral-gridline"/><text x="47" y={py(maxTime*f)+3} textAnchor="end">{new Intl.NumberFormat(lang,{notation:'compact', maximumFractionDigits:1}).format(maxTime*f)}</text></g>)}
              {chartAreas.map((d,i)=>d&&<path key={i+'-area'} d={d} fill={`url(#${uid}-trend-area)`}/>)}
              {yearIndex>=0&&<line x1={px(yearIndex)} x2={px(yearIndex)} y1="23" y2="118" className="bilateral-year-marker"/>}
              {chartSegments.map((d,i)=>d&&<path key={i} d={d} className="bilateral-sparkline" fill="none"/>)}
              {time.map((t,i)=>valid(t.v)&&<circle cx={px(i)} cy={py(t.v)} r={t.y===year?5:3} key={t.y} className={t.y===year?'bilateral-point-active':'bilateral-point'}/>)}
              {time.map((t,i)=>(i===0||i===time.length-1||i===Math.floor(time.length/2))&&<text key={t.y} x={px(i)} y="139" textAnchor="middle">{t.y}</text>)}
            </svg>
            <details><summary>{L('Valeurs par année','Values by year')}</summary><dl>{time.map(t=><div key={t.y}><dt>{t.y}</dt><dd>{fmt(t.v)}</dd></div>)}</dl></details>
          </figure>:<p className="bilateral-limit">{L('Aucun millésime renseigné pour ce couple.','No reference year is reported for this pair.')}</p>}
        </>:<p role="status">{L('Aucun couple disponible.','No available pair.')}</p>}
        <div className="bilateral-list print:hidden" aria-label={L('Principaux liens sélectionnés','Main selected links')}>
          {top.map(r=><button key={pairKey(r)} type="button" aria-pressed={selected===r} onClick={()=>setSelection(pairKey(r))}><span>{label(r)}</span><bdi>{fmt(r[at])}</bdi></button>)}
        </div>
      </aside>
    </div>
    <div className="bilateral-method">
      <details className="editorial-depth"><summary>{L('Lire la carte et ses limites','How to read the map and its limits')}</summary><div className="depth-content">
        <p className="bilateral-limit">{L('Les liens ne représentent pas l’itinéraire emprunté ; une valeur manquante ne vaut pas zéro. Les points sont des centres graphiques, pas les lieux de passage.','Links do not represent travel itineraries; missing values are not zeros. Endpoints are graphical centroids, not crossing points.')}</p>
        <p className="bilateral-limit">{L('L’origine repose de préférence sur le pays de naissance, ou à défaut sur la citoyenneté. Les séries historiques reprennent le découpage de l’édition 2024 : elles ne reconstituent pas les frontières historiques. Le code 732 est regroupé conformément au périmètre cartographique du Hub.','Origin preferably uses country of birth, or citizenship where birthplace is unavailable. Historical series use the 2024 edition’s geography, rather than reconstructing historical boundaries. Area code 732 is grouped under the Hub’s mapping convention.')}</p>
      </div></details>
        <Sources lang={lang} items={[{url:source,label:'UN DESA · International Migrant Stock 2024 · Destination and origin (Table 1)'},{url:'https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2025_intlmigstock_2024_key_facts_and_figures_advance-unedited.pdf',label:'UN DESA · Key facts and figures · methodology'}]} note={L('Couverture : cellules numériques de la source, distinctes d’observations directes. Les données suivent le périmètre de 54 pays et la convention cartographique AMH.','Coverage means numeric cells in the source, not direct observations. Data follow the AMH scope of 54 countries and cartographic convention.')}/>
    </div>
    <RegionalMatrix lang={lang} year={year}/>
  </section>;
}
