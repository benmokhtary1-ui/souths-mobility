import {shasaLatest,shasaLatestRefs,censusStandardUpdate,censusStandardRefs} from '../data/statisticsGovernanceUpdate.js';
import {EURO_ADMIN_2025} from '../data/europeAdministration2025.js';
import {protectionLawUpdate,protectionLawClimate,protectionLegalRefs} from '../data/protectionLawUpdate.js';
import {latestProtection,protectionCountry,protectionRows,protectionSources,protectionRecentContext,protectionCaveat} from '../data/protectionRecent.js';
import {protectionRecentData} from '../data/protectionRecentData.js';
import {validAtlasLayer} from '../data/shareResource.js';
import {stcSessions,stcExtraordinarySessions,stcSessionSources,pafomSessions,gcmGuidingPrinciples} from '../data/institutionSessions.js';
import {MPFA,MPFA_2026_SOURCE} from '../data/governanceTopics.js';
import {auCommonPositions,auInstitutionMechanisms,auMechanismGroups,auExternalDialogues,auProcessExample,auProgrammeRows,auAgencyRows} from '../data/auGovernanceRegister.js';
import {regionalCorridors} from '../data/corridorViews.js';
import {globalContext,WORLD_CONTEXT,evidenceGlobalContext} from '../data/globalContext.js';
import {claimLinkedReferences} from '../data/claimReferences.js';
import {recordDownload,markGeneratedDownload} from '../analyticsEvents.js';
import {loadNationalRecord} from '../data/nationalTransport.js';
import {observationURL} from '../data/observationCitation.js';
import {nationalReportKey} from '../data/nationalPagination.js';
import {documentViewURL,readDocumentView,isDocumentPath} from '../data/documentSearch.js';
import {libraryData} from '../data/library.js';
import {treatyTextReferences,treatyDateNote} from '../data/treatyTextSources.js';
import {nationalPrimary,nationalStockMeasure,nationalValue,nationalObservations,nationalSummaryMeasures,nationalOriginLabel,nationalOriginPriority,readBi} from '../data/nationalIndicators.js';
import {nationalMetricMeasures,NATIONAL_METRIC_DEFINITIONS} from '../data/nationalMetrics.js';
import {nationalMethodLabel,nationalDocumentPortal} from '../data/nationalSummary.js';
import {nationalIndex,nationalTotals} from '../data/nationalIndex.js';
import {nationalCoverage,nationalCoverageLabels,nationalCoverageMeasures} from '../data/nationalExportFields.js';
import {remittanceContext,remittanceReferences,remittanceRecentContext} from '../data/remittanceContext.js';
import {mobilityAnalysis} from '../data/mobilityAnalysis.js';
import {strategicMobility} from '../data/strategicMobility.js';
import {estimationCompact,estimateReferences} from '../data/estimationNote.js';
import { PAIRED_LAYERS, pairedValue, USD_SOURCE, POP_SOURCE } from '../data/pairedIndicators.js';
import {remittanceAt,REMITTANCE_SOURCE} from '../data/remittances.js';
import {authorThesis} from '../data/authorThesis.js';
import {readingFor} from '../data/interpretations.js';
import {recNames,recFullNames,recMean,countryMean,scoreText} from '../data/communities.js';
import {comparison,pairs,comparisonSources} from '../data/comparisons.js';
import {regionLabels} from '../data/atlasScope.js';
import {ghanaURL,ghanaSeries,censusQuestionDepth,base2010,strict2010} from '../data/measurement.js';
import {voices, surveyResults, voicesURL, labourSeries, labourURL, ugandaBorders, ugandaURL} from '../data/africanEvidence.js';
import {atlasMap} from './atlasMap.js';
import { renderReport } from './renderReport.js';
import { countryData } from '../data/countries.js';
import {NORMLEX_SOURCE} from '../data/normlexSource.js';
import { visa2026, visaSource } from '../data/visa2026.js';
import { countryRecAffiliations } from '../data/recMembers.js';
import { treatyLists } from '../data/treatyLists.js';
import { stayNotes } from '../data/stayNotes.js';
import {cartographyContext,cartographyReferences} from '../data/cartographyContext.js';
import { methodConventions, methodNarrative } from '../data/methodConventions.js';
import {openingNote,readingGuide} from '../data/openingNote.js';
import {destinationDistribution2024,destinationTotal2024,destinationScopeNote,europeanAdministrativeDetail,europeanAdministrativeRecent,europeanAdministrativeLimit,EURO_ADMIN_2024} from '../data/destinationDistribution.js';
import {claimPath} from '../data/deepLinks.js';
import {coverageCaveat,corridorCaveat,corridorReferences,coverageReference} from '../data/knowledgeLimits.js';
import {BILATERAL_META} from '../data/bilateralMeta.js';
import { INTRA_AFRICAIN_UA as intra, SOURCE_MONDE } from '../data/mondeData.js';
import { censusByCountry, census2020Status } from '../censusData.js';
import { unhcrByCountry, UNHCR_SOURCE } from '../unhcrData.js';

const all=Object.values(countryData).flat();
const missing='–';
const valid=v=>v!==null && v!==undefined && v!=='' && Number.isFinite(Number(v));
const total=(items,field)=>items.reduce((s,c)=>s+(valid(c[field])?Number(c[field]):0),0);
const deposits=c=>Object.values(c.au_treaties).filter(Boolean).length;
const registry='https://au.int/en/treaties';
const site='https://souths-mobility.vercel.app/';
const linkName=url=>url?.split('/')[2]?.replace(/^www\./,'') || '';
const sources={
  survey:['Afrobarometer · African Insights 2026 · fig. 7–9',voicesURL],
  jlmp:['AU · JLMP · 4th edition · fig. 3.6',labourURL],
  uganda:['UBOS · PISCES · Table 6.3',ugandaURL],
  stock:['UN DESA · International Migrant Stock 2024',SOURCE_MONDE.url],
  visa:['AfDB / AUC · Africa Visa Openness Report 2026 · Annex 2, p. 53',visaSource],
  hcr:['UNHCR · Refugee Data Finder · 2014 / 2024',UNHCR_SOURCE.url],
  idp:['IDMC · Global Report on Internal Displacement 2026','https://www.internal-displacement.org/global-report/'],
  ilo:['ILO · NORMLEX · consulted 2026-12-25',NORMLEX_SOURCE.url],
  cash:['World Bank · BX.TRF.PWKR.DT.GD.ZS · '+REMITTANCE_SOURCE.asOf,REMITTANCE_SOURCE.url],
  census:['UNSD · Population and Housing Census Programme','https://unstats.un.org/unsd/demographic-social/census/'],
  au:['African Union · Treaty status lists',registry]
};

export function buildReport(input,language) {
  const en=language==='en', lang=en?'en':'fr';
  const l=(fr,english)=>en?english:fr;
  const t=x=>typeof x==='string'?x:x?.[lang]??x?.fr??x?.en??'';
  const num=(v,d=2)=>valid(v)?Number(v).toLocaleString(lang,{maximumFractionDigits:d}):missing;
  const country=l('Pays','Country');
  const name=c=>t(c.name);
  const title=l('Mobilités africaines','African mobility');
  const doc={brief:['home','method','about','gcr','country'].includes(input.id),compact:['country','gcm','about'].includes(input.id),title,series:l('Dossier thématique','Thematic report'),subtitle:'African Mobility Hub   /   2026',blocks:[],sources:[],en};
  const header=(title,subtitle,lead='')=>Object.assign(doc,{title,subtitle,lead});
  const table=(title,cols,rows)=>doc.blocks.push({title,cols,rows});
  const cards=(title,cards)=>doc.blocks.push({title,cards});
  const nationalTable=(title,cols,rows,rowLinks,observationLinks)=>doc.blocks.push({title,cols,rows,rowLinks,observationLinks,wrapRows:true});
  const strategicCard=(view,path)=>{
    const analysis=strategicMobility(view,lang);
    cards(analysis.title,[{title:l('Synthèse et portée','Findings and scope'),body:analysis.brief,refs:analysis.refs}]);
    doc.sources.push(...analysis.refs.map(r=>[r.label,r.url]));
    doc.sources.push([l('Analyse complète sur le Hub','Full analysis on the Hub'),site+path+'#strategic-'+view]);
  };
  const cite=(...ids)=>doc.sources.push(...ids.map(k=>sources[k]));
  const ordered=list=>[...list].sort((a,b)=>name(a).localeCompare(name(b),lang));
  const bar=(v,max)=>valid(v)&&max>0?{bar:Number(v)/max}:missing;
  const treatyNames={
    constitutive:l('Acte constitutif','Constitutive Act'),abuja:l('Traité d’Abuja','Abuja Treaty'),
    refugees_1969:l('Convention de 1969','1969 Convention'),kampala:l('Convention de Kampala','Kampala Convention'),
    free_movement:l('Libre circulation','Free movement'),zlecaf:l('ZLECAf','AfCFTA')
  };
  const census=c=>censusByCountry[c.iso2];
  const status=c=>t(census2020Status[census(c)?.status2020])||missing;
  const stayCard=c=>({
    title:name(c)+'   /   '+t(c.instrument),body:t(c.tableNotes),
    note:[t(c.threshold),l('Source','Source'),linkName(c.url)].join('   ·   '),url:c.url
  });
  const {id,items=[]}=input;
  const size=(n,fr,eng)=>num(n)+' '+l(fr,eng);
  const choices=size(items.length,'éléments sélectionnés','selected entries');
  const count=size(all.length,'pays africains','African countries');
  const chart=(label,values,unit,heading,scale=null)=>{
    const max=scale??Math.max(0,...values.map(x=>Number(x[1])||0));
    table(heading,[[label,195],[unit,108],[l('Échelle','Scale')+'   0 – '+num(max,3),214]],
      values.map(([label,v])=>[label,id==='recs'?v.toLocaleString(lang,{minimumFractionDigits:3,maximumFractionDigits:3}):num(v,3),bar(v,max)]));
  };
  // A self-contained editorial sheet, independent of the paginated annexes.
  const climateFilter=id==='climate'&&({domine:l('Catastrophes au-dessus des conflits','Disaster counts above conflict counts'),nonRenseigne:l('Conflits non renseignés','Conflict data unavailable'),sansConflit:l('Conflits : zéro enregistré','Conflict count reported as zero')})[input.filter];
  if(input.onePage){
    const sheet=(title,subtitle,headline,caption,question,chartTitle,rows,reading,limit,refs,max=null)=>{
      header(title,subtitle);
      doc.series=l('Fiche de synthèse','Briefing note');
      doc.sheet={headline,caption,question,chartTitle,rows,reading,limit,refs,max};
      return doc;
    };
    const rank=(rows,key)=>rows.filter(c=>valid(c[key])).sort((a,b)=>b[key]-a[key]||name(a).localeCompare(name(b),lang));
    const top=rows=>rows.slice(0,5);
    if(id==='forced'){
      const hosts=all.filter(c=>Number.isFinite(protectionCountry(c.iso2)?.refugees)).map(c=>({...c,refugeesRecent:protectionCountry(c.iso2).refugees})).sort((a,b)=>b.refugeesRecent-a.refugeesRecent);
      return sheet(l('Accueil des réfugiés','Refugee hosting'),'UNHCR   /   30.06.2026',
        num(latestProtection.africa.refugees),l('réfugiés accueillis dans les '+hosts.length+' pays renseignés sur '+all.length+' pays africains','refugees hosted in the '+hosts.length+' reporting countries out of '+all.length+' African countries'),
        l('Où vivent les réfugiés accueillis en Afrique ?','Where do refugees live in Africa?'),
        l('Principaux pays d’accueil · personnes','Leading host countries · people'),
        top(hosts).map(c=>[name(c),c.refugeesRecent]),
        l('Le HCR classe ici les personnes selon le pays qui les accueille. Le nombre de réfugiés renseigne sur les besoins à l’échelle nationale. Rapporté à la population résidente, il donne une autre lecture de l’accueil.','UNHCR groups people by the country hosting them. The count helps put national needs in perspective. Comparing refugees per 100,000 residents gives a different picture of hosting.'),
        l('Les pays sans valeur restent hors du total. Pour apprécier les conditions d’accueil, il faut aussi connaître les délais d’enregistrement et l’accès aux écoles et aux soins dans les communes concernées.','Countries without data are excluded. To assess local conditions, consider registration delays and access to schools and health care in the communities where refugees live.'),protectionSources.map(r=>[r.label,r.url]));
    }
    if(id==='climate'){
      const selected=!input.filter||input.filter==='tous'?all:all.filter(c=>items.some(p=>p.id===c.id));
      const rows=rank(selected,'idp_disaster');
      const filter=climateFilter||count;
      return sheet(l('Déplacements et catastrophes','Displacement and disasters'),'IDMC   /   GRID 2026   /   '+filter,
        rows.length?num(total(rows,'idp_disaster')):missing,l('personnes encore déplacées fin 2025 · '+rows.length+' pays renseignés sur '+selected.length,'people still displaced at end 2025 · '+rows.length+' reporting countries out of '+selected.length),
        l('Combien de personnes vivent encore loin de chez elles ?','How many people are still displaced?'),
        l('Effectifs les plus élevés dans la sélection · personnes','Highest counts in the selection · people'),
        top(rows).map(c=>[name(c),c.idp_disaster]),
        l('Le décompte de fin d’année inclut les personnes toujours déplacées après une catastrophe antérieure. Une personne évacuée puis rentrée chez elle avant la fin de l’année peut figurer dans les mouvements annuels sans apparaître ici.','The year-end count includes people still displaced by earlier disasters. Someone who evacuated and returned home before year-end may appear in annual movements but be absent here.'),
        l('Les catastrophes incluent les séismes. Attribuer tous les déplacements au changement climatique serait donc trompeur. Les valeurs manquantes sont exclues du calcul.','Disasters include earthquakes. Attributing every displacement to climate change would be misleading. Missing observations are excluded.'),[sources.idp]);
    }
    if(id==='labour'){
      const end=labourSeries.find(r=>r.year===2022);
      return sheet(l('Travail et migrations','Labour and migration'),l('Afrique   /   Union africaine   /   JLMP   /   2010–2022','Africa   /   African Union   /   JLMP   /   2010–2022'),
        num(end.total,1)+l(' millions',' million'),l('de migrants internationaux dans la population active en 2022','international migrants in the labour force in 2022'),
        l('Qui compte parmi les actifs ?','Who is counted in the labour force?'),
        l('Population active migrante · millions de personnes','Migrant labour force · millions of people'),
        labourSeries.filter(r=>[2010,2013,2016,2019,2022].includes(r.year)).map(r=>[String(r.year),r.total]),
        l('La population active comprend les personnes en emploi et celles au chômage. En 2022, elle comptait '+num(end.female)+' millions de femmes et '+num(end.male)+' millions d’hommes parmi les migrants internationaux en Afrique.','The labour force includes both employed and unemployed people. In 2022 it included '+num(end.female)+' million women and '+num(end.male)+' million men among international migrants in Africa.'),
        l('Les éditions successives du rapport ont révisé les estimations de 2019. Les cinq valeurs du graphique proviennent de la quatrième édition afin de suivre la même série.','Estimates for 2019 changed between editions. All five points come from the fourth edition so that changes over time can be read within the same series.'),[sources.jlmp]);
    }
    if(id==='corridors')return sheet(l('Corridors migratoires','Migration corridors'),'UN DESA   /   2024   /   '+count,
      num(intra.part,1)+l(' %','%'),l('des migrants internationaux originaires des 54 pays africains résident dans un autre de ces pays','of international migrants from the 54 African countries live in another of these countries'),
      l('Où résident les personnes originaires du continent ?','Where do migrants from Africa live?'),
      l('Principaux liens entre origine et résidence · personnes','Leading origin and residence pairs · people'),
      top(items.filter(c=>valid(c.poids)).sort((a,b)=>b.poids-a.poids)).map(c=>[t(c.note),c.poids]),
      l('Sur '+num(intra.partants)+' migrants internationaux originaires des 54 pays africains étudiés, '+num(intra.dansUnAutreEtatUA)+' résident dans un autre pays du groupe. L’origine correspond généralement au lieu de naissance, parfois à la nationalité.','Of '+num(intra.partants)+' international migrants from the 54 African countries, '+num(intra.dansUnAutreEtatUA)+' live in another country in the group. Origin usually means birthplace, sometimes citizenship.'),
      l('Un lien relie deux pays à une date donnée. Il ne renseigne ni sur les étapes du trajet ni sur le nombre de voyages. Les personnes qui traversent régulièrement la frontière pour travailler peuvent résider dans leur pays d’origine.','Each pair links two countries at one point in time. It reveals neither the route taken nor the number of trips. Cross-border workers may still live in their country of origin.'),[sources.stock]);
    if(id==='au'){
      const keys=Object.keys(treatyNames),n=k=>all.filter(c=>c.au_treaties[k]).length;
      return sheet(l('La libre circulation en Afrique','Free movement in Africa'),l('Union africaine   /   Six instruments   /   ','African Union   /   Six instruments   /   ')+count,
        n('free_movement')+' / 15',l('dépôts recensés sur les 15 requis pour le protocole de 2018 · liste du 8 août 2023','deposits recorded out of 15 required for the 2018 protocol · list of 8 August 2023'),
        l('Que révèle le dépôt d’un instrument ?','What does a deposit tell us?'),
        l('Dépôts parmi les 54 pays africains · année de la liste','Deposits among the 54 African countries · year of list'),
        keys.map(k=>[treatyNames[k]+'  ·  '+treatyLists[k].asOf.slice(0,4),n(k),treatyLists[k].url]),
        l('Après la ratification ou l’adhésion, l’État remet un instrument au dépositaire. Pour le protocole sur la libre circulation, l’entrée en vigueur est prévue trente jours après le quinzième dépôt.','Following ratification or accession, a state delivers an instrument to the depositary. The free movement protocol provides for entry into force thirty days after the fifteenth deposit.'),
        l('Chaque ligne ouvre la liste officielle à sa date de publication. Des dépôts ultérieurs peuvent manquer. Pour établir les droits d’une personne, vérifiez aussi les accords régionaux et les procédures nationales.','Each row links to the dated official list. Later deposits may be missing. To establish a person’s rights, also check regional agreements and national procedures.'),[[l('Union africaine · registre des traités','African Union · treaty register'),registry]],all.length);
    }
    throw new Error('Unsupported briefing');
  }
  if(id==='home'){
    const note=openingNote(lang);
    doc.series=note.label;
    doc.url=site+(en?'en/about/project-note':'fr/a-propos/note-de-projet')+'#note';
    doc.compact=true;
    header(note.title,count+'   /   Yassine Ben Mokhtar   /   African Mobility Hub',note.lead);
    if(input.fullNote){
      doc.brief=false;doc.compact=false;
      doc.series=l('Note de cadrage intégrale','Full framing note');
      const numbers=Object.fromEntries(note.referenceList.map((r,i)=>[r.id,i+1]));
      const citeText=(p,ids=[])=>p+(ids.length?' ['+ids.map(id=>numbers[id]).join(', ')+']':'');
      const guide=readingGuide(lang);
      doc.essay=[
        {title:note.historyTitle,paragraphs:note.orientation.slice(0,note.historyParagraphCount).map((p,i)=>citeText(p,note.orientationParagraphRefs[i]))},
        {title:note.orientationTitle,paragraphs:note.orientation.slice(note.historyParagraphCount).map((p,i)=>citeText(p,note.orientationParagraphRefs[i+note.historyParagraphCount]))},
        {title:guide.title,subheadings:Object.fromEntries(guide.longHeadings.map((title,i)=>[i,{title,separator:' — '}])),paragraphs:guide.long.map((parts,i)=>guide.longHeadings[i]+' — '+parts.map(p=>Array.isArray(p)?p[1]:p).join(''))},
        ...note.chapters.map(chapter=>({title:chapter.title,subheadings:Object.fromEntries(Object.entries(chapter.subheadings||{}).map(([i,sub])=>[i,{title:sub.title,separator:' : '}])),paragraphs:chapter.paragraphs.map((p,i)=>citeText(chapter.subheadings?.[i]?chapter.subheadings[i].title+' : '+p:p,note.paragraphRefs[chapter.id][i]))})),
        note.conclusion,
        {title:l('Ancrage du projet','Research background'),paragraphs:[note.researchBackground]},
      ];
      // The four web figures remain available as evidence tables in the PDF.
      const figureLabel=id=>' ['+note.figureRefs[id].map(ref=>numbers[ref]).join(', ')+']';
      table(l('Destinations des migrants originaires des 54 pays africains · 2024','Destinations of international migrants from the 54 African countries · 2024')+figureLabel('geography'),
        [[l('Résidence','Residence'),250],[l('Effectif','Persons'),150],[l('% du total','% of total'),117]],
        [...destinationDistribution2024.map(r=>[t(r.label),num(r.count,0),num(r.share,1)+' %']),[l('Total','Total'),num(destinationTotal2024,0),'100 %']]);
      table(l('Part des migrants originaires des 54 pays africains résidant dans un autre de ces pays','Share of migrants from the 54 African countries living in another of them')+figureLabel('geography'),
        [[l('Année','Year'),70],[l('À l’étranger','Abroad'),129],[l('Dont dans les 54 pays africains','Of whom in the 54 African countries'),173],[l('Part intra-africaine','Intra-African share'),145]],
        intra.serie.map(r=>[r.annee,num(r.partants),num(r.intra),num(100*r.intra/r.partants,1)+' %']));
      table(l('Engagements juridiques africains','African legal commitments')+figureLabel('rights'),
        [[l('Instrument','Instrument'),350],[l('Dépôts / 54','Deposits / 54'),167]],
        [[l('Convention de Kampala · liste du 8 juillet 2024','Kampala Convention · list dated 8 July 2024'),all.filter(c=>c.au_treaties.kampala).length+'/54']]);
      table(l('Libre circulation : opinions et engagements','Free movement: opinions and commitments')+figureLabel('integration'),
        [[l('Indicateur','Indicator'),350],[l('Valeur','Value'),167]],
        [[l('Soutiennent la libre circulation régionale (Afrobarometer, 2024–2025)','Support regional free movement (Afrobarometer, 2024–2025)'),surveyResults.support+' %'],[l('Jugent difficile le passage pour travailler ou commercer (2024–2025)','Find crossing for work or trade difficult (2024–2025)'),surveyResults.difficult+' %'],[l('Protocole de 2018 · dépôts au 8 août 2023 / seuil requis','2018 protocol · deposits on 8 August 2023 / threshold'),all.filter(c=>c.au_treaties.free_movement).length+'/15']]);
      table(l('Questions migratoires des recensements · cycle 2010','Migration questions in censuses · 2010 round')+figureLabel('knowledge'),
        [[l('Question','Question'),350],[l('Dossiers','Records'),167]],censusQuestionDepth.filter(r=>['citizenship','birth','arrival','reason'].includes(r.key)).map(r=>[t(r.label),r.states+'/'+base2010]));
      doc.sources=note.referenceList.map((r,i)=>['['+(i+1)+'] '+r.label,r.url]);
      doc.sources.push([l('Note et figures sur le Hub','Note and figures on the Hub'),doc.url]);
      return doc;
    }
    // One continuous synthesis, with the empirical tables underneath.
    doc.condensedSummary=true;
    const summary=[
      note.home[0],note.homeProof.text+' ('+note.homeProof.label+').',note.chapters[0].paragraphs[0],
      l('Les conventions de 1969 sur les réfugiés et de Kampala (2009) sur le déplacement interne posent des obligations distinctes. Pour en suivre les effets, il faut relier engagements régionaux, procédures nationales et accès aux droits.','The 1969 Refugee Convention and the 2009 Kampala Convention on internal displacement set distinct obligations. Assessing their effects calls for tracing regional commitments through domestic procedures to people’s access to rights.'),
      remittanceContext(lang).compact,
      t(estimationCompact),
      t(coverageCaveat),note.home[2].split('. ')[0]+'.',...readingGuide(lang).plainShort,
    ];
    cards(l('Le projet et sa démarche','The project and its approach'),[{title:l('Note de cadrage','Framing note'),paragraphs:summary}]);
    // A summary cites its own evidence; the full bibliography remains in the integral note.
    for(const ref of note.referenceList.filter(ref=>note.summaryReferenceIds.includes(ref.id))){
      if(!doc.sources.some(r=>r[0]===ref.label && r[1]===ref.url))doc.sources.push([ref.label,ref.url]);
    }
    doc.sources.push([l('Lire la note intégrale sur le Hub','Read the full note on the Hub'),doc.url]);
    const labels=l(['Nord','Ouest','Centre','Est','Sud'],['North','West','Central','East','Southern']);
    const groups=['af_med','af_west','af_central','af_east','af_south'].map(k=>countryData[k]);
    const m=Math.max(...groups.map(g=>total(g,'stock')));
    table(l('Migrants internationaux par région de résidence','International migrants by region of residence'),
      [[l('Région','Region'),92],[l('Pays','Countries'),51],['1990',98],['2024',98],[l('Effectif en 2024','2024 stock'),178]],
      groups.map((g,i)=>[labels[i],g.length,num(g.reduce((s,c)=>s+Number(c.history.find(h=>h.year===1990)?.value),0)),num(total(g,'stock')),bar(total(g,'stock'),m)]));
    table(l('Part des migrants originaires des 54 pays africains qui résident dans un autre de ces pays','Share of migrants from the 54 African countries living in another of those countries'),
      [[l('Année','Year'),70],[l('À l’étranger','Abroad'),129],[l('Dont dans les 54 pays africains','Of whom in the 54 African countries'),173],[l('Part intra-africaine','Intra-African share'),145]],
      intra.serie.map(r=>[r.annee,num(r.partants),num(r.intra),num(100*r.intra/r.partants,1)+' %']));
    cards(l('Périmètre et lecture','Scope and interpretation'),[{
      title:l('Deux dénominateurs, une même population intra-africaine','Two denominators, the same intra-African population'),
      body:l('En '+intra.annee+', '+num(intra.dansUnAutreEtatUA)+' personnes représentent '+num(intra.dansUnAutreEtatUA/intra.partants*100,1)+' % des migrants originaires des 54 pays africains vivant à l’étranger et '+num(intra.dansUnAutreEtatUA/intra.residentsPerimetreBilateral*100,1)+' % des '+num(intra.residentsPerimetreBilateral)+' migrants internationaux résidents sur le même périmètre bilatéral (code 732 inclus). Ces effectifs ne s’additionnent pas.','In '+intra.annee+', '+num(intra.dansUnAutreEtatUA)+' people represent '+num(intra.dansUnAutreEtatUA/intra.partants*100,1)+'% of migrants from the 54 African countries living abroad and '+num(intra.dansUnAutreEtatUA/intra.residentsPerimetreBilateral*100,1)+'% of the '+num(intra.residentsPerimetreBilateral)+' international migrants residing within the same bilateral scope (including code 732). These totals cannot be added.')
    }]);
  } else if(id==='national-map'){
    const basis=input.layer?.slice(9),title=basis==='birth'?l('Naissance et migration durée de vie','Birthplace and lifetime migration'):basis==='citizenship'?l('Nationalité étrangère','Foreign citizenship'):l('Sources nationales : couverture','National sources: coverage');
    header(title,l('Atlas des données nationales','Atlas of national data'),l('Chaque observation conserve sa définition, sa date et son champ. Une estimation internationale ne remplace pas une donnée nationale manquante.','Each observation retains its definition, reference date and scope. An international estimate does not replace a missing national observation.'));
    const entries=ordered(items).map(c=>{const n=nationalIndex[c.iso2];return {c,n,m:n?.[basis]};});
    if(basis==='coverage'){
      // One row per mapped country: explicitly retain the categorical value,
      // both distinct measures when present, and UN DESA as its own series.
      const val=m=>m?.source?[nationalValue(m.source,lang,20),m.source.referenceDate||missing].join(' · '):missing;
      const overview=entries.map(({c,n})=>{const status=nationalCoverage(n);return [name(c),nationalCoverageLabels[status][lang],val(n?.birth),val(n?.citizenship),status==='other'?val(n.primary):missing,num(n?.unDesa2024)];});
      nationalTable(l('Types de mesures documentés par pays','Documented measurement types by country'),[[country,97],[l('Couverture','Coverage'),97],[l('Naissance','Birthplace'),90],[l('Nationalité','Citizenship'),90],[l('Autre champ','Other scope'),80],['UN DESA 2024',63]],overview,[],[]);
      const details=entries.flatMap(({c,n})=>nationalCoverageMeasures(n).map(([kind,m])=>({c,kind,source:m.source})));
      const kindLabel=kind=>kind==='birth'?l('Naissance','Birthplace'):kind==='citizenship'?l('Nationalité','Citizenship'):l('Autre champ','Other scope');
      nationalTable(l('Mesures exactes, définitions et producteurs','Exact measures, definitions and producers'),[[country,104],[l('Mesure nationale','National measure'),172],[l('Valeur','Value'),79],[l('Date','Date'),66],[l('Source exacte','Exact source'),96]],details.map(({c,kind,source})=>[name(c)+' · '+source.observationId,kindLabel(kind)+' · '+readBi(source.indicator,lang),nationalValue(source,lang,20),source.referenceDate||missing,source.institution]),details.map(r=>r.source.url),details.map(r=>observationURL(r.c,r.source,lang)));
      doc.lead+=' '+l('Les classes distinguent les notions documentées selon les sources consultées ; elles ne classent pas la qualité des données. Les effectifs par lieu de naissance, par nationalité ou selon un autre champ peuvent se recouper. Un tiret indique une mesure non localisée.','Classes distinguish concepts documented in the sources reviewed; they do not rank data quality. Counts by birthplace, citizenship or other scope may overlap. A dash indicates that a measure was not located.');
    }else{
      nationalTable(l('Observations par pays','Country observations'),[[country,108],[l('Mesure nationale','National measure'),139],[l('Valeur','Value'),79],[l('Date','Date'),74],['UN DESA 2024',56],[l('Source','Source'),61]],entries.map(({c,n,m})=>[name(c)+(m?' · '+m.source.observationId:''),m?readBi(m.source.indicator,lang):missing,m?nationalValue(m.source,lang,20):missing,m?.source.referenceDate||missing,num(n?.unDesa2024),m?.source.institution||missing]),entries.map(r=>r.m?.source.url),entries.map(r=>r.m?observationURL(r.c,r.m.source,lang):null));
    }
    cite('stock');doc.sources.push([l('Registre national complet','Full national register'),site+l('fr/donnees/sources','en/data/sources')+'#national-sources']);
  } else if(id==='atlas' && input.community){
    const r=input.community;
    const code=t(recNames[r.id]);
    const inside=c=>r.members.includes(c.iso2);
    const n=items.filter(inside).length;
    const yes=l('Dans le groupe','In group'),no=l('Hors du groupe','Outside group');
    const bins=[{label:yes,color:'147C54',count:n},{label:no,color:'526A78',count:items.length-n}];
    header(t(recFullNames[r.id]),'Atlas   /   AVOI 2026   /   '+code+'   /   '+size(items.length,'pays','countries'),
      l('La carte situe les pays retenus dans le calcul de la moyenne de cette communauté. Un pays peut appartenir à plusieurs groupes.',
        'The map shows countries included in the average for this community. One country can belong to several groups.'));
    doc.map={selected:items.length,bins,unit:code,colors:Object.fromEntries(items.map(c=>[c.id,bins[inside(c)?0:1].color]))};
    doc.mapNote=l('Dans cette sélection, '+n+' pays sur '+items.length+' appartiennent au groupe. La moyenne AVOI de la communauté entière ('+r.members.length+' pays) est de '+scoreText(r.avoi,lang)+'. Elle mesure les conditions d’entrée des ressortissants africains, indépendamment des droits de résidence ou de travail.',
      'In this selection, '+n+' of '+items.length+' countries belong to the group. The AVOI average for the entire community ('+r.members.length+' countries) is '+scoreText(r.avoi,lang)+'. It measures entry requirements for African nationals. Residence and employment rights are separate.');
    table(l('Pays de la sélection','Countries in selection'),[[country,205],[code,167],['AVOI 2026   /   1',145]],
      ordered(items).map(c=>[name(c)+' ('+c.iso2.toUpperCase()+')',inside(c)?yes:no,scoreText(visa2026[c.iso2].score,lang)]));
    cite('visa');
    const href=site+(en?'en/governance/recs':'fr/gouvernance/cer')+'?cer='+r.id;
    doc.sources.push([l('Consulter la fiche de la communauté','Open the community profile')+' · '+code,href]);
  } else if(id==='atlas'){
    const {layer}=input;
    const pairInfo=PAIRED_LAYERS[layer];
    const comp=pairInfo&&PAIRED_LAYERS[pairInfo.comp];
    const [key,label,unit,year,src]=pairInfo?[pairInfo.key,pairInfo.label[lang],pairInfo.unit||l('Personnes','People'),pairInfo.year,'paired']:({
      opinion:['support',l('Soutien à la libre circulation régionale','Support for regional free movement'),'%', '2024–2025','survey'],
      frontieres:['difficult',l('Difficulté perçue aux frontières','Perceived difficulty crossing borders'),'%', '2024–2025','survey'],
      aspirations:['lot',l('Émigration très envisagée','Gave emigration a lot of thought'),'%', '2024–2025','survey'],
      accueil:['evolution',l('Migrants dans la population','Migrants in the population'),'%',2024,'stock'],
      effectif:['stock',l('Migrants internationaux','International migrants'),l('Personnes','People'),2024,'stock'],
      ouvre:['avoi',l('Ouverture des visas','Visa openness'),'/ 100',2026,'visa'],
      deplace:['idp_conflict',l('Déplacement interne lié aux conflits','Conflict displacement'),l('Personnes','People'),l('Fin 2025','End 2025'),'idp'],
      climat:['idp_disaster',l('Déplacement interne lié aux catastrophes','Disaster displacement'),l('Personnes','People'),l('Fin 2025','End 2025'),'idp'],
      refugies:['refugees_hosted',l('Réfugiés accueillis','Refugees hosted'),l('Personnes','People'),2024,'hcr'],
      argent:['remittances',l('Transferts de fonds reçus','Remittances received'),l('% du PIB','% of GDP'),2024,'cash'],
      femmes:['female',l('Femmes parmi les migrants internationaux','Women among international migrants'),'%',2024,'stock'],
      ratifie:['treaties',l('Dépôts de traités','Treaty deposits'),'/ 6',l('Six instruments','Six instruments'),'au'],
      compte:['census',l('Recensements de population','Population censuses'),'',l('Cycle 2020','2020 round'),'census']
    })[layer];
    header(label,'Atlas   /   '+year+'   /   '+size(items.length,'pays','countries'));
    const adapt=c=>src==='survey'?{...c,[key]:voices[c.iso2]?.[key]??null}:
      key==='remittances' ? {...c,remittances:remittanceAt(c,2024)} : c;
    const selected=items.map(adapt);
    doc.map=atlasMap(all.map(adapt),selected,key,lang,unit);
    doc.map.unit=key==='avoi'?l('Score sur 100','Score out of 100'):key==='treaties'?l('Dépôts sur 6','Deposits out of 6'):unit;
    const explanations={
      support:l('Part des adultes favorables à la liberté de vivre et travailler dans un autre pays de leur région. Enquête dans 38 pays.','Adults favouring freedom to live and work in another country in their region. Survey in 38 countries.'),
      difficult:l('Part des adultes jugeant difficile ou très difficile de franchir une frontière pour travailler ou commercer. Pays de l’enquête, sans destination précisée.','Adults describing border crossings for work or trade as difficult or very difficult. Survey country, with no specific destination.'),
      lot:l('Part des adultes ayant beaucoup envisagé de vivre à l’étranger. Une aspiration peut rester sans suite. Les petits écarts peuvent tenir à l’échantillonnage.','Adults who gave a lot of thought to living abroad. Plans may never materialise. Small differences may reflect sampling uncertainty.'),
      avoi:l('Le score résume les formalités imposées aux ressortissants des 53 autres pays. Il varie de 0 à 100. Une autorisation électronique préalable peut faire baisser le score même en l’absence de visa classique.','The score summarises entry requirements for nationals of the other 53 countries. It ranges from 0 to 100. Prior electronic authorisation can lower the score even without a conventional visa.'),
      stock:l('Nombre de migrants internationaux résidant dans le pays à mi-année, toutes origines confondues.','International migrants residing in the country at mid-year, across all origins.'),
      evolution:l('Part des migrants internationaux dans la population du pays de résidence à mi-année.','International migrants as a share of the resident population at mid-year.'),
      female:l('Part des femmes parmi les migrants internationaux résidant dans chaque pays.','Women as a share of the international migrant population living in each country.'),
      remittances:l('Transferts reçus en part du PIB. Toutes les observations disponibles pour 2024 sont comparées, même lorsqu’une valeur plus récente figure dans la fiche pays.','Personal remittances as a share of GDP. All available 2024 observations are compared, including countries with a more recent value in their profiles.'),
      idp_disaster:l('Personnes encore déplacées dans leur pays à la suite de catastrophes, y compris celles d’origine géophysique.','People still displaced within their own country by disasters, including geophysical hazards.'),
      idp_conflict:l('Personnes encore déplacées dans leur pays du fait de conflits et de violences à la fin de 2025.','People still displaced within their country by conflict and violence at the end of 2025.'),
      refugees_hosted:l('Nombre de réfugiés par pays d’accueil, selon le HCR. Les demandes d’asile en cours sont comptées séparément.','Refugees by host country as reported by UNHCR. Pending asylum claims are counted separately.'),
      treaties:l('Pour chacun des six textes suivis, le calcul retient les dépôts consignés dans la liste officielle de l’Union africaine.','The calculation counts deposits recorded on the African Union status lists for six instruments.'),
      census:l('Situation des recensements nationaux pour le cycle 2020, selon les informations rassemblées par la plateforme.','Status of national censuses for the 2020 round as compiled by the platform.')
    };
    doc.lead=pairInfo?pairInfo.plain[lang]:explanations[key];
    doc.mapNote=key==='census'?l('Le cycle 2020 couvre les années 2015 à 2024. Les dates prévues et les opérations réalisées sont distinguées.','The 2020 round covers 2015 to 2024. Scheduled and completed operations are distinguished.'):l('Les seuils sont calculés sur les valeurs disponibles pour les 54 pays africains. Chaque classe regroupe les valeurs supérieures à la borne basse et inférieures ou égales à la borne haute. Les classes vides sont omises.','Thresholds use available values across the 54 African countries. Intervals exclude the lower bound and include the upper bound. Empty intervals are omitted.');
    doc.mapNote+=' '+l('Les points indiquent les petits territoires. Un tiret dans le tableau indique une valeur indisponible.','Dots mark small territories. A dash in the table denotes missing data.');
    if(pairInfo||src==='survey'||key==='remittances'||key==='refugees_hosted')doc.mapNote=l('Valeurs disponibles','Available values')+' · '+selected.filter(c=>valid(c[key])).length+' / '+selected.length+'. '+l('Les seuils utilisent les observations disponibles sur le continent. Un tiret signifie que le pays est absent de la série ou de la période.','Thresholds use available observations across Africa. A dash marks a country outside the series or reference period.');
    if(key==='census')table(label,[[country,174],[l('Statut','Status'),180],[l('Date de la série','Series date'),163]],ordered(items).map(c=>[name(c),status(c),census(c)?.r2020||missing]));
    else if(pairInfo){
      const rows=[...items].sort((a,b)=>(pairedValue(b,key)??-1)-(pairedValue(a,key)??-1));
      table(l('Comparaison par pays','Country comparison'),[[country,167],[pairInfo.label[lang],175],[comp.label[lang],175]],rows.map(c=>[name(c),num(pairedValue(c,key),3),num(pairedValue(c,comp.key),3)]));
      doc.mapNote+=' '+l('Les deux colonnes ont des unités différentes ; chaque observation manquante reste vide de valeur.','The two columns use distinct units; each missing observation remains unreported.');
      doc.sources.push(...[...new Map([...pairInfo.source,...comp.source].map(m=>[m.url,m])).values()].map(m=>[m.label,m.url]));
    } else {
      const sorted=selected.map(c=>[name(c),key==='treaties'?deposits(c):c[key]])
        .sort((a,b)=>(valid(b[1])?Number(b[1]):-1)-(valid(a[1])?Number(a[1]):-1));
      chart(country,sorted,unit,l('Comparaison par pays','Country comparison'),key==='avoi'?100:key==='treaties'?6:null);
    }
    if(!pairInfo)cite(src);
    doc.sources.push([l('Projection Equal Earth et méthode','Equal Earth projection and method'),site+l('fr/a-propos/methode','en/about/method')+'#method-cartography']);
    if(items.length===54){
      const ctx=globalContext(lang);const selectedContext=({stock:ctx.resident,evolution:ctx.resident,female:ctx.sex,remittances:ctx.remittances,remittances_usd_2024:ctx.remittances,refugees_hosted:ctx.refugees,idp_conflict:ctx.displacement,idp_disaster:ctx.displacement})[key];
      if(selectedContext)cards(l('Contexte mondial et africain','Global and African context'),[{title:l('Périmètres et dénominateurs','Scope and denominators'),body:selectedContext}]);
    }
  } else if(id==='forced'||id==='climate'){
    const forced=id==='forced';
    const rows=forced || !input.filter || input.filter==='tous' ? all : all.filter(c=>items.some(p=>p.id===c.id));
    header(forced?l('Refuge et asile','Refuge and asylum'):l('Déplacements internes','Internal displacement'),size(rows.length,'pays','countries')+'   /   '+(forced?'HCR · UNHCR   /   2014 – 30.06.2026':'IDMC   /   GRID 2026'),
      forced?l('Effectifs par pays d’accueil ; catégories HCR distinctes, qui ne s’additionnent pas. L’apatridie n’implique pas nécessairement un déplacement. Les séries IDMC de fin 2025 ont un autre périmètre. Les effectifs ne renseignent pas les délais d’enregistrement ni l’accès aux services. Le tiret indique une observation manquante.','Counts by host country; distinct UNHCR categories that cannot be added. Statelessness does not necessarily imply displacement. End-2025 IDMC series have a different scope. Counts do not measure registration delays or access to services. A dash denotes missing data.'):l('Personnes encore déplacées dans leur pays fin 2025, par cause. Une catastrophe peut avoir une origine géophysique. Ces chiffres ne mesurent pas les mouvements de l’année ; les deux causes recensées dans un pays ne désignent pas nécessairement les mêmes ménages. Un tiret signale une valeur non renseignée par la source, pas un zéro.','People still displaced within their country at the end of 2025, by cause. Disasters may include geophysical hazards. The counts do not measure movements during the year; recording both causes in a country does not establish that the same households were affected. A dash indicates an unreported source value, not zero.'));
    const analysis=mobilityAnalysis(forced?'contraintes':'climat',lang);
    cards(l('Contexte mondial et africain','Global and African context'),[{title:l('Stocks et périmètres comparables','Comparable stocks and coverage'),paragraphs:[...(forced?[protectionRecentContext(lang),globalContext(lang).refugees,protectionCaveat(lang)]:[]),globalContext(lang).displacement],refs:[...protectionSources,{label:'UNHCR · 2024',url:WORLD_CONTEXT.refugees.source},{label:'IDMC · GRID 2026',url:WORLD_CONTEXT.conflict.source}]}]);
    if(climateFilter)doc.lead=l('Sélection','Selection')+' · '+climateFilter+'. '+doc.lead;
    doc.lead+=' '+analysis.brief;
    doc.sources.push(...analysis.refs.map(r=>[r.label,r.url]));
    if(forced){
      for(const year of [2026,2025,2024,2014]){
        table(l('Protection internationale','International protection')+' · '+(year>=2025?protectionRecentData[year].date:year),[[country,165],[l('Réfugiés','Refugees'),88],[l('Asile','Asylum'),88],[l('Apatrides','Stateless'),88],[l('PDI HCR','UNHCR IDP'),88]],ordered(all).map(c=>{
          const r=year>=2025?protectionCountry(c.iso2,year):unhcrByCountry[c.iso2]?.[year];return [name(c),num(r?.refugees),num(r?.asylum),num(r?.stateless),num(r?.idps)];
        }));
      }
      cards(l('État récent de la protection juridique','Recent status of legal protection'),[{title:l('Kampala, nationalité et interprétation du droit','Kampala, nationality and interpretation of law'),paragraphs:[protectionLawUpdate(lang),protectionLawClimate(lang)],refs:protectionLegalRefs}]);
      cite('hcr');
      doc.sources.push(...[2025,2026].map(y=>['UNHCR · '+protectionRecentData[y].date,protectionRecentData[y].source]));
      doc.lead+=' '+l('Les tableaux couvrent 54 pays africains. Dans chacune des quatre catégories du HCR, 49 pays disposent de chiffres en 2014 et en 2024 et permettent une comparaison sur dix ans.','The tables cover 54 African countries. For each of the four UNHCR categories, 49 countries have figures in both 2014 and 2024 and can be compared over the decade.');
      table(l('Déplacements internes · fin 2025','Internal displacement · end of 2025'),[[country,237],[l('Conflits','Conflict'),140],[l('Catastrophes','Disasters'),140]],ordered(all).map(c=>[name(c),num(c.idp_conflict),num(c.idp_disaster)]));cite('idp');
    }else{
      const max=Math.max(0,...rows.filter(c=>valid(c.idp_disaster)).map(c=>Number(c.idp_disaster)));
      table(l('Personnes déplacées à la fin de 2025','People displaced at end 2025'),[[country,151],[l('Conflits','Conflict'),103],[l('Catastrophes','Disasters'),106],[l('Catastrophes · échelle','Disasters · scale')+' '+num(max),157]],ordered(rows).map(c=>[name(c),num(c.idp_conflict),num(c.idp_disaster),bar(c.idp_disaster,max)]));cite('idp');
    }
    strategicCard(forced?'contraintes':'climat',forced?l('fr/mobilites','en/mobilities'):l('fr/mobilites/climat','en/mobilities/climate'));
  } else if(id==='labour'){
    header(l('Travail et migrations','Labour and migration'),count+'   /   NORMLEX · 25/12/2026',
      l('Les statistiques de population active et les transferts sont présentés avant les engagements conventionnels. Les années et unités restent propres à chaque série.','Labour force statistics and remittances are presented before treaty commitments. Reference years and units remain specific to each series.'));
    const labourAnalysis=mobilityAnalysis('travail',lang);
    cards(l('Contexte mondial et africain','Global and African context'),[{title:l('Population active migrante et transferts personnels','Migrant labour force and personal remittances'),paragraphs:[globalContext(lang).labour,globalContext(lang).remittances],refs:[{label:'ILO · 2022',url:WORLD_CONTEXT.labour.source},{label:'World Bank · WDI 2024',url:WORLD_CONTEXT.remittances.source}]}]);
    doc.lead+=' '+labourAnalysis.brief;
    doc.sources.push(...labourAnalysis.refs.map(r=>[r.label,r.url]));
    // The old and revised editions use distinct estimates of the same year.
    doc.lead+=' '+l('La troisième édition estimait 14,5 millions de migrants internationaux actifs en 2019 ; la quatrième a révisé cet effectif à 12,9 millions. Dans la série révisée, il atteint 13,1 millions en 2022. Comparer les estimations de deux éditions différentes confondrait évolution et révision.','The third edition estimated 14.5 million international migrants in the labour force in 2019; the fourth revised the figure to 12.9 million. In the revised series, it reaches 13.1 million in 2022. Comparing estimates from different editions would mix change over time with revision.');
    doc.sources.push(['AU · Labour Migration Statistics in Africa · 3rd edition','https://au.int/sites/default/files/documents/41182-doc-254_261-EN06.pdf']);
    cards(l('Population active et complément','Labour force and complement'),[{title:l('Migrants en âge de travailler · 2022','Working-age migrants · 2022'),body:l('13,1 millions d’actifs sur 20,4 millions, soit 64 % selon le taux d’activité publié ; le complément est de 36 %, environ 7,3 millions d’après les effectifs arrondis.','13.1 million in the labour force out of 20.4 million, or 64% using the published participation rate; the complement is 36%, around 7.3 million from rounded totals.')}]);
    table(l('Migrants internationaux actifs en Afrique · millions','International migrants in the African labour force · millions'),[[l('Année','Year'),100],[l('Femmes','Women'),135],[l('Hommes','Men'),135],['Total',147]],labourSeries.map(r=>[String(r.year),num(r.female),num(r.male),num(r.total)]));cite('jlmp');
    strategicCard('travail',l('fr/mobilites/travail','en/mobilities/labour'));
    cards(l('Transferts reçus','Remittances received'),[{title:l('Montants et part du PIB','Amounts and GDP share'),body:remittanceContext(lang).compact+' '+remittanceRecentContext(lang)+' '+mobilityAnalysis('remittances',lang).brief,refs:[...remittanceReferences,...mobilityAnalysis('remittances',lang).refs]}]);
    cards(l('Droits sociaux et engagements conventionnels','Social rights and treaty commitments'),[{title:'OIT / ILO · NORMLEX',body:l('Les onze instruments fondamentaux comprennent dix conventions et un protocole. Le décompte des ratifications ne mesure pas l’accès effectif aux droits. La portabilité d’une pension suppose notamment de documenter les cotisations et leur prise en compte dans le pays de retour.','The eleven fundamental instruments include ten conventions and one protocol. Ratification counts do not measure access to rights. Assessing pension portability requires evidence on contributions and their recognition in the country of return.'),note:NORMLEX_SOURCE.note[lang],url:NORMLEX_SOURCE.url}]);
    table(l('Instruments de l’OIT ratifiés','Ratified ILO instruments'),[[country,160],[l('Fondamentaux','Fundamental'),106],[l('Gouvernance','Governance'),91],[l('Techniques','Technical'),90],['Total',70]],ordered(all).map(c=>[name(c),c.normlex.fundamental+' / 11',c.normlex.governance+' / 4',c.normlex.technical,c.normlex.total]));cite('ilo');
  } else if(id==='corridors'){
    const coverage=BILATERAL_META.coverage[2024];
    header(l('Territoires et corridors','Places and corridors'),choices+'   /   UN DESA 2024',l('Les trente principaux stocks bilatéraux estimés en 2024, sélectionnés dans la matrice origine–destination. Les stocks ne représentent ni les trajets ni les départs annuels.','The thirty largest estimated bilateral stocks in 2024, selected from the origin–destination matrix. Stocks represent neither journeys nor annual departures.'));
    const analysis=mobilityAnalysis('corridors',lang);
    cards(l('Contexte mondial et africain','Global and African context'),[{title:l('Origine et résidence','Origin and residence'),paragraphs:[globalContext(lang).origin,globalContext(lang).resident],refs:[{label:'UN DESA · 2024',url:WORLD_CONTEXT.migration.source}]}]);
    doc.lead+=' '+analysis.brief;
    doc.sources.push(...analysis.refs.map(r=>[r.label,r.url]));
    table(l('Résidence des migrants internationaux originaires des 54 pays africains','Residence of international migrants originating in the 54 African countries'),[[l('Année','Year'),70],[l('Toutes destinations','All destinations'),150],[l('Autre pays africain','Another African country'),150],[l('Part intra-africaine','Intra-African share'),147]],intra.serie.map(r=>[String(r.annee),num(r.partants),num(r.intra),num(r.part,1)+' %']));
    cards(l('Lecture du panorama continental','Reading the continental overview'),[{title:num(intra.horsDuContinent)+' · '+l('personnes résidant hors des 54 pays africains en 2024','people living outside the 54 African countries in 2024'),body:l('Le dénominateur est l’ensemble des migrants internationaux originaires des 54 pays africains, non la population totale du continent. Les stocks sont des estimations de populations résidentes à une date ; ils ne dénombrent pas les passages frontaliers.','The denominator is all international migrants originating in the 54 African countries, not the continent’s total population. Stocks estimate resident populations at a reference date; they do not count border crossings.'),refs:[{label:'UN DESA · International Migrant Stock 2024 · Table 1',url:SOURCE_MONDE.url}]}]);
    table(l('Répartition mondiale des destinations · 2024','Global distribution of destinations · 2024'),[[l('Résidence','Residence'),250],[l('Effectif','Persons'),150],[l('% du total','% of total'),117]], [...destinationDistribution2024.map(r=>[t(r.label),num(r.count,0),num(r.share,1)+' %']),[l('Total','Total'),num(destinationTotal2024,0),'100 %']]);
    cards(l('Dénominateur et statut de séjour','Denominator and residence status'),[{title:l('Le périmètre mondial et les registres administratifs','Global coverage and administrative registers'),paragraphs:[t(destinationScopeNote),europeanAdministrativeDetail(lang),europeanAdministrativeRecent(lang),t(europeanAdministrativeLimit)],refs:[{label:'Eurostat · migr_resfirst · 2024',url:EURO_ADMIN_2024.eurostatURL},{label:'Eurostat · migr_resfirst · 2025',url:EURO_ADMIN_2025.eurostatURL},{label:'Frontex · EUROSUR · 2024 / 2025',url:EURO_ADMIN_2024.frontexURL}]}]);
    cards(l('Périmètre de la connaissance','Scope of the evidence'),[{title:l('Périmètre et limites des données sur les corridors','Scope and limitations of corridor data'),body:t(corridorCaveat),refs:corridorReferences}]);
    cards(l('Couverture de la matrice','Matrix coverage'),[{title:num(coverage.total)+'   /   '+l('personnes résidentes estimées','estimated resident people'),
      body:l('54 pays africains, '+coverage.observed+' couples renseignés parmi '+BILATERAL_META.pairs+' possibles, dont '+coverage.positive+' positifs et '+coverage.zero+' zéros. Les '+coverage.missing+' couples sans valeur ne sont pas assimilés à zéro. Le code 732 est regroupé au code 504 selon la convention cartographique du Hub. L’origine correspond généralement au pays de naissance, parfois à la citoyenneté.','54 African countries, '+coverage.observed+' reported pairs among '+BILATERAL_META.pairs+' possible, including '+coverage.positive+' positive stocks and '+coverage.zero+' zeros. The '+coverage.missing+' pairs without values are not treated as zero. Code 732 is grouped with 504 under the Hub’s mapping convention. Origin generally refers to birthplace, sometimes citizenship.')}]);
    table(l('Principaux liens orientés en 2024 · personnes','Leading directed links in 2024 · people'),[[l('Origine > résidence','Origin > residence'),198],['2015',77],['2020',77],['2024',80],[l('% stock résidence¹','% destination stock¹'),85]],items.map(c=>[t(c.note),num(c.series?.[2015]),num(c.series?.[2020]),num(c.poids),num(c.destinationShare,2)]));
    doc.blocks.at(-1).title+=' · '+l('¹ Toutes origines, même périmètre','¹ All origins, same perimeter');
    doc.sources.push(['UN DESA · International Migrant Stock · Destination and origin · Table 1',SOURCE_MONDE.url],['IOM DTM · Global Overview of Migration Routes','https://dtm.iom.int/global-overview-of-migration-routes-portal']);
    const regionKeys=['af_med','af_west','af_central','af_east','af_south'];
    const shortRegions=[l('Nord','North'),l('Ouest','West'),l('Centre','Central'),l('Est','East'),l('Sud','South')];
    const regional=regionalCorridors(2024);
    table(l('Stocks estimés entre régions · personnes · 2024','Estimated regional stocks · people · 2024'),[[l('Origine / résidence','Origin / residence'),112],...shortRegions.map(label=>[label,81])],regionKeys.map((origin,i)=>[shortRegions[i],...regionKeys.map(destination=>num(regional.find(r=>r.origin===origin&&r.destination===destination)?.total,0))]));
    table(l('Couverture des couples par région · renseignés / possibles','Regional pair coverage · reported / possible'),[[l('Origine / résidence','Origin / residence'),112],...shortRegions.map(label=>[label,81])],regionKeys.map((origin,i)=>[shortRegions[i],...regionKeys.map(destination=>{const cell=regional.find(r=>r.origin===origin&&r.destination===destination);return cell?cell.reported+'/'+cell.pairs:missing;})]));
    cards(l('Interprétation de la matrice','Interpreting the matrix'),[{title:l('Stocks bilatéraux estimés','Estimated bilateral stocks'),body:l('Les cellules additionnent les valeurs disponibles. La diagonale concerne les liens entre pays différents d’une même région, non les déplacements internes à un pays. Les couples non renseignés restent distincts des zéros.','Cells sum the available values. The diagonal concerns links between different countries in the same region, not internal movements within a country. Missing pairs remain distinct from zeros.')}]);
    for(const group of ghanaSeries)table('Ghana · 2021 · '+t(group),[[l('Émigrés recensés','Census-recorded emigrants'),380],['%',137]],group.rows.map(([fr,english,v])=>[l(fr,english),num(v,1)]));
    cards(l('Limites du croisement','Limits to comparison'),[{title:'Ghana · 2021 PHC',body:l('Les motifs concernent les 15 ans ou plus, les destinations tous les âges. Impossible de déduire le motif par destination. Totaux arrondis.','Reasons cover ages 15+, destinations all ages. Reasons by destination cannot be inferred. Figures are rounded.')}]);
    doc.sources.push(['Ghana Statistical Service · Ghana in Numbers',ghanaURL]);
    table(l('Ouganda · passages enregistrés en 2024, milliers','Uganda · recorded crossings in 2024, thousands'),[[l('Point de passage','Crossing point'),217],[l('Entrées','Arrivals'),150],[l('Sorties','Departures'),150]],ugandaBorders.map(r=>[r.post==='Others'?l('Autres','Others'):r.post,num(r.arrivals),num(r.departures)]));
    cards(l('Unité de compte','Counting unit'),[{title:'PISCES · 2024',body:l('Une personne peut traverser plusieurs fois. Les sommes peuvent différer par arrondi. Les temps d’attente et les coûts des trajets sont aussi nécessaires pour étudier la mobilité commerciale.','A person can cross multiple times. Published totals can differ due to rounding. Studying trade mobility also requires evidence on waiting times and journey costs.')}]);cite('uganda');
  } else if(id==='evidence'){
    const index=items.length>1;
    doc.brief=!index;
    if(index){
      doc.directory=true;
      doc.url=new URL(lang==='fr'?'/fr/verification':'/en/evidence',site).href;
      header(l('Registre des affirmations','Claim register'),size(items.length,'affirmations','claims'),l('Index de la sélection : énoncé, verdict et thème. Chaque titre ouvre le dossier complet en ligne, avec données, interprétation, limites et références. Les verdicts ne mesurent pas la fréquence des affirmations.','Selection index: claim, verdict and theme. Each heading links to the full online dossier with evidence, interpretation, limits and references. Verdicts do not measure claim frequency.'));
      cards(l('Affirmations et verdicts','Claims and verdicts'),items.map(f=>({
        title:f.id+'. '+t(f.narrative),body:t(f.verdict),note:t(f.category),url:new URL(claimPath(lang,f.id),site).href
      })));
    }else{
      if(items.length===1)doc.url=new URL(claimPath(lang,items[0].id),site).href;
      header(l('Vérification d’une affirmation','Evidence check'),items.length===1?l('Dossier','Claim')+' '+items[0].id:size(items.length,'affirmations','claims'),l('Le verdict porte sur l’affirmation examinée dans son périmètre propre. Il ne constitue pas une note distincte de robustesse des sources.','The verdict addresses the specific claim within its scope. It does not separately rate the strength of its sources.'));
      cards(l('Résultat, limites et références','Result, limits and references'),items.map(f=>({
      title:f.id+'. '+t(f.narrative),paragraphs:[
        t(f.verdict)+'   /   '+t(f.reality),
        ...evidenceGlobalContext(f.id,lang),
        l('Limites méthodologiques : ','Methodological limits: ')+t(f.limits),
        l('Indicateurs mobilisés : ','Indicators considered: ')+(t(f.indicators)||[]).join(' · '),
        ...(t(f.why_persists)?.length?[l('Pistes d’interprétation (hypothèses) : ','Possible explanations (hypotheses): ')+t(f.why_persists).join(' ')]:[])
      ],note:[...[t(f.sources)].flat()].filter(Boolean).join('   ·   '),
      refs:[...claimLinkedReferences(f,lang),{label:l('Lien permanent de l’affirmation','Permanent claim link'),url:new URL(claimPath(lang,f.id),site).href}]
      })));
    }
  } else if(id==='library'||id==='glossary'){
    doc.directory=true;

    const lib=id==='library';
    const n=items.reduce((s,x)=>s+(lib?x.items:x.terms).length,0);
    header(lib?l('Bibliothèque','Library'):l('Glossaire','Glossary'),num(n)+' '+(lib?l('références','references'):l('définitions','definitions'))+(input.selection?l(' · sélection affichée',' · displayed selection'):l(' · intégral',' · complete')),
      l('Les titres suivis du signe > ouvrent la source ou la notice de l’éditeur.','Titles followed by > link to the source or publisher’s page.')+(lib?l(' Citer le producteur, le millésime observé et, le cas échéant, l’auteur du calcul.',' Cite the producer, observation year and, where applicable, the author of the calculation.'):l(' Les catégories juridiques et statistiques peuvent se recouper ; les effectifs ne doivent pas être additionnés sans vérifier leur périmètre.',' Legal and statistical categories may overlap; counts must not be added without checking their scope.')));
    for(const group of items){
      if(lib)cards(t(group.section),group.items.map(x=>({title:t(x.title),body:t(x.desc),note:[x.year,t(x.type),linkName(x.url)||(!x.accessNote?l('Lien public non identifié','No public link identified'):''),t(x.accessNote)].filter(Boolean).join('   ·   '),url:x.url})));
      else cards(t(group.category),group.terms.map(x=>({title:en?x.en_term:x.term,paragraphs:[t(x),...(x.stakes?[l('Portée : ','Implications: ')+t(x.stakes)]:[])],note:t(x.source),url:x.source?.url})));
    }
  } else if(id==='matrix'){
    // Country legal entries are an annex, not a brief; keep all cases in a compact register.
    doc.directory=items.reduce((n,g)=>n+g.countries.length,0)>1;
    const n=items.reduce((s,g)=>s+g.countries.length,0);
    header(l('Entrée et séjour','Entry and stay'),size(n,'pays','countries')+'   /   '+l('Sélection documentaire','Documentary selection'),
      l('Chaque situation concerne une catégorie de voyageurs ou une démarche précise. La validité du visa, la durée de séjour autorisée et le délai pour demander la résidence ont des significations distinctes. Les règles applicables doivent être confirmées auprès de l’autorité compétente.','Each situation concerns a specific procedure or category of travellers. Visa validity, authorised duration of stay and residence application deadlines are distinct. Applicable rules should be confirmed with the competent authority.'));
    for(const group of items)cards(t(group.region),group.countries.map(stayCard));
  } else if(id==='recs'){
    header(l('Communautés économiques régionales','Regional economic communities'),'AVOI 2026   /   '+size(items.length,items.length===1?'communauté':'communautés',items.length===1?'community':'communities'),l('Une même destination peut appartenir à plusieurs communautés. Les scores portent sur les conditions d’entrée des ressortissants africains. Les chiffres des CER sont des moyennes simples non pondérées des scores nationaux des membres, et non des mesures de libre circulation réciproque interne.','Destinations can belong to more than one community. Scores describe entry requirements for African nationals. REC figures are simple unweighted averages of members’ national scores, not measures of reciprocal intra-REC free movement.'));
    if(items.length===8)doc.lead+=' '+l('La moyenne des huit communautés est de '+scoreText(recMean,lang)+'. En comptant chaque pays une seule fois, la moyenne des 54 pays africains est de '+scoreText(countryMean,lang)+'.','The mean for the eight communities is '+scoreText(recMean,lang)+'. Counting each country once gives a mean of '+scoreText(countryMean,lang)+' for the 54 African countries.');
    chart(l('Communauté','Community'),items.map(r=>[t(r.name).split(' (')[0],r.avoi]),'AVOI / 1',l('Ouverture des visas','Visa openness'),1);
    cards(l('Cadres de circulation','Movement frameworks'),items.map(r=>({
      title:t(r.name),body:t(r.desc),url:r.sources.find(x=>x.url!==visaSource)?.url,
      note:t(r.instruments)+'   /   '+ordered(all.filter(c=>countryRecAffiliations[c.iso2].includes(r.id))).map(name).join(', ')
    })));cite('visa');
  } else if(id==='au'){
    header(l('Engagements continentaux','Continental commitments'),count+'   /   '+l('Six instruments','Six instruments'),l('La matrice compte les dépôts enregistrés dans les listes datées de l’Union africaine. L’absence de dépôt dans une liste renseigne seulement sur la situation à sa date de publication. L’application nationale suppose d’identifier les services compétents, les preuves exigées et les recours.','The matrix counts deposits in dated African Union lists. An unlisted deposit concerns only the situation documented at the list’s publication date. National implementation requires identifying the responsible authorities, evidence requirements and avenues of appeal.'));
    const keys=Object.keys(treatyNames);
    chart(l('Instrument','Instrument'),keys.map(k=>[treatyNames[k],all.filter(c=>c.au_treaties[k]).length]),l('Dépôts','Deposits'),l('Participation par instrument','Participation by instrument'),54);
    cards(l('Textes et cadres','Instruments and frameworks'),[{title:t(MPFA.title),paragraphs:[t(MPFA.desc),t(MPFA.detail)],url:t(MPFA.source),refs:[{label:"AU · MPFA@20 · 21/12/2026",url:MPFA_2026_SOURCE}]},...items.map(f=>({title:t(f.title),paragraphs:[t(f.desc),t(f.article.ref)+' : '+t({fr:f.article.textFr,en:f.article.textEn})],note:treatyDateNote(f.sourceKey,lang),url:f.source||f.stats?.[0]?.source,refs:treatyTextReferences(f.sourceKey,lang)}))]);
    const auRefs=refs=>refs.map(r=>({label:t(r.label),url:t(r.url)}));
    cards(l('Positions africaines : textes, statut et portée','African positions: texts, status and scope'),auCommonPositions.map(d=>({title:d.year+' · '+t(d.title),paragraphs:[t(d.reference)+' · '+t(d.nature),t(d.reading),t(d.limit)],refs:auRefs(d.refs)})));
    table(l('Dépôts par pays · 1 enregistré, 0 non recensé','Deposits by country · 1 recorded, 0 not listed'),
      [[country,151],...[l('Acte','Act'),'Abuja','1969','Kampala',l('Circul.','Move.'),l('ZLECAf','AfCFTA')].map(k=>[k,61])],
      ordered(all).map(c=>[name(c),...keys.map(k=>c.au_treaties[k]?'1':'0')]));
    for(const k of keys)doc.sources.push([treatyNames[k]+'   ·   '+treatyLists[k].asOf,treatyLists[k].url]);
    cards(l('État récent de la protection juridique','Recent status of legal protection'),[{title:l('Kampala, nationalité et interprétation du droit','Kampala, nationality and interpretation of law'),paragraphs:[protectionLawUpdate(lang),protectionLawClimate(lang)],refs:protectionLegalRefs}]);
    for(const group of auMechanismGroups)cards(t(group.title),group.ids.map(id=>auInstitutionMechanisms.find(m=>m.id===id)).map(m=>({title:t(m.title),paragraphs:[t(m.role),t(m.reading),t(m.limit)],refs:auRefs(m.refs)})));
    cards(l('Dialogues et coopérations ciblées','Targeted dialogues and cooperation'),auExternalDialogues.map(d=>({title:t(d.title),paragraphs:[t(d.reading)],refs:auRefs(d.refs)})));
    cards(t(auProcessExample.title),[{title:l('Lecture du processus','Reading the process'),paragraphs:[t(auProcessExample.intro),t(auProcessExample.limit)]},...auProcessExample.steps.map(s=>({title:s.date+' · '+t(s.title),paragraphs:[t(s.reading)],refs:auRefs([s.ref])}))]);
    cards(l('Annexe · Sessions ordinaires du CTS','Annex · Ordinary STC sessions'),stcSessions.map((s,i)=>({title:t(s.num)+' · '+t(s.date),paragraphs:[t(s.focus),t(s.outcome)],note:t(s.format),url:stcSessionSources[i]})));
    cards(l('Annexe · Session extraordinaire du CTS','Annex · Extraordinary STC session'),stcExtraordinarySessions.map(s=>({title:t(s.num)+' · '+t(s.date),paragraphs:[t(s.focus),t(s.outcome)],note:t(s.format),url:s.source})));
    cards(l('Annexe · Forum panafricain sur la migration','Annex · Pan-African Forum on Migration'),pafomSessions.map(s=>({title:t(s.num)+' · '+t(s.date),paragraphs:[t(s.focus),t(s.outcome)]})));
    cards(l('Programmes et partenariats de mobilité','Mobility programmes and partnerships'),auProgrammeRows.map(r=>({title:t(r.title),paragraphs:[t(r.nature),t(r.reading),t(r.limit)],refs:auRefs(r.refs)})));
    cards(l('Institutions africaines spécialisées','Specialised African institutions'),auAgencyRows.map(r=>({title:t(r.title),paragraphs:[t(r.nature),t(r.reading)],refs:auRefs(r.refs)})));

  } else if(['sdgs','gcm','gcr'].includes(id)){
    doc.brief=true;
    doc.compact=true;
    const [title,rows,lead,url]={
      sdgs:[l('Objectifs de développement durable','Sustainable Development Goals'),input.pacts.sdg_points,input.pacts.sdg_desc,'https://www.un.org/sustainabledevelopment/'],
      gcm:[l('Pacte mondial sur les migrations','Global Compact for Migration'),input.pacts.gcm_objectives_list,input.pacts.gcm_desc,'https://www.iom.int/global-compact-migration'],
      gcr:[l('Pacte mondial sur les réfugiés','Global Compact on Refugees'),input.pacts.gcr_objectifs,input.pacts.gcr_desc,'https://globalcompactrefugees.org/about-digital-platform/global-compact-refugees']
    }[id];
    header(title,l('Gouvernance internationale','International governance'),lead);
    const contextual= id==='gcr'?null:readingFor(id,lang);
    if(id==='gcm')cards(l('Les dix principes directeurs · paragraphe 15','Ten guiding principles · paragraph 15'),[{title:l('Grille de lecture des objectifs','Framework for interpreting the objectives'),paragraphs:gcmGuidingPrinciples[lang].map(([name,gloss])=>name+' : '+gloss+'.'),url:'https://docs.un.org/en/A/RES/73/195'}]);
    cards(id==='sdgs'?l('Cibles retenues','Selected targets'):l('Objectifs','Objectives'),rows.map((o,i)=>({
      title:[o.num,o.title].filter(Boolean).join('   /   '),
      body:o.desc+(i===0?(contextual?' '+contextual.body+(id==='gcm'?' '+contextual.question:''):l(' Le partage des responsabilités suppose de documenter les financements locaux, le coût des services et l’accès au travail.',' Responsibility sharing requires evidence on local funding, service costs and access to employment.')):''),
      ...(i===0&&contextual?{refs:contextual.refs}:{})
    })));
    const counterpoints={
      sdgs:{title:l('Agenda 2063 · Libre circulation','Agenda 2063 · Free movement'),body:l('L’Agenda 2063 suit un horizon continental propre. Le projet phare du passeport africain et de la libre circulation vise à faciliter les mobilités ; le protocole de 2018 et ses conditions d’entrée en vigueur doivent être distingués des objectifs politiques de l’Agenda.','Agenda 2063 follows its own continental horizon. The African passport and free movement flagship aims to facilitate mobility; the 2018 Protocol and its entry-into-force requirements differ from the Agenda’s political objectives.'),refs:[{label:'AU · Agenda 2063 flagship projects',url:'https://au.int/en/agenda2063/flagship-projects'},{label:'UN · SDG 17',url:'https://sdgs.un.org/goals/goal17'}]},
      gcm:{title:l('La position africaine commune','The Common African Position'),body:l('Le projet de position africaine commune (2017) inscrit des priorités africaines dans l’architecture du Pacte. Celui-ci est juridiquement non contraignant ; la souveraineté des États s’exerce dans le respect du droit international. La mise en œuvre relève notamment de revues régionales et de plans d’action.','The 2017 draft Common African Position articulated African priorities within the Compact’s architecture. The Compact is legally non-binding; states exercise sovereignty in accordance with international law. Implementation involves regional reviews and action plans.'),refs:[{label:'AU · Draft Common African Position (2017)',url:'https://au.int/sites/default/files/newsevents/workingdocuments/33023-wd-english_common_african_position_on_gcom.pdf'},{label:'UN · A/RES/73/195',url:'https://docs.un.org/en/A/RES/73/195'}]},
      gcr:{title:l('Les normes africaines de protection','African protection norms'),body:l('La Convention de l’OUA de 1969 élargit la définition du réfugié aux personnes contraintes de chercher refuge hors de leur pays en cas notamment de troubles graves à l’ordre public. La Convention de Kampala de 2009 protège les personnes déplacées internes. Elles lient leurs États parties ; le Pacte mondial organise une coopération volontaire.','The 1969 OAU Convention broadens the refugee definition to people compelled to seek refuge outside their country, including owing to events seriously disturbing public order. The 2009 Kampala Convention protects internally displaced persons. They bind their parties; the Global Compact organises voluntary cooperation.'),refs:[{label:'OAU · Refugee Convention (1969)',url:'https://au.int/en/treaties/oau-convention-governing-specific-aspects-refugee-problems-africa'},{label:'AU · Kampala Convention (2009)',url:treatyLists.kampala.url},{label:'UN · A/RES/73/151',url:'https://docs.un.org/en/A/RES/73/151'},{label:'UNHCR · Global Trends 2025',url:'https://www.unhcr.org/what-we-do/reports-and-publications/global-trends'}]}
    };
    cards(l('Cadres africains','African frameworks'),[counterpoints[id]]);
    doc.sources.push([title+'   /   '+linkName(url),url]);
    } else if(id==='comparison'){
    const {pair,region,spot}=input;
    const result=comparison(pair,region,lang,spot);
    const {x,y,label,rows,valid,rho,hit,range,tests,path,ranks,matched,extents}=result;
    const area=region==='all'?l('Afrique','Africa'):t(regionLabels[region]);
    doc.series=l('Données et calculs','Data and calculations');
    doc.url=new URL(path,site).href;
    header(l('Comparer deux indicateurs','Comparing two indicators'),area+'   /   '+size(rows.length,'pays','countries'),result.question+' '+(en?result.en:result.fr));
    doc.metrics=[
      [valid.length+' / '+rows.length,l('Pays avec les deux valeurs','Countries with both values')],
      [num(rho,3),l('Corrélation de Spearman','Spearman correlation')],
      [range?range.map(v=>num(v,3)).join(' … '):missing,l('Retrait d’un pays à la fois','Omitting one country at a time')]
    ];
    const guide=l('Un point par pays. X augmente vers la droite, Y vers le haut. À +1 les rangs coïncident, à -1 ils sont inversés. Les ex æquo reçoivent le rang moyen ; le rang 1 correspond à la valeur la plus élevée. Le Hub exige huit pays et deux séries non constantes. Dès neuf pays, la plage indique les résultats après retrait de chaque pays à tour de rôle. Une association ne prouve pas de causalité.',
      'Each point is a country. X increases to the right, Y upwards. Ranks match at +1 and reverse at -1. Ties receive mean ranks; rank 1 is the highest value. The Hub requires eight countries and two non-constant series. From nine countries, the range shows results after removing each country in turn. Association does not establish causation.');
    doc.plot={x:label(x),y:label(y),points:valid,hit,extents,note:[result.unavailable?l('Données incomplètes pour '+result.unavailable.name+'. '+(hit?'Le graphique présente '+hit.name+' comme exemple.':''),'Incomplete data for '+result.unavailable.name+'. '+(hit?'The chart uses '+hit.name+' as an example.':'')):null,result.example,result.interpretation,guide].filter(Boolean).join(' ')};
    const producers={support:'survey',easy:'survey',lot:'survey',share:'stock',stock:'stock',women:'stock',visa:'visa',cash:'cash',refuge:'hcr'};
    for(const key of new Set([producers[x],producers[y]].filter(Boolean)))cite(key);
    for(const m of [x,y].map(k=>comparisonSources[k]).filter(Boolean).flat())if(!doc.sources.some(([,url])=>url===m.url))doc.sources.push([m.label,m.url]);
    doc.sources.push([l('Rouvrir cette comparaison dans le Hub','Reopen this comparison in the Hub'),doc.url]);
    table(l('Valeurs par pays','Country values'),matched?[[country,155],['X',92],[l('Rang X','Rank X'),54],['Y',92],[l('Rang Y','Rank Y'),54],[l('Corr. sans pays','Corr. without'),70]]:[[country,169],['X',91],['Y',91],[l('Corrélation sans ce pays','Correlation without this country'),166]],
      [...rows].sort((a,b)=>a.name.localeCompare(b.name,lang)).map(r=>matched?[
        r.name+' ('+r.iso.toUpperCase()+')',num(r.x,3),num(ranks[r.iso]?.x,1),num(r.y,3),num(ranks[r.iso]?.y,1),num(tests.find(t=>t.iso===r.iso)?.value,3)
      ]:[
        r.name+' ('+r.iso.toUpperCase()+')',num(r.x,3),num(r.y,3),num(tests.find(t=>t.iso===r.iso)?.value,3)
      ]));
  } else if(id==='data'){
    header(l('Recensements et indicateurs','Censuses and indicators'),count+'   /   '+l('Cycles 1970 à 2030','1970 to 2030 rounds'),
      l('Les en-têtes indiquent les cycles internationaux. Une date prévue ne confirme pas la réalisation du recensement. Le statut précise la situation du cycle 2020.','Columns indicate international rounds. A planned date does not confirm a census was held. The status refers to the 2020 round.'));
    table(l('Années de référence par cycle','Reference years by round'),[[country,115],...[1970,1980,1990,2000,2010,2020,2030].map(y=>[String(y),42]),[l('Statut','Status'),108]],ordered(all).map(c=>[name(c),...[1970,1980,1990,2000,2010,2020,2030].map(y=>String(census(c)?.['r'+y]||'').match(/(?:19|20)\d{2}/)?.[0]||missing),status(c)]));
    table(l('Questions migratoires · cycle 2010','Migration questions · 2010 round'),[[l('Thème','Topic'),309],[l('Pays','Countries'),108],['%',100]],censusQuestionDepth.map(q=>[t(q.label),q.states+'/'+base2010,num(q.pctRound,1)]));
    cards(l('Périmètre','Scope'),[{title:'2005–2014 · '+strict2010+'/54',body:l('La compilation de Y. Ben Mokhtar (2024) inclut aussi deux opérations de 2015 (Guinée équatoriale et Sierra Leone). La présence des questions est calculée sur les 47 dossiers. Les indicateurs qui suivent sont des propositions de recherche.','The Y. Ben Mokhtar compilation (2024) also includes two 2015 censuses (Equatorial Guinea and Sierra Leone). Questions use all 47 records. The following indicators are research proposals.')}]);
    for(const theme of items)cards(theme['theme_'+lang],theme.items.map(i=>({title:i.id+'   /   '+i[lang],paragraphs:[i['desc_'+lang],l('Méthodologie et collecte : ','Methodology and collection: ')+i['method_'+lang],l('Apport de l’indicateur : ','Contribution of the indicator: ')+i['contrast_'+lang]]})));
    cards(l('Actualité statistique continentale','Continental statistical developments'),[{title:'SHaSA 2 / SHaSA 3',paragraphs:[shasaLatest(lang),censusStandardUpdate(lang)],refs:[...shasaLatestRefs,...censusStandardRefs]}]);
    cite('census');doc.sources.push([l('Indicateurs proposés par African Mobility Hub','Indicators proposed by African Mobility Hub'),site],
      [l('Registre des sources nationales (54 pays africains)','National sources register (54 African countries)'),site+l('fr/donnees/sources','en/data/sources')+'#national-sources'],
      [l('Observations nationales : ZIP (CSV + couverture)','National observations: ZIP (CSV + coverage)'),site+'data/national-sources/observations.zip']);
  } else if(id==='method'||id==='about'){
    const about=id==='about';
    header(about?l('À propos de la plateforme','About the platform'):l('Méthodes et conventions','Methods and conventions'),count+'   /   '+l('Cinq régions','Five regions'),
      about?l('African Mobility Hub est une initiative indépendante de Yassine Ben Mokhtar. Elle rassemble des données publiques pour comparer les mobilités, les conditions de séjour et les politiques migratoires africaines.','African Mobility Hub is an independent initiative by Yassine Ben Mokhtar. It brings public data together to compare mobility, entry requirements and migration policies across Africa.'):l('Le millésime de chaque série indique sa période de référence. La date de publication peut être postérieure.','Each series carries its own reference period. Its publication date may be later.'));
    if(about)cards(l('Utiliser la plateforme','Using the platform'),[
      {title:l('Explorer','Explore'),body:l('L’Atlas permet de comparer des pays sur un même indicateur. Les fiches pays détaillent les années et les sources.','Compare countries on a single indicator in the Atlas. Country profiles provide dates and sources.')},
      {title:l('Vérifier et citer','Verify and cite'),body:l('Pour réutiliser les données, mentionner le producteur, la série et l’année observée. Préciser le calcul de la plateforme lorsque le chiffre est dérivé.','When reusing data, cite the producer, series and observation year. Identify calculations made by the platform for derived figures.')},
      {title:l('Origine du projet','Research background'),body:en?authorThesis.refEn:authorThesis.ref,note:t(authorThesis.accessNote)}
    ]);
    if(!about)cards(l('Corpus national documenté','Documented national corpus'),[{title:num(nationalTotals.observations)+' · '+l('Observations et références','Observations and references'),body:l('54 dossiers : recensements, enquêtes et registres, sans agrégation de mesures incompatibles.','54 dossiers: censuses, surveys and registers, without aggregating incompatible measures.'),url:site+l('fr/donnees/sources','en/data/sources')+'#national-sources'}]);
    if(!about)cards(l('Démarche de recherche','Research approach'),[{title:l('Sources et comparabilité','Sources and comparability'),paragraphs:[
      ...methodNarrative.map(item=>t(item)),
      remittanceContext(lang).vintage,t(estimationCompact)
    ],refs:estimateReferences}]);
    cards(l('Portée du Hub','Scope of the Hub'),[{title:l('Une sélection de connaissances','A selection of knowledge'),body:t(coverageCaveat),refs:[coverageReference]}]);
    // The online method contains the full conventions. Its printable edition
    // regroups them rather than repeating the same instructions ten times.
    const compactConventions=about?methodConventions.slice(0,2):[
      {label:l('Périmètre et définitions','Perimeter and definitions'),detail:l('54 pays africains documentés dans cinq régions, contre 55 membres de l’UA. Projection Equal Earth ; les libellés issus des sources sont réconciliés par alias. Le sens juridique, statistique ou de recherche dépend de la définition du producteur. Une appartenance à plusieurs CER reste visible.','54 African countries in five regions versus 55 AU members. Equal Earth projection; source names are reconciled by aliases. Legal, statistical and research meanings depend on the producer’s definition. Overlapping REC membership remains visible.')},
      {label:l('Mesures et millésimes','Measures and reference years'),detail:l('AVOI sur 100 pour les pays, sur 1 pour les CER. Stocks, flux, parts et taux ne sont pas interchangeables. Une valeur manquante reste manquante. Une corrélation ne démontre pas une causalité.','AVOI out of 100 for countries and out of 1 for RECs. Stocks, flows, shares and rates are not interchangeable. Missing data stay missing. Correlation does not establish causation.')},
      {label:l('Droit, vérification et construction des indicateurs','Law, verification and indicator design'),detail:l('Signature, dépôt, entrée en vigueur et application sont distincts. Le protocole de 2018 exige quinze dépôts. Les affirmations sont formulées par l’auteur sans mesurer leur fréquence ; les douze pistes d’indicateurs sont des propositions de recherche.','Signature, deposit, entry into force and implementation are distinct. The 2018 protocol requires fifteen deposits. Claims are authored without measuring their frequency; the twelve indicator proposals are research proposals.')}
    ];
    cards(l('Conventions de lecture','Reading guide'),compactConventions.map(m=>({title:t(m.label),body:t(m.detail),note:m.value?t(m.value):undefined})));
    if(!about)cards(l('Projection cartographique','Cartographic projection'),[{title:'Equal Earth',body:cartographyContext[lang],refs:cartographyReferences(lang)}]);
    cite('stock','visa','idp','hcr','au');
    doc.sources.push(...cartographyReferences(lang).map(r=>[r.label,r.url]));
    doc.sources.push(...remittanceReferences.slice(0,2).map(r=>[r.label,r.url]));
  } else if(id==='country'){
    const c=all.find(c=>c.iso2===input.iso);
    const v=visa2026[c.iso2];
    header(name(c),l('Fiche pays','Country profile')+'   /   '+c.iso2.toUpperCase()+'   /   '+countryRecAffiliations[c.iso2].map(id=>en?({cae:"EAC",ceeac:"ECCAS",cedeao:"ECOWAS",uma:"AMU"})[id]||id:id).join(' · ').toUpperCase());
    const national=input.nationalData, primary=nationalPrimary(national), compactPrimary=nationalIndex[c.iso2]?.primary;
    const p=primary||compactPrimary,fullNational=input.fullNational===true;
    const linkObservation=source=>observationURL(c,source,lang);
    if(fullNational&&!national)throw new Error('Full national dossier requires the country record');
    doc.fullCountry=fullNational;
    doc.title=name(c)+' · '+(fullNational?l('Données intégrales','Full data'):l('Synthèse','Summary'));
    const observations=national?nationalObservations(national,{numericOnly:false}):[];
    doc.lead=fullNational
      ?l('Registre intégral des observations et références du dossier national, y compris les valeurs non renseignées. Les identifiants, périodes, unités et sources exactes sont conservés. R désigne le rapport cité. L’identifiant ouvre l’observation dans le Hub ; la dernière colonne ouvre la page source. Les définitions, méthodes et limites complètes sont disponibles dans le dossier JSON et le CSV.','Full register of observations and references in the country dossier, including missing values. Observation identifiers, dates, units and exact sources are retained. R identifies the cited report. The identifier opens the Hub observation; the last column opens the exact source page. Complete definitions, methods and limitations are in the country JSON and CSV.')
      :l('Cette synthèse non exhaustive rapproche les mesures nationales et les estimations internationales. Vérifiez la définition et la date avant de les comparer. Le dossier intégral réunit '+observations.length+' observations et références. Dans les tableaux nationaux, l’identifiant ouvre la définition et la dernière colonne renvoie à la source.','This non-exhaustive brief brings together national figures and international estimates. Check dates and definitions before comparing them. The full dossier includes '+observations.length+' observations and references. In the national tables, the identifier links to the definition and the final column to the source.');
    if(!national&&!fullNational)doc.lead=l('Synthèse non exhaustive des références repérées. Le dossier pays contient les observations nationales complètes ; les estimations internationales conservent leur définition propre.','Non-exhaustive summary of located reference measures. The country dossier contains the complete national observations; international estimates retain their own definition.');
    doc.metrics=[[p?nationalValue(p.source,lang):l('Non localisé','Not located'),l('Observation nationale','National observation')],[num(c.stock),l('UN DESA · stock résident 2024','UN DESA · resident stock 2024')],[valid(c.evolution)?num(c.evolution)+l(' %','%'):missing,l('UN DESA · part des habitants','UN DESA · share of residents')]];
    if(p)cards(l('Mesure de référence du pays','Country reference measure'),[{title:readBi(p.source.indicator,lang),body:(p.source.referenceDate||missing)+' · '+p.source.institution+' · '+nationalValue(p.source,lang),note:nationalOriginLabel(p.source,lang)+' · '+readBi(p.source.limitation,lang),url:p.source.url}]);
    if(!p){
      const alternatives=national?nationalSummaryMeasures(national):nationalIndex[c.iso2]?.supplementary||[];
      if(alternatives.length)cards(l('Autres mesures documentées (hors stock de synthèse)','Other documented measures (not a headline stock)'),alternatives.map(({source})=>({title:readBi(source.indicator,lang),body:nationalValue(source,lang)+' · '+(source.referenceDate||missing)+' · '+source.institution,note:nationalOriginLabel(source,lang)+' · '+readBi(source.limitation,lang),url:source.url})));
    }
    const thematicLabels={demography:l('Population','Population'),mobility:l('Mobilité','Mobility'),protection:l('Protection','Protection'),economy:l('Économie','Economy'),administration:l('Administration','Administration')};
    const summaryRows=[];
    const categories=[['census',l('Recensements et données dérivées','Censuses and derived data')],['migration_survey_report',l('Enquêtes et rapports','Surveys and reports')],['administrative',l('Données administratives','Administrative data')]];
    if(fullNational){
      doc.nationalObservationIds=observations.map(r=>r.source.observationId);
      const reportRefs=new Map(),originCode={national:'N',joint:'J',national_republication:'R',international:'I',research:'S',unknown:'?'};
      for(const {source} of observations){const url=source.url.split('#')[0],key=nationalReportKey(source);if(!reportRefs.has(key)){const label='R'+(reportRefs.size+1);reportRefs.set(key,label);doc.sources.push([[label,source.institution,source.title,source.publicationDate].filter(Boolean).join(' · '),url]);}}
      doc.lead+=' '+l('Origine des données : N nationale, J conjointe, R republiée, I internationale, S recherche, ? non qualifiée. * Vérification partielle.','Data origin: N national, J joint, R republished, I international, S research, ? unqualified. * Partially checked.');
      for(const [category,title] of categories){
        const rows=observations.filter(r=>r.category===category).sort((a,b)=>nationalOriginPriority(a.source)-nationalOriginPriority(b.source));
        if(rows.length)nationalTable(title,[[l('Observation / identifiant','Observation / identifier'),245],[l('Date','Date'),71],[l('Valeur','Value'),86],[l('Source exacte','Exact source'),115]],rows.map(({source})=>[source.observationId+' · '+readBi(source.indicator,lang),source.referenceDate||missing,nationalValue(source,lang,20),[reportRefs.get(nationalReportKey(source)),source.pageTable,(originCode[source.sourceOrigin]||'?')+(source.sourceStatus==='partial'?'*':'')].filter(Boolean).join(' · ')]),rows.map(r=>r.source.url),rows.map(r=>linkObservation(r.source)));
        // Every row links to the exact source page; report identifiers refer to the bibliography.
      }
      doc.lead+=' '+readBi(national.comparison?.reason,lang);
    }else if(national){
      const explicit=nationalMetricMeasures(national), seen=new Set(), selected=[];
      const add=(measure,key)=>{if(measure?.source&&!seen.has(measure.source.observationId)){seen.add(measure.source.observationId);selected.push({...measure,key});}};
      add(primary,'primary');
      add(nationalStockMeasure(national,'birth'),'birth');
      add(nationalStockMeasure(national,'citizenship'),'citizenship');
      for(const r of explicit)add(r,r.key);
      const covered=new Set(explicit.flatMap(r=>NATIONAL_METRIC_DEFINITIONS[r.key].themes));
      for(const r of nationalSummaryMeasures(national,5))if(!covered.has(r.theme))add(r,'other');
      doc.nationalObservationIds=selected.map(r=>r.source.observationId);
      for(const {source,key,theme} of selected){
        const topic=NATIONAL_METRIC_DEFINITIONS[key]?.themes[0]||theme||'mobility';
        summaryRows.push({topic,url:source.url,observationURL:linkObservation(source),cells:[[thematicLabels[topic]||l('Mobilité','Mobility'),readBi(source.indicator,lang),source.observationId].join(' · '),source.referenceDate||missing,nationalValue(source,lang,20),[source.institution,source.publicationDate,source.pageTable,nationalMethodLabel(source,lang),nationalOriginLabel(source,lang)].filter(Boolean).join(' · ')]});
      }
      // Links per row carry the page reference; full definitions are at the
      // permanent dossier URL. Avoid republishing a huge bibliography.
    }
    const comparable=[
      ['mobility',sources.stock[1],[l('Femmes migrantes : % / personnes','Migrant women: % / people'),2024,num(c.female)+' % / '+num(c.female_count),'UN DESA']],
      ...(c.stock>0&&c.female_count!=null&&c.female_count<=c.stock?[['mobility',sources.stock[1],[l('Complément masculin : % / personnes','Male complement: % / people'),2024,num(100*(c.stock-c.female_count)/c.stock,1)+' % / '+num(c.stock-c.female_count),'UN DESA · '+l('calcul AMH','AMH calculation')]]]:[]),
      ...protectionRows.filter(([key])=>fullNational||['refugees','asylum'].includes(key)).map(([key,fr,en])=>['protection',latestProtection.source,[l(fr,en),latestProtection.date,num(protectionCountry(c.iso2)?.[key]),'UNHCR · Refugee Data Finder']]),
      ['protection',sources.hcr[1],[l('Réfugiés accueillis : effectif / taux pour 100 000 hab.','Refugees hosted: count / rate per 100,000 residents'),2024,num(c.refugees_hosted)+' / '+num(c.refugees_per100k),l('HCR · pop. UN DESA 2024','UNHCR · UN DESA population 2024')]],
      ['protection',sources.idp[1],[l('Déplacés internes, conflits : effectif / taux pour 100 000 hab.','IDPs, conflict: count / rate per 100,000 residents'),2025,num(c.idp_conflict)+' / '+num(c.idp_conflict_per100k),l('IDMC · pop. Banque mondiale 2025','IDMC · World Bank population 2025')]],
      ['protection',sources.idp[1],[l('Déplacés internes, catastrophes : effectif / taux pour 100 000 hab.','IDPs, disasters: count / rate per 100,000 residents'),2025,num(c.idp_disaster)+' / '+num(c.idp_disaster_per100k),l('IDMC · pop. Banque mondiale 2025','IDMC · World Bank population 2025')]],
      ['economy',sources.cash[1],[l('Transferts reçus (% du PIB)','Remittances (% GDP)'),c.remittances_year||missing,num(c.remittances),'World Bank']],
      ['economy',USD_SOURCE.url,[l('Transferts reçus (millions USD courants)','Remittances (million current USD)'),c.remittances_usd_year||missing,num(c.remittances_usd==null?null:c.remittances_usd/1e6,3),'World Bank']],
      ['administration',sources.ilo[1],[l('Instruments fondamentaux ratifiés','Fundamental instruments ratified'),NORMLEX_SOURCE.year,c.normlex.fundamental+' / 11','ILO · '+NORMLEX_SOURCE.consulted]]
    ];
    if(fullNational){
      table(l('Population et mobilité · références internationales','Population and mobility · international references'),[[l('Indicateur','Indicator'),256],[l('Année','Year'),65],[l('Valeur','Value'),95],['Source',101]],comparable.map(r=>r[2]));
    }else{
      for(const [topic,url,cells] of comparable)summaryRows.push({topic,url,cells:[thematicLabels[topic]+' · '+cells[0],...cells.slice(1)]});
      const rank=Object.keys(thematicLabels);
      summaryRows.sort((a,b)=>rank.indexOf(a.topic)-rank.indexOf(b.topic));
      nationalTable(l('Mesures documentées · par thème','Documented measures · by topic'),[[l('Mesure et identifiant','Measure and identifier'),228],[l('Date','Date'),73],[l('Valeur','Value'),87],[l('Source exacte','Exact source'),129]],summaryRows.map(r=>r.cells),summaryRows.map(r=>r.url),summaryRows.map(r=>r.observationURL));
    }
    if(fullNational){
    chart(l('Année','Year'),c.history.map(h=>[String(h.year),h.value]),l('Personnes','People'),l('Migrants internationaux résidents','Resident international migrants'));
    cards(l('Entrée et séjour','Entry and stay'),[{
      title:l('Formalités pour les 53 autres nationalités','Requirements for the other 53 nationalities'),
      body:v.free+l(' sans visa',' visa free')+'   /   '+v.arrival+l(' à l’arrivée',' on arrival')+'   /   '+v.before+l(' avec formalité préalable',' with prior clearance'),url:visaSource
    },stayCard({...c,...stayNotes[c.iso2]})]);
    cards(l('Dépôts enregistrés','Recorded deposits'),Object.entries(treatyNames).map(([k,label])=>{
      const info=treatyLists[k],v=info.records[c.iso2];
      return {title:label,body:(v==='signed'?l('Signature seule','Signature only'):v?l('Dépôt : ','Deposit: ')+v:l('Aucun acte indiqué','No action listed'))+'   /   '+l('Liste du ','List dated ')+info.asOf,url:info.url};
    }));
    cards(l('Comment lire ces dates','Reading these dates'),[{
      title:l('Sources du dépositaire','Depositary records'),
      body:l('Chaque titre ouvre la liste officielle de l’Union africaine. Lorsqu’une date de dépôt est indiquée, elle correspond au dépôt de l’instrument ; la date de la liste est indiquée séparément, y compris pour les signatures seules ou les actes non recensés. Les actes postérieurs peuvent manquer.','Each heading opens the African Union status list. Where a deposit date is recorded, it identifies the instrument deposit; the list date is stated separately, including for signatures only or actions not listed. Later actions may be missing.'),url:registry
    }]);
    if(voices[c.iso2]){
      const s=voices[c.iso2];
      cards('Afrobarometer · 2024–2025',[{title:l('Adultes interrogés','Surveyed adults'),body:
        l('Soutien à la libre circulation régionale','Support for regional free movement')+' · '+s.support+' %   /   '+
        l('Passage jugé difficile pour travailler ou commercer','Crossing seen as difficult for work or trade')+' · '+s.difficult+' %   /   '+
        l('Ont beaucoup envisagé d’émigrer','Gave emigration a lot of thought')+' · '+s.lot+' %',url:voicesURL}]);
      cite('survey');
    }
    }else{
      table(l('Entrée, séjour et engagements','Entry, stay and commitments'),[[l('Mesure','Measure'),245],[l('Situation','Status'),272]],[
        [l('Formalités pour les 53 autres nationalités','Requirements for the other 53 nationalities'),v.free+l(' sans visa / ',' visa free / ')+v.arrival+l(' à l’arrivée / ',' on arrival / ')+v.before+l(' formalité préalable',' prior clearance')],
        ...Object.entries(treatyNames).map(([k,label])=>{const info=treatyLists[k],value=info.records[c.iso2];return [label,(value==='signed'?l('Signature seule','Signature only'):value?l('Dépôt : ','Deposit: ')+value:l('Aucun acte indiqué','No action listed'))+' · '+l('Liste du ','List dated ')+info.asOf]})
      ]);
      doc.sources.push([l('Situations nationales de séjour et instruments','National residence and treaty instruments'),site+lang+'/atlas/'+name(c).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')],[l('Listes des dépôts de l’Union africaine','African Union depository lists'),registry]);
    }
    cite('stock','hcr','idp','cash','ilo','visa');
    const nationalSlug=name(c).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    doc.sources.push([USD_SOURCE.label,USD_SOURCE.url],[POP_SOURCE.label,POP_SOURCE.url],
      [l('Observations statistiques nationales et définitions','National statistical observations and definitions'),site+lang+'/atlas/'+nationalSlug+'#national-profile-sources'],
      [l('Dossier pays intégral (JSON compressé)','Full country dossier (compressed JSON)'),site+'data/national-sources/'+c.iso2+'.json.gz'],[l('Observations du pays (CSV compressé)','Country observations (compressed CSV)'),site+'data/national-sources/'+c.iso2+'.csv.gz'],[l('JSON brut','Raw JSON'),site+'data/national-sources/'+c.iso2+'.json'],[l('CSV brut','Raw CSV'),site+'data/national-sources/'+c.iso2+'.csv'],[l('Toutes les observations (ZIP)','All observations (ZIP)'),site+'data/national-sources/observations.zip']);
    // Keep the exact original PDF row link; separately list institutionally
    // verified alternative access for the national observations actually exported.
    if(national){
      const chosen=new Set(doc.nationalObservationIds||[]),alternates=new Map();
      for(const {source} of observations)if(chosen.has(source.observationId)){
        const url=nationalDocumentPortal(source);
        if(url&&!alternates.has(url))alternates.set(url,source.institution);
      }
      for(const [url,institution] of alternates)if(!doc.sources.some(([,old])=>old===url))doc.sources.push([l('Autre accès institutionnel','Alternative institutional access')+' · '+institution,url]);
    }
    doc.lead+=' '+l('Protection : personnes / taux pour 100 000 habitants (population à mi-année : UN DESA 2024, WDI 2025).','Protection: people / rate per 100,000 residents (mid-year population: UN DESA 2024, WDI 2025).');
  } else throw new Error('Unknown report');
  if(!doc.blocks.some(b=>b.cards?.length||b.rows?.length))throw new Error('Empty report');
  if(['forced','climate','labour','corridors'].includes(id)) doc.sources=[...new Map(doc.sources.map(r=>[r[1],r])).values()];
  if(id==='country'&&doc.fullCountry)doc.series=l('Données intégrales','Full data');
  else if(doc.directory)doc.series=l('Registre documentaire','Documentary register');
  else if(id==='evidence')doc.series=l('Fiche de vérification','Evidence brief');
  else if(doc.brief)doc.series=l('Fiche de synthèse','Briefing note');
  return doc;
}

// The report cites the view at click time. Preserve only Atlas dimensions or a community,
// never a search string, tracking parameters or an arbitrary external host.
export function reportURL(page,input){
  const target=new URL(site);
  if(input?.id==='climate'&&['domine','nonRenseigne','sansConflit'].includes(input.filter))target.searchParams.set('displacement',input.filter);
  target.pathname=page.pathname.replace(/^\/ar(?=\/|$)/,'/fr');
  if(/^\/(fr|en)\/atlas(?:\/|$)/.test(target.pathname)){
    const layer=page.searchParams.get('couche');
    const region=page.searchParams.get('region');
    if(validAtlasLayer(layer))target.searchParams.set('couche',layer);
    if(layer!=='corridors' && Object.hasOwn(countryData,region))target.searchParams.set('region',region);
  }
  if(/^\/(fr|en)\/(gouvernance\/cer|governance\/recs)\/?$/.test(target.pathname)){
    const id=page.searchParams.get('cer');
    if(Object.hasOwn(recNames,id))target.searchParams.set('cer',id);
  }
  // Filtered documentary PDF exports cite the actual reader selection rather
  // than the unfiltered landing page. Only recognised public view fields.
  if(input?.selection&&['library','glossary'].includes(input.id)&&isDocumentPath(input.id,target.pathname)){
    return documentViewURL(input.id,readDocumentView(input.id,page.search,'',libraryData.length),target).href;
  }
  return target.href;
}

export async function downloadReport(input,language,page=new URL(window.location.href)){
  if(input.id==='country'&&input.iso&&!input.nationalData){input={...input,nationalData:await loadNationalRecord(input.iso)};}
  const doc=buildReport(input,language);
  doc.url=doc.url||reportURL(page,input);
  const url=URL.createObjectURL(renderReport(doc));
  const a=document.createElement('a');
  a.href=url;
  a.download=['African-Mobility-Hub',input.id,input.id==='climate'&&input.filter!=='tous'?input.filter:null,input.onePage?(doc.en?'brief':'fiche'):null,input.layer,input.iso,input.id==='home'&&input.fullNote?(doc.en?'full-note':'note-integrale'):null,input.id==='country'?(input.fullNational?(doc.en?'full-data':'donnees-integrales'):(doc.en?'summary':'synthese')):null,input.id==='evidence'&&input.items?.length===1?input.items[0].id:null,input.id==='comparison'?pairs[input.pair].slice(0,2).join('-')+'-'+input.region:null,input.selection?'selection':null,doc.en?'en':'fr'].filter(Boolean).join('-')+'.pdf';
  markGeneratedDownload(a);
  document.body.appendChild(a);
  try { a.click();recordDownload({format:"pdf",scope:input.fullNote||input.fullNational?"full":input.selection?"selection":input.id==="country"?"country":"section",path:page.pathname}); } finally { a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000); }
}
