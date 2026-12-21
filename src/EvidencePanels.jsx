import {ghanaSeries,ghanaURL} from "./data/measurement.js";
import {ArrowUpRight} from 'lucide-react';
import React, {useState} from 'react';
import {faireL,tr} from './i18n/tr';
import {countryData} from './data/countries.js';
import './readings.css';
import {median,fieldSources,voices,voicesURL,ugandaURL,ugandaBorders,statsSA,igadURL,labourURL,labourSeries,diagnostic,surveyCSV} from './data/africanEvidence.js';
import {visaSource} from './data/visa2026.js';
import {UNHCR_SOURCE} from './unhcrData.js';
import {SOURCE_MONDE} from './data/mondeData.js';

const countries=Object.entries(countryData).flatMap(([region,list])=>list.map(c=>({...c,region})));
const name=(c,lang)=>tr(c.name,lang)||c.name.fr;
const link=(url,label)=><a href={url} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={15} aria-hidden="true" style={{display:"inline-block",verticalAlign:"middle"}}/></a>;
import Sources from './Sources.jsx';
const topics=[
  ['support','Soutien à la libre circulation régionale','Support for regional free movement','تأييد حرية التنقل الإقليمي'],
  ['difficult','Frontières difficiles à franchir pour travailler ou commercer','Crossing borders for work or trade seen as difficult','صعوبة عبور الحدود للعمل أو التجارة'],
  ['lot','A beaucoup envisagé d’émigrer','Considered emigrating a lot','فكّر كثيرًا في الهجرة']
];
export const opinionLayers=topics.map(([key,fr,en,ar],i)=>({
  cle:['opinion','frontieres','aspirations'][i],
  question:[
    {fr:'Où la libre circulation régionale est-elle soutenue ?',en:'Where is regional free movement supported?',ar:'أين تحظى حرية التنقل الإقليمي بالتأييد؟'},
    {fr:'Où le passage des frontières paraît-il difficile ?',en:'Where is crossing borders seen as difficult?',ar:'أين يبدو عبور الحدود صعبًا؟'},
    {fr:'Où envisage-t-on le plus d’émigrer ?',en:'Where do people think most about emigrating?',ar:'أين يكثر التفكير في الهجرة؟'}
  ][i],
  ind:()=>({key,label:{fr,en,ar},unit:'%',get:c=>voices[c.iso2]?.[key]??NaN,
    hint:{fr:'Afrobarometer · 2024–2025 · 38 pays · figure '+(7+i),en:'Afrobarometer · 2024–2025 · 38 countries · Figure '+(7+i),ar:'أفروباروميتر · 2024–2025 · 38 بلدًا'},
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
  return <Tag className="evidence-panel">
    <h3>{L('La mobilité vue par les habitants','Mobility through residents’ eyes',{ar:'التنقل من منظور السكان'})}</h3>
    {!iso && <>
      <p>{L('Dans les 38 pays enquêtés en 2024–2025, 45 % des adultes en moyenne ont envisagé d’émigrer, dont 25 % qui y ont beaucoup pensé. Sur les 31 pays également interrogés en 2016–2018, cette dernière part est passée de 18 à 25 %.','Across 38 countries surveyed in 2024–2025, 45% of adults on average considered emigrating, including 25% who gave it a lot of thought. Across 31 countries also surveyed in 2016–2018, the latter share rose from 18% to 25%.',{ar:'في 38 بلدًا شملها المسح عامي 2024 و2025، فكّر 45٪ في الهجرة في المتوسط، ومنهم 25٪ فكّروا فيها كثيرًا. وارتفعت هذه النسبة الأخيرة من 18٪ إلى 25٪ في 31 بلدًا شملتها الجولتان.'})}</p>
      <select aria-label={L('Pays de l’enquête','Survey country',{ar:'بلد المسح'})} value={pick} onChange={e=>setPick(e.target.value)}>
        {countries.filter(c=>voices[c.iso2]).sort((a,b)=>name(a,lang).localeCompare(name(b,lang))).map(c=><option key={c.iso2} value={c.iso2}>{name(c,lang)}</option>)}
      </select>
    </>}
    {row ? <dl className="voice-bars" aria-live="polite">{topics.map(([k,fr,en,ar])=>{
      const mid=median(Object.values(voices).map(v=>v[k]));
      return <div key={k}>
        <dt>{L(fr,en,{ar})}</dt>
        <dd><bdi>{row[k]} %</bdi></dd>
        <dd className="voice-meter" aria-hidden="true">
          <span style={{width:row[k]+'%'}}/><i style={{insetInlineStart:mid+'%'}}/>
        </dd>
        <dd className="voice-key">{L('Médiane des 38 pays','38-country median',{ar:'وسيط 38 بلدًا'})} · <bdi>{mid.toLocaleString(lang)} %</bdi></dd>
      </div>;
    })}</dl> :
      <p>{L('Ce pays ne figure pas dans les 38 enquêtes de cette série.','This country is outside this series of 38 surveys.',{ar:'هذا البلد غير مشمول في هذه السلسلة من المسوح.'})}</p>}
    {row && <small>{L('Adultes interrogés en 2024–2025. Les petites différences peuvent relever de l’incertitude d’échantillonnage. Ces réponses ne permettent pas de compter les départs.','Adults surveyed in 2024–2025. Small gaps may reflect sampling uncertainty. Responses cannot be used to count departures.',{ar:'آراء البالغين في 2024–2025. قد تعكس الفروق الصغيرة عدم يقين المعاينة. لا تقيس الإجابات المغادرة الفعلية.'})}</small>}
    {iso && fieldSources.filter(s=>s[0]===iso).map(s=><p key={iso}>{link(s[3],s[1])} · {lang==="en"?s[5]:s[4]}</p>)}
    <Sources lang={lang} items={[{url:voicesURL+'#page=15',label:'Afrobarometer · African Insights 2026 · fig. 7–11'}]}/>
    <div className="evidence-links">
    {exportRows && <button type="button" onClick={()=>exportRows('Afrobarometer_R10.csv',countries.map(c=>({iso2:c.iso2,country:name(c,lang),surveyed:!!voices[c.iso2],period:'2024-2025',...surveyCSV(c.iso2),source:voicesURL})))}>
      {L('Enquête · CSV','Survey · CSV',{ar:'المسح · CSV'})}</button>}</div>
    {!iso && <details><summary>{L('Que mesurent les sept colonnes ?','What do the seven columns measure?',{ar:'ماذا تقيس الأعمدة السبعة؟'})}</summary>
      <p>{L('Les colonnes support et limit opposent libre circulation et limitation des passages. Easy et difficult regroupent les réponses faciles et difficiles, y compris les extrêmes. Lot, some et little indiquent combien les personnes ont pensé à émigrer. Chaque chiffre est un pourcentage publié, arrondi séparément. Les réponses résiduelles sont exclues des colonnes. Les 16 lignes vides signalent une absence de couverture.','Support and limit are preferences on regional movement. Easy and difficult include very easy and very difficult. Lot, some and little measure how much people have thought about emigrating. Each percentage is rounded separately. Other answers are omitted. Empty fields mark the 16 countries outside the survey.',{ar:'تعرض الأعمدة نسب تأييد التنقل أو تقييده وسهولة العبور أو صعوبته ودرجات التفكير في الهجرة. النسب مقربة بصورة مستقلة. الخانات الفارغة تخص البلدان الستة عشر غير المشمولة.'})}</p>
    </details>}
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
  return <section className="evidence-panel">
    <h2>{L('Qui participe au marché du travail en Afrique ?','Who participates in Africa’s labour market?',{ar:'من يشارك في سوق العمل الأفريقي؟'})}</h2>
    <p>{L('En 2022, sur 20,4 millions de migrants internationaux en âge de travailler, 13,1 millions faisaient partie de la population active. Sont compris les actifs en emploi et au chômage.','In 2022, 13.1 million of the 20.4 million working-age international migrants were in the labour force, including both employed and unemployed people.',{ar:'في عام 2022، شارك 13.1 مليونًا من أصل 20.4 مليون مهاجر دولي في سن العمل في القوى العاملة، بمن فيهم العاملون والعاطلون عن العمل.'})}</p>
    <div className="trend-stage">
      <div className="trend-values" aria-live="polite">
        <strong>{year}</strong>
        {['total','female','male'].map((k,i)=><span key={k} className={'trace-'+k}>
          {[L('Total','Total',{ar:'الإجمالي'}),L('Femmes','Women',{ar:'النساء'}),L('Hommes','Men',{ar:'الرجال'})][i]} <bdi>{fmt(row[k])} M</bdi>
        </span>)}
      </div>
      <div className="trend-canvas" dir="ltr" aria-hidden="true">
        {[0,5,10,15].map(n=><span key={n} style={{bottom:n/15*100+'%'}}>{n}</span>)}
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
        aria-label={L('Année observée','Observation year',{ar:'سنة الرصد'})}/>
    </div>
    <small>{L('Série révisée de la quatrième édition, en millions. Les arrondis expliquent certains écarts de somme. Une personne peut relever de plusieurs communautés régionales. Additionner leurs effectifs la compterait plusieurs fois.','Revised fourth-edition series, in millions. Rounding can affect sums. Memberships overlap, so adding regional community totals can count people more than once.',{ar:'بيانات الطبعة الرابعة بالملايين. قد تختلف المجاميع بسبب التقريب وتداخل عضوية المجموعات الإقليمية.'})}</small>
    <Sources lang={lang} items={[{url:labourURL+'#page=47',label:'UA · JLMP · 2022 · fig. 3.6–3.7'}]}/>
    <div className="evidence-links">
      <button type="button" onClick={()=>exportRows('JLMP_2010-2022.csv',labourSeries.map(r=>({...r,unit:'million',edition:4,figure:'3.6',source:labourURL})))}>2010–2022 · CSV</button>
    </div>
  </section>;
}

const worldBank='https://data.worldbank.org/indicator/BX.TRF.PWKR.DT.GD.ZS';
const measures={
  support:['Libre circulation · %','Free movement · %','حرية التنقل',c=>voices[c.iso2]?.support,voicesURL,'2024–25'],
  easy:['Passage jugé facile · %','Crossing seen as easy · %','سهولة العبور',c=>voices[c.iso2]?.easy,voicesURL,'2024–25'],
  lot:['Émigration très envisagée · %','Thought a lot about emigrating · %','التفكير كثيرًا في الهجرة',c=>voices[c.iso2]?.lot,voicesURL,'2024–25'],
  share:['Migrants · % population','Migrants · % population','المهاجرون من السكان',c=>parseFloat(c.evolution),SOURCE_MONDE.url,2024],
  stock:['Migrants · personnes','Migrants · people','عدد المهاجرين',c=>Number(c.stock),SOURCE_MONDE.url,2024],
  women:['Femmes · % des migrants','Women · % of migrants','النساء من المهاجرين',c=>parseFloat(c.female),SOURCE_MONDE.url,2024],
  visa:['Visas · /100','Visas · /100','التأشيرات',c=>c.avoi,visaSource,2026],
  cash:['Transferts reçus · % PIB','Remittances · % GDP','التحويلات من الناتج المحلي',c=>c.remittances_year===2024?c.remittances:null,worldBank,2024],
  refuge:['Réfugiés accueillis · personnes','Hosted refugees · people','عدد اللاجئين المستضافين',c=>c.refugees_hosted,UNHCR_SOURCE.url,2024]
};
const pairs=[
  ['support','easy','Un principe peut être largement soutenu là où les passages paraissent difficiles. Les pourcentages nationaux ne disent pas si les mêmes personnes ont donné les deux réponses.','Support can be widespread where crossings seem difficult. National shares cannot tell us whether the same individuals gave both answers.','لا تكشف النسب الوطنية ما إذا كان الأشخاص أنفسهم قد أعطوا الإجابتين.'],
  ['support','visa','Les habitants parlent de leur région. L’indice mesure les formalités imposées aux ressortissants de 53 autres pays africains. Les populations, le sens du passage et les dates diffèrent.','Residents discuss their region. The index measures entry rules for 53 other African nationalities. Direction, populations and dates differ.','يختلف اتجاه التنقل والفترة الزمنية والفئة المعنية بين الرأي وقواعد الدخول.'],
  ['stock','refuge','Les deux effectifs dépendent de la taille des pays. Une personne réfugiée peut aussi figurer dans le stock migratoire. Ne pas additionner ces colonnes.','Both counts depend on country size. Refugees may already be included in migrant stocks. Do not add the columns.','يتأثر العددان بحجم البلد وقد يشمل رصيد المهاجرين لاجئين. لا تجمع العمودين.'],
  ['share','refuge','Le passage à une part de population sur un seul axe modifie la comparaison. Les réfugiés restent en effectif brut. Il faudrait deux dénominateurs harmonisés pour comparer des taux.','Only one axis is population-adjusted. Refugees are still counted in persons. Comparing rates requires harmonised denominators.','محور واحد فقط منسوب إلى السكان. مقارنة المعدلات تستلزم توحيد المقامات.'],
  ['lot','cash','Les envois peuvent provenir de personnes établies depuis longtemps. Le ratio dépend aussi du PIB, des circuits de transfert observés et du taux de change. Seules les données de 2024 sont retenues pour les transferts.','Long-established migrants may send funds. GDP, recorded channels and exchange rates also affect this ratio. Only 2024 remittances are used.','تتأثر النسبة بالناتج المحلي وسعر الصرف وقنوات التحويل المرصودة. تقتصر التحويلات على عام 2024.'],
  ['women','share','Les deux parts ont des dénominateurs différents. La composition des résidents ne renseigne pas à elle seule sur la liberté de partir, le travail domestique ou les conditions d’emploi.','These shares have different denominators. Resident composition alone cannot establish freedom to move, domestic work or employment conditions.','تختلف المقامات ولا تسمح النسب باستنتاج ظروف العمل أو حرية التنقل.'],
  ['visa','share','Une règle observée en 2026 ne peut expliquer à elle seule un stock de 2024. Il faudrait suivre les changements de règles et les entrées ultérieures par nationalité.','A 2026 rule cannot explain a 2024 stock by itself. Follow policy changes and subsequent entries by nationality.','لا تفسر قاعدة عام 2026 رصيد عام 2024. يلزم تتبع القواعد وحالات الدخول اللاحقة حسب الجنسية.']
];
export function EvidenceLab({lang,text,exportRows}){
  const L=faireL(lang);
  const params=new URLSearchParams(window.location.search);
  const [pair,setPair]=useState(()=>Math.max(0,pairs.findIndex(([a,b])=>a+'-'+b===params.get('comparaison'))));
  const [region,setRegion]=useState(()=>Object.keys(countryData).includes(params.get('zone'))?params.get('zone'):'all');
  const [spot,setSpot]=useState(()=>params.get('pays'));
  const [x,y,fr,en,ar]=pairs[pair];
  const label=k=>L(measures[k][0],measures[k][1],{ar:measures[k][2]})+' · '+measures[k][5];
  const group=countries.filter(c=>region==='all'||c.region===region);
  const rows=group.map(c=>({iso:c.iso2,name:name(c,lang),x:measures[x][3](c),y:measures[y][3](c)}));
  const {valid,rho,tests,range}=diagnostic(rows);
  const f=n=>Number.isFinite(n)?n.toLocaleString(lang,{maximumFractionDigits:2}):'—';
  const excluded=rows.filter(r=>!valid.includes(r));
  const hit=valid.find(r=>r.iso===spot)||valid[0];
  const share=new URL(window.location.href);
  share.pathname='/'+lang+'/'+(lang==='en'?'data':'donnees');
  share.search=new URLSearchParams({comparaison:x+'-'+y,zone:region,...(hit?{pays:hit.iso}:{})}).toString();
  share.hash='comparateur';
  const max=axis=>Math.max(...valid.map(r=>r[axis]))||1;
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
  const tick=n=>n.toLocaleString(lang,{notation:'compact',maximumFractionDigits:2});
  return <section id="comparateur" className="evidence-panel" style={{scrollMarginTop:"7rem"}}>
    <h2>{L('Comparer deux indicateurs','Compare two indicators',{ar:'مقارنة مؤشرين'})}</h2>
    <div className="evidence-links">
      <select aria-label={L('Indicateurs','Indicators',{ar:'المؤشرات'})} value={pair} onChange={e=>setPair(+e.target.value)}>
        {pairs.map(([a,b],i)=><option key={a+b} value={i}>{label(a)} × {label(b)}</option>)}
      </select>
      <select aria-label={L('Région','Region',{ar:'المنطقة'})} value={region} onChange={e=>setRegion(e.target.value)}>
        <option value="all">{L('Tous les pays','All countries',{ar:'جميع البلدان'})}</option>
        {Object.keys(countryData).map(k=><option key={k} value={k}>{tr(text.regions[k],lang)}</option>)}
      </select>
    </div>
    {!hit && <p role="status">{L('Aucun pays de cette région ne dispose des deux valeurs pour ces périodes.','No country in this region has both values for these periods.',{ar:'لا توجد بيانات مزدوجة لهذه الفترات في المنطقة.'})}</p>}
    {hit && <>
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
        <select aria-label={L('Point sélectionné','Selected point',{ar:'النقطة المحددة'})} value={hit.iso} onChange={e=>setSpot(e.target.value)}>
          {valid.map(r=><option key={r.iso} value={r.iso}>{r.name}</option>)}
        </select>
        <span>X · {link(measures[x][4],label(x))} <b>{f(hit.x)}</b></span>
        <span>Y · {link(measures[y][4],label(y))} <b>{f(hit.y)}</b></span>
      </div></div>
    </>}
    <p>{L(fr,en,{ar})}</p>
    <dl className="lab-stats" aria-live="polite">
      <div><dt>{L('Pays avec les deux valeurs','Countries with both values',{ar:'بلدان تتوفر فيها القيمتان'})}</dt><dd>{valid.length} / {rows.length}</dd></div>
      <div><dt>{L('Corrélation de rang','Rank correlation',{ar:'ارتباط الرتب'})} · Spearman</dt><dd dir="ltr">{valid.length>=8?f(rho):'—'}</dd></div>
      <div><dt>{L('En retirant un pays à la fois','Omitting one country at a time',{ar:'بحذف بلد واحد في كل مرة'})}</dt><dd dir="ltr">{valid.length>=9&&range?range.map(f).join(' … '):'—'}</dd></div>
    </dl>
    {valid.length<9 && <small>{L('Le seuil de huit pays s’applique aussi après retrait. Il faut donc neuf observations pour afficher la plage de sensibilité.','The eight-country threshold also applies after removal. The sensitivity range requires nine observations.',{ar:'يشترط وجود ثمانية بلدان بعد الاستبعاد، أي تسعة قبل حساب نطاق الحساسية.'})}</small>}
    {valid.length>=9 && range && range[0]<0 && range[1]>0 && <p><strong>{L('Le signe change selon le pays retiré.','The sign changes depending on which country is omitted.',{ar:'تتغير الإشارة بحسب البلد المحذوف.'})}</strong></p>}
    <details><summary>{L('Comment lire la corrélation ?','How to read the correlation',{ar:'كيف نقرأ الارتباط؟'})}</summary><small>{L('Chaque pays pèse autant. Les ex æquo reçoivent le rang moyen. Par prudence, le site masque le coefficient sous huit paires ou si une série est constante. La plage mesure la sensibilité à un pays. Elle ne mesure pas l’incertitude statistique. Un coefficient proche de zéro reste compatible avec une relation non linéaire.','Countries have equal weight. Ties use average ranks. We suppress estimates below eight pairs or with a constant series. The range measures single-country sensitivity, not statistical uncertainty. A near-zero value can coexist with a nonlinear relationship.',{ar:'لكل بلد الوزن نفسه. تُستخدم رتبة متوسطة للقيم المتساوية. يُحجب المعامل لأقل من ثمانية أزواج أو عند ثبات القيم. يقيس النطاق الحساسية لحذف بلد ولا يمثل فاصل ثقة. قد توجد علاقة غير خطية حتى عند اقتراب المعامل من الصفر.'})}</small></details>
    <details><summary>{L('Valeurs et pays exclus','Values and excluded countries',{ar:'القيم والبلدان المستبعدة'})} · {excluded.length}</summary>
      <p>{L('Un tiret signale une valeur absente ou hors période.','A dash indicates a missing or out-of-period value.',{ar:'الشرطة تعني قيمة مفقودة أو خارج الفترة.'})}</p>
      <table><thead><tr><th>ISO</th><th>{label(x)}</th><th>{label(y)}</th></tr></thead>
        <tbody>{rows.map(r=><tr key={r.iso}><th>{r.name} · {r.iso.toUpperCase()}</th><td>{f(r.x)}</td><td>{f(r.y)}</td></tr>)}</tbody>
      </table>
    </details>
    <Sources lang={lang} items={[x,y].map(k=>({label:label(k)+" · "+measures[k][5],url:measures[k][4]}))}/>
    <div className="evidence-links">
    <a href={share.href} target="_blank" rel="noopener noreferrer">{L('Lien vers cette comparaison','Link to this comparison',{ar:'رابط هذه المقارنة'})} <ArrowUpRight size={15} aria-hidden="true" style={{display:"inline-block",verticalAlign:"middle"}}/></a>
    <button type="button" className="evidence-export" onClick={()=>exportRows('Hub_'+x+'_'+y+'_'+region+'.csv',rows.map(r=>({
      iso2:r.iso,country:r.name,x:label(x),x_value:r.x,x_source:measures[x][4],y:label(y),y_value:r.y,y_source:measures[y][4],
      comparison_url:share.href,included:valid.includes(r),n:valid.length,rho:valid.length>=8?rho:null,rho_excluding_this_country:valid.length>=9?tests.find(t=>t.iso===r.iso)?.value:null
    })))}>{L('Données et calculs · CSV','Data and calculations · CSV',{ar:'البيانات والحسابات · CSV'})}</button></div>
  </section>;
}

export function FieldNotes({lang,topic,exportRows}){
  const L=faireL(lang);
  const [post,setPost]=useState('Busia');
  const row=ugandaBorders.find(r=>r.post===post);
  const label=r=>r.post==='Others'?L('Autres postes','Other posts',{ar:'معابر أخرى'}):r.post;
  if(topic==='borders')return <section className="evidence-panel">
    <h2>{L('Ouganda · Que compte un poste-frontière ?','Uganda · What does a border post count?',{ar:'أوغندا · ماذا تسجل المعابر الحدودية؟'})}</h2>
    <p>{L('En 2024, les autorités ont enregistré 2 061 000 entrées et 2 250 000 sorties. Une même personne peut traverser plusieurs fois. La différence entre les deux volumes ne donne donc pas le solde migratoire.','In 2024, authorities recorded 2,061,000 arrivals and 2,250,000 departures. Repeat crossings count each time. The difference does not measure net migration.',{ar:'سجلت السلطات عام 2024 نحو 2,061,000 دخول و2,250,000 خروج. قد يعبر الشخص أكثر من مرة، فلا يقيس الفرق صافي الهجرة.'})}</p>
    <select aria-label={L('Point de passage','Crossing point',{ar:'المعبر'})} value={post} onChange={e=>setPost(e.target.value)}>
      {ugandaBorders.map(r=><option value={r.post} key={r.post}>{label(r)}</option>)}
    </select>
    <dl aria-live="polite">
      <div><dt>{L('Entrées','Arrivals',{ar:'الدخول'})}</dt><dd>{(row.arrivals*1000).toLocaleString(lang)}</dd></div>
      <div><dt>{L('Sorties','Departures',{ar:'الخروج'})}</dt><dd>{(row.departures*1000).toLocaleString(lang)}</dd></div>
    </dl>
    <small>{L('Le fichier détaille les passages par sexe, en milliers. Les totaux publiés sont arrondis séparément. La valeur des exportations informelles, estimée à 610,1 millions de dollars en 2024, ne renseigne pas sur le nombre de commerçantes et commerçants.','The file breaks down crossings by sex in thousands. Totals are independently rounded. Informal exports worth an estimated USD 610.1 million in 2024 do not tell us how many traders crossed.',{ar:'يفصل الملف العبور حسب الجنس بالآلاف، مع تقريب مستقل للمجاميع. ولا تحدد قيمة الصادرات غير الرسمية عدد التجار.'})}</small>
    <Sources lang={lang} items={[{url:ugandaURL+'#page=100',label:'UBOS · PISCES · 6.3'},{url:ugandaURL+'#page=122',label:'UBOS · 8.2'}]}/>
    <div className="evidence-links">
      <button type="button" onClick={()=>exportRows('Uganda_PISCES_2024.csv',ugandaBorders.map(r=>({...r,year:2024,unit:'thousand crossings',source:ugandaURL,table:'6.3'})))}>PISCES · CSV</button>
    </div>
  </section>;
  if(topic==='climate')return <section className="evidence-panel">
    <h2>{L('Quand se déplacer fait partie du métier','When movement is part of a livelihood',{ar:'حين يكون التنقل جزءًا من سبل العيش'})}</h2>
    <p>{L('Dans la Corne de l’Afrique, les accords de transhumance traitent aussi des itinéraires, des pâturages et des mesures sanitaires. Un trajet pastoral saisonnier ne suffit pas à établir un déplacement forcé. Après une sécheresse, comparer le calendrier habituel, la durée de l’absence et la possibilité de revenir.','In the Horn of Africa, transhumance agreements also cover routes, pasture and animal health. A seasonal journey alone does not establish displacement. After drought, compare usual timing, duration away and the ability to return.',{ar:'في القرن الأفريقي ترتبط حركة الرعاة بالمسارات والمراعي وصحة الحيوان. لا تكفي رحلة موسمية لإثبات النزوح. ينبغي مقارنة توقيتها ومدتها وإمكان العودة بعد الجفاف.'})}</p>
    <small>{L('Un suivi de troupeaux mesure des animaux. Pour identifier les personnes immobilisées, il faut aussi enquêter auprès des ménages restés sur place.','Herd monitoring counts animals. Identifying involuntary immobility also requires interviewing households that stayed behind.',{ar:'إحصاء القطعان لا يحصي الأشخاص. يتطلب فهم تعذر التنقل سؤال الأسر التي بقيت.'})}</small>
    <Sources lang={lang} items={[{url:igadURL,label:'IGAD · ICPALD · 2025'}]}/>
  </section>;
  return <section className="evidence-panel">
    <h2>{L('Afrique du Sud · Changer de province','South Africa · Moving between provinces',{ar:'جنوب أفريقيا · الانتقال بين المقاطعات'})}</h2>
    <p>{L('Statistics South Africa estime que 9,1 millions de personnes avaient changé de province au cours de leur vie. Pour la période de novembre 2017 à novembre 2022, l’enquête recense au moins 1,53 million de migrants internes. Les périodes se recoupent. Les additionner compterait deux fois une partie des personnes.','Statistics South Africa estimates that 9.1 million people had moved between provinces in their lifetimes. At least 1.53 million moved between November 2017 and November 2022. Adding the estimates would double-count some people.',{ar:'تقدر هيئة الإحصاء أن 9.1 ملايين شخص انتقلوا بين المقاطعات خلال حياتهم. بلغ العدد 1.53 مليونًا على الأقل بين نوفمبر 2017 ونوفمبر 2022. قد يتكرر احتساب الأفراد عند جمع التقديرين.'})}</p>
    <small>{L('Pour planifier les transports ou les services urbains, compléter les stocks internationaux par les changements de résidence internes. Les navettes quotidiennes demandent encore une autre enquête.','For transport or urban planning, combine international stock analysis with internal changes of residence. Daily commuting requires a separate survey.',{ar:'يتطلب التخطيط الحضري رصد الانتقال الداخلي إلى جانب الهجرة الدولية. أما التنقل اليومي فيحتاج مسحًا مختلفًا.'})}</small>
    <Sources lang={lang} items={[{url:statsSA,label:'Stats SA · IES 2022/23'}]}/>
    <h3>{L('Maroc et Ghana · Quelle limite a-t-on franchie ?','Morocco and Ghana · Which boundary was crossed?',{ar:'المغرب وغانا · أي حدود تم عبورها؟'})}</h3>
    <p>{L('Au Maroc, le RGPH 2024 retient le changement de commune et une condition de durée de résidence. Une personne qui déménage dans la même province peut donc entrer dans le décompte marocain et échapper à une mesure interprovinciale. Au Ghana, le recensement de 2021 permet aussi de croiser la mobilité et les conditions de vie.','Morocco’s 2024 census combines a change of municipality with a residence-duration criterion. A move within a province may count in Morocco but disappear from an interprovincial measure. Ghana’s 2021 census also relates mobility to living conditions.',{ar:'يعتمد المغرب تغيير الجماعة ومدة الإقامة. قد يُحتسب انتقال داخل الإقليم ولا يظهر في مقياس الانتقال بين الأقاليم. ويتيح تعداد غانا دراسة ظروف العيش.'})}</p>
    <Sources lang={lang} items={fieldSources.slice(0,2).map(s=>({label:s[1],url:s[3]}))}/>
  </section>;
}

export function ContributionKit({lang,exportRows}){
  const L=faireL(lang);
  return <section className="evidence-panel">
    <h2>{L('Documenter une mobilité avec des partenaires locaux','Documenting mobility with local partners',{ar:'توثيق التنقل مع الشركاء المحليين'})}</h2>
    <p>{L('Une collectivité peut décrire un besoin de transport, une association préciser les personnes que le dispositif laisse de côté, et un institut statistique vérifier la définition et le dénominateur. Garder la source originale et la version harmonisée permet de retracer chaque correction.','A municipality can identify transport needs, a community group can identify who is missed and a statistics office can verify definitions and denominators. Keep both original and harmonised values to trace revisions.',{ar:'تحدد الجماعة احتياجات النقل، وتوضح الجمعيات الفئات غير المشمولة، ويتحقق جهاز الإحصاء من التعاريف والمقامات. احتفظ بالقيمة الأصلية والمنسقة لتتبع التصحيحات.'})}</p>
    <small>{L('Une ligne par observation agrégée. Écarter les noms, les itinéraires individuels et les petits effectifs identifiants. Vérifier les droits de réutilisation avant diffusion. Le fichier reste sur votre appareil.','Use one row per aggregate. Exclude names, individual routes and identifiable small cells. Check reuse rights before sharing. The file stays on your device.',{ar:'صف لكل ملاحظة مجمعة، دون أسماء أو مسارات فردية أو مجموعات قابلة للتعرف. تحقق من حقوق الاستخدام قبل النشر. يبقى الملف على جهازك.'})}</small>
    <button type="button" className="evidence-export" onClick={()=>exportRows('Hub_observation.csv',[{
      iso2:'',territory:'',boundary_level:'',producer:'',local_partner:'',source_url:'',source_table:'',access_date:'',licence:'',start:'',end:'',indicator:'',definition:'',unit:'',population:'',numerator:'',denominator:'',original_value:'',harmonised_value:'',missing_reason:'',coverage_bias:'',uncertainty:'',second_source:'',independence_check:'',local_review:'',revision_date:''
    }])}>{L('Grille de collecte · CSV','Data collection template · CSV',{ar:'نموذج جمع البيانات · CSV'})}</button>
  </section>;
}

export function Ghana({lang,exportRows}){
  const L=faireL(lang);
  const [index,setIndex]=useState(0);
  const current=ghanaSeries[index];
  return <section className="evidence-panel">
    <h2>{L('Ghana · Pourquoi partir et où vivre ?','Ghana · Why leave and where to live?',{ar:'غانا · لماذا يهاجر الناس وأين يقيمون؟'})}</h2>
    <p>{L('Le recensement de 2021 distingue les motifs déclarés des émigrés de 15 ans ou plus et les destinations de l’ensemble des émigrés recensés.','The 2021 census reports reasons for emigrants aged 15 or older and destinations for all recorded emigrants.',{ar:'يعرض تعداد 2021 أسباب هجرة من بلغوا 15 عامًا فأكثر ووجهات جميع المهاجرين المسجلين.'})}</p>
    <div className="bascule-groupe flex flex-wrap gap-2">
      {ghanaSeries.map((s,i)=><button type="button" key={s.key} className="couche-btn" aria-pressed={i===index} data-actif={i===index?'true':'false'} onClick={()=>setIndex(i)}>{tr(s,lang)}</button>)}
    </div>
    <dl className="voice-bars" aria-live="polite">
      {current.rows.map(([fr,en,ar,v])=><div key={en}><dt>{L(fr,en,{ar})}</dt><dd><bdi>{v.toLocaleString(lang)} %</bdi></dd>
        <dd className="voice-meter" aria-hidden="true"><span style={{width:v+'%'}}/></dd>
      </div>)}
    </dl>
    <small>{L('Ces tableaux ne disent pas combien de personnes sont parties étudier dans un autre pays de la CEDEAO. Il faudrait croiser motif et destination à âge identique. Les arrondis peuvent porter le total au-delà de 100 %.','These tables cannot tell us how many people left to study in another ECOWAS country. That requires a joint breakdown of reason and destination for the same ages. Rounding can raise the total above 100%.',{ar:'لا تحدد هذه الجداول عدد من انتقلوا للدراسة داخل إيكواس. يتطلب ذلك ربط السبب بالوجهة لنفس الفئة العمرية. قد يتجاوز المجموع 100٪ بسبب التقريب.'})}</small>
    <Sources lang={lang} items={[{url:ghanaURL,label:'Ghana Statistical Service · Ghana in Numbers · 2021 PHC'}]}/>
    <div className="evidence-links">
      <button type="button" onClick={()=>exportRows('GSS_Ghana_2021.csv',ghanaSeries.flatMap(s=>s.rows.map(([fr,en,,pct])=>({
        origin:'GH',year:2021,series:s.key,population:'census-recorded emigrants',ages:s.key==='reason'?'15+':'all',
        category_fr:fr,category_en:en,pct,source:ghanaURL
      }))))}>{L('Les deux tableaux · CSV','Both tables · CSV',{ar:'الجدولان · CSV'})}</button>
    </div>
  </section>;
}

export function Coverage({lang,exportRows}){
  const L=faireL(lang);
  const series=Object.entries(measures).map(([key,[fr,en,ar,get,url,period]])=>{
    const values=countries.map(c=>({iso2:c.iso2,country:name(c,lang),indicator:key,definition:en,definition_fr:fr,period,raw:get(c),source:url}));
    const missing=values.filter(d=>!Number.isFinite(d.raw));
    return {key,label:L(fr,en,{ar}),period,url,values,missing};
  });
  return <details className="evidence-panel" style={{display:"block"}}>
    <summary>{L('Couverture et téléchargement des indicateurs','Indicator coverage and downloads',{ar:'تغطية المؤشرات وتنزيلها'})} · {series.length}</summary>
    <p>{L('Le fichier couvre les 54 pays avant filtrage régional. Une cellule vide signale une valeur indisponible pour la période retenue. Les zéros sont conservés. Deux publications qui reprennent la même enquête ne constituent pas deux observations indépendantes.','The file includes all 54 countries before regional filtering. Blanks indicate no value for the selected period. Zeros are retained. Two publications using the same survey are not independent observations.',{ar:'يشمل الملف 54 بلدًا قبل التصفية. الخانة الفارغة تعني غياب قيمة للفترة المحددة. تظل الأصفار مسجلة. إعادة نشر المسح نفسه لا توفر رصدًا مستقلًا.'})}</p>
    <dl>{series.map(s=><div key={s.key} style={{flexWrap:'wrap'}}>
      <dt>{link(s.url,s.label)} · {s.period}</dt><dd>{s.values.length-s.missing.length} / {s.values.length}</dd>
      {s.missing.length>0 && <dd style={{width:'100%',margin:0}}><details>
        <summary>{L('Pays sans valeur comparable','Countries without a comparable value',{ar:'دول دون قيمة قابلة للمقارنة'})} · {s.missing.length}</summary>
        <small>{s.missing.map(d=>d.country).sort((a,b)=>a.localeCompare(b,lang)).join(' · ')}</small>
      </details></dd>}
    </div>)}</dl>
    <button type="button" className="evidence-export" onClick={()=>exportRows('Hub_54.csv',series.flatMap(s=>s.values.map(({raw,...d})=>({...d,value:Number.isFinite(raw)?raw:null,status:Number.isFinite(raw)?'available':'unavailable_for_period'}))))}>{L('Tous les indicateurs du comparateur · CSV','All comparator indicators · CSV',{ar:'كل مؤشرات المقارنة · CSV'})}</button>
  </details>;
}
