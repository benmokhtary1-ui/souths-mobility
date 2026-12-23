import React, {useId} from 'react';
import {ArrowDown, ArrowRight} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import Sources from './Sources.jsx';
import {scopeCountries} from './data/atlasScope.js';
import {labourSeries, labourURL, voicesURL} from './data/africanEvidence.js';
import {UNHCR_SOURCE} from './unhcrData.js';
import {visa2026, visaSource} from './data/visa2026.js';
import {treatyLists} from './data/treatyLists.js';
import {BILATERAL_META} from './data/bilateralCorridors.js';
import {recNames} from './data/communities.js';

const countries=scopeCountries('all');
const sum=rows=>rows.reduce((a,b)=>a+b,0);
const fmt=(n,lang,digits=1)=>new Intl.NumberFormat(lang,{maximumFractionDigits:digits}).format(n);
const source=(label,url)=>({label,url});
const percent=(n,lang)=>fmt(n,lang)+(lang==='fr'?' %':'%');
const countRefugees=countries.map(c=>c.refugees_hosted).filter(Number.isFinite);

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

function Story({lang,kicker,title,lead,proofs,limit,refs,jump,next,headingId}){
  const generatedId=useId();
  const id=headingId||generatedId;
  return <section className="section-story" aria-labelledby={id}>
    <div className="story-copy">
      <span className="story-kicker">{kicker}</span>
      <h2 id={id}>{title}</h2>
      <p>{lead}</p>
      {jump && <button onClick={()=>jumpTo(jump.id)} type="button" className="story-jump print:hidden">{jump.label}<ArrowDown size={16} aria-hidden="true"/></button>}
      {next && <a href={next.href} className="story-jump print:hidden">{next.label}<ArrowRight size={16} aria-hidden="true"/></a>}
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
      limit:L('Ce stock ne mesure pas l’accès aux droits ; les pays sans observation sont exclus du calcul.','This stock does not measure access to rights; countries without observations are excluded.'),
      refs:[source('UNHCR · Refugee Data Finder · 2024',UNHCR_SOURCE.url)],
      next:{href:L('/fr/gouvernance/pacte-refugies','/en/governance/refugee-compact'),label:L('Examiner les cadres de protection','Examine the protection frameworks')}
    },
    travail:{
      title:L('Travailler ici, vivre entre plusieurs espaces','Working here, living across borders'),
      lead:L('Les mobilités de travail participent aux économies africaines et aux trajectoires des ménages. La reconnaissance des qualifications, la protection sociale et la possibilité de faire valoir ses droits au retour en déterminent aussi la portée.','Labour mobility is part of African economies and household livelihoods. Recognition of qualifications, social protection and the ability to exercise rights on returning also shape its reach.'),
      proofs:[{value:million(first.total)+' → '+million(last.total),label:L('Migrants internationaux dans la population active','International migrants in the labour force'),detail:first.year+' → '+last.year+' · '+L('Afrique','Africa')}],
      limit:L('Actifs en emploi et au chômage ; cette série ne mesure ni la qualité de l’emploi ni la portabilité des droits.','Includes employed and unemployed people; the series measures neither employment quality nor portability of rights.'),
      refs:[source('AU · JLMP · 4th edition · Fig. 3.6',labourURL)],
      next:{href:L('/fr/gouvernance/matrice','/en/governance/matrix'),label:L('Consulter les règles d’entrée et de séjour','Explore entry and stay rules')}
    },
    corridors:{
      title:L('Circuler au-delà du changement de résidence','Moving beyond changes of residence'),
      lead:L('Les marchés, les réseaux sociaux et les circulations quotidiennes structurent des espaces qui dépassent les frontières nationales. Un tableau de stocks ne peut restituer à lui seul cette géographie vécue.','Markets, social networks and everyday circulation shape spaces spanning national borders. A table of stocks alone cannot capture this lived geography.'),
      proofs:[{value:fmt(BILATERAL_META.coverage[2024].positive,lang,0),label:L('Liaisons bilatérales avec un stock estimé positif','Bilateral links with a positive estimated stock'),detail:L('UN DESA · matrice 2024 · 54 pays','UN DESA · 2024 matrix · 54 countries')}],
      limit:L('Sur les '+fmt(BILATERAL_META.pairs,lang,0)+' couples orientés possibles, '+fmt(BILATERAL_META.coverage[2024].observed,lang,0)+' sont renseignés. Les autres ne sont pas assimilés à zéro.','Of '+fmt(BILATERAL_META.pairs,lang,0)+' possible directed pairs, '+fmt(BILATERAL_META.coverage[2024].observed,lang,0)+' are reported. Missing pairs are not treated as zero.'),
      refs:[source('UN DESA · International Migrant Stock 2024 · Table 1',BILATERAL_META.url)],
      jump:{id:'corridor-maps',label:L('Explorer les cartes','Explore maps')}
    },
    climat:{
      title:L('Pouvoir partir, pouvoir rester','Being able to leave, being able to stay'),
      lead:L('Les aléas environnementaux s’articulent aux ressources, aux conflits et aux choix d’aménagement. L’action publique doit aussi tenir compte de celles et ceux qui ne disposent pas des moyens nécessaires pour se déplacer.','Environmental hazards interact with resources, conflict and planning decisions. Public policy must also consider people who lack the means to move.'),
      proofs:[{value:overlap+'/'+countries.length,label:L('Pays avec les deux types de déplacement interne','Countries with both types of internal displacement'),detail:L('Conflits et catastrophes · fin 2025','Conflict and disasters · end of 2025')}],
      limit:L('Le recoupement est national, non individuel. Les catastrophes incluent notamment les séismes.','The overlap is at country level, not individual level. Disasters include earthquakes.'),
      refs:[source('IDMC · GRID 2026','https://www.internal-displacement.org/global-report/grid2026/')],
      next:{href:L('/fr/gouvernance','/en/governance'),label:L('Examiner les engagements continentaux','Examine continental commitments')}
    }
  };
  return <Story lang={lang} kicker={L('MOBILITÉS · LECTURE','MOBILITIES · PERSPECTIVE')} {...(items[view]||items.contraintes)}/>;
}

export function GovernanceStory({lang,view='au'}){
  const L=faireL(lang);
  const kicker=L('GOUVERNANCE · LECTURE','GOVERNANCE · PERSPECTIVE');
  if(view==='recs')return <Story lang={lang} kicker={kicker}
    title={L('Les règles régionales, entre coordination et application','Regional rules: coordination and implementation')}
    lead={L('Au niveau régional, les accords précisent les droits reconnus, les procédures et les conditions de circulation. La mise en œuvre relève aussi des administrations nationales. Comparez les communautés, puis consultez leurs instruments et les pays membres.','Regional agreements specify rights, procedures and conditions of movement. National administrations also shape implementation. Compare communities, then examine their instruments and members.')}
    proofs={[{value:String(Object.keys(recNames).length),label:L('Communautés économiques régionales reconnues par l’Union africaine','Regional economic communities recognised by the African Union'),detail:L('Adhésions parfois multiples','Memberships can overlap')}]}
    limit={L('Une moyenne d’ouverture des visas ne mesure ni la réciprocité entre membres ni l’application des droits de séjour ou de travail.','An average visa-openness score measures neither reciprocity among members nor the implementation of residence or employment rights.')}
    refs={[source('AU · Regional Economic Communities','https://au.int/en/organs/recs'),source('AfDB–AUC · Africa Visa Openness Report 2026',visaSource)]}
    next={{href:L('/fr/gouvernance/matrice','/en/governance/matrix'),label:L('Vérifier les règles nationales','Check national rules')}}/>;
  if(view==='matrix')return <Story lang={lang} kicker={kicker}
    headingId={L('visas-en-afrique-edition-2026','visa-openness-in-africa-2026')}
    title={L('Visas en Afrique · édition 2026','Visa openness in Africa · 2026')}
    lead={L('L’exemption de visa facilite l’entrée, mais ne confère pas automatiquement un droit de résidence ou de travail. En 2026, le Bénin, la Gambie, le Rwanda et le Togo accordent cette dispense aux 53 autres nationalités africaines selon l’indice. Consultez ensuite les règles nationales de séjour.','Visa exemptions facilitate entry but do not automatically confer residence or employment rights. In 2026, Benin, The Gambia, Rwanda and Togo grant this exemption to all 53 other African nationalities according to the index. Next, consult national stay rules.')}
    proofs={[{value:percent(100*visaFree/pairs,lang),label:L('Combinaisons nationalité–destination sans visa en 2026','Visa-free nationality–destination pairs in 2026'),detail:L('28,2 % en 2025','28.2% in 2025')}]}
    limit={L('Chaque combinaison compte une fois, indépendamment du nombre de voyageurs ; une formalité d’entrée peut subsister. Cette mesure ne compte pas les passages.','Each pair counts once, regardless of traveller numbers; other entry formalities may still apply. This measure does not count crossings.')}
    refs={[source('AfDB–AUC · Africa Visa Openness Report 2026',visaSource)]}/>;
  return <Story lang={lang} kicker={L('GOUVERNANCE · LECTURE','GOVERNANCE · PERSPECTIVE')}
    title={L('De la norme continentale aux pratiques nationales','From continental norms to national practices')}
    lead={L('L’Union africaine formule des engagements communs, les communautés économiques régionales organisent des formes de circulation propres à leurs membres et les États en traduisent la portée dans leurs règles et procédures. Cet « entre-deux national » est un espace d’action, d’arbitrage et parfois de blocage. Les engagements ne se traduisent pas automatiquement en droits effectifs.','The African Union formulates shared commitments, regional economic communities organise mobility arrangements for their members, and states translate their reach into rules and procedures. This “national in-between” is a space for action, trade-offs and sometimes obstruction. Commitments do not automatically become effective rights.')}
    proofs={[
      {value:deposits+'/15',label:L('Dépôts · Protocole de libre circulation','Deposits · Free Movement Protocol'),detail:L('Liste UA du 8 août 2023 · seuil d’entrée en vigueur','AU list dated 8 August 2023 · entry-into-force threshold')},
      {value:percent(100*visaFree/pairs,lang),label:L('Combinaisons permettant une entrée sans visa','Nationality–destination pairs allowing visa-free entry'),detail:fmt(pairs,lang,0)+' '+L('combinaisons · AVOI 2026','pairs · AVOI 2026')}
    ]}
    limit={L('Deux mesures distinctes : ni les dépôts ni les dispenses de visa ne comptent les voyages, le droit de séjour ou l’accès à l’emploi.','Two different measures: neither deposits nor visa exemptions measure actual journeys, residence rights or access to employment.')}
    refs={[source('AU · Free Movement Protocol · 2023',treatyLists.free_movement.url),source('AfDB–AUC · Africa Visa Openness Report 2026',visaSource)]}
    next={{href:L('/fr/gouvernance/cer','/en/governance/recs'),label:L('Passer aux cadres régionaux','Explore regional frameworks')}}/>;
}

export function DataStory({lang,mode}){
  const L=faireL(lang);
  const items={
    sources:{
      kicker:L('02 · MESURER','02 · MEASURE'),title:L('Que voit-on réellement ?','What can we actually see?'),
      lead:L('Les recensements, les registres et les enquêtes alimentent les systèmes d’information africains. Comme partout ailleurs, les données observées coexistent avec les estimations. Pour les décideurs, l’enjeu est d’identifier quelles données sont utilisables, où elles manquent et comment améliorer leur production.','Censuses, registers and surveys feed African information systems. As elsewhere, observations coexist with estimates. For decision-makers, the task is to identify which data can be used, where they are missing and how to strengthen their production.'),
      proofs:[{value:'60/233',label:L('Pays et territoires intégralement réévalués par l’ONU','Countries and areas fully reassessed by the UN'),detail:L('Périmètre mondial · International Migrant Stock 2024','Worldwide scope · International Migrant Stock 2024')}],
      limit:L('Les autres estimations extrapolent l’édition 2020 ; cela ne signifie pas que les pays concernés ne produisent aucune donnée.','Remaining estimates extrapolate the 2020 edition; this does not mean those countries produce no data.'),
      refs:[source('UN DESA · International Migrant Stock 2024','https://www.un.org/development/desa/pd/content/international-migrant-stock')],
      next:{href:L('/fr/donnees#comparateur','/en/data#comparateur'),label:L('Comparer les indicateurs','Compare indicators')}
    },
    evidence:{
      kicker:L('01 · ÉPROUVER','01 · TEST'),title:L('Que peut-on affirmer ?','What can we claim?'),
      lead:L('Une affirmation se juge à l’aune de la source, du périmètre et de la grandeur mesurée. Les dossiers de vérification confrontent les formulations qui circulent sur les migrations africaines aux travaux et aux données disponibles.','Claims must be assessed against their source, scope and the quantity being measured. Evidence files confront statements about African migration with available research and data.'),
      proofs:[{value:'56'+L(' %','%'),label:L('Soutiennent la libre circulation dans leur région','Support regional free movement'),detail:L('Afrobarometer · 38 pays · 2024–2025','Afrobarometer · 38 countries · 2024–2025')}],
      limit:L('Une opinion déclarée ne mesure ni les passages aux frontières ni les droits effectivement accessibles.','A stated opinion measures neither border crossings nor access to rights.'),
      refs:[source('Afrobarometer · African Insights 2026',voicesURL)],
      jump:{id:'claim-query',label:L('Rechercher une affirmation','Find a claim')}
    },
    data:{
      kicker:L('03 · COMPARER','03 · COMPARE'),title:L('Qu’est-ce qui varie ensemble ?','What varies together?'),
      lead:L('Le comparateur confronte deux indicateurs dans les pays où ils sont tous les deux disponibles. Retrouvez ensuite la couverture des séries et les réponses des habitants sous le graphique.','The comparison tool relates two indicators in countries with both values available. Series coverage and survey responses remain available below the chart.'),
      proofs:[{value:L('1 pays = 1 point','1 country = 1 dot'),label:L('Corrélation de Spearman : comparaison des rangs','Spearman correlation: comparing ranks'),detail:L('Les pays ne sont pas pondérés par leur population.','Countries are not population-weighted.')}],
      limit:L('Une association ne prouve pas une cause. Vérifiez les années, les unités et les exclusions avant d’interpréter le résultat.','Association does not establish causation. Check years, units and exclusions before interpreting results.'),
      refs:[{label:L('Méthode AMH · voir sous le graphique','AMH method · see below the chart')}],
      jump:{id:'comparateur',label:L('Aller au comparateur','Jump to comparison')}
    }
  };
  return <Story lang={lang} {...(items[mode]||items.sources)}/>;
}
