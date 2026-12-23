import React, {useId} from 'react';
import {ArrowDown} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import Sources from './Sources.jsx';
import {scopeCountries} from './data/atlasScope.js';
import {labourSeries, labourURL, ugandaBorders, ugandaURL, voicesURL} from './data/africanEvidence.js';
import {UNHCR_SOURCE} from './unhcrData.js';
import {visa2026, visaSource} from './data/visa2026.js';
import {treatyLists} from './data/treatyLists.js';
import {base2010, censusQuestionDepth} from './data/measurement.js';

const countries=scopeCountries('all');
const sum=rows=>rows.reduce((a,b)=>a+b,0);
const fmt=(n,lang,digits=1)=>new Intl.NumberFormat(lang,{maximumFractionDigits:digits}).format(n);
const censusRef={label:'Y. Ben Mokhtar (2024) · UNSD · Annex 3',url:'https://unstats.un.org/unsd/demographic-social/Standards-and-Methods/files/technical-report/national-reporting/MeasuringIntMig_GE_14Jun2022_Final.pdf#page=74'};
const q=key=>censusQuestionDepth.find(r=>r.key===key).states;
const source=(label,url)=>({label,url});
const percent=(n,lang)=>fmt(n,lang)+(lang==='fr'?' %':'%');
const countRefugees=countries.map(c=>c.refugees_hosted).filter(Number.isFinite);
const posts=ugandaBorders.find(r=>r.post==='Total');
const visaRows=Object.values(visa2026);
const pairs=sum(visaRows.map(r=>r.free+r.arrival+r.before));
const visaFree=sum(visaRows.map(r=>r.free));
const deposits=countries.filter(c=>c.au_treaties.free_movement).length;

function jumpTo(id){
  const element=document.getElementById(id);
  if(!element)return;
  element.focus({preventScroll:true});
  element.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}

function Story({lang,kicker,title,lead,proofs,limit,refs,jump}){
  const id=useId();
  return <section className="section-story" aria-labelledby={id}>
    <div className="story-copy">
      <span className="story-kicker">{kicker}</span>
      <h2 id={id}>{title}</h2>
      <p>{lead}</p>
      {jump && <button onClick={()=>jumpTo(jump.id)} type="button" className="story-jump print:hidden">{jump.label}<ArrowDown size={16} aria-hidden="true"/></button>}
    </div>
    <div className="story-evidence">
      <div className={'story-proofs'+(proofs.length>1?' story-proofs--pair':'')}>
        {proofs.map(({value,label,detail})=><div className="story-proof" key={label}>
          <strong>{value}</strong><span>{label}</span>{detail && <small>{detail}</small>}
        </div>)}
      </div>
      <p className="story-limit">{limit}</p>
      <Sources lang={lang} items={refs}/>
    </div>
  </section>;
}

export function MobilityStory({lang,view}){
  const L=faireL(lang);
  const first=labourSeries[0], last=labourSeries.at(-1);
  const overlap=countries.filter(c=>c.idp_conflict>0&&c.idp_disaster>0).length;
  const million=(n,d=1)=>fmt(n,lang,d)+L(' M','m');
  const items={
    contraintes:{
      title:L('Se protéger, faire valoir ses droits','Seeking protection, exercising rights'),
      lead:L('L’accueil et la protection font aussi partie de l’histoire des mobilités africaines. Les cadres de protection prennent leur sens dans les pratiques d’enregistrement, le travail des institutions et l’accès aux services locaux.','Reception and protection are also part of Africa’s mobility story. Protection frameworks take meaning through registration practices, institutional action and access to local services.'),
      proofs:[{value:million(sum(countRefugees)/1e6,2),label:L('Réfugiés accueillis en 2024','Refugees hosted in 2024'),detail:L(countRefugees.length+'/'+countries.length+' pays documentés par le HCR',countRefugees.length+'/'+countries.length+' countries with UNHCR data')}],
      limit:L('Ce stock ne mesure pas l’accès aux droits ; les pays sans observation sont exclus du calcul.','This stock does not measure access to rights; countries without observations are excluded.'),
      refs:[source('UNHCR · Refugee Data Finder · 2024',UNHCR_SOURCE.url)]
    },
    travail:{
      title:L('Travailler ici, vivre entre plusieurs espaces','Working here, living across borders'),
      lead:L('Les mobilités de travail participent aux économies africaines et aux trajectoires des ménages. La reconnaissance des qualifications, la protection sociale et la possibilité de faire valoir ses droits au retour en déterminent aussi la portée.','Labour mobility is part of African economies and household livelihoods. Recognition of qualifications, social protection and the ability to exercise rights on returning also shape its reach.'),
      proofs:[{value:million(first.total)+' → '+million(last.total),label:L('Migrants internationaux dans la population active','International migrants in the labour force'),detail:first.year+' → '+last.year+' · '+L('Afrique','Africa')}],
      limit:L('Actifs en emploi et au chômage ; cette série ne mesure ni la qualité de l’emploi ni la portabilité des droits.','Includes employed and unemployed people; the series measures neither employment quality nor portability of rights.'),
      refs:[source('AU · JLMP · 4th edition · Fig. 3.6',labourURL)]
    },
    corridors:{
      title:L('Circuler au-delà du changement de résidence','Moving beyond changes of residence'),
      lead:L('Les marchés, les réseaux sociaux et les circulations quotidiennes structurent des espaces qui dépassent les frontières nationales. Un tableau de stocks ne peut restituer à lui seul cette géographie vécue.','Markets, social networks and everyday circulation shape spaces spanning national borders. A table of stocks alone cannot capture this lived geography.'),
      proofs:[{value:million((posts.arrivals+posts.departures)/1000,2),label:L('Passages enregistrés en Ouganda en 2024','Crossings recorded in Uganda in 2024'),detail:L('Entrées + sorties · milliers arrondis','Arrivals + departures · rounded thousands')}],
      limit:L('Un passage ne correspond pas nécessairement à une personne distincte ni à un changement de résidence.','A crossing does not necessarily represent a unique person or a change of residence.'),
      refs:[source('UBOS · Statistical Abstract 2025 · Table 6.3',ugandaURL+'#page=100')]
    },
    climat:{
      title:L('Pouvoir partir, pouvoir rester','Being able to leave, being able to stay'),
      lead:L('Les aléas environnementaux s’articulent aux ressources, aux conflits et aux choix d’aménagement. L’action publique doit aussi tenir compte de celles et ceux qui ne disposent pas des moyens nécessaires pour se déplacer.','Environmental hazards interact with resources, conflict and planning decisions. Public policy must also consider people who lack the means to move.'),
      proofs:[{value:overlap+'/'+countries.length,label:L('Pays avec les deux types de déplacement interne','Countries with both types of internal displacement'),detail:L('Conflits et catastrophes · fin 2025','Conflict and disasters · end of 2025')}],
      limit:L('Le recoupement est national, non individuel. Les catastrophes incluent notamment les séismes.','The overlap is at country level, not individual level. Disasters include earthquakes.'),
      refs:[source('IDMC · GRID 2026','https://www.internal-displacement.org/global-report/grid2026/')]
    }
  };
  return <Story lang={lang} kicker={L('MOBILITÉS · LECTURE','MOBILITIES · PERSPECTIVE')} {...(items[view]||items.contraintes)}/>;
}

export function GovernanceStory({lang}){
  const L=faireL(lang);
  return <Story lang={lang} kicker={L('GOUVERNANCE · LECTURE','GOVERNANCE · PERSPECTIVE')}
    title={L('De la norme continentale aux pratiques nationales','From continental norms to national practices')}
    lead={L('L’Union africaine formule des engagements communs, les communautés économiques régionales organisent des formes de circulation propres à leurs membres et les États en traduisent la portée dans leurs règles et procédures. Cet « entre-deux national » est un espace d’action, d’arbitrage et parfois de blocage. Les engagements ne se traduisent pas automatiquement en droits effectifs.','The African Union formulates shared commitments, regional economic communities organise mobility arrangements for their members, and states translate their reach into rules and procedures. This “national in-between” is a space for action, trade-offs and sometimes obstruction. Commitments do not automatically become effective rights.')}
    proofs={[
      {value:deposits+'/15',label:L('Dépôts · Protocole de libre circulation','Deposits · Free Movement Protocol'),detail:L('Liste UA du 8 août 2023 · seuil d’entrée en vigueur','AU list dated 8 August 2023 · entry-into-force threshold')},
      {value:percent(100*visaFree/pairs,lang),label:L('Combinaisons permettant une entrée sans visa','Nationality–destination pairs allowing visa-free entry'),detail:fmt(pairs,lang,0)+' '+L('combinaisons · AVOI 2026','pairs · AVOI 2026')}
    ]}
    limit={L('Deux mesures distinctes : ni les dépôts ni les dispenses de visa ne comptent les voyages, le droit de séjour ou l’accès à l’emploi.','Two different measures: neither deposits nor visa exemptions measure actual journeys, residence rights or access to employment.')}
    refs={[source('AU · Free Movement Protocol · 2023',treatyLists.free_movement.url),source('AfDB–AUC · Africa Visa Openness Report 2026',visaSource)]}/>;
}

export function DataStory({lang,mode}){
  const L=faireL(lang);
  const items={
    sources:{
      kicker:L('01 · MESURER','01 · MEASURE'),title:L('Que voit-on réellement ?','What can we actually see?'),
      lead:L('Une donnée migratoire dépend de la manière dont le déplacement est défini, enregistré et agrégé. Les catégories, les institutions et les absences qui la produisent déterminent ce qu’une politique peut prendre en compte.','Migration data depend on how movement is defined, recorded and aggregated. The categories, institutions and gaps that shape them influence what policy can take into account.'),
      proofs:[{value:q('arrival')+'/'+base2010,label:L('Dossiers avec une question sur l’année d’arrivée','Records asking about year of arrival')},{value:q('reason')+'/'+base2010,label:L('Dossiers avec une question sur le motif de migration','Records asking about reason for migration')}],
      limit:L('Cycle 2010 · une question présente ne garantit ni la qualité ni l’exhaustivité des réponses.','2010 round · the presence of a question guarantees neither quality nor completeness of responses.'),
      refs:[censusRef]
    },
    evidence:{
      kicker:L('02 · ÉPROUVER','02 · TEST'),title:L('Que peut-on affirmer ?','What can we claim?'),
      lead:L('Une affirmation se juge à l’aune de la source, du périmètre et de la grandeur mesurée. Les dossiers de vérification confrontent les formulations qui circulent sur les migrations africaines aux travaux et aux données disponibles.','Claims must be assessed against their source, scope and the quantity being measured. Evidence files confront statements about African migration with available research and data.'),
      proofs:[{value:'56'+L(' %','%'),label:L('Soutiennent la libre circulation dans leur région','Support regional free movement'),detail:L('Afrobarometer · 38 pays · 2024–2025','Afrobarometer · 38 countries · 2024–2025')}],
      limit:L('Une opinion déclarée ne mesure ni les passages aux frontières ni les droits effectivement accessibles.','A stated opinion measures neither border crossings nor access to rights.'),
      refs:[source('Afrobarometer · African Insights 2026',voicesURL)],
      jump:{id:'claim-query',label:L('Rechercher une affirmation','Find a claim')}
    },
    data:{
      kicker:L('03 · COMPARER','03 · COMPARE'),title:L('Qu’est-ce qui varie ensemble ?','What varies together?'),
      lead:L('Les enquêtes donnent la parole aux habitants ; la couverture indique ce que les sources permettent de comparer. Le comparateur confronte ensuite deux indicateurs dans les pays où ils sont tous les deux disponibles.','Surveys capture residents’ responses; coverage tells us what the sources allow us to compare. The comparison tool then relates two indicators in countries with both values available.'),
      proofs:[{value:L('1 pays = 1 point','1 country = 1 dot'),label:L('Corrélation de Spearman : comparaison des rangs','Spearman correlation: comparing ranks'),detail:L('Les pays ne sont pas pondérés par leur population.','Countries are not population-weighted.')}],
      limit:L('Une association ne prouve pas une cause. Vérifiez les années, les unités et les exclusions avant d’interpréter le résultat.','Association does not establish causation. Check years, units and exclusions before interpreting results.'),
      refs:[{label:L('Méthode AMH · voir sous le graphique','AMH method · see below the chart')}],
      jump:{id:'comparateur',label:L('Aller au comparateur','Jump to comparison')}
    }
  };
  return <Story lang={lang} {...(items[mode]||items.sources)}/>;
}
