import React, {useId} from 'react';
import {ArrowDown, ArrowRight} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import {mobilityAnalysis} from './data/mobilityAnalysis.js';
import Sources from './Sources.jsx';
import {scopeCountries} from './data/atlasScope.js';
import {labourSeries, voicesURL} from './data/africanEvidence.js';
import {visa2026, visaSource} from './data/visa2026.js';
import {treatyLists} from './data/treatyLists.js';
import {BILATERAL_META} from './data/bilateralMeta.js';
import {nationalTotals} from './data/nationalMapIndex.js';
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
  const attached=proofs.map(p=>p.ref).filter(Boolean);
  return <section className={'section-story'+(Array.isArray(lead)?' section-story--analysis':'')} aria-labelledby={id}>
    <h2 id={id} className="story-heading">{title}</h2>
    <div className="story-copy">
      {(Array.isArray(lead)?lead:[lead]).map((paragraph,i)=><p key={i}>{paragraph}</p>)}
      {jump && <button onClick={()=>jumpTo(jump.id)} type="button" className="story-jump print:hidden">{jump.label}<ArrowDown size={16} aria-hidden="true"/></button>}
      {next && <a href={next.href} className="story-jump print:hidden">{next.label}<ArrowRight size={16} aria-hidden="true"/></a>}
    </div>
    <div className="story-evidence">
      <div className={'story-proofs'+(proofs.length>1?' story-proofs--pair':'')}>
        {proofs.map(({value,label,detail,share,steps,ref})=><div className="story-proof" key={label}>
          <strong>{value}</strong><span>{label}</span>{detail && <small>{detail}</small>}{ref&&<small><a className="story-proof-source" href={ref.url} target={ref.url.startsWith('#')||ref.url.startsWith('/')?undefined:'_blank'} rel="noopener noreferrer">{ref.label}</a></small>}{share!=null&&<div aria-hidden="true" className="analytic-share" style={{'--share':share+'%'}}/>}{steps&&<div className="analytic-threshold" aria-hidden="true">{Array.from({length:steps[1]},(_,i)=><i key={i} data-filled={i<steps[0]}/>)}</div>}
        </div>)}
      </div>
      <p className="story-limit"><strong>{faireL(lang)('Limite :','Limit:')}</strong> {limit}</p>
      <Sources lang={lang} items={refs.filter(r=>!attached.some(a=>a.url===r.url&&a.label===r.label))}/>
    </div>
  </section>;
}

export function MobilityStory({lang,view,compact=false,heading=true}){
  const L=faireL(lang);
  const first=labourSeries[0], last=labourSeries.at(-1);
  const overlap=countries.filter(c=>c.idp_conflict>0&&c.idp_disaster>0).length;
  const million=(n,d=1)=>fmt(n,lang,d)+L(' M','m');
  const items={
    contraintes:{
      title:L('Réfugiés accueillis et accès à la protection','Refugees hosted and access to protection'),
      lead:mobilityAnalysis('contraintes',lang).lead,
      proofs:[{value:million(sum(countRefugees)/1e6,2),label:L('Réfugiés accueillis en 2024','Refugees hosted in 2024'),detail:L('Millions de personnes · '+countRefugees.length+'/'+countries.length+' pays','Million people · '+countRefugees.length+'/'+countries.length+' countries'),ref:mobilityAnalysis('contraintes',lang).refs[0]}],
      limit:L('Ce stock ne mesure pas l’accès aux droits ; les pays sans observation sont exclus du calcul.','This stock does not measure access to rights; countries without observations are excluded.'),
      refs:mobilityAnalysis('contraintes',lang).refs,
      next:{href:L('/fr/gouvernance/pacte-refugies','/en/governance/refugee-compact'),label:L('Examiner les cadres de protection','Examine the protection frameworks')}
    },
    travail:{
      title:L('Migrants dans la population active','Migrants in the labour force'),
      lead:mobilityAnalysis('travail',lang).lead,
      proofs:[{value:million(first.total)+' → '+million(last.total),label:L('Migrants internationaux dans la population active','International migrants in the labour force'),detail:first.year+' → '+last.year+' · '+L('Afrique · millions de personnes','Africa · million people'),ref:mobilityAnalysis('travail',lang).refs[0]}],
      limit:L('La série inclut les personnes en emploi ou au chômage. Elle ne renseigne ni la qualité du travail ni la possibilité de conserver ses droits sociaux en changeant de pays.','The series includes employed and unemployed people. It does not establish job quality or whether people retain social rights when moving abroad.'),
      refs:mobilityAnalysis('travail',lang).refs,
      next:{href:L('/fr/gouvernance/matrice','/en/governance/matrix'),label:L('Consulter les règles d’entrée et de séjour','Explore entry and stay rules')}
    },
    corridors:{
      title:L('Pays de résidence des migrants','Migrants’ countries of residence'),
      lead:mobilityAnalysis('corridors',lang).lead,
      proofs:[{value:fmt(BILATERAL_META.coverage[2024].positive,lang,0),label:L('Paires de pays d’origine et de résidence avec un effectif estimé supérieur à zéro','Pairs of countries of origin and residence with an estimated count above zero'),detail:L('Matrice 2024 · 54 pays','2024 matrix · 54 countries'),ref:source(BILATERAL_META.source,BILATERAL_META.url)}],
      limit:L('La matrice compte séparément A vers B et B vers A. Sur '+fmt(BILATERAL_META.pairs,lang,0)+' paires possibles, '+fmt(BILATERAL_META.coverage[2024].observed,lang,0)+' ont une valeur ; les autres restent non renseignées, sans être assimilées à zéro.','The matrix counts A to B separately from B to A. Of '+fmt(BILATERAL_META.pairs,lang,0)+' possible pairs, '+fmt(BILATERAL_META.coverage[2024].observed,lang,0)+' have a reported value; the others remain unreported and are not treated as zero.'),
      refs:mobilityAnalysis('corridors',lang).refs,
      jump:{id:'corridor-maps',label:L('Explorer les cartes','Explore maps')}
    },
    climat:{
      title:L('Déplacements liés aux conflits et aux catastrophes','Displacement linked to conflict and disasters'),
      lead:mobilityAnalysis('climat',lang).lead,
      proofs:[{value:overlap+'/'+countries.length,label:L('Pays avec des personnes déplacées dans chacune des deux catégories','Countries reporting displaced people in each of the two categories'),detail:L('Conflits et catastrophes · fin 2025','Conflict and disasters · end of 2025'),ref:mobilityAnalysis('climat',lang).refs[0]}],
      limit:L('Le recoupement concerne les pays : on ne sait pas si ce sont les mêmes personnes. Les catastrophes incluent notamment les séismes ; une valeur manquante ne signifie pas absence de déplacement.','The overlap is at country level: we do not know whether the same people are counted in both. Disasters include earthquakes; missing values do not mean absence of displacement.'),
      refs:mobilityAnalysis('climat',lang).refs,
      next:{href:L('/fr/gouvernance','/en/governance'),label:L('Examiner les engagements continentaux','Examine continental commitments')}
    }
  };
  const item=items[view]||items.contraintes;
  if(compact)return <section className="mobility-reading" aria-label={item.title}>
    {heading&&<h2>{item.title}</h2>}
    {item.lead.map((p,i)=><p key={i}>{view==='corridors'?p.replace('la matrice ci-dessous','la matrice présentée ici').replace('the matrix below','the matrix shown here'):p}</p>)}
    {view==='climat'&&<p>{L("En fin d’année 2025,","At end-2025,")} <strong>{item.proofs[0].value}</strong> {L("pays présentent un effectif positif pour chacune des deux catégories. Cette coexistence à l’échelle nationale ne prouve pas que les mêmes personnes soient concernées.","countries reported positive counts in both categories. That coexistence at country level does not establish that the same people are affected.")}</p>}
    <p className="note-source">{item.limit}</p>
    <Sources lang={lang} items={item.refs}/>
    {item.jump&&<a className="story-jump" href={'#'+item.jump.id}>{item.jump.label} <ArrowDown size={15} aria-hidden="true"/></a>}
    {item.next&&<a className="story-jump" href={item.next.href}>{item.next.label} <ArrowRight size={15} aria-hidden="true"/></a>}
  </section>;
  return <Story lang={lang} kicker={L('MOBILITÉS','MOBILITY')} {...item}/>;
}

export function GovernanceStory({lang,view='au'}){
  const L=faireL(lang);
  const kicker=L('GOUVERNANCE','GOVERNANCE');
  if(view==='matrix')return <Story lang={lang} kicker={kicker}
    headingId={L('visas-en-afrique-edition-2026','visa-openness-in-africa-2026')}
    title={L('Visas en Afrique · édition 2026','Visa openness in Africa · 2026')}
    lead={L('L’exemption de visa facilite l’entrée, mais ne confère pas automatiquement un droit de résidence ou de travail. En 2026, le Bénin, la Gambie, le Rwanda et le Togo accordent cette dispense aux 53 autres nationalités africaines selon l’indice. L’examen des règles nationales de séjour complète ainsi la lecture de l’indice, en précisant les conditions juridiques auxquelles demeure soumise la présence dans le pays de destination.','Visa exemptions facilitate entry but do not automatically confer residence or employment rights. In 2026, Benin, The Gambia, Rwanda and Togo grant this exemption to all 53 other African nationalities according to the index. Examining national stay regulations therefore complements the index by clarifying the legal conditions governing presence in the destination country.')}
    proofs={[{value:percent(100*visaFree/pairs,lang),share:100*visaFree/pairs,label:L('Combinaisons nationalité–destination sans visa en 2026','Visa-free nationality–destination pairs in 2026'),detail:fmt(pairs,lang,0)+' '+L('combinaisons · 28,2 % en 2025','pairs · 28.2% in 2025'),ref:source('AfDB–AUC · Africa Visa Openness Report 2026',visaSource)}]}
    limit={L('Chaque combinaison compte une fois, indépendamment du nombre de voyageurs ; une formalité d’entrée peut subsister. Cette mesure ne compte pas les passages.','Each pair counts once, regardless of traveller numbers; other entry formalities may still apply. This measure does not count crossings.')}
    refs={[source('AfDB–AUC · Africa Visa Openness Report 2026',visaSource)]}/>;
  return <section className="story-copy" aria-labelledby="au-scope-title">
    <h2 id="au-scope-title">{L('Des engagements continentaux aux droits','From continental commitments to rights')}</h2>
    <p>{L('L’Union africaine formule des engagements communs. Les communautés économiques régionales organisent certaines formes de circulation et les États précisent les conditions de leur exercice. Dans cet « entre-deux national », les arbitrages et les pratiques administratives peuvent donner effet aux engagements, en limiter la portée ou en transformer les conditions d’application. L’accès effectif aux droits demande donc sa propre observation.','The African Union sets out shared commitments. Regional economic communities organise forms of movement, and states define the conditions under which people exercise those rights. Within this “national in-between”, decisions and administrative practice can give effect to commitments, limit their reach or change how they apply. Effective access to rights therefore needs to be examined separately.')}</p>
    <p>{L('Le Protocole de libre circulation illustre cet écart : ','The Free Movement Protocol illustrates this distinction: ')}<a href={treatyLists.free_movement.url}>{deposits}/15 {L('dépôts requis pour le seuil d’entrée en vigueur (liste UA du 8 août 2023)','deposits required for the entry-into-force threshold (AU list dated 8 August 2023)')}</a>. {L('Les dépôts renseignent sur les engagements ; ils ne comptent pas les voyages et ne mesurent pas les droits de séjour ou de travail.','Deposits describe commitments; they neither count journeys nor measure residence or employment rights.')}</p>
  </section>;
}

export function DataStory({lang,mode}){
  const L=faireL(lang);
  const items={
    sources:{
      kicker:L('STATISTIQUES','STATISTICS'),title:L('Comment les données sont produites','How the data are produced'),
      lead:L('En Afrique, les instituts nationaux, les observatoires et les administrations mènent des recensements et des enquêtes, et tiennent des registres. Leurs travaux alimentent aussi les séries harmonisées par les institutions internationales. Comme dans les autres régions du monde, observations et estimations coexistent. Pour en tirer des enseignements utiles à la décision publique, il importe de connaître leur origine, la population qu’elles couvrent et ce qu’elles mesurent.','In Africa, national statistical offices, observatories and administrations conduct censuses and surveys and maintain registers. Their work also feeds into series harmonised by international institutions. As elsewhere in the world, observations and estimates coexist. To inform public decisions, it matters where the data come from, whom they cover and what they measure.'),
      proofs:[{value:fmt(nationalTotals.observations,lang,0),label:L('Observations et références documentaires','Observations and documentary references'),detail:L('54 dossiers','54 dossiers'),ref:source(L('Registre AMH','AMH register'),L('/fr/donnees/sources#national-sources','/en/data/sources#national-sources'))},{value:'60/233',label:L('Pays et territoires dont les estimations ont été entièrement réexaminées par l’ONU','Countries and areas whose estimates were fully reassessed by the UN'),detail:L('Périmètre mondial','Worldwide scope'),ref:source('UN DESA · International Migrant Stock 2024','https://www.un.org/development/desa/pd/content/international-migrant-stock')}],
      limit:L('Les autres estimations prolongent celles de l’édition 2020. Cela ne signifie pas que les pays concernés ne produisent aucune donnée.','Remaining estimates are extrapolated from the 2020 edition. This does not mean those countries produce no data.'),
      refs:[source('UN DESA · International Migrant Stock 2024','https://www.un.org/development/desa/pd/content/international-migrant-stock')],
      next:{href:L('/fr/donnees/sources#national-sources','/en/data/sources#national-sources'),label:L('Consulter le registre national des 54 pays','View the 54-country national register')}
    },
    evidence:{
      kicker:L('VÉRIFICATION','ASSESSMENT'),title:L('La preuve derrière une affirmation','The evidence behind a claim'),
      lead:L('Une affirmation sur les migrations africaines s’apprécie au regard de sa source, de la population concernée et de ce qui est mesuré. Les dossiers rapprochent les énoncés formulés à des fins d’analyse des travaux et données disponibles.','Claims about African migration are assessed in light of their source, the population concerned and what is measured. The dossiers examine statements formulated for analysis against available research and data.'),
      proofs:[{value:'56'+L(' %','%'),label:L('Soutiennent la libre circulation dans leur région','Support regional free movement'),detail:L('38 pays · 2024–2025','38 countries · 2024–2025'),ref:source('Afrobarometer · African Insights 2026',voicesURL)}],
      limit:L('Une opinion déclarée ne mesure ni les passages aux frontières ni les droits effectivement accessibles.','A stated opinion measures neither border crossings nor access to rights.'),
      refs:[source('Afrobarometer · African Insights 2026',voicesURL)],
      jump:{id:'claim-query',label:L('Rechercher une affirmation','Find a claim')}
    },
    data:{
      kicker:L('COMPARAISONS','COMPARISONS'),title:L('Ce que deux indicateurs permettent de comparer','What two indicators allow us to compare'),
      lead:L('L’analyse des politiques de mobilité peut s’appuyer sur des sources qui documentent les opinions, les populations résidentes ou encore les dispositions nationales. Ces observations ne portent pas nécessairement sur les mêmes populations. En limitant la comparaison aux pays pour lesquels les deux indicateurs sont disponibles, il devient possible d’examiner des associations statistiques susceptibles de nourrir des hypothèses de recherche.','The analysis of mobility policies may draw on evidence documenting opinions, resident populations or national regulations. Such observations do not necessarily concern the same populations. Restricting the comparison to countries for which both indicators are available makes it possible to examine statistical associations that may inform research hypotheses.'),
      proofs:[{value:L('1 pays = 1 point','1 country = 1 dot'),label:L('Corrélation de Spearman : comparaison des rangs','Spearman correlation: comparing ranks'),detail:L('Les pays ne sont pas pondérés par leur population.','Countries are not population-weighted.')}],
      limit:L('Une association entre deux mesures n’établit pas de causalité. Les années de référence, les unités et les pays exclus de la comparaison importent pour interpréter le résultat.','An association between two measures does not establish causation. Reference years, units and the countries left out of a comparison matter when interpreting results.'),
      refs:[{label:L('Méthode AMH · voir sous le graphique','AMH method · see below the chart')}],
      jump:{id:'comparateur',label:L('Aller au comparateur','Jump to comparison')}
    }
  };
  return <Story lang={lang} {...(items[mode]||items.sources)}/>;
}
