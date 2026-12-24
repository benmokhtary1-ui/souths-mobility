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
import {nationalTotals} from './data/nationalIndex.js';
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
    <div className="story-copy">
        <h2 id={id}>{title}</h2>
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

export function MobilityStory({lang,view}){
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
  return <Story lang={lang} kicker={L('MOBILITÉS','MOBILITY')} {...(items[view]||items.contraintes)}/>;
}

export function GovernanceStory({lang,view='au'}){
  const L=faireL(lang);
  const kicker=L('GOUVERNANCE','GOVERNANCE');
  if(view==='recs')return <Story lang={lang} kicker={kicker}
    title={L('De la circulation régionale aux règles nationales','From regional movement to national rules')}
    lead={L('Les communautés économiques régionales ont élaboré leurs propres règles de circulation. Un État peut appartenir à plusieurs communautés. Les règles applicables dépendent de la nationalité, de la destination, du motif du séjour et des conditions prévues par chaque pays.','Regional economic communities have developed their own movement rules. A state may belong to several communities. Applicable rules depend on nationality, destination, purpose of stay and national implementation conditions.')}
    proofs={[{value:String(Object.keys(recNames).length),label:L('Communautés économiques régionales reconnues par l’Union africaine','Regional economic communities recognised by the African Union'),detail:L('Adhésions parfois multiples','Memberships can overlap'),ref:source('AU · Regional Economic Communities','https://au.int/en/organs/recs')}]}
    limit={L('Une moyenne d’ouverture des visas ne dit pas si les membres se dispensent mutuellement de visa, ni si les droits de séjour ou de travail sont appliqués.','An average visa-openness score does not show whether members offer each other visa exemptions or whether residence and employment rights are implemented.')}
    refs={[source('AU · Regional Economic Communities','https://au.int/en/organs/recs'),source('AfDB–AUC · Africa Visa Openness Report 2026',visaSource)]}
    next={{href:L('/fr/gouvernance/matrice','/en/governance/matrix'),label:L('Vérifier les règles nationales','Check national rules')}}/>;
  if(view==='matrix')return <Story lang={lang} kicker={kicker}
    headingId={L('visas-en-afrique-edition-2026','visa-openness-in-africa-2026')}
    title={L('Visas en Afrique · édition 2026','Visa openness in Africa · 2026')}
    lead={L('L’exemption de visa facilite l’entrée, mais ne confère pas automatiquement un droit de résidence ou de travail. En 2026, le Bénin, la Gambie, le Rwanda et le Togo accordent cette dispense aux 53 autres nationalités africaines selon l’indice. Consultez ensuite les règles nationales de séjour.','Visa exemptions facilitate entry but do not automatically confer residence or employment rights. In 2026, Benin, The Gambia, Rwanda and Togo grant this exemption to all 53 other African nationalities according to the index. Next, consult national stay rules.')}
    proofs={[{value:percent(100*visaFree/pairs,lang),share:100*visaFree/pairs,label:L('Combinaisons nationalité–destination sans visa en 2026','Visa-free nationality–destination pairs in 2026'),detail:L('28,2 % en 2025','28.2% in 2025'),ref:source('AfDB–AUC · Africa Visa Openness Report 2026',visaSource)}]}
    limit={L('Chaque combinaison compte une fois, indépendamment du nombre de voyageurs ; une formalité d’entrée peut subsister. Cette mesure ne compte pas les passages.','Each pair counts once, regardless of traveller numbers; other entry formalities may still apply. This measure does not count crossings.')}
    refs={[source('AfDB–AUC · Africa Visa Openness Report 2026',visaSource)]}/>;
  return <Story lang={lang} kicker={L('GOUVERNANCE','GOVERNANCE')}
    title={L('Des engagements continentaux aux droits','From continental commitments to rights')}
    lead={L('L’Union africaine formule des engagements communs. Les communautés économiques régionales organisent certaines formes de circulation et les États précisent les conditions de leur exercice. Dans cet « entre-deux national », les arbitrages et les pratiques administratives peuvent donner effet aux engagements, en limiter la portée ou en transformer les conditions d’application. L’accès effectif aux droits demande donc sa propre observation.','The African Union sets out shared commitments. Regional economic communities organise forms of movement, and states define the conditions under which people exercise those rights. Within this “national in-between”, decisions and administrative practice can give effect to commitments, limit their reach or change how they apply. Effective access to rights therefore needs to be examined separately.')}
    proofs={[
      {value:deposits+'/15',steps:[deposits,15],label:L('Dépôts · Protocole de libre circulation','Deposits · Free Movement Protocol'),detail:L('Liste UA du 8 août 2023 · seuil d’entrée en vigueur','AU list dated 8 August 2023 · entry-into-force threshold'),ref:source('AU · Free Movement Protocol · 2023',treatyLists.free_movement.url)},
      {value:percent(100*visaFree/pairs,lang),share:100*visaFree/pairs,label:L('Combinaisons permettant une entrée sans visa','Nationality–destination pairs allowing visa-free entry'),detail:fmt(pairs,lang,0)+' '+L('combinaisons · AVOI 2026','pairs · AVOI 2026'),ref:source('AfDB–AUC · Africa Visa Openness Report 2026',visaSource)}
    ]}
    limit={L('Ces chiffres décrivent les engagements et les conditions d’entrée. Ils ne renseignent ni le nombre de voyages ni l’accès aux droits de séjour ou de travail.','These figures describe commitments and entry requirements. They establish neither the number of journeys nor access to residence or employment rights.')}
    refs={[source('AU · Free Movement Protocol · 2023',treatyLists.free_movement.url),source('AfDB–AUC · Africa Visa Openness Report 2026',visaSource)]}
    next={{href:L('/fr/gouvernance/cer','/en/governance/recs'),label:L('Passer aux cadres régionaux','Explore regional frameworks')}}/>;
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
      lead:L('Une politique de mobilité peut mobiliser à la fois les réponses des habitants, les effectifs de résidents et les règles nationales. Les populations observées diffèrent. Seuls les pays disposant des deux mesures entrent dans la comparaison, qui permet de formuler des hypothèses à vérifier.','Mobility policy may draw on residents’ responses, population stocks and national entry rules. The populations observed differ. Only countries with both measures enter the comparison, which helps formulate hypotheses for testing.'),
      proofs:[{value:L('1 pays = 1 point','1 country = 1 dot'),label:L('Corrélation de Spearman : comparaison des rangs','Spearman correlation: comparing ranks'),detail:L('Les pays ne sont pas pondérés par leur population.','Countries are not population-weighted.')}],
      limit:L('Une association entre deux mesures n’établit pas de causalité. Les années de référence, les unités et les pays exclus de la comparaison importent pour interpréter le résultat.','An association between two measures does not establish causation. Reference years, units and the countries left out of a comparison matter when interpreting results.'),
      refs:[{label:L('Méthode AMH · voir sous le graphique','AMH method · see below the chart')}],
      jump:{id:'comparateur',label:L('Aller au comparateur','Jump to comparison')}
    }
  };
  return <Story lang={lang} {...(items[mode]||items.sources)}/>;
}
