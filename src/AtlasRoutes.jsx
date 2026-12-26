import React,{useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {faireL,tr} from './i18n/tr.js';
import {AFRICA_VIEWBOX,AFRICA_POINTS,africaCountryPaths} from './africaMapPaths.js';
import {corridorCaveat,corridorReferences} from './data/knowledgeLimits.js';
import {CorridorLoading} from './LazyCorpus.jsx';
import Sources from './Sources.jsx';
const prefersReducedMotion=()=>typeof window!=='undefined'&&window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
const POINTS = ESCALES_OIM;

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

export default AtlasRoutes;
