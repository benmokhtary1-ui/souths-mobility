import {MPFA,PAFOM} from './data/governanceTopics.js';
import {sectionIntro} from './editorial.js';
import DataTableViewport from './DataTableViewport.jsx';
import {tr,faireL} from "./i18n/tr";
import React,{useState,useMemo,useEffect,useCallback} from "react";
import {regionalCommunities,recNames,recFullNames,recMean,countryMean,scoreText} from "./data/communities.js";
import {treatyLists} from "./data/treatyLists.js";
import {countryData} from "./data/countries";
import {africaCountryPaths,AFRICA_VIEWBOX,AFRICA_PETITS_ETATS} from "./africaMapPaths.js";
import "./historic-rec-map.css";
import {makeStayMatrix} from "./data/stayNotes.js";
import {countryRecAffiliations} from "./data/recMembers.js";
import {visa2026,visaSource} from "./data/visa2026.js";
import {Database,ArrowRight,Activity,TableProperties,Landmark,ExternalLink,FileText,Briefcase,Star,Network,Scale,Leaf,Handshake,ShieldCheck} from "lucide-react";
import {GovernanceStory} from "./SectionStory.jsx";
import {readingFor} from "./data/interpretations.js";
import Sources from "./Sources.jsx";
import {iiagRank,IIAG_SOURCE} from "./iiagData";
import {median as sampleMedian,spearman} from "./data/africanEvidence.js";
import MenuSheet from "./MenuSheet.jsx";
import {AfricanCounterpoint,AtlasJump,BarreSection,Chapitre,CountryFlag,CsvButton,EditorialDepth,PageHeader,Prose,QuickContents,Reperes,RouteChoice,downloadCSV,governanceViews,segmentDuVolet,slugPays,t,toCSV,treatyLabel,treatyStatus,useReadingChoice,viewPath,visaOpenTiers,visaOpenToAllAfrica} from "./App.jsx";

const sdgIcons = { 4: "/logos/sdg04.svg", 8: "/logos/sdg08.svg", 10: "/logos/sdg10.svg", 16: "/logos/sdg16.svg", 17: "/logos/sdg17.svg" };

const recLogos = {
  cedeao: "/logos/rec-cedeao.png",
  cae: "/logos/rec-cae.svg",
  sadc: "/logos/rec-sadc.svg",
  igad: "/logos/rec-igad.svg",
  uma: "/logos/rec-uma.svg",
  censad: "/logos/rec-censad.jpg",
  comesa: "/logos/rec-comesa.png",
  ceeac: "/logos/rec-ceeac.png",
};

const stcSessions = [
  { num: { fr: "1re session", en: "1st session" }, date: { fr: "16-20 nov. 2015, Addis-Abeba", en: "16-20 Nov. 2015, Addis Ababa" }, format: { fr: "Experts et Ministres", en: "Experts and Ministers" }, focus: { fr: "Installation du CTS, humanitaire, Convention de Kampala", en: "Establishing the STC, humanitarian affairs, Kampala Convention" }, outcome: { fr: "Mise en ordre procédurale : adoption du Règlement intérieur ; consolidation de la position africaine pour le Sommet humanitaire mondial et opérationnalisation du suivi de la Convention de Kampala.", en: "Procedural set-up: adoption of Rules of Procedure; consolidation of the African position for the World Humanitarian Summit and operationalization of Kampala Convention follow-up." } },
  { num: { fr: "2e session", en: "2nd session" }, date: { fr: "16-21 oct. 2017, Kigali", en: "16-21 Oct. 2017, Kigali" }, format: { fr: "Experts et Ministres", en: "Experts and Ministers" }, focus: { fr: "Libre circulation, MPFA, passeport africain", en: "Free movement, MPFA, African passport" }, outcome: { fr: "Tournant normatif : validation technique du Protocole sur la libre circulation des personnes, adoption du Cadre de politique migratoire révisé (MPFA 2018-2030) et de son plan d’action décennal.", en: "Normative turning point: technical validation of the Free Movement of Persons Protocol, adoption of the revised Migration Policy Framework (MPFA 2018-2030) and its ten-year action plan." } },
  { num: { fr: "3e session", en: "3rd session" }, date: { fr: "5-8 nov. 2019, Addis-Abeba", en: "5-8 Nov. 2019, Addis Ababa" }, format: { fr: "Experts et Ministres", en: "Experts and Ministers" }, focus: { fr: "Réfugiés (thème de l’année), architecture institutionnelle", en: "Refugees (theme of the year), institutional architecture" }, outcome: { fr: "Densification par outillage : adoption des projets de statuts de quatre agences clés (OAM, AIR, COC, Agence humanitaire africaine) ; validation de la position sur l’apatridie.", en: "Densification through institution-building: adoption of draft statutes for four key agencies (AMO, AIR, COC, African Humanitarian Agency); validation of the position on statelessness." } },
  { num: { fr: "4e session", en: "4th session" }, date: { fr: "23-24 mai 2022, Malabo", en: "23-24 May 2022, Malabo" }, format: { fr: "Ministérielle (Sommet extraordinaire)", en: "Ministerial (Extraordinary Summit)" }, focus: { fr: "Urgence humanitaire, climat, nutrition", en: "Humanitarian emergency, climate, nutrition" }, outcome: { fr: "Traduction politique : préparation de la Déclaration de Malabo, conversion de l’agenda politique d’urgence en mandats techniques et mécanismes de suivi post-sommet.", en: "Political translation: preparation of the Malabo Declaration, converting the emergency political agenda into technical mandates and post-summit follow-up mechanisms." } },
  { num: { fr: "5e session", en: "5th session" }, date: { fr: "10-14 nov. 2025, Addis-Abeba", en: "10-14 Nov. 2025, Addis Ababa" }, format: { fr: "Experts et Ministres", en: "Experts and Ministers" }, focus: { fr: "Retour/réadmission/réintégration, GCM, traite et trafic", en: "Return/readmission/reintegration, GCM, trafficking and smuggling" }, outcome: { fr: "Validation par le CTS de lignes directrices sur le retour, la réadmission et la réintégration durable, puis aval du Conseil exécutif en février 2026 (EX.CL/Dec.1324(XLVIII), §10). Les ateliers d’août et novembre 2026 préparent la mise en œuvre ; ils n’établissent pas à eux seuls une réforme nationale. Examen des rapports de l’OAM, du COC et de l’ACSRM.", en: "STC validation of continental guidelines on return, readmission and sustainable reintegration, followed by Executive Council endorsement in February 2026 (EX.CL/Dec.1324(XLVIII), §10). Workshops in August and November 2026 prepare implementation; they do not in themselves establish national reform. Review of AMO, COC and ACSRM reports." } },
];

const pafomSessions = [
  { num: "PAFoM 1", date: { fr: "Accra, 16-18 sept. 2015", en: "Accra, 16-18 Sept. 2015" }, focus: { fr: "Mobilité intrarégionale, libre circulation, migration de travail", en: "Intra-regional mobility, free movement, labour migration" }, outcome: { fr: "Point de départ du forum comme scène continentale de coordination ; nourrit la préparation africaine du Sommet de La Valette.", en: "Starting point for the forum as a continental coordination venue; fed into African preparation for the Valletta Summit." } },
  { num: "PAFoM 2", date: { fr: "Lusaka, 4-6 mai 2016", en: "Lusaka, 4-6 May 2016" }, focus: { fr: "Facilitation des mobilités, commerce, gestion intégrée des frontières", en: "Mobility facilitation, trade, integrated border management" }, outcome: { fr: "Prolonge la dynamique d’Accra en liant explicitement mobilité, commerce et intégration régionale.", en: "Extends the Accra momentum by explicitly linking mobility, trade, and regional integration." } },
  { num: "PAFoM 3", date: { fr: "Kampala, 15-17 mai 2017", en: "Kampala, 15-17 May 2017" }, focus: { fr: "Préparation de la position africaine sur le GCM", en: "Preparing the African position on the GCM" }, outcome: { fr: "Cadre initial de discussion et de consultation africaine sur le Pacte mondial pour les migrations.", en: "Initial framework for African discussion and consultation on the Global Compact for Migration." } },
  { num: "PAFoM 4", date: { fr: "Djibouti, 19-21 nov. 2018", en: "Djibouti, 19-21 Nov. 2018" }, focus: { fr: "Libre circulation et bénéfices du régime continental", en: "Free movement and benefits of the continental regime" }, outcome: { fr: "Recentre les échanges sur les bénéfices de la libre circulation après l’adoption du protocole continental de 2018.", en: "Refocuses discussion on the benefits of free movement following the adoption of the 2018 continental protocol." } },
  { num: "PAFoM 5", date: { fr: "Le Caire, sept. 2019", en: "Cairo, Sept. 2019" }, focus: { fr: "Données migratoires et recherche pour des politiques fondées sur la preuve", en: "Migration data and research for evidence-based policy" }, outcome: { fr: "Déplace l’agenda vers la production de données comme condition d’une gouvernance migratoire outillée.", en: "Shifts the agenda toward data production as a precondition for well-equipped migration governance." } },
  { num: "PAFoM 6", date: { fr: "Dakar, 11-12 sept. 2021", en: "Dakar, 11-12 Sept. 2021" }, focus: { fr: "Gouvernance de la migration de travail en contexte pandémique", en: "Labour migration governance in the pandemic context" }, outcome: { fr: "Recentre le forum sur la migration de travail, la reprise socio-économique et l’intégration continentale.", en: "Refocuses the forum on labour migration, socio-economic recovery, and continental integration." } },
  { num: "PAFoM 7", date: { fr: "Kigali, 18-21 oct. 2022", en: "Kigali, 18-21 Oct. 2022" }, focus: { fr: "Changement climatique, mobilité humaine et déplacements", en: "Climate change, human mobility, and displacement" }, outcome: { fr: "Ouvre plus nettement le forum aux liens entre climat, mobilité et résilience des communautés.", en: "Opens the forum more clearly to the links between climate, mobility, and community resilience." } },
  { num: "PAFoM 8", date: { fr: "Gaborone, 31 oct. - 2 nov. 2023", en: "Gaborone, 31 Oct. - 2 Nov. 2023" }, focus: { fr: "Libre circulation, migration de travail et nexus commerce-ZLECAf", en: "Free movement, labour migration, and the AfCFTA-trade nexus" }, outcome: { fr: "Relie directement la libre circulation et la migration de travail à la mise en œuvre de la ZLECAf.", en: "Directly links free movement and labour migration to AfCFTA implementation." } },
  { num: "PAFoM 9", date: { fr: "Le Cap, 16-18 déc. 2025", en: "Cape Town, 16-18 Dec. 2025" }, focus: { fr: "Digitalisation et intégration des systèmes de gestion des frontières", en: "Digitalization and integration of border management systems" }, outcome: { fr: "Confirme la pérennité du forum avec un accent nouveau sur les frontières numériques et l’interopérabilité.", en: "Confirms the forum’s continuity with a new emphasis on digital borders and interoperability." } },
];

const AuAgencyCard = ({ acronym, fullName, seat, founded, children, source, lang }) => (
  <article className="agency-row">
    <div><h4>{acronym}</h4><span>{fullName}</span></div>
    <div><strong>{seat}</strong><span>{founded}</span></div>
    <div><p>{children}</p><Sources items={source?[source]:[]} lang={lang}/></div>
  </article>

);

const ANCHOR_INSTRUMENTS = [
  { key: 'constitutive',  short: { fr: 'Acte constitutif', en: 'Constitutive Act' },
    full: { fr: "Acte constitutif de l’Union africaine (2000)", en: 'Constitutive Act of the African Union (2000)' } },
  { key: 'abuja',         short: { fr: 'Abuja', en: 'Abuja' },
    full: { fr: "Traité d’Abuja instituant la Communauté économique africaine (1991)", en: 'Abuja Treaty establishing the African Economic Community (1991)' } },
  { key: 'refugees_1969', short: { fr: 'Réfugiés 1969', en: 'Refugees 1969' },
    full: { fr: "Convention de l’OUA sur les réfugiés (1969)", en: 'OAU Refugee Convention (1969)' } },
  { key: 'zlecaf',        short: { fr: 'ZLECAf', en: 'AfCFTA' },
    full: { fr: 'Zone de libre-échange continentale africaine (2018)', en: 'African Continental Free Trade Area (2018)' } },
  { key: 'kampala',       short: { fr: 'Kampala', en: 'Kampala' },
    full: { fr: 'Convention de Kampala sur les personnes déplacées internes (2009)', en: 'Kampala Convention on internally displaced persons (2009)' } },
  { key: 'free_movement', short: { fr: 'Libre circulation', en: 'Free movement' },
    full: { fr: 'Protocole sur la libre circulation des personnes (2018)', en: 'Protocol on Free Movement of Persons (2018)' } },
];

const GovernanceCross = ({ lang }) => {
  const L = faireL(lang);
  const nm = (c) => (typeof c.name === 'string' ? c.name : (tr(c.name, lang) || c.name?.fr || ''));
  const [showTable, setShowTable] = useState(false);
  const [selectedIso,setSelectedIso]=useState(null);

  const d = useMemo(() => {
    const pts = Object.values(countryData).flat().map(c => {
      const rank = iiagRank[(c.iso2 || '').toLowerCase()]?.iiag;
      if (!rank || c.avoi == null || !c.au_treaties) return null;
      const anchor = ANCHOR_INSTRUMENTS.reduce((n, i) => n + (c.au_treaties[i.key] ? 1 : 0), 0);
      return { n: nm(c), iso2: c.iso2, rank, gov: 55 - rank, avoi: Number(c.avoi), anchor };
    }).filter(Boolean);

    const rho = spearman;
    const gov = pts.map(p => p.gov), avoi = pts.map(p => p.avoi), anc = pts.map(p => p.anchor);
    const med = sampleMedian;

    return {
      pts,
      rhoGovAvoi: rho(gov, avoi),
      rhoGovAnchor: rho(gov, anc),
      rhoAvoiAnchor: rho(avoi, anc),
      medGov: med(gov), medAvoi: med(avoi),
      full: pts.filter(p => p.avoi >= 90 && p.anchor >= 6),
    };
  }, [lang]);

  const fmt = (v) => {
    if (!Number.isFinite(v)) return '—';
    const t = (v >= 0 ? '+' : '\u2212') + Math.abs(v).toFixed(2);
    return tr({ fr: t.replace('.', ','), en: t }, lang);
  };
  const rankPosition=g=>(g-1)/53*100+'%';
  const tone = (a) => (a >= 6 ? 'var(--ok)' : a >= 5 ? 'var(--warn-ink)' : a >= 4 ? 'var(--accent)' : 'var(--bad)');
  const selected=d.pts.find(p=>p.iso2===selectedIso);
  const chooseOnPlot=e=>{
    const iso=e.target.dataset?.iso;
    if(iso&&d.pts.some(p=>p.iso2===iso)){setSelectedIso(iso);return;}
    const box=e.currentTarget.getBoundingClientRect();
    let nearest=null,distance=24;
    for(const p of d.pts){
      const x=box.left+(p.gov-1)/53*box.width,y=box.bottom-p.avoi/100*box.height;
      const gap=Math.hypot(e.clientX-x,e.clientY-y);
      if(gap<distance){nearest=p;distance=gap;}
    }
    if(nearest)setSelectedIso(nearest.iso2);
  };


  return (
    <Chapitre lang={lang}>
      <section className="bg-white" style={{ borderStyle: 'solid', borderColor: 'var(--rule)', borderWidth: 1, borderTopWidth: 2, borderTopColor: 'var(--accent-2)' }}>
        <div className="px-6 md:px-8 pt-6 pb-5 border-b border-slate-200">
          <span className="surtitre surtitre--accent">
            {L('Pays comparables','Comparable countries')} · {d.pts.length} / 54
          </span>
          <h4 className="font-serif font-bold text-xl md:text-2xl text-slate-900 leading-snug">
            {L('Comparaison des indices de gouvernance, des dépôts de traités et de l’ouverture des visas', 'Comparison of governance, treaty deposits and visa openness')}
          </h4>
        </div>
  
        <div className="px-6 md:px-8 py-5 space-y-5 text-sm text-slate-700 leading-relaxed">
          <Prose className="text-start" lang={lang}>{L(
            "Le rang IIAG de 2025 (édition 2026) est inversé pour orienter les trois échelles dans le même sens ; il reste ordinal et ne mesure pas un écart de gouvernance. On le rapproche des règles de visa de 2026 et des dépôts consignés pour six instruments aux dates de leurs listes respectives. Ces observations ne décrivent pas une évolution commune.",
            "The 2025 IIAG rank (2026 edition) is reversed to align the three scales; it remains ordinal and does not measure governance gaps. It is compared with 2026 visa rules and deposits for six instruments at the dates of their respective lists. These observations do not trace a shared trend."

            )}</Prose>
  
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 gov-coefficients">
            {[
              { v: fmt(d.rhoGovAvoi), l: L('Gouvernance × ouverture visa', 'Governance × visa openness'),
                s: 'ρ · Spearman · n = '+d.pts.length, tone: 'figure-ok' },
              { v: fmt(d.rhoGovAnchor), l: L('Gouvernance × ancrage', 'Governance × anchoring'),
                s: 'ρ · Spearman · n = '+d.pts.length, tone: 'figure-ok' },
              { v: fmt(d.rhoAvoiAnchor), l: L('Ouverture visa × ancrage', 'Visa openness × anchoring'),
                s: 'ρ · Spearman · n = '+d.pts.length, tone: 'figure-ok' },
            ].map((k, i) => (
              <div key={i} className="gov-coefficient">
                <div className={`text-2xl font-serif font-bold tabular-nums leading-none ${k.tone}`}>{k.v}</div>
                <span className="surtitre mt-2" style={{ color: 'var(--label)' }}>{k.l}</span>
                <span className="block text-[11px] mt-1" style={{ color: 'var(--label)' }}>{k.s}</span>
              </div>
            ))}
          </div>
          <Prose className="text-[11px]" style={{ color: 'var(--label)' }} lang={lang}>{L(
                  "Les ex æquo reçoivent le rang moyen. Un coefficient proche de zéro indique peu de concordance monotone. Il peut masquer des effets de seuil ou des relations différentes selon les régions.",
                  'Ties use average ranks. A coefficient close to zero indicates little monotonic agreement. It may conceal thresholds or different regional patterns.'
            )}</Prose>
  
          {/* Nuage de points : gouvernance en abscisse, ouverture en ordonnee,
              ancrage porte par la teinte. */}
          <div className="gov-chart-reading">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5 gov-chart-legend">
              <span className="surtitre">
                {L('Chaque point est un État', 'Each dot is a state')}
              </span>
              <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] gov-plot-key" style={{ color: 'var(--label)' }}>
                <strong>{L('Dépôts enregistrés (6 instruments)','Recorded deposits (6 instruments)')}</strong><span className="inline-flex items-center gap-1.5"><span className="dot gov-key-marker" data-deposits="6" style={{ backgroundColor: 'var(--ok)' }} />6/6</span>
                <span className="inline-flex items-center gap-1.5"><span className="dot gov-key-marker" data-deposits="5" style={{ backgroundColor: 'var(--warn-ink)' }} />5/6</span>
                <span className="inline-flex items-center gap-1.5"><span className="dot gov-key-marker" data-deposits="4" style={{ backgroundColor: 'var(--accent)' }} />4/6</span>
                <span className="inline-flex items-center gap-1.5"><span className="dot gov-key-marker" data-deposits="3" style={{ backgroundColor: 'var(--bad)' }} />&lt; 4/6</span>
              </span>
            </div>
            <p className="gov-plot-note" data-chart-reading="governance"><i aria-hidden="true"/>{L("Plus un point est à droite, plus le rang IIAG est proche de 1. Plus il est haut, plus le score AVOI est élevé. La couleur indique le nombre de dépôts enregistrés, tandis que les pointillés indiquent les médianes des pays comparés. Un rang reste ordinal, et non un score.","The further right a dot lies, the closer its IIAG rank is to 1. The higher it lies, the higher its AVOI score. Colour shows recorded deposits, while dashed lines mark the medians of the countries compared. A rank is ordinal, not a score.")}</p><figure className="gov-plot">
              <figcaption>{L('AVOI 2026 · score sur 100','AVOI 2026 · score out of 100')}</figcaption>
              <div className="gov-scatter" aria-hidden="true" onClick={chooseOnPlot}>
                {[0,25,50,75,100].map(v=><span className="gov-y-tick" key={v} style={{bottom:v+'%'}}>{v}</span>)}
                {[54,40,27,14,1].map(rank=><span className="gov-x-tick" key={rank} style={{left:rankPosition(55-rank)}}>{rank}</span>)}
                <i className="gov-median-x" style={{left:rankPosition(d.medGov)}}/><i className="gov-median-y" style={{bottom:d.medAvoi+'%'}}/>
                {d.pts.map(p=><i className="gov-point" data-active={p.iso2===selectedIso} data-iso={p.iso2} data-deposits={Math.min(6,Math.max(3,p.anchor))} key={p.iso2||p.n} style={{left:rankPosition(p.gov),bottom:p.avoi+'%',backgroundColor:tone(p.anchor)}} title={`${p.n} · IIAG ${p.rank}/54 · AVOI ${p.avoi} · ${L('Dépôts','Deposits')} ${p.anchor}/6`}/>)}
              </div>
              <p className="gov-x-label">{L('Rang IIAG 2025 (éd. 2026) · 54 → 1','IIAG rank 2025 (2026 ed.) · 54 → 1')}</p>
            </figure>
            <div className="gov-country-reader print:hidden">
              <div className="gov-country-controls">
                <MenuSheet lang={lang} kind="browse-governance-country" current={selectedIso}
                  title={L('Choisir un pays','Choose a country')}
                  label={selected?L('Pays : ','Country: ')+selected.n:L('Choisir un pays','Choose a country')}
                  items={d.pts.map(p=>({key:p.iso2,label:p.n,hint:p.iso2})).sort((a,b)=>a.label.localeCompare(b.label,lang))}
                  onChoose={setSelectedIso}/>
                {selected&&<button type="button" className="gov-clear" onClick={()=>setSelectedIso(null)}>{L('Effacer','Clear')}</button>}
              </div>
              {!selected?<p className="note-source">{L('Sélectionnez un point ou un pays dans la liste pour lire les trois mesures.','Select a dot or a country from the list to read the three measures.')}</p>:
                <div className="gov-selected" aria-live="polite">
                  <a className="gov-country-link" href={viewPath({lang,tab:'atlas',detail:slugPays(selected.n)})}>{selected.n} · {L('Fiche pays','Country profile')} →</a>
                  <dl>
                    <div><dt>{L('Rang IIAG 2025','IIAG rank 2025')}</dt><dd>{selected.rank}<small> / 54</small></dd></div>
                    <div><dt>AVOI 2026</dt><dd>{new Intl.NumberFormat(lang,{maximumFractionDigits:4}).format(selected.avoi)}<small> / 100</small></dd></div>
                    <div><dt>{L('Dépôts enregistrés','Recorded deposits')}</dt><dd>{selected.anchor}<small> / 6</small></dd></div>
                  </dl>
                </div>}
            </div>
            <button aria-expanded={showTable} onClick={() => setShowTable(v => !v)}
                    className="mt-2 text-[11px] font-bold uppercase tracking-widest px-2.5 py-1.5 border"
                    style={{ color: 'var(--ink-soft)', borderColor: 'var(--rule)' }}>
              {showTable ? L('Masquer le tableau', 'Hide the table') : L('Voir les données en tableau', 'View the data as a table')}
            </button>
            {showTable && (
              <DataTableViewport lang={lang} className="overflow-x-auto border border-slate-200 mt-2" label={faireL(lang)('Gouvernance, visas et dépôts par pays','Governance, visas and deposits by country')} sticky long>
        <table className="w-full text-[12px]">
                  <caption className="table-titre">
                    {L("Les 54 pays selon le rang IIAG 2025 (édition 2026), l’AVOI 2026 et le nombre de dépôts enregistrés.",
                       "The 54 countries by 2025 IIAG rank (2026 edition), 2026 AVOI and recorded treaty deposits.")}
                  </caption>
                  <thead>
                    <tr style={{ backgroundColor: 'var(--paper-sunk)' }}>
                      <th scope="col" className="text-start font-semibold px-3 py-2 text-slate-700">{L('Pays', 'Country')}</th>
                      <th scope="col" className="px-2 py-2 font-semibold text-slate-700 text-end">{L('Gouvernance', 'Governance')}</th>
                      <th scope="col" className="px-2 py-2 font-semibold text-slate-700 text-end">AVOI</th>
                      <th scope="col" className="px-3 py-2 font-semibold text-slate-700 text-end">{L('Ancrage', 'Anchoring')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[...d.pts].sort((a, b) => a.rank - b.rank).map(p => (
                      <tr key={p.iso2 || p.n} className="figure-row">
                        <td className="px-3 py-1.5 text-slate-800 whitespace-nowrap">{p.n}</td>
                        <td className="px-2 py-1.5 text-end tabular-nums text-slate-600">{p.rank}/54</td>
                        <td className="px-2 py-1.5 text-end tabular-nums text-slate-600">{p.avoi}</td>
                        <td className="px-3 py-1.5 text-end tabular-nums font-bold" style={{ color: tone(p.anchor) }}>{p.anchor}/6</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </DataTableViewport>
            )}
          </div>
  
          <div className="aparte">
            <p className="surtitre">
              {L('Ce que les trois coefficients disent ensemble', 'What the three coefficients say together')}
            </p>
            <Prose className="text-[13px] text-slate-600 leading-relaxed text-start" lang={lang}>{L(
          "Les coefficients décrivent les associations observées entre trois mesures de nature différente. Les exigences de visa, les ratifications et les indicateurs de gouvernance portent sur des domaines et parfois des années distincts. Une corrélation ne permet pas d’établir le sens d’une relation causale.",
          "The coefficients describe associations between three different measures. Visa requirements, ratifications and governance indicators cover different domains and sometimes different years. A correlation cannot establish the direction of causation."
              )}</Prose>
            <Prose className="text-[11px] mt-3 leading-relaxed" style={{ color: 'var(--label)' }} lang={lang}>{L(
              "Le décompte donne le même poids à chaque dépôt. Un texte de portée générale et une convention sur la protection n’ont pourtant pas le même objet. Pour étudier l’application, il faudrait vérifier la transposition nationale, les procédures et les pratiques frontalières.",
              'Each deposit receives equal weight despite differences in scope. Assessing implementation requires domestic law, administrative procedures and border practices.'
              )}</Prose>
          </div>
        </div>
  
        <div className="px-6 md:px-8 pb-5">
          <Sources lang={lang} items={[
            { label: tr(IIAG_SOURCE.label, lang), url: IIAG_SOURCE.url },
            { label: L('BAD & CUA — Indice d’ouverture des visas (AVOI)', 'AfDB & AUC — Africa Visa Openness Index (AVOI)'),
              url: 'https://www.visaopenness.org/' },{label:'AfDB–AUC · Africa Visa Openness Report 2026',url:visaSource},
          ]} />
        </div>
      </section>
    </Chapitre>
  );
};

const AnchoringMatrix = ({ lang }) => {
  const L = faireL(lang);
  const [sortBy, setSortBy] = useState('score');
  const [countryQuery,setCountryQuery]=useState('');

  const rows = useMemo(() => {
    const all = Object.values(countryData).flat().filter(c => c.au_treaties);
    return all.map(c => ({
      // c.name est bilingue : on retient le libelle de la langue courante.
      name: typeof c.name === 'string' ? c.name : (tr(c.name, lang) || c.name?.fr || ''),
      iso2: c.iso2,
      t: c.au_treaties,
      score: ANCHOR_INSTRUMENTS.reduce((n, i) => n + (c.au_treaties[i.key] ? 1 : 0), 0),
    }));
  }, [lang]);

  const totals = useMemo(
    () => ANCHOR_INSTRUMENTS.map(i => ({ ...i, n: rows.filter(r => r.t[i.key]).length })),
    [rows]
  );

  // La prose cite deux de ces comptes. Elle les lit ici plutot que de les
  // repeter en clair, pour qu’un changement de base ne puisse pas la perimer.
  const nInstr = useCallback((k) => totals.find(i => i.key === k)?.n ?? 0, [totals]);

  // L’asymetrie de protection : le refugie qui arrive contre le deplace qui reste.
  const asym = useMemo(() => ({
    refOnly: rows.filter(r => r.t.refugees_1969 && !r.t.kampala),
    kampOnly: rows.filter(r => r.t.kampala && !r.t.refugees_1969),
    both: rows.filter(r => r.t.kampala && r.t.refugees_1969).length,
  }), [rows]);

  // LE TRI PAR COLONNE. Deux tris — par ancrage, par nom — répondaient à deux
  // questions ; la matrice en porte huit. « Qui a ratifié Kampala ? » demandait de
  // parcourir cinquante-quatre lignes à l'œil en suivant une colonne de points.
  // Chaque en-tête devient donc un tri : les ratifiants remontent, et le compte
  // de la colonne est déjà là, sous le libellé.
  const sorted = useMemo(() => {
    const c = [...rows];
    if (sortBy === 'score') return c.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
    if (sortBy === 'name') return c.sort((a, b) => a.name.localeCompare(b.name));
    return c.sort((a, b) =>
      (b.t[sortBy] ? 1 : 0) - (a.t[sortBy] ? 1 : 0) || a.name.localeCompare(b.name));
  }, [rows, sortBy]);

  // Ce que la colonne triée annonce aux outils d'assistance. `aria-sort` ne vaut
  // que sur l'en-tête qui commande le tri, jamais sur les autres.
  const ordreDe = (cle) => (sortBy === cle ? cle==='name'?'ascending':'descending' : 'none');
  const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const filtered=sorted.filter(r=>fold(r.name+' '+r.iso2).includes(fold(countryQuery.trim())));

  const total = rows.length;

  // L’export se fait ici : le composant porte deja la matrice complete.
  const exportMatrix = () => {
    downloadCSV('african_mobility_ancrage_continental.csv', toCSV(rows.map(r => {
      const line = { pays: r.name, iso2: r.iso2 || '' };
      ANCHOR_INSTRUMENTS.forEach(i => {
        const list = treatyLists[i.key];
        line[i.key] = r.t[i.key] ? 1 : 0;
        line[i.key + '_deposit_date'] = r.t[i.key] ? list.records[r.iso2] : '';
        line[i.key + '_status'] = treatyStatus(i.key, r.iso2);
        line[i.key + '_list_date'] = list.asOf;
        line[i.key + '_source'] = list.url;
      });
      line.score_sur_6 = r.score;
      return line;
    })));
  };

  return (
    <Chapitre lang={lang}>
      <section className="bg-white" style={{ borderStyle: 'solid', borderColor: 'var(--rule)', borderWidth: 1, borderTopWidth: 2, borderTopColor: 'var(--accent)' }}>
        <div className="px-6 md:px-8 pt-6 pb-5 border-b border-slate-200">
          <span className="surtitre surtitre--accent">
            {L('Calculé depuis la base de la plateforme', 'Computed from the platform database')}
          </span>
          <h3 data-chapter="" className="font-serif font-bold text-xl md:text-2xl text-slate-900 leading-snug">
            {L("Participation des États aux traités",
               'State participation in treaties')}
          </h3>
        </div>
  
        <div className="px-6 md:px-8 py-5 space-y-5 text-sm text-slate-700 leading-relaxed">
          <Prose className="text-start" lang={lang}>{L(
              `Deux textes adoptés en 2018 illustrent les différences de participation. Parmi les 54 pays étudiés, les listes de l’Union africaine recensent ${nInstr('zlecaf')} dépôts pour l’accord sur la ZLECAf et ${nInstr('free_movement')} pour le protocole sur la libre circulation des personnes. Les dates des listes diffèrent. Ces chiffres ne permettent pas à eux seuls de connaître les conditions de passage aux frontières.`,
              `Two instruments adopted in 2018 illustrate differences in participation. Among the 54 countries covered, African Union lists record ${nInstr('zlecaf')} deposits for the AfCFTA Agreement and ${nInstr('free_movement')} for the Free Movement Protocol. The lists have different dates. These counts alone cannot establish how border crossings work in practice.`
            )}</Prose>
  
          {/* ------- La frise des ratifications -------
              Seule infographie verticale du site. La barre horizontale mesure
              une longueur, et six longueurs se lisent comme six quantités
              séparées ; la colonne mesure une hauteur, et six hauteurs posées
              sur un même sol se lisent comme une chute. C'est la chute qui est
              le constat. Elle REMPLACE la courbe horizontale, elle ne s'y
              ajoute pas — deux formes pour un même fait feraient redite.
              Le cadre de chaque colonne monte jusqu'aux 54 États : le vide
              au-dessus du remplissage est le nombre d'États qui manquent. */}
          <div>
            <div className="flex items-baseline justify-between gap-4 mb-1">
              <span className="surtitre">{L(`Dépôts enregistrés sur ${total} pays`, `Recorded deposits across ${total} countries`)}</span>
              
            </div>
            <div className="frise">
              {totals.map((i, idx) => {
                const teinte = 'var(--accent-deep)';
                const part = `${(i.n / total) * 100}%`;
                return (
                  <div key={i.key} className="frise-colonne" style={{'--part':part}}>
                    <span className="frise-plot" style={{ '--part': part }} title={tr(i.full, lang)}>
                      <span className="frise-n" style={{ color: teinte }}>{i.n}</span>
                      <span
                        className={`frise-part bar-fill--d${Math.min(5, idx + 1)}`}
                        style={{ height: part, backgroundColor: teinte }}
                      />
                    </span>
                    <span className="frise-nom">{tr(i.short, lang)}</span>
                    <a className="frise-source-date" href={treatyLists[i.key].url} target="_blank" rel="noopener noreferrer" aria-label={L('Liste de l’Union africaine : ','African Union list: ')+tr(i.short,lang)+' · '+treatyLists[i.key].asOf}>{treatyLists[i.key].asOf}</a>
                  </div>
                );
              })}
            </div>
            <p className="treaty-caption">{L('La partie remplie dénombre les dépôts recensés sur 54 pays ; la partie restante correspond aux pays sans dépôt considéré dans cette édition de la liste (signature seule ou absence d’inscription). Cela ne mesure ni la portée juridique du texte ni son application.', 'The filled portion counts deposits recorded across 54 countries; the remainder represents countries without a recorded deposit in that edition of the list (signature alone or no listing). This does not establish the legal scope of an instrument or its implementation.')}</p>
          </div>

          {/* L’asymetrie de protection */}
          <div className="aparte aparte--contre">
            <p className="surtitre" style={{ color: 'var(--bad)' }}>
              {L('Réfugiés et personnes déplacées internes', 'Refugees and internally displaced people')}
            </p>
            <Prose className="text-[13px] leading-relaxed text-start" style={{ color: 'var(--ink-soft)' }} lang={lang}>{L(
          "Les deux conventions couvrent des situations distinctes. La Convention de l’OUA de 1969 concerne les réfugiés. La Convention de Kampala traite des personnes déplacées à l’intérieur de leur propre pays. Le tableau compare la participation aux deux instruments.",
          "The 1969 OAU Convention concerns refugees. The Kampala Convention addresses displacement within a country. The table compares participation in the two instruments."
              )}</Prose>
            <p className="text-[11px] mt-3 leading-relaxed" style={{ color: 'var(--ink-mute)' }}>
              <span className="surtitre">{L('Dépôt pour la seule Convention de 1969', 'Deposit for the 1969 Convention only')} ({asym.refOnly.length})</span>{' '}
              {asym.refOnly.map(r => r.name).join(', ')}.
              <br /><span className="surtitre">{L('Dépôt pour la seule Convention de Kampala', 'Deposit for the Kampala Convention only')} ({asym.kampOnly.length})</span>{' '}
              {asym.kampOnly.map(r => r.name).join(', ')}.
              <br />{L('Dépôt pour les deux conventions', 'Deposits for both conventions')} · {asym.both}
            </p>
          </div>
  
          {/* Matrice pays x instruments */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <span className="surtitre">
                {L('Matrice des dépôts — 54 pays × 6 instruments', 'Deposit matrix — 54 countries × 6 instruments')}
              </span>
              <div className="flex items-center gap-2">
                <span className="surtitre matrix-count" role="status">{filtered.length}/{total} {L('pays','countries')}</span>
                <CsvButton atEnd onClick={exportMatrix} label={L('Matrice (CSV)', 'Matrix (CSV)')} />
              </div>
            </div>
  
            <label className="matrix-country-search"><span>{L('Rechercher un pays','Find a country')}</span><input type="search" value={countryQuery} onChange={e=>setCountryQuery(e.target.value)} placeholder={L('Pays ou code','Country or code')}/></label>
            {!filtered.length&&<p role="status">{L("Aucun pays correspondant.","No matching country.")} <button type="button" onClick={()=>setCountryQuery("")}>{L("Effacer","Clear")}</button></p>}
            <p className="note-source matrix-scroll-hint">{L('Le vert indique un dépôt enregistré ; le gris, l’absence de dépôt mentionné dans la liste consultée. Le tri par colonne compare des engagements enregistrés pour chaque instrument, sans mesurer l’application du texte.','Green indicates a recorded deposit; grey indicates no deposit listed in the source consulted. Sorting by column compares recorded commitments for each instrument without measuring implementation.')}</p>
            <DataTableViewport lang={lang} className="overflow-x-auto border border-slate-200 deposit-scroll" label={faireL(lang)('Dépôts pour les six instruments','Deposits for the six instruments')} sticky>
        <table className="w-full text-[12px] deposit-matrix">
                <caption className="table-titre">
                  {L('Dépôts pour les six instruments continentaux, pays par pays. Sélectionnez un en-tête pour trier.',
                     'Deposits for the six continental instruments, country by country. Click a header to sort.')}
                </caption>
                <thead>
                  <tr style={{ backgroundColor: 'var(--paper-sunk)' }}>
                    <th scope="col" aria-sort={ordreDe('name')}
                        className="text-start font-semibold px-3 py-2 text-slate-700 whitespace-nowrap">
                      <button type="button" className="tri-col" onClick={() => setSortBy('name')}>{L('Pays', 'Country')}</button>
                    </th>
                    {ANCHOR_INSTRUMENTS.map(i => (
                      <th scope="col" key={i.key} aria-sort={ordreDe(i.key)}
                          className="px-2 py-2 font-semibold text-slate-700 text-center whitespace-nowrap">
                        <button type="button" className="tri-col" onClick={() => setSortBy(i.key)}
                                title={`${tr(i.full, lang)} — ${totals.find(t => t.key === i.key)?.n || 0}/${total}`} aria-label={`${tr(i.full,lang)} · ${totals.find(t=>t.key===i.key)?.n||0}/${total}`}>
                          <span className="matrix-full-label">{tr(i.short,lang)}</span><span className="matrix-compact-label" aria-hidden="true">{({constitutive:L('Acte','Act'),refugees_1969:'1969',kampala:'Kamp.',free_movement:L('Libre','Free')})[i.key]||tr(i.short,lang)}</span>
                          <em className="tri-compte">{totals.find(t => t.key === i.key)?.n || 0}</em>
                        </button>
                      </th>
                    ))}
                    <th scope="col" aria-sort={ordreDe('score')}
                        className="px-3 py-2 font-semibold text-slate-700 text-end whitespace-nowrap">
                      <button type="button" className="tri-col" onClick={() => setSortBy('score')}>{L('Dépôts /6', 'Deposits /6')}</button>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map(r => (
                    <tr key={r.iso2 || r.name} className="figure-row">
                      <th scope="row" className="px-3 py-1.5 text-slate-800 whitespace-nowrap text-start font-normal">{r.name}</th>
                      {ANCHOR_INSTRUMENTS.map(i => (
                        <td key={i.key} className="px-2 py-1.5 text-center">
                          <span className="dot mx-auto"
                                style={{ backgroundColor: r.t[i.key] ? 'var(--ok)' : 'var(--rule-strong)' }}
                          aria-hidden="true" title={`${tr(i.full, lang)} — ${treatyLabel(i.key,r.iso2,lang)} · ${treatyLists[i.key].asOf}`} />
                          <span className="sr-only">{treatyLabel(i.key,r.iso2,lang)} · {L('Liste','List')} {treatyLists[i.key].asOf}</span>
                        </td>
                      ))}
                      <td className="px-3 py-1.5 text-end font-bold tabular-nums"
                          style={{ color: r.score >= 5 ? 'var(--ok)' : r.score >= 4 ? 'var(--warn-ink)' : 'var(--bad)' }}>
                        {r.score}/6
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

            </DataTableViewport>
          </div>
        </div>
  
        <div className="px-6 md:px-8 py-4" style={{ backgroundColor: 'var(--paper-sunk)', borderTop: '1px solid var(--rule)' }}>
          <p className="surtitre">
            {L('Lecture des dépôts', 'Reading the deposit counts')}
          </p>
          <Prose className="note-source text-start" lang={lang}>{L(
              "Chaque point coloré correspond à un dépôt enregistré par l’Union africaine pour l’un des 54 pays étudiés. Un point gris peut correspondre à une signature seule ou à une absence de mention dans la liste. Un dépôt ultérieur à la date de la liste peut manquer.",
              "A coloured dot marks a deposit recorded by the African Union for one of the 54 countries covered. Grey indicates a signature alone or no entry in that edition. Later deposits may be missing."
            )}</Prose>
            <Sources lang={lang} items={ANCHOR_INSTRUMENTS.map(i => ({label:tr(i.full,lang)+' · '+treatyLists[i.key].asOf,url:treatyLists[i.key].url}))} />
        </div>
      </section>
    </Chapitre>
  );
};

const CounterpointFacts = ({ items }) => (
  <ul className="counterpoint-facts divide-y divide-slate-100 border-y border-slate-100">
    {items.map((it, i) => (
      <li key={i} className="flex gap-4 py-2.5">
        <span className="w-28 shrink-0 text-[11px] font-bold uppercase tracking-wide tabular-nums" style={{ color: 'var(--accent-deep)' }}>
          {it.when}
        </span>
        <span className="text-[13px] text-slate-700 leading-snug">{it.what}</span>
      </li>
    ))}
  </ul>
);

function useStaySearch(enabled){
 const [value,setValue]=useState('');
 useEffect(()=>{if(!enabled)return;const sync=()=>setValue(typeof history.state?.staySearch==='string'?history.state.staySearch:'');sync();window.addEventListener('popstate',sync);return()=>window.removeEventListener('popstate',sync);},[enabled]);
 return [value,next=>{setValue(next);history.replaceState({...history.state,staySearch:next},'',location.href);}];
}

const recIdentity = {
  cedeao:{source:'https://www.ecowas.int/abidjan-is-hosting-the-first-workshop-for-communication-officers-of-institutions-and-agencies-on-the-graphic-charter-and-visual-identity-of-ecowas/'},
  cae:{source:'https://www.eac.int/statements/1857-press-statement'},
  sadc:{source:'https://www.sadc.int/latest-news/proper-use-sadc-name-logo-and-acronym'},
  comesa:{logo:recLogos.comesa,source:'https://www.comesa.int/wp-content/uploads/2020/01/comesa-blue-png.png'},
  igad:{source:'https://igad.int/download/igad-corporate-identity-ci-manual/'},
  ceeac:{source:'https://www.ceeac-eccas.org/logo-et-identite-visuelle/'},
  uma:{logo:'/logos/rec-uma-official.png',source:'https://maghrebarabe.org/fr/espace-presse/'},
  censad:{logo:recLogos.censad,source:'https://au.int/sites/default/files/documents/32855-doc-keystats_2015.pdf#page=13'},
};

function RecIdentityMark({id,lang,large=false}) {
  const brand=recIdentity[id];
  const [broken,setBroken]=useState(false);
  const logo=brand?.logo&&!broken;
  const name=tr(recNames[id],lang);
  return <span className={'rec-identity-mark'+(logo?' has-logo':'')+(large?' is-large':'')}>
    {logo?<img src={brand.logo} alt="" onError={()=>setBroken(true)} loading="lazy" decoding="async"/>:<span>{name}</span>}
    {logo&&!large&&<span className="rec-identity-label">{name}</span>}
  </span>;
}

// The compact membership map restores the geographical reading of the
// regional community profile (September 2026), using the current Atlas
// geometry and today's authoritative membership set, never an historical list.
function RecMembershipMap({rec,members,lang}) {
  const L=faireL(lang);
  const memberIds=new Set(members.map(c=>c.id));
  const countries=Object.values(countryData).flat();
  const byId=Object.fromEntries(countries.map(c=>[c.id,c]));
  const name=tr(recNames[rec.id],lang);
  const label=name+' · '+L('États membres','Member states');
  const status=id=>memberIds.has(id)?L('État membre','Member state'):L('Autre État','Other state');
  return <figure className="historic-rec-map print:hidden" aria-labelledby="rec-membership-caption">
    <figcaption id="rec-membership-caption">{label}</figcaption>
    <svg viewBox={AFRICA_VIEWBOX} role="img" aria-label={label+' · '+members.length+'. '+L('La liste adjacente donne les noms des membres.','The adjacent list identifies the members.')} preserveAspectRatio="xMidYMid meet">
      {Object.entries(africaCountryPaths).map(([id,d])=><path key={id} d={d} data-member={memberIds.has(id)?'true':'false'}>
        <title>{tr(byId[id]?.name,lang)||id} · {status(id)}</title>
      </path>)}
      {AFRICA_PETITS_ETATS.map(([id,x,y])=><circle key={'marker-'+id} cx={x} cy={y} r="12" data-member={memberIds.has(id)?'true':'false'}>
        <title>{tr(byId[id]?.name,lang)||id} · {status(id)}</title>
      </circle>)}
    </svg>
    <div className="historic-rec-map-legend">
      <span><i data-member="true" aria-hidden="true"/>{L('Membres','Members')}</span>
      <span><i data-member="false" aria-hidden="true"/>{L('Autres États','Other states')}</span>
    </div>
  </figure>;
}
const DossierCER = ({ rec, lang, onSelect, list }) => {
  const L=faireL(lang);
  const members=Object.values(countryData).flat().filter(c=>rec.members.includes(c.iso2))
    .sort((a,b)=>tr(a.name,lang).localeCompare(tr(b.name,lang),lang));
  const score=n=>scoreText(n,lang);
  return <section className="rec-profile" id="communaute" data-rec={rec.id}>
    <MenuSheet lang={lang} kind="browse-community" title={L('Communautés régionales','Regional communities')}
      numbered current={rec.id} items={list.map(r=>({key:r.id,label:tr(r.name,lang)}))}
      onChoose={onSelect} label={tr(recNames[rec.id],lang)+' · '+L('Changer de communauté','Change community')}/>
    <header className="rec-profile-identity">
      <RecIdentityMark key={rec.id} id={rec.id} lang={lang} large/>
      <div><h3 data-chapter="" id="nom-communaute" tabIndex={-1}>{tr(recFullNames[rec.id],lang)}</h3>
        <div className="rec-meta"><span>{L('Création','Founded')} · {rec.founded}</span>
          <span>{L('Siège','Headquarters')} · {tr(rec.hq,lang)}</span>
        </div>
        <a className="rec-identity-credit" href={recIdentity[rec.id].source} target="_blank" rel="noreferrer">{L('Référence de l’identité visuelle','Visual identity reference')} <ExternalLink size={12} aria-hidden="true"/></a>
      </div>
    </header>
    <Prose lang={lang}>{tr(rec.desc,lang)}</Prose>
    <p><strong>{L('Texte de référence','Reference instrument')}</strong> · {tr(rec.instruments,lang)}</p>
    <h4>{L('Ouverture des visas','Visa openness')} · AVOI 2026</h4>
    <p>{L('Dans les '+members.length+' pays retenus pour cette communauté, les scores nationaux vont de '+score(rec.min)+' à '+score(rec.max)+'. La moyenne du groupe est de '+score(rec.avoi)+'.',
      'National scores for the '+members.length+' countries included in this group range from '+score(rec.min)+' to '+score(rec.max)+'. The group average is '+score(rec.avoi)+'.')}</p>
    <AtlasJump lang={lang} layer={'cer-'+rec.id}/>
    <div className="historic-rec-membership">
      <RecMembershipMap rec={rec} members={members} lang={lang}/>
      <div className="historic-rec-member-list">
        <h4>{L('Fiches pays','Country profiles')} · {members.length}</h4>
        <div className="rec-members">
        {members.map(c=><a key={c.iso2} href={viewPath({lang,tab:'atlas',detail:slugPays(lang==='en'?c.name.en:c.name.fr),couche:'cer-'+rec.id})}>
          <CountryFlag iso2={c.iso2} emoji="" size="sm"/><span>{tr(c.name,lang)}</span>
          <ArrowRight size={14} aria-hidden="true"/>
        </a>)}
        </div>
      </div>
    </div>
    <Sources lang={lang} items={rec.sources}/>
  </section>;
};

const TreatyTextSources=React.lazy(()=>import('./TreatyTextSources.jsx'));

const TabGovernance = ({ text, lang, activeSdgzTab, setActiveSdgzTab, expandedRec, setExpandedRec }) => {
  const L=faireL(lang);
  const focusRec=()=>{
    const target=document.getElementById('nom-communaute');
    if(!target)return;
    target.focus({preventScroll:true});
    document.getElementById('communaute')?.scrollIntoView({block:'start'});
  };
  useEffect(()=>{
    if(activeSdgzTab!=='recs' || !expandedRec)return;
    const frame=requestAnimationFrame(focusRec);
    return ()=>cancelAnimationFrame(frame);
  },[activeSdgzTab,expandedRec]);
  const selectRec=id=>id===expandedRec?focusRec():setExpandedRec(id);
  const [matrixView, setMatrixView] = useReadingChoice('stayview',activeSdgzTab==='matrix');

  // ========================================================================
  // 1. LES COMMUNAUTÉS ÉCONOMIQUES RÉGIONALES (CER)
  // ========================================================================
  const recsClasses = useMemo(()=>regionalCommunities(lang),[lang]);
  const currentRec=recsClasses.find(r=>r.id===expandedRec)||recsClasses[0];

  // ========================================================================
  // 2. LES CADRES ET TEXTES FONDAMENTAUX DE L’UNION AFRICAINE
  // ========================================================================
  const depositsFor = (key, effectiveDate) => {
    const list = treatyLists[key];
    const countries = Object.values(countryData).flat();
    return [{
      value: countries.filter(c => c.au_treaties[key]).length,
      total: countries.length,
      effectiveDate,
      source: list.url,
      label: { fr: 'pays · liste UA du '+list.asOf, en: 'countries · AU list dated '+list.asOf }
    }];
  };
  const auFrameworks = [
    {
      title: { fr: "L’Agenda 2063 & STYIP (2024-2033)", en: "Agenda 2063 & STYIP (2024-2033)" },
      source:'https://www.au.int/sites/default/files/Agenda%202063%20STYIP%20Feb%202024%20Launch%20Version_0.pdf#page=33',
      tag: {fr:'Planification continentale',en:'Continental planning'},
      desc: {
        fr: "Adopté en 2015, c’est le grand parapluie stratégique de l’Union. Son second plan décennal de mise en œuvre (STYIP) fait de la libre circulation un levier de développement.",
        en: "Adopted in 2015, it is the Union’s overarching strategic umbrella. Its Second Ten-Year Implementation Plan (STYIP) makes free movement a lever of development."
      },
      article: {
        ref: { fr: "Aspiration N°2 (Agenda 2063)", en: "Aspiration N°2 (Agenda 2063)" },
        textFr: "« Un continent intégré, politiquement uni, basé sur les idéaux du Panafricanisme et la vision de la Renaissance africaine. (…) L’introduction d’un passeport africain et l’abolition de l’obligation de visa pour tous les citoyens africains. »",
        textEn: "« An integrated continent, politically united and based on the ideals of Pan-Africanism and the vision of Africa’s Renaissance. (…) The introduction of an African passport and the abolition of visa requirements for all African citizens. »"
      }
    },
    {
      title: { fr: "Le Traité d’Abuja (1991)", en: "The Abuja Treaty (1991)" },
      sourceKey:"abuja",
      tag: {fr:'Intégration économique',en:'Economic integration'},
      badge: { fr: "En vigueur depuis le 12 mai 1994", en: "In force since 12 May 1994" },
      desc: {
        fr: "Le traité crée la Communauté économique africaine. Son article 43 prévoit des mesures nationales, bilatérales et régionales pour instaurer progressivement la libre circulation, le droit de résidence et le droit d’établissement.",
        en: "The treaty establishes the African Economic Community. Article 43 provides for national, bilateral and regional measures to progressively implement free movement, residence and establishment."
      },
      article: {
        ref: { fr: "Article 43 — Chapitre VI", en: "Article 43 — Chapter VI" },
        textFr: "« Les États membres conviennent d’adopter, individuellement, à l’échelon bilatéral ou régional, les mesures nécessaires en vue de réaliser progressivement la libre circulation des personnes, et de garantir la jouissance du droit de résidence et d’établissement à leurs ressortissants. »",
        textEn: "« Member States agree to adopt, individually, at bilateral or regional levels, the necessary measures, in order to achieve progressively the free movement of persons, and to ensure the enjoyment of the right of residence and the right of establishment by their nationals. »"
      }
    },
    {
      title: {fr:'Protocole sur la libre circulation des personnes (2018)',en:'Free Movement of Persons Protocol (2018)'},
      sourceKey:"free_movement",
      tag: {fr:'Mobilité régionale',en:'Regional mobility'},
      stats: depositsFor('free_movement', null),
      desc: {
        fr: "Le Mali, le Niger, le Rwanda et Sao Tomé-et-Principe ont déposé leur instrument. Le protocole prévoit un délai de trente jours après le quinzième dépôt pour son entrée en vigueur.",
        en: "Mali, Niger, Rwanda and São Tomé and Príncipe deposited their instruments. The protocol provides for entry into force thirty days after the fifteenth deposit."
      },
      article: {
        ref: {fr:'Article 5 · Synthèse des trois phases',en:'Article 5 · Summary of the three phases'},
        textFr: "La première phase concerne le droit d’entrée et la suppression des visas. Les deux suivantes portent sur la résidence, puis sur l’établissement.",
        textEn: "Phase one covers entry and the abolition of visa requirements. Residence follows in phase two and establishment in phase three."
      }
    },
    {
      title: {fr:'ZLECAf et commerce des services (2018)', en:'AfCFTA and trade in services (2018)'},
      sourceKey:"zlecaf",
      tag: {fr:'Fourniture de services',en:'Supply of services'},
      stats: depositsFor('zlecaf','2019-05-30'),
      desc: {
        fr: "Le mode 4 concerne la présence de personnes physiques pour fournir un service sur le territoire d’un autre État partie. L’accès dépend des engagements sectoriels.",
        en: "Mode 4 covers the presence of individuals supplying a service in another state party’s territory. Access depends on sectoral commitments."
      },
      article: {
        ref: {fr:'Protocole sur le commerce des services · Synthèse de l’article 1 (p) (iv)',en:'Protocol on Trade in Services · Article 1(p)(iv) summary'},
        textFr: "Le critère retenu est la présence du prestataire dans le pays où le service est fourni. Cette disposition ne crée pas de droit général à l’emploi ou à la résidence.",
        textEn: "The supplier is physically present in the country where the service is provided. This provision does not confer a general right to employment or residence."
      }
    },
    {
      title: { fr: "La Convention de l’OUA sur les Réfugiés (1969)", en: "The OAU Refugee Convention (1969)" },
      sourceKey:"refugees_1969",
      tag: { fr: "Asile Élargi", en: "Broadened Asylum" },
      stats: depositsFor('refugees_1969','1974-06-20'),
      desc: {
        fr: "La Convention de l’OUA reprend les critères de la Convention de 1951 et étend la protection à certaines personnes contraintes de quitter leur pays en raison d’événements qui troublent gravement l’ordre public, y compris dans une partie du territoire.",
        en: "The OAU Convention incorporates the 1951 Convention criteria and extends protection to people forced to leave their country by events seriously disturbing public order, including in part of its territory."
      },
      article: {
        ref: { fr: "Article 1.2 — Convention OUA 1969", en: "Article 1.2 - 1969 OAU Convention" },
        textFr: "L’article I(2) élargit la définition aux personnes contraintes de quitter leur résidence habituelle pour chercher refuge hors de leur pays d’origine ou de nationalité, notamment en raison d’événements troublant gravement l’ordre public.",
        textEn: "Article I(2) extends the definition to people compelled to leave their habitual residence to seek refuge outside their country of origin or nationality, including owing to events seriously disturbing public order."
      }
    },
    {
      title: { fr: "La Convention de Kampala (2009)", en: "The Kampala Convention (2009)" },
      sourceKey:"kampala",
      tag: { fr: "Protection des PDI", en: "IDP Protection" },
      stats: depositsFor('kampala','2012-12-06'),
      desc: {
        fr: "La Convention de Kampala définit les obligations des États parties en matière de prévention des déplacements internes, de protection et d’assistance. Elle couvre notamment les conflits, les violences et les catastrophes.",
        en: "The Kampala Convention sets out state parties’ duties to prevent internal displacement and provide protection and assistance. It covers conflict, violence and disasters, among other causes."
      },
      article: {
        ref: { fr: "Article 1 — Convention de Kampala", en: "Article 1 — Kampala Convention" },
        textFr: "« [Les personnes déplacées internes sont] des personnes ou groupes de personnes qui ont été forcés ou obligés de fuir ou de quitter leur foyer (…) notamment en raison d’un conflit armé, de situations de violence généralisée, de violations des droits de l’homme ou de catastrophes naturelles ou provoquées par l’homme, et qui n’ont pas franchi les frontières internationalement reconnues d’un État. »",
        textEn: "« [Internally displaced persons are] persons or groups of persons who have been forced or obliged to flee or to leave their homes (…) in particular as a result of or in order to avoid the effects of armed conflict, situations of generalized violence, violations of human rights or natural or human-made disasters, and who have not crossed an internationally recognized state border. »"
      }
    },
    {
      title: { fr: "La Déclaration de Kampala sur la migration, l’environnement et le climat (2022)", en: "The Kampala Declaration on Migration, Environment and Climate Change (2022)" },
      source:'https://eastandhornofafrica.iom.int/sites/g/files/tmzbdl701/files/documents/2024-09/eng.-addendum-kmdecc-declaration.pdf#page=3',
      tag: { fr: "Mobilité climatique", en: "Climate Mobility" },
      desc: {
        fr: "La déclaration ministérielle de juillet 2022 formule des engagements politiques sur les mobilités liées au changement climatique. Un addendum continental a été préparé en présence de 48 pays en août 2023, puis présenté à la signature ministérielle au Sommet africain sur le climat en septembre. Il rappelle 15 États signataires du texte de 2022.",
        en: "The July 2022 ministerial declaration sets out political commitments on climate-related mobility. A continental addendum was prepared in the presence of 48 countries in August 2023 and presented for ministerial signature at the Africa Climate Summit in September. It recalls 15 states that signed the 2022 text."
      },
      article: {
        ref: { fr: "KDMECC (2022) - 12 engagements", en: "KDMECC (2022) - 12 commitments" },
        textFr: "La déclaration engage les signataires sur trois points. Intégrer la mobilité liée au climat dans les stratégies nationales d’adaptation. Renforcer les données sur les déplacements environnementaux. Protéger les personnes déplacées par des chocs climatiques au titre des instruments existants (Convention de Kampala, 2009).",
        textEn: "The declaration commits signatories in particular to mainstream climate-related mobility into national adaptation strategies, strengthen data on environmental displacement, and protect people displaced by climate shocks under existing instruments (2009 Kampala Convention)."
      }
    }
  ];

  // ========================================================================
  // 3. MATRICES ET PROFILS JURIDIQUES (54 PAYS)
  // ========================================================================
  const [stayFilter,setStayFilter] = useStaySearch(activeSdgzTab==='matrix');
  const legalMatrixData = makeStayMatrix(countryData,stayFilter);
  const visibleCount = legalMatrixData.reduce((n,g) => n + g.countries.length,0);
  const [allStayCases,setAllStayCases]=useState(false);
  const stayShownCount=allStayCases||stayFilter.trim()?visibleCount:Math.min(12,visibleCount);
  let stayRemaining=stayShownCount;
  const shownStayData=legalMatrixData.map(group=>{
    const countries=group.countries.slice(0,stayRemaining);
    stayRemaining-=countries.length;
    return {...group,countries};
  }).filter(group=>group.countries.length);
  const stayKey=c=>JSON.stringify([c.scope,c.threshold,c.instrument,c.tableNotes,c.url]);
  const stayGroups=new Map();
  for(const c of shownStayData.flatMap(g=>g.countries)){
    if(c.scope!=='regional')continue;
    const key=stayKey(c),group=stayGroups.get(key)||{reference:c,countries:[]};
    group.countries.push(c);stayGroups.set(key,group);
  }
  const sharedStayGroups=[...stayGroups.values()].filter(group=>group.countries.length>1)
    .map(group=>({...group,id:'stay-common-'+group.countries[0].iso2}));
  const stayScopeNote=c=>{const group=sharedStayGroups.find(g=>g.countries.includes(c));return group?<a className="stay-common-link" href={'#'+group.id}>{L('Champ commun','Shared scope')} ↓</a>:tr(c.tableNotes,lang);};
  const exportRecsCSV = () => {
    const rows = recsClasses.map((r,i) => ({
      rec_id: r.id, name_fr: r.name.fr, name_en: r.name.en,
      founded: r.founded, headquarters: r.hq?.fr,
      avoi_0_1: r.avoi, avoi_year:2026,rank:i+1, min_0_1:r.min,max_0_1:r.max,
      member_states: Object.values(countryRecAffiliations).filter(a => a.includes(r.id)).length,
      members_iso2: Object.entries(countryRecAffiliations).filter(([, a]) => a.includes(r.id)).map(([iso]) => iso).join(' | '),
      key_instruments_fr: r.instruments?.fr,
      key_instruments_en:r.instruments.en,headquarters_en:r.hq.en,
      dynamics_fr:r.desc.fr, dynamics_en:r.desc.en,
      sources: (r.sources || []).map(s => s.url).join(' | '),
    }));
    downloadCSV('african_mobility_recs.csv', toCSV(rows));
  };

  const exportLegalMatrixCSV = () => {
    const rows = legalMatrixData.flatMap(reg => reg.countries.map(c => ({
      region_fr: reg.region.fr, region_en: reg.region.en,
      country_fr: c.name.fr, country_en: c.name.en,
      iso2:c.iso2, scope:c.scope, reference_fr:c.threshold.fr, reference_en:c.threshold.en,
      category_fr:c.instrument.fr, category_en:c.instrument.en,
      notes_fr:c.tableNotes.fr, notes_en:c.tableNotes.en,
      source:c.url, reviewed_on:'2026-12-20',
      visa_open_to_all_africa: visaOpenToAllAfrica[c.iso2]?.tier || '',
      visa_source:visaSource,

    })));
    downloadCSV('african_mobility_legal_matrix.csv', toCSV(rows));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader
        badge={text.headers.governance.badge}
        plate={"Pl. VIII"}
        lang={lang}
        title={sectionIntro(activeSdgzTab,lang).title || text.headers.governance.title}
        highlight={sectionIntro(activeSdgzTab,lang).highlight || text.headers.governance.highlight}
        desc={sectionIntro(activeSdgzTab,lang).desc || text.headers.governance.desc}
        icon={({au:Landmark,recs:Network,matrix:Scale,sdgs:Leaf,gcm:Handshake,gcr:ShieldCheck})[activeSdgzTab]||Landmark}
      />

      <BarreSection lang={lang} report={{id:activeSdgzTab,pacts:t[lang === 'en'?'en':'fr'].sdg_section,items:activeSdgzTab==='matrix'?legalMatrixData:activeSdgzTab==='recs'?recsClasses:auFrameworks}}>
        {activeSdgzTab === 'recs' && <CsvButton onClick={exportRecsCSV} label={tr({ fr: "CER (CSV)", en: "RECs (CSV)" }, lang)} />}
        {activeSdgzTab === 'matrix' && <CsvButton onClick={exportLegalMatrixCSV} label={tr({ fr: "Séjours · sélection (CSV)", en: "Stays · selection (CSV)" }, lang)} />}
      </BarreSection>
      <nav aria-label={tr({fr:"Gouvernance",en:"Governance"},lang)} className="bascule-groupe section-switch flow-subnav governance-subnav">
        {governanceViews.map(([id,fr,en])=><RouteChoice key={id} href={viewPath({lang,tab:'governance',detail:segmentDuVolet('governance',id,lang)})} className="couche-btn" data-actif={id===activeSdgzTab} current={id===activeSdgzTab?'page':undefined} onChoose={()=>setActiveSdgzTab(id)}>{tr({fr,en},lang)}</RouteChoice>)}
      </nav>
      <QuickContents lang={lang} group="governance" topic={activeSdgzTab}/>

      {['au','matrix'].includes(activeSdgzTab)&&<GovernanceStory lang={lang} view={activeSdgzTab}/>}
      {activeSdgzTab === 'matrix' && <AtlasJump lang={lang} layer="ouvre"/>}

        {activeSdgzTab === 'au' && <EditorialDepth anchor="au-legal-reading" title={L('Signature, ratification, dépôt et entrée en vigueur','Signature, ratification, deposit and entry into force')}><Reperes hideTitle
        lang={lang}
        titre={{ fr: "Signature, ratification, dépôt et entrée en vigueur",
                 en: 'Signature, ratification, deposit and entry into force' }}
        chapeau={{
          fr: "La matrice compte les dépôts enregistrés par l’Union africaine. Pour savoir si un traité lie un État à une date donnée, il faut vérifier ses clauses d’entrée en vigueur. Son application suppose aussi d’identifier le service compétent, les preuves exigées et les voies de recours.",
          en: "The matrix counts deposits recorded by the African Union. Determining whether a treaty binds a state on a given date requires checking its entry into force provisions. Implementation also requires identifying the responsible authority, evidence requirements and avenues of appeal."
        }}
        notions={[
          { mot: { fr: 'Signature', en: 'Signature' },
            sens: { fr: "Pour un traité soumis à ratification, l’État signataire doit en principe préserver son objet et son but tant qu’il n’a pas clairement renoncé à devenir partie.",
                    en: 'When ratification is required, a signatory generally must refrain from defeating the treaty’s object and purpose until it makes clear that it will not become a party.' } },
          { mot: { fr: 'Ratification', en: 'Ratification' },
            sens: { fr: "Acte international par lequel l’État exprime son consentement à être lié. L’approbation parlementaire éventuellement requise relève du droit interne.",
                    en: 'The international act by which a state expresses consent to be bound. Any required parliamentary approval is a domestic step.' } },
          { mot: { fr: "Dépôt de l’instrument", en: 'Deposit of the instrument' },
            sens: { fr: "L’État remet son instrument de ratification ou d’adhésion au dépositaire. La date enregistrée sert de référence dans les fiches pays.",
                    en: 'The state lodges its instrument of ratification or accession with the depositary. Country profiles use the recorded date.' } },
          { mot: { fr: 'Entrée en vigueur', en: 'Entry into force' },
            sens: { fr: "Chaque traité fixe ses conditions et ses délais. Pour un État qui le rejoint plus tard, la date applicable peut différer de celle de l’entrée en vigueur générale.",
                    en: 'Conditions and time limits vary by treaty. A state joining later may be bound from a different date.' } },
        ]}
        colonnes={[
          { fr: 'Type d’instrument', en: 'Type of instrument' },
          { fr: 'Champ d’application', en: 'Scope of application' },
          { fr: 'Portée et limites juridiques', en: 'Legal scope and limitations' },
        ]}
        lignes={[
          { source: { fr: 'Traité continental', en: 'Continental treaty' },
            mesure: { fr: "Les États pour lesquels le traité est en vigueur.", en: 'States for which the treaty is in force.' },
            angle: { fr: "Des obligations limitées peuvent précéder l’entrée en vigueur.", en: 'Limited obligations may arise before entry into force.' } },
          { source: { fr: 'Protocole de CER', en: 'REC protocol' },
            mesure: { fr: "Les États liés selon les règles de la communauté et du protocole.", en: 'States bound under the rules of the community and the protocol.' },
            angle: { fr: "S’arrête aux frontières de la région, et les appartenances se chevauchent.", en: 'Stops at the region’s borders, and memberships overlap.' } },
          { source: { fr: "Cadre d’orientation", en: 'Policy framework' },
            mesure: { fr: "Oriente les politiques nationales — MPFA, Agenda 2063.", en: 'Steers national policy — MPFA, Agenda 2063.' },
            angle: { fr: "Oriente l’action politique sans procédure de ratification ; peut contribuer à la formulation de normes et de politiques sans créer, à lui seul, d’obligation conventionnelle.", en: 'Guides political action without ratification; it may shape norms and policies without itself creating treaty obligations.' } },
          { source: { fr: 'Pacte mondial', en: 'Global compact' },
            mesure: { fr: "Organise la coopération entre États — Pactes sur les migrations et sur les réfugiés.", en: 'Organises cooperation between states — the compacts on migration and on refugees.' },
            angle: { fr: "Adopté sans force obligatoire, et lu différemment d’un continent à l’autre.", en: 'Adopted without binding force, and read differently from one continent to the next.' } },
        ]}
        pied={{
          fr: "Référence juridique · Convention de Vienne sur le droit des traités (1969), articles 11 à 18 et 24. Pour chaque instrument, consulter aussi les clauses finales.",
          en: 'Legal reference · Vienna Convention on the Law of Treaties (1969), Articles 11–18 and 24. See also the final clauses of each instrument.'
        }}
      /></EditorialDepth>}

      <section className="gov-content">

        {/* ============================================================== */}
        {/* Rendu des Onglets Globaux (ODD, GCM, GCR) */}
        {/* ============================================================== */}
        {activeSdgzTab === 'sdgs' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="institutional-intro flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
              <div className="institutional-copy"><img className="institutional-logo" src="/logos/un.svg" alt="ONU / UN" loading="lazy"/><Prose className="text-slate-700 text-sm leading-relaxed" lang={lang}>{text.sdg_section.sdg_desc}</Prose></div>
              <a href="https://www.un.org/sustainabledevelopment/" target="_blank" rel="noopener noreferrer" className="institutional-link">
                <span>{text.sdg_section.link_text}</span><ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <section id="sdg-targets" className="dossier-anchor space-y-4"><h2 className="font-serif font-bold text-xl md:text-2xl text-slate-900 leading-snug">
              {tr({ fr: "Cibles de l’Agenda 2030 relatives aux mobilités",
                    en: 'Agenda 2030 targets related to mobility' }, lang)}
            </h2>
            <p>{readingFor('sdgs',lang).body}</p><Sources lang={lang} items={readingFor('sdgs',lang).refs}/><div className="sdg-register">
              {[...new Set(text.sdg_section.sdg_points.map(pt=>pt.goal))].map(goal=>(
                <div key={goal} className="sdg-goal-row">
                  {sdgIcons[goal] && <img src={sdgIcons[goal]} alt={L('ODD ','SDG ')+goal} loading="lazy" />}
                  <div className="sdg-goal-targets">
                    {text.sdg_section.sdg_points.filter(pt=>pt.goal===goal).map(pt=>(
                      <article key={pt.title} className="sdg-target">
                        <h3>{pt.title}</h3>
                        <p>{pt.desc}</p>
                        
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div></section>

            <AfricanCounterpoint anchor="sdg-african-context"
              lang={lang}
              institution={{src:"/logos/au-display.webp",name:tr({fr:"Union africaine (repère institutionnel)",en:"African Union (institutional reference)"},lang)}}
              title={tr({"fr": "Mobilités dans l’Agenda 2063 de l’Union africaine", "en": "Mobility in the African Union’s Agenda 2063"},lang)}
              sources={[
                { label: tr({ fr: "Union africaine — Projets phares de l’Agenda 2063 (liste officielle des 15 projets)", en: "African Union — Agenda 2063 Flagship Projects (official list of the 15 projects)" }, lang),
                  url: "https://au.int/en/agenda2063/flagship-projects" },
                { label: tr({ fr: "Union africaine — « African Union Passport Launched during Opening of 27th AU Summit in Kigali » (communiqué, 17 juillet 2016)", en: "African Union — \"African Union Passport Launched during Opening of 27th AU Summit in Kigali\" (press release, 17 July 2016)" }, lang),
                  url: "https://au.int/en/pressreleases/20160717/african-union-passport-launched-during-opening-27th-au-summit-kigali" },
                { label: tr({ fr: "AUDA-NEPAD — agence de mise en œuvre de l’Agenda 2063", en: "AUDA-NEPAD — implementing agency for Agenda 2063" }, lang),
                  url: "https://www.nepad.org/" },
              ]}
            >
              <Prose className="text-start" lang={lang}>{tr({ fr: "Adopté en 2015, l’Agenda 2063 suit son calendrier propre, sur cinquante ans, indépendamment de l’Agenda 2030. Sa deuxième aspiration vise « un continent intégré, politiquement uni, fondé sur les idéaux du panafricanisme et la vision de la renaissance africaine ». La mobilité n’y est pas un chapitre parmi d’autres — elle est l’un des quinze projets phares.", en: "Adopted in 2015, Agenda 2063 runs on its own fifty-year horizon, independently of Agenda 2030. Its second aspiration is \"an integrated continent, politically united, based on the ideals of Pan-Africanism and the vision of Africa’s Renaissance\". Mobility is not one chapter among others there — it is one of the fifteen flagship projects." }, lang)}</Prose>

              <div className="aparte">
                <p className="surtitre">
                  {tr({ fr: "Projet phare n° 4 sur 15", en: "Flagship project no. 4 of 15" }, lang)}
                </p>
                <h3 className="font-serif font-bold text-slate-900 mb-2">
                  {tr({ fr: "Le passeport africain et la libre circulation des personnes", en: "The African Passport and Free Movement of People" }, lang)}
                </h3>
                <Prose className="text-[13px] text-slate-600 leading-relaxed" lang={lang}>{tr({ fr: "« Lever les restrictions à la capacité des Africains de voyager, travailler et vivre sur leur propre continent. L’initiative vise à transformer les législations africaines, qui restent globalement restrictives sur la circulation des personnes malgré les engagements politiques d’abaisser les frontières. » (formulation officielle de l’UA)", en: "\"Remove restrictions on Africans ability to travel, work and live within their own continent. The initiative aims at transforming Africa’s laws, which remain generally restrictive on movement of people despite political commitments to bring down borders.\" (official AU wording)" }, lang)}</Prose>
              </div>

              <CounterpointFacts items={[
                { when: "2014", what: tr({ fr: "Le projet de passeport continental est arrêté comme projet phare de l’Agenda 2063.", en: "The continental passport is agreed as an Agenda 2063 flagship project." }, lang)},
                { when: tr({ fr: "17 juil. 2016", en: "17 July 2016" }, lang), what: tr({ fr: "Lancement du passeport de l’UA à l’ouverture du 27e Sommet, à Kigali. La présidente de la Commission, Nkosazana Dlamini-Zuma, en remet les premiers exemplaires au président en exercice Idriss Déby Itno et au président Paul Kagame.", en: "The AU passport is launched at the opening of the 27th Summit in Kigali: the first copies are handed to AU Chairperson Idriss Déby Itno and President Paul Kagame by AUC Chairperson Nkosazana Dlamini-Zuma." }, lang)},
                { when: "2018", what: tr({ fr: "Le Protocole sur la libre circulation des personnes est adopté à Addis-Abeba le 29 janvier — c’est lui qui doit donner au passeport sa portée juridique.", en: "The Protocol on Free Movement of Persons is adopted in Addis Ababa on 29 January — it is what would give the passport its legal reach." }, lang)},
              ]} />

              <Prose className="text-start" lang={lang}>{tr({"fr":"Le dépôt d’un instrument de ratification et l’entrée en vigueur du traité sont deux étapes distinctes. Les conditions figurent dans les clauses finales de chaque texte.","en":"Deposit and entry into force are distinct steps. Each instrument sets out its own conditions."}, lang)}</Prose>
            </AfricanCounterpoint>
          </div>
        )}

        {activeSdgzTab === 'gcm' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="institutional-intro flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
              <div className="institutional-copy"><img className="institutional-logo" src="/logos/iom.png" alt="OIM / IOM" loading="lazy"/><Prose className="text-slate-700 text-sm leading-relaxed" lang={lang}>{text.sdg_section.gcm_desc}</Prose></div>
              <a href="https://www.iom.int/global-compact-migration" target="_blank" rel="noopener noreferrer" className="institutional-link">
                <span>{text.sdg_section.link_text}</span><ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <AfricanCounterpoint anchor="gcm-legal"
              lang={lang}
              accent="var(--accent-2)"
              title={tr({"fr": "Portée juridique du Pacte", "en": "Legal status of the Compact"},lang)}
              sources={[
                { label: tr({ fr: "Pacte mondial pour des migrations sûres, ordonnées et régulières — document final (par. 15 et 49)", en: "Global Compact for Safe, Orderly and Regular Migration — final outcome document (paras. 15 and 49)" }, lang),
                  url: "https://documents.un.org/doc/undoc/gen/n18/451/98/pdf/n1845198.pdf" },
                { label: tr({ fr: "Assemblée générale des Nations unies, résolution 73/195 (19 décembre 2018)", en: "United Nations General Assembly, resolution 73/195 (19 December 2018)" }, lang),
                  url: "https://www.iom.int/resources/global-compact-safe-orderly-and-regular-migration-res-73-195" },
                { label: tr({ fr: "Réseau des Nations unies sur les migrations — Forum d’examen des migrations internationales 2026", en: "UN Network on Migration — International Migration Review Forum 2026" }, lang),
                  url: "https://migrationnetwork.un.org/international-migration-review-forum-2026" },
              ]}
            >
              <Prose className="text-start" lang={lang}>{tr({ fr: "Le Pacte constitue un cadre de coopération juridiquement non contraignant : il ne crée pas, à lui seul, de nouvelles obligations juridiquement contraignantes ; les engagements internationaux existants des États demeurent applicables. Le texte le dit lui-même — « son autorité repose sur son caractère consensuel, sa crédibilité, l’appropriation collective, la mise en œuvre conjointe, le suivi et l’examen ».", en: "The Compact is a non-legally binding cooperative framework: it does not itself create new legally binding obligations; states’ existing international obligations continue to apply. The text states that \"its authority rests on its consensual nature, credibility, collective ownership, joint implementation, follow-up and review\"." }, lang)}</Prose>

              <div className="aparte">
                <p className="surtitre">
                  {tr({ fr: "Principe de souveraineté nationale (par. 15)", en: "National sovereignty principle (para. 15)" }, lang)}
                </p>
                <Prose className="text-[13px] text-slate-600 leading-relaxed" lang={lang}>{tr({ fr: "« Le Pacte mondial réaffirme le droit souverain des États de définir leur politique migratoire nationale et leur prérogative de gouverner les migrations relevant de leur juridiction, en conformité avec le droit international. »", en: "\"The Global Compact reaffirms the sovereign right of States to determine their national migration policy and their prerogative to govern migration within their jurisdiction, in conformity with international law.\"" }, lang)}</Prose>
                <Prose className="text-xs text-slate-500 mt-3 leading-relaxed" lang={lang}>{tr({ fr: "Le principe de souveraineté laisse aux États une marge d’appréciation dans le respect du droit international. L’application de chaque mesure doit être appréciée au regard de l’ensemble des obligations pertinentes.", en: "The sovereignty principle leaves states a margin of discretion within international law. Each measure must be assessed against all relevant obligations." }, lang)}</Prose>
              </div>

              <EditorialDepth title={L("Les dix principes directeurs (par. 15)","Ten guiding principles (para. 15)")}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                  {(tr({ fr: [
                    ["Centré sur les personnes", "traite les migrants comme des sujets de droit"],
                    ["Coopération internationale", "aucun État ne peut traiter seul un phénomène transnational"],
                    ["Souveraineté nationale", "le droit de définir sa politique migratoire est réaffirmé"],
                    ["État de droit et régularité de la procédure", "accès à la justice à tous les stades"],
                    ["Développement durable", "adossé à l’Agenda 2030"],
                    ["Droits humains", "non-régression et non-discrimination, quel que soit le statut"],
                    ["Prise en compte du genre", "sortir du prisme de la seule victimité pour les femmes migrantes"],
                    ["Prise en compte de l’enfance", "intérêt supérieur de l’enfant comme considération primordiale"],
                    ["Approche pangouvernementale", "cohérence horizontale et verticale entre secteurs et niveaux"],
                    ["Approche pansociétale", "migrants, diasporas, société civile, université, secteur privé, syndicats"],
                  ], en: [
                    ["People-centred", "treats migrants as bearers of rights"],
                    ["International cooperation", "no state can address a transnational phenomenon alone"],
                    ["National sovereignty", "the right to determine migration policy is reaffirmed"],
                    ["Rule of law and due process", "access to justice at every stage"],
                    ["Sustainable development", "rooted in the 2030 Agenda"],
                    ["Human rights", "non-regression and non-discrimination, whatever the status"],
                    ["Gender-responsive", "moving away from a victimhood-only lens on migrant women"],
                    ["Child-sensitive", "the best interests of the child as a primary consideration"],
                    ["Whole-of-government", "horizontal and vertical coherence across sectors and levels"],
                    ["Whole-of-society", "migrants, diasporas, civil society, academia, private sector, unions"],
                  ] }, lang)).map(([name, gloss], i) => (
                    <div key={i} className="flex gap-2.5 py-1.5" style={{ borderBottom: '1px solid var(--rule)' }}>
                      <span className="shrink-0 text-[11px] font-bold tabular-nums pt-px" style={{ color: 'var(--accent-2)' }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[13px] leading-snug">
                        <span className="font-semibold text-slate-800">{name}</span>
                        <span className="text-slate-500"> — {gloss}</span>
                      </span>
                    </div>
                  ))}
                </div>
                <Prose className="text-xs text-slate-500 mt-3 leading-relaxed text-start" lang={lang}>{tr({ fr: "Ces dix principes forment la grille d’interprétation des 23 objectifs qui suivent, et aucun objectif ne se lit indépendamment d’eux. Comme le Pacte n’impose ni hiérarchie entre les principes ni méthode d’arbitrage lorsqu’ils entrent en tension, deux États peuvent appliquer le même objectif de bonne foi et parvenir à des politiques opposées, selon le principe auquel ils donnent le pas.", en: "These ten principles form the interpretive grid for the 23 objectives that follow, and no objective can be read independently of them. Since the Compact sets neither a hierarchy among the principles nor a method for arbitrating between them when they pull in opposite directions, two states may apply the same objective in good faith and arrive at opposed policies, depending on which principle they let prevail." }, lang)}</Prose>
              </EditorialDepth>


            </AfricanCounterpoint>

            <section className="objective-register" aria-labelledby="gcm-objectives-title">
              <h2 id="gcm-objectives-title">{L('Les 23 objectifs du Pacte','The 23 Compact objectives')}</h2>
              <p>{readingFor('gcm',lang).body} {readingFor('gcm',lang).question}</p><Sources lang={lang} items={readingFor('gcm',lang).refs}/><ol className="objective-list">
                {text.sdg_section.gcm_objectives_list.map((obj, idx) => (
                  <li key={obj.num}>
                    <span className="objective-number" aria-hidden="true">{String(idx+1).padStart(2,'0')}</span>
                    <div>
                      <h3>{obj.title}</h3>
                      <p>{obj.desc}</p>

                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <AfricanCounterpoint anchor="gcm-african-position"
              lang={lang}
              institution={{src:"/logos/au-display.webp",name:tr({fr:"Union africaine (repère institutionnel)",en:"African Union (institutional reference)"},lang)}}
              title={tr({"fr": "La position africaine commune sur le Pacte migratoire", "en": "The Common African Position on the Global Compact for Migration"},lang)}
              sources={[
                { label: tr({ fr: "Union africaine — « Draft Common African Position (CAP) on the Global Compact for Safe, Orderly and Regular Migration », octobre 2017 (document de travail, Addis-Abeba)", en: "African Union — \"Draft Common African Position (CAP) on the Global Compact for Safe, Orderly and Regular Migration\", October 2017 (working document, Addis Ababa)" }, lang),
                  url: "https://au.int/sites/default/files/newsevents/workingdocuments/33023-wd-english_common_african_position_on_gcom.pdf" },
                { label: tr({ fr: "Union africaine — Revue régionale africaine de la mise en œuvre du Pacte mondial sur les migrations (2021)", en: "African Union — Africa Regional Review of the Implementation of the Global Compact on Migration (2021)" }, lang),
                  url: "https://au.int/en/newsevents/20210826/africa-regional-review-implementation-global-compact-migration" },
                { label: tr({ fr: "Union africaine — Validation du plan d’action pour la mise en œuvre du GCM en Afrique (communiqué, 28 août 2024)", en: "African Union — Senior officers validate the action plan for GCM implementation in Africa (press release, 28 August 2024)" }, lang),
                  url: "https://au.int/en/pressreleases/20240828/senior-officers-validate-action-plan-gcm-implementation-africa" },
              ]}
            >
              <Prose className="text-start" lang={lang}>{tr({ fr: "Un an avant l’adoption du Pacte de Marrakech, l’Union africaine se dote d’une Position africaine commune. Élaborée en octobre 2017 sous le mot d’ordre « One Africa, One Voice, One Message », elle est portée devant les sessions ordinaires de 2018 du Conseil exécutif et de la Conférence. Cette position commune visait à coordonner les négociations des États africains sur le futur instrument mondial.", en: "A year before the Marrakech Compact was adopted, the African Union produced a Common African Position (CAP). It was drafted in October 2017 under the motto \"One Africa, One Voice, One Message\", and brought before the 2018 ordinary sessions of the Executive Council and the Assembly. The common position was intended to coordinate African states’ negotiations on the future global instrument." }, lang)}</Prose>

              <div className="aparte">
                <Prose className="text-[13px] text-slate-600 leading-relaxed" lang={lang}>{tr({ fr: "« L’adoption d’une Position africaine commune sur le Pacte mondial sur les migrations sera guidée par le fait que la mobilité humaine et la libre circulation de toutes les personnes à l’intérieur du continent constituent l’un des piliers d’une Afrique intégrée. » (PAC, § 1.6)", en: "\"The adoption of a Common African Position on the Global Compact on Migration will be guided by the fact that human mobility and free movement of all persons within the continent constitute one of the pillars of an integrated Africa.\" (CAP, § 1.6)" }, lang)}</Prose>
              </div>

              <div>
                <p className="surtitre">
                  {tr({ fr: "Les six domaines thématiques de la Position", en: "The six thematic areas of the Position" }, lang)}
                </p>
                <ol className="space-y-2">
                  {(tr({ fr: [
                    "Agir sur les moteurs de la migration — effets du changement climatique, catastrophes naturelles, crises d’origine humaine, inégalités de genre et autres.",
                    "Droits humains de tous les migrants — inclusion sociale, cohésion, lutte contre le racisme, la xénophobie et les discriminations.",
                    "Trafic de migrants, traite des personnes et formes contemporaines d’esclavage.",
                    "Coopération internationale et gouvernance des migrations — synergies entre États membres, harmonisation de la gestion des frontières et des données.",
                    "Migration irrégulière et voies régulières — créer les canaux dont l’absence pousse vers les routes dangereuses.",
                    "Contributions des migrants et des diasporas — y compris des femmes et des jeunes — aux pays d’origine, de transit et d’accueil.",
                  ], en: [
                    "Addressing the drivers of migration — adverse effects of climate change, natural disasters, human-made crises, gender and other inequalities.",
                    "Human rights of all migrants — social inclusion, cohesion, and countering racism, xenophobia and discrimination.",
                    "Smuggling of migrants, trafficking in persons and contemporary forms of slavery.",
                    "International cooperation and governance of migration — synergies among member states, harmonised border management and data.",
                    "Irregular migration and regular pathways — creating the channels whose absence pushes people onto dangerous routes.",
                    "Contributions of migrants and diasporas — including women and youth — to countries of origin, transit and destination.",
                  ] }, lang)).map((t, i) => (
                    <li key={i} className="flex gap-3 text-[13px] leading-relaxed">
                      <span className="shrink-0 font-serif font-bold tabular-nums" style={{ color: 'var(--accent-deep)' }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-slate-700">{t}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <Prose lang={lang}>{L("Ces six domaines correspondent à la structure thématique du Pacte mondial et y inscrivent les priorités africaines.","These six areas correspond to the Global Compact’s thematic structure and reflect African priorities.")}</Prose>
              <section id="gcm-followup" className="dossier-anchor"><h3>{L('Adoption et mise en œuvre','Adoption and implementation')}</h3>
              <CounterpointFacts items={[
                { when: tr({ fr: "10 déc. 2018", en: "10 Dec. 2018" }, lang), what: tr({ fr: "Adoption à la conférence intergouvernementale de Marrakech.", en: "Adoption at the intergovernmental conference in Marrakech." }, lang)},
                { when: tr({ fr: "19 déc. 2018", en: "19 Dec. 2018" }, lang), what: tr({ fr: "Entérinement par l’Assemblée générale (résolution 73/195) : 152 pour, 5 contre, 12 abstentions.", en: "Endorsement by the General Assembly (resolution 73/195): 152 in favour, 5 against, 12 abstentions." }, lang)},
                { when: tr({ fr: "16-20 mai 2022", en: "16-20 May 2022" }, lang), what: tr({ fr: "Premier Forum d’examen des migrations internationales (FEMI), à New York. Prévu au paragraphe 49 du Pacte, il en est la principale plateforme intergouvernementale de suivi, réunie tous les quatre ans.", en: "First International Migration Review Forum (IMRF), New York. Provided for in paragraph 49 of the Compact, it is its primary intergovernmental follow-up platform, convened every four years." }, lang)},
                { when: tr({ fr: "5-8 mai 2026", en: "5-8 May 2026" }, lang), what: tr({ fr: "Deuxième FEMI, à New York. Les examens régionaux l’alimentent — celui de l’Afrique a été conduit par l’UA en 2021.", en: "Second IMRF, New York. Regional reviews feed into it — Africa’s was conducted by the AU in 2021." }, lang)},
              ]} />
              <Prose lang={lang}>{L("En Afrique, à la revue régionale de 2021 ont succédé la validation du plan d’action continental au niveau des hauts fonctionnaires en août 2024, puis son adoption par le CTS-MRIDP lors de sa cinquième session en novembre 2025.","In Africa, the 2021 regional review was followed by validation of the continental action plan by senior officials in August 2024 and its adoption by the STC-MRIDP at its fifth session in November 2025.")}</Prose></section>

            </AfricanCounterpoint>
          </div>
        )}

        {activeSdgzTab === 'gcr' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="institutional-intro flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
              <div className="institutional-copy"><img className="institutional-logo" src="/logos/unhcr.svg" alt="HCR / UNHCR" loading="lazy"/><Prose className="text-slate-700 text-sm leading-relaxed" lang={lang}>{text.sdg_section.gcr_desc}</Prose></div>
              <a href="https://globalcompactrefugees.org/about-digital-platform/global-compact-refugees" target="_blank" rel="noopener noreferrer" className="institutional-link">
                <span>{text.sdg_section.link_text}</span><ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <section id="gcr-objectives-title" className="dossier-anchor space-y-4"><h2 className="font-serif font-bold text-xl md:text-2xl text-slate-900 leading-snug">
              {tr({ fr: "Objectifs du Pacte et responsabilités des pays d’accueil",
                    en: 'Compact objectives and responsibilities of host countries' }, lang)}
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed mt-2">{L('Le nombre de réfugiés accueillis ne mesure pas le partage des responsabilités, qui suppose aussi de documenter les financements locaux, le coût des services et l’accès au travail.','Refugee counts do not measure responsibility sharing, which also requires evidence on local funding, service costs and access to employment.')}</p><ol className="objective-list objective-list--refugees">
              {text.sdg_section.gcr_objectifs.map((obj, idx) => (
                <li key={idx}><div>
                  <h3 className="font-serif font-bold text-slate-900 text-base mb-2">{obj.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{obj.desc}</p>
                  
                </div></li>
              ))}
            </ol></section>

            <AfricanCounterpoint anchor="gcr-african-context"
              lang={lang}
              institution={{src:"/logos/au-display.webp",name:tr({fr:"Union africaine (repère institutionnel)",en:"African Union (institutional reference)"},lang)}}
              title={tr({fr:"Les motifs de protection ajoutés par la Convention de l’OUA de 1969",en:"Additional grounds for protection under the 1969 OAU Convention"},lang)}
              sources={[
                { label: tr({ fr: "OUA — Convention régissant les aspects propres aux problèmes des réfugiés en Afrique (Addis-Abeba, 10 septembre 1969 ; entrée en vigueur le 20 juin 1974)", en: "OAU — Convention Governing the Specific Aspects of Refugee Problems in Africa (Addis Ababa, 10 September 1969; entered into force 20 June 1974)" }, lang),
                  url: "https://au.int/en/treaties/oau-convention-governing-specific-aspects-refugee-problems-africa" },
                { label: tr({ fr: "UA — Convention de Kampala sur la protection et l’assistance aux personnes déplacées internes (2009)", en: "AU — Kampala Convention on the Protection and Assistance of Internally Displaced Persons (2009)" }, lang),
                  url: "https://au.int/en/treaties/african-union-convention-protection-and-assistance-internally-displaced-persons-africa" },
                { label: tr({ fr: "HCR — Global Trends : Forced Displacement (édition 2025)", en: "UNHCR — Global Trends: Forced Displacement (2025 edition)" }, lang),
                  url: "https://www.unhcr.org/global-trends" },
              ]}
            >
              <Prose className="text-start" lang={lang}>{tr({ fr: "Le Pacte mondial sur les réfugiés date de 2018. La Convention de l’OUA sur les réfugiés date de 1969 : un demi-siècle plus tôt, et avec une définition plus large que celle de Genève. La Convention de 1951 repose notamment sur une crainte fondée de persécution pour les motifs énumérés à l’article 1A(2). L’article I(2) du texte africain élargit aussi la définition aux personnes contraintes de quitter leur résidence habituelle et de chercher refuge hors de leur pays d’origine ou de nationalité, notamment à la suite d’événements troublant gravement l’ordre public. Les critères applicables et les procédures nationales déterminent l’accès à la protection.", en: "The Global Compact on Refugees dates from 2018. The OAU Refugee Convention dates from 1969: half a century earlier, and with a broader definition than Geneva’s. Where the 1951 Convention requires a well-founded fear of persecution for the grounds listed in Article 1A(2), Article I(2) of the African text also extends the definition to people compelled to leave their habitual residence to seek refuge outside their country of origin or nationality, including owing to events seriously disturbing public order. Applicable criteria and national procedures shape access to protection." }, lang)}</Prose>

              <CounterpointFacts items={[
                { when: "1969", what: tr({ fr: "Convention de l’OUA, adoptée à Addis-Abeba le 10 septembre — définition élargie du réfugié, en vigueur depuis le 20 juin 1974.", en: "OAU Convention, adopted in Addis Ababa on 10 September — broadened refugee definition, in force since 20 June 1974." }, lang)},
                { when: "2006–2008", what: tr({ fr: "Pacte et protocole de la CIRGL sur les déplacements internes, adoptés en 2006, entrés en vigueur en 2008.", en: "ICGLR Pact and Protocol on Internal Displacement, adopted in 2006 and in force since 2008." },lang)},
                { when: "2009", what: tr({ fr: "Convention de Kampala : premier traité contraignant à l’échelle d’un continent consacré aux personnes déplacées internes, dans le prolongement du protocole CIRGL de 2006.", en: "Kampala Convention: first continent-wide binding treaty dedicated to internally displaced persons, building on the ICGLR protocol of 2006." }, lang)},
                { when: "2017", what: tr({ fr: "Déploiement du CRRF, le cadre d’action qui préfigure le Pacte mondial ; ses situations d’application initiales sont très majoritairement africaines (l’Éthiopie le lance le 28 novembre 2017).", en: "Roll-out of the CRRF, the framework that prefigured the Global Compact; its initial application situations are overwhelmingly African (Ethiopia launches it on 28 November 2017)." }, lang)},
                { when: "2018", what: tr({ fr: "Pacte mondial sur les réfugiés — il érige en principe un partage des charges que le continent assumait déjà.", en: "Global Compact on Refugees — it turns into a principle a sharing of responsibility the continent was already carrying." }, lang)},
              ]} />

              <Prose className="text-start" lang={lang}>{tr({"fr":"La Convention de 1969 et le Pacte mondial sur les réfugiés abordent le partage des responsabilités dans des cadres juridiques différents. Le premier texte lie les États parties. Le Pacte organise une coopération volontaire.","en":"The 1969 Convention binds its parties. The Global Compact on Refugees provides a framework for voluntary cooperation on responsibility sharing."}, lang)}</Prose>
            </AfricanCounterpoint>
          </div>
        )}

        {/* ============================================================== */}
        {/* Rendu des Onglets Africains (UA, CER) */}
        {/* ============================================================== */}
        {activeSdgzTab === 'au' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <section id="au-instruments" className="treaty-register dossier-anchor" aria-labelledby={L("traites-et-politiques-de-lunion-africaine","african-union-treaties-and-policies")}>
              <h2 id={L("traites-et-politiques-de-lunion-africaine","african-union-treaties-and-policies")}>{tr({"fr": "Traités et cadres : dispositions et portée", "en": "Treaties and frameworks: provisions and scope"},lang)}</h2>
              <Prose lang={lang} className="text-sm">{tr({"fr": "L’Union africaine a succédé à l’Organisation de l’unité africaine en 2002. Les textes juridiques et les programmes de coopération sont présentés selon leur portée.", "en": "The African Union succeeded the Organization of African Unity in 2002. Legal instruments and cooperation programmes are presented according to their scope."},lang)}</Prose>

                <div className="treaty-register-list">
                  <article id="au-mpfa" className="treaty-row dossier-anchor">
                    <div className="treaty-overview">
                      <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">{L('Cadre politique continental','Continental policy framework')}</span>
                      <h3 className="font-bold text-slate-900 text-lg mb-2 leading-tight">{tr(MPFA.title,lang)}</h3>
                      <Prose className="text-xs text-slate-600 leading-relaxed" lang={lang}>{tr(MPFA.desc,lang)}</Prose>
                    </div>
                    <div className="treaty-art">
                      <Prose className="text-sm leading-relaxed" lang={lang}>{tr(MPFA.detail,lang)}</Prose>
                      <Sources lang={lang} items={[{label:L('Cadre officiel et plan d’action','Official framework and action plan'),url:tr(MPFA.source,lang)}]}/>
                    </div>
                  </article>
                  {auFrameworks.map((fw, idx) => (
                    <article key={idx} className="treaty-row">
                      <div className="treaty-overview">
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/50 px-2 py-0.5 rounded border border-emerald-200 uppercase tracking-widest inline-block mb-2">
                          {tr(fw.tag, lang)}
                        </span>
                        <h3 className="font-bold text-slate-900 text-lg mb-2 leading-tight">{tr(fw.title, lang)}</h3>
                        <Prose className="text-xs text-slate-600 leading-relaxed" lang={lang}>{tr(fw.desc, lang)}</Prose>
                        {fw.stats && fw.stats.map((stat, sIdx) => {
                            const inForce = Boolean(stat.effectiveDate);
                          const textColor = inForce ? 'text-emerald-700' : 'text-rose-700';
                          return (
                            <div key={sIdx} className="mt-4 pt-4 border-t border-slate-200">
                              <div className="flex items-baseline justify-between gap-2 mb-1.5 flex-wrap">
                                <div className="flex items-baseline gap-2">
                                  <span className={`text-2xl font-serif font-bold ${textColor}`}>{stat.value}</span>
                                  <a className="text-xs font-bold text-slate-500" href={stat.source} target="_blank" rel="noopener noreferrer">/ {stat.total} {tr(stat.label,lang)} ↗</a>
                                </div>
                                <span className={`text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-sm border shrink-0 ${inForce ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-rose-50 border-rose-200 text-rose-700'}`}>
                                  {inForce ? tr({fr:'En vigueur depuis le ',en:'In force since '},lang)+stat.effectiveDate : tr({fr:'Seuil de 15 dépôts non atteint',en:'15-deposit threshold not reached'},lang)}
                                </span>
                              </div>

                            </div>
                          );
                        })}
                        {fw.badge && (
                          <div className="mt-4 pt-4 border-t border-slate-200">
                            <span className="inline-block text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm border bg-emerald-50 border-emerald-200 text-emerald-700">
                              {tr(fw.badge, lang)}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="treaty-art">
                        <EditorialDepth title={tr(fw.article.ref,lang)}>
                          <Prose className="text-sm font-serif text-slate-800 leading-relaxed" lang={lang}>{tr({ fr: fw.article.textFr, en: fw.article.textEn }, lang)}</Prose>
                        </EditorialDepth>
                        {fw.sourceKey?<React.Suspense fallback={null}><TreatyTextSources kind={fw.sourceKey} lang={lang}/></React.Suspense>:fw.source&&<Sources lang={lang} items={[{label:L('Document institutionnel','Institutional document'),url:fw.source}]}/>}
                      </div>
                    </article>
                  ))}
                </div>
              </section>

            <div id="au-deposit-matrix" className="dossier-anchor space-y-6">
              <AnchoringMatrix lang={lang}/>
              <AtlasJump lang={lang} layer="ratifie"/>
              <div id="au-cross-comparison" className="dossier-anchor"><GovernanceCross lang={lang}/></div>
            </div>
            <div className="space-y-6">
              <div id="au-institutions" className="dossier-anchor"><EditorialDepth continuous title={L("Institutions et programmes de mise en œuvre","Implementation institutions and programmes")}>
<div className="institution-register">
                <h3 data-chapter="" className="flex items-center text-lg font-serif font-bold text-slate-800 mb-6 border-b border-slate-100 pb-3">
                  <Landmark className="w-5 h-5 me-2 text-emerald-700" />
                 {tr({"fr": "Institutions chargées du suivi des politiques migratoires", "en": "Institutions responsible for migration policy monitoring"},lang)}
                </h3>
                <div className="institution-groups">
                  <div className="institution-group">
                    <div className="institution-group-heading">
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <h4 className="font-bold text-emerald-900">
                          {tr({ fr: "Comité technique spécialisé sur la migration, les réfugiés et les personnes déplacées (STC-MRIDPs)", en: "Specialized Technical Committee on Migration, Refugees & IDPs (STC-MRIDPs)" }, lang)}
                        </h4>
                        <span className="flex items-center gap-2 shrink-0">
                          <span className="institution-count">
                            {tr({ fr: "5 sessions depuis 2015", en: "5 sessions since 2015" }, lang)}
                          </span>
                        </span>
                      </div>
                    </div>
                    {/* Le paragraphe reste hors du bouton : ses termes de glossaire
                        sont eux-memes cliquables. */}
                    <div className="institution-group-intro"><Prose className="text-xs text-slate-700 leading-relaxed" lang={lang}>{tr({ fr: "Institué par l’article 5 de l’Acte constitutif de l’UA, ce comité technique spécialisé est l’organe politique de tutelle du régime migratoire continental. Il se réunit au niveau ministériel et technique, prépare les projets et programmes de l’Union sur les mobilités, et en supervise le suivi auprès du Conseil exécutif. C’est devant ce circuit de reddition de comptes que l’Observatoire africain des migrations (OAM) rend compte de ses travaux.", en: "Established under Article 5 of the AU Constitutive Act, this Specialized Technical Committee is the political oversight organ of the continental migration regime. It meets at ministerial and technical level, prepares the Union’s migration-related projects and programmes, and supervises their follow-up before the Executive Council. It is before this accountability circuit that the African Migration Observatory (AMO) reports on its work." }, lang)}</Prose>
                    </div>

                      <EditorialDepth title={L("Chronologie des sessions","Session chronology")}>
                      <ul className="institution-sessions">
                        {stcSessions.map((s, idx) => (
                          <li key={idx} className="institution-session">
                            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                              <span className="font-bold text-slate-900 text-xs">{tr(s.num, lang)} — {tr(s.date, lang)}</span>
                              <span className="surtitre">{tr(s.format, lang)}</span>
                            </div>
                            <Prose className="institution-focus" lang={lang}>{tr(s.focus, lang)}</Prose>
                            <Prose className="text-xs text-slate-600 leading-relaxed" lang={lang}>{tr(s.outcome, lang)}</Prose>
                          </li>
                        ))}
                      </ul>
                      </EditorialDepth>

                  </div>
                  <div id="au-pafom" className="institution-group dossier-anchor">
                    <div className="institution-group-heading">
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <h4 className="font-bold text-amber-900">
                          {tr(PAFOM.title,lang)}
                        </h4>
                        <span className="flex items-center gap-2 shrink-0">
                          <span className="institution-count">
                            {tr({ fr: "9 sessions depuis 2015", en: "9 sessions since 2015" }, lang)}
                          </span>
                        </span>
                      </div>
                    </div>
                    {/* Le paragraphe reste hors du bouton : ses termes de glossaire
                        sont eux-memes cliquables. */}
                    <div className="institution-group-intro">
                      <Prose className="text-xs text-slate-700 leading-relaxed" lang={lang}>{tr(PAFOM.desc,lang)}</Prose>
                      <Prose className="text-xs text-slate-700 leading-relaxed" lang={lang}>{tr(PAFOM.detail,lang)}</Prose>
                      <Sources lang={lang} items={[{label:L('Union africaine · PAFoM','African Union · PAFoM'),url:tr(PAFOM.source,lang)},{label:L('UA · Termes de référence PAFoM V, p. 2','AU · PAFoM V terms of reference, p. 2'),url:'https://au.int/sites/default/files/newsevents/workingdocuments/37266-wd-5th_pafom_-_terms_of_reference-_english.pdf#page=2'},{label:L('OIM · Réunions de 2015–2016, pp. 38–39','IOM · 2015–2016 meetings, pp. 38–39'),url:'https://www.iom.int/sites/default/files/our_work/ICP/RCP/2016/Compendium-of-updates-from-interstate-consultation-mechanisms-for-6th-GRCP-Meeting-Final.pdf#page=38'},{label:L('UA · Communiqué PAFoM IX','AU · PAFoM IX press release'),url:'https://au.int/en/pressreleases/20251216/digital-borders-one-africa-pafom-ix-charts-new-course-seamless-mobility'}]}/>
                    </div>

                      <EditorialDepth title={L("Chronologie des sessions","Session chronology")}>
                      <ul className="institution-sessions">
                        {pafomSessions.map((s, idx) => (
                          <li key={idx} className="institution-session">
                            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                              <span className="font-bold text-slate-900 text-xs">{s.num} — {tr(s.date, lang)}</span>
                            </div>
                            <Prose className="institution-focus" lang={lang}>{tr(s.focus, lang)}</Prose>
                            <Prose className="text-xs text-slate-600 leading-relaxed" lang={lang}>{tr(s.outcome, lang)}</Prose>
                          </li>
                        ))}
                      </ul>
                      </EditorialDepth>

                  </div>
                </div>
              </div>

              {/* ------- Quand le droit bloque -------
                  JLMP et les partenariats de competences sont les deux cartes
                  d'un meme temps de l'argument. Sans ce titre elles tombaient
                  sous « Qui decide », qui ne parle pas d'elles. */}
              <h3 data-chapter="" className="flex items-center text-lg font-serif font-bold text-slate-800 mb-6 border-b border-slate-100 pb-3">
                <Briefcase className="w-5 h-5 me-2 text-blue-700" />
                 {tr({"fr": "Coopération sur le travail et les compétences", "en": "Cooperation on labour and skills"},lang)}
              </h3>

              {/* JLMP */}
              <div className="programme-register">
                <div className="flex items-start gap-4 mb-5">
                  <Activity className="w-6 h-6 text-blue-600 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-blue-900">{tr({ fr: "Le Programme conjoint sur la migration de main-d’œuvre (JLMP)", en: "The Joint Labour Migration Programme (JLMP)" }, lang)}</h3>
              <Prose className="text-sm" lang={lang}>{tr({"fr": "La Commission de l’Union africaine, l’OIT, l’OIM et la CEA travaillent ensemble sur la reconnaissance des compétences, la portabilité des droits à la sécurité sociale, le recrutement équitable et la protection des travailleurs migrants.", "en": "The African Union Commission, ILO, IOM and ECA work together on skills recognition, portability of social security rights, fair recruitment and the protection of migrant workers."},lang)}</Prose>
                  </div>
                </div>
                <div className="programme-detail">
                  <span className="surtitre text-blue-600">{tr({ fr: "Trois phases, et une évaluation indépendante entre les deux dernières", en: "Three phases, and an independent evaluation between the last two" }, lang)}</span>
                  <Prose className="text-xs text-blue-900 leading-relaxed" lang={lang}>{tr({ fr: "Déploiement ciblé dans cinq États membres — Cameroun, Côte d’Ivoire, Éthiopie, Malawi, Maroc — et deux CER partenaires, la CEEAC et le COMESA. JLMP Action s’est achevée en décembre 2024, JLMP Lead en juin 2025 ; les deux ont fait l’objet d’une évaluation indépendante conjointe portant sur juin 2021 – juin 2025. Le déploiement, lui, était un choix pilote, financé par la SIDA depuis la phase « JLMP Priority » en 2018.\n\nUne troisième phase a été lancée le 30 avril 2026 à Addis-Abeba, dotée de 16 millions de dollars et portée par la Commission de l’Union africaine avec l’OIM, l’OIT et la GIZ.", en: "Targeted rollout in five member states — Cameroon, Côte d’Ivoire, Ethiopia, Malawi, Morocco — and two partner RECs, ECCAS and COMESA. JLMP Action closed in December 2024, JLMP Lead in June 2025; both were covered by a joint independent evaluation running from June 2021 to June 2025. The rollout itself was a pilot approach, funded by SIDA since the \"JLMP Priority\" phase in 2018.\n\nA third phase was launched on 30 April 2026 in Addis Ababa, endowed with USD 16 million and carried by the African Union Commission with IOM, ILO and GIZ." }, lang)}</Prose>
                </div>

              {/* Les partenariats de compétences étaient une carte de plus, juste
                  sous le JLMP et dans une troisième couleur. Ce sont deux
                  programmes de la même politique : ils tiennent sous un seul toit,
                  séparés par un filet. Les organes de pilotage et les agences,
                  eux, restent des blocs à part — tout fondre en un seul pavé
                  reviendrait à remplacer le morcellement par l’entassement. */}
              <div className="programme-partnerships">
                <div className="flex items-start gap-4 mb-5">
                  <Briefcase className="w-6 h-6 text-teal-700 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-teal-900">{tr({ fr: "Partenariats de compétences", en: "Skills partnerships" }, lang)}</h3>
                    <Prose className="text-xs text-teal-900 leading-relaxed" lang={lang}>{tr({ fr: "Au-delà des cadres continentaux, des accords bilatéraux appliquent déjà le modèle du « partenariat de compétences » entre États africains et européens. La formation y est financée conjointement avant le départ, de sorte que le pays d’origine reçoit une part de la valeur créée par la qualification, au lieu de la perdre entièrement au moment du départ. Le dispositif n’en est plus au stade de la proposition : il est documenté sur des promotions achevées.", en: "Beyond continental frameworks, bilateral agreements are already applying the \"skills partnership\" model between African and European states. Training is jointly funded before departure, so that the country of origin receives a share of the value the qualification creates instead of losing all of it at the moment of departure. The arrangement is no longer at the proposal stage: it is documented on completed cohorts." }, lang)}</Prose>
                  </div>
                </div>
                <div className="editorial-columns">
                  <div className="editorial-column">
                    <span className="surtitre surtitre--accent">{tr({ fr: "PALIM — Maroc ↔ Belgique (depuis 2019)", en: "PALIM — Morocco ↔ Belgium (since 2019)" }, lang)}</span>
                    <Prose className="text-xs text-teal-900 leading-relaxed" lang={lang}>{tr({ fr: "120 diplômés formés aux métiers du numérique, dont 40 sont partis travailler en Flandre et 80 sont restés au Maroc. Cette répartition décrit la mise en œuvre du dispositif ; elle ne mesure pas son impact économique ou professionnel.", en: "120 graduates trained in digital occupations, of whom 40 went to work in Flanders and 80 stayed in Morocco. This split describes programme delivery; it does not measure economic or employment impact." }, lang)}</Prose>
                  </div>
                  <div className="editorial-column">
                    <span className="surtitre surtitre--accent">{tr({ fr: "THAMM / THAMM Plus (2019-2027)", en: "THAMM / THAMM Plus (2019-2027)" }, lang)}</span>
                    <Prose className="text-xs text-teal-900 leading-relaxed" lang={lang}>{tr({ fr: "Développement de compétences en Égypte, au Maroc et en Tunisie, avec des passerelles de mobilité vers la Belgique, la France et l’Allemagne.", en: "Skills development in Egypt, Morocco, and Tunisia, with mobility pathways to Belgium, France, and Germany." }, lang)}</Prose>
                  </div>
                  <div className="editorial-column">
                    <span className="surtitre surtitre--accent">{tr({ fr: "Sénégal / Ghana ↔ Allemagne (dès 2026)", en: "Senegal / Ghana ↔ Germany (from 2026)" }, lang)}</span>
                    <Prose className="text-xs text-teal-900 leading-relaxed" lang={lang}>{tr({ fr: "Formation professionnelle dans le secteur du bâtiment, avec un premier départ de candidats prévu durant l’été 2026.", en: "Vocational training in the construction sector, with the first candidates' departure planned for summer 2026." }, lang)}</Prose>
                  </div>
                </div>
              </div>
              </div>

              {/* Agences et Infrastructures */}
              <div className="institution-agencies">
                <h3 className="flex items-center gap-2">
                  <Database className="w-5 h-5 me-2 text-indigo-700" />
                  {tr({fr:"Institutions africaines chargées des migrations et des statistiques",en:"African institutions working on migration and statistics"},lang)}
                </h3>
                <div className="agency-directory">
                  <AuAgencyCard
                    lang={lang}
                    acronym={tr({ fr: "OAM", en: "AMO" }, lang)}
                    fullName={tr({ fr: "Observatoire africain des migrations", en: "African Migration Observatory" }, lang)}
                    seat={tr({ fr: "Rabat, Maroc", en: "Rabat, Morocco" }, lang)}
                    founded={tr({ fr: "créé 2018 — lancé 2020", en: "created 2018 — launched 2020" }, lang)}
                    source={{ url: "https://amo.au.int/en", label: tr({ fr: "Site de l’OAM", en: "AMO website" }, lang)}}
                  >
                    {tr({"fr": "L’Observatoire rassemble les données migratoires des États africains et travaille avec les organismes nationaux pour rendre leurs statistiques comparables.", "en": "The Observatory brings together migration data from African states and works with national agencies to make their statistics comparable."},lang)}
                  </AuAgencyCard>

                  <AuAgencyCard
                    lang={lang}
                    acronym={tr({ fr: "CERSM / ACSRM", en: "ACSRM" }, lang)}
                    fullName={tr({ fr: "Centre d’études et de recherche sur les migrations", en: "African Centre for the Study and Research on Migration" }, lang)}
                    seat={tr({ fr: "Bamako, Mali", en: "Bamako, Mali" }, lang)}
                    founded={tr({ fr: "décidé 2020 — lancé 2021", en: "decided 2020 — launched 2021" }, lang)}
                    source={{ url: "https://www.au.int/sites/default/files/decisions/46189-EX_CL_Decisions_E.pdf#page=38", label: tr({ fr: "Conseil exécutif · décision 1324, §9", en: "Executive Council · Decision 1324, §9" }, lang)}}
                  >
                    {tr({"fr": "Le Centre publie les African Migration Policy Briefs et accompagne les États et les communautés régionales dans le suivi des politiques migratoires.", "en": "The Centre publishes African Migration Policy Briefs and helps states and regional communities monitor migration policies."},lang)}
                  </AuAgencyCard>

                  <AuAgencyCard
                    lang={lang}
                    acronym="COC"
                    fullName={tr({ fr: "Centre opérationnel continental de Khartoum", en: "Continental Operational Centre in Khartoum" }, lang)}
                    seat={tr({ fr: "Siège statutaire : Khartoum ; relocalisation intérimaire au siège UA signalée en février 2026", en: "Statutory seat: Khartoum; interim relocation to AU headquarters reported in February 2026" }, lang)}
                    founded={tr({ fr: "statut propre", en: "own statute" }, lang)}
                    source={{ url: "https://www.au.int/sites/default/files/decisions/46189-EX_CL_Decisions_E.pdf#page=38", label: tr({ fr: "Conseil exécutif · décision 1324, §9", en: "Executive Council · Decision 1324, §9" }, lang)}}
                  >
                    {tr({"fr": "Le Centre a pour mandat de faciliter la coopération policière entre États africains contre la traite des personnes et le trafic illicite de migrants.", "en": "The Centre’s mandate is to facilitate police cooperation among African states against human trafficking and migrant smuggling."},lang)}
                  </AuAgencyCard>

                  <AuAgencyCard
                    lang={lang}
                    acronym="AIR"
                    fullName={tr({ fr: "Institut africain pour les transferts de fonds", en: "African Institute for Remittances" }, lang)}
                    seat={tr({ fr: "Nairobi, Kenya", en: "Nairobi, Kenya" }, lang)}
                    founded="2014"
                    source={{ url: "https://au.int/en/sa/air", label: tr({ fr: "Fiche AIR (UA)", en: "AIR page (AU)" }, lang)}}
                  >
                    {tr({"fr": "L’Institut aide les États à mieux mesurer les transferts de fonds et à réduire les frais d’envoi vers l’Afrique et entre pays africains.", "en": "The Institute helps states measure remittances and reduce the cost of sending money to Africa and between African countries."},lang)}
                  </AuAgencyCard>

                  <AuAgencyCard
                    lang={lang}
                    acronym="STATAFRIC"
                    fullName={tr({ fr: "Institut panafricain de statistique de l’Union africaine", en: "African Union Institute for Statistics" }, lang)}
                    seat={tr({ fr: "Tunis, Tunisie", en: "Tunis, Tunisia" }, lang)}
                    founded={tr({ fr: "créé 2013 — activités 2019", en: "created 2013 — activities 2019" }, lang)}
                    source={{ url: "https://statafric.au.int/en/mandate", label: tr({ fr: "Mandat de STATAFRIC", en: "STATAFRIC mandate" }, lang)}}
                  >
                    {tr({"fr": "L’Institut coordonne les travaux des organismes nationaux de statistique pour harmoniser leurs méthodes et produire des séries comparables à l’échelle africaine.", "en": "The Institute coordinates national statistical agencies’ work to harmonise methods and produce comparable data across Africa."},lang)}
                  </AuAgencyCard>
                </div>


              </div>
</EditorialDepth></div>

            </div>
          </div>
        )}

        {activeSdgzTab === 'recs' && <div className="rec-analysis">
          <section id="rec-comparison" className="rec-chart dossier-anchor">
            <h2>{L('Comparaison des communautés économiques régionales', 'Comparison of regional economic communities')}</h2>
            <p>{L(`L’Union africaine reconnaît ${recsClasses.length} communautés économiques régionales. Leurs règles de circulation coexistent et les appartenances peuvent se chevaucher. Les conditions applicables dépendent notamment de la nationalité, de la destination, du motif du séjour et des règles nationales.`,`The African Union recognises ${recsClasses.length} regional economic communities. Their movement rules coexist, and memberships may overlap. Applicable conditions depend on nationality, destination, purpose of stay and national rules.`)} <a href="https://au.int/en/organs/recs">{L('Liste de l’UA','AU list')}</a>.</p>
            <p>{L('L’AVOI 2026 mesure les conditions d’entrée des ressortissants des 53 autres pays africains. La moyenne d’une communauté ne mesure ni la réciprocité entre ses membres ni le droit de séjour ou de travail.','AVOI 2026 measures entry requirements for nationals of the other 53 African countries. A community’s average measures neither reciprocity among its members nor rights to stay or work.')}</p>
            <p className="rec-tip">{L('Choisissez une ligne pour ouvrir la fiche. Les scores vont de 0 à 1.', 'Select a row to open its profile. Scores range from 0 to 1.')}</p>
            <div className="rec-bars">
              {recsClasses.map(r=><button key={r.id} type="button" data-rec={r.id} aria-pressed={r.id===currentRec.id}
                aria-controls="communaute" onClick={()=>selectRec(r.id)} title={tr(recFullNames[r.id],lang)}>
                <RecIdentityMark id={r.id} lang={lang}/>
                <span className="rec-track" dir="ltr" aria-hidden="true"><i style={{width:r.avoi*100+'%'}}/><b style={{left:recMean*100+'%'}}/></span>
                <span dir="ltr">{scoreText(r.avoi,lang)}</span><ArrowRight size={15} aria-hidden="true"/>
              </button>)}
            </div>
            <small className="rec-identity-note">{L('Les couleurs distinguent les institutions, pas les scores. Les logos affichés servent uniquement à leur identification ; le Hub n’est affilié à aucune d’elles. Les autres sont représentées par leur sigle.','Colours distinguish institutions, not scores. Logos are shown solely for identification; the Hub is not affiliated with any of them. The others are represented by their acronyms.')}</small>
            <p>{L('Le trait marque la moyenne des huit communautés ('+scoreText(recMean,lang)+'). Celle des 54 pays est de '+scoreText(countryMean,lang)+'. Dans le premier calcul, chaque communauté a le même poids ; '+Object.values(countryRecAffiliations).filter(ids=>ids.length>1).length+' des 54 pays appartiennent à plusieurs groupes. Dans le second, chaque pays compte une fois.',
              'The line shows the mean across the eight communities ('+scoreText(recMean,lang)+'). The mean across the 54 countries is '+scoreText(countryMean,lang)+'. Each community has equal weight in the first calculation; '+Object.values(countryRecAffiliations).filter(ids=>ids.length>1).length+' of the 54 countries belong to multiple groups. Each country counts once in the second.')}</p>
            <Sources lang={lang} items={[{label:'AfDB / AUC · Africa Visa Openness Report 2026',url:visaSource}]}/>
          </section>
          <DossierCER key={currentRec.id} lang={lang} rec={currentRec} list={recsClasses} onSelect={selectRec}/>
        </div>}

        {/* ============================================================== */}
        {/* NOUVEAU TAB 3 : ÉTATS JURIDIQUES ET MATRICE DES 54 PAYS */}
        {/* ============================================================== */}
        {activeSdgzTab === 'matrix' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <section id="stay-scope" className="stay-reading dossier-anchor">
              <h2>{L('Durées de séjour autorisées','Permitted duration of stay')}</h2>
              <Prose lang={lang}>{L('La validité du visa détermine quand on peut entrer. La durée de séjour indique combien de temps on peut rester. Un autre délai peut encadrer la demande de résidence.','Visa validity determines when you can enter. The authorised stay determines how long you can remain. A separate deadline may apply to residence applications.')}</Prose>
              <p id={L('a-propos-de-ces-donnees','about-this-data')} className="note-source">{L('Les situations varient selon la nationalité, le motif du séjour et la démarche administrative ; les durées indiquées ne sont donc pas directement comparables. Les étoiles représentent le score AVOI 2026, qui concerne les conditions de visa. Les règles applicables à un voyage doivent être confirmées auprès des autorités compétentes.','Situations vary by nationality, purpose of stay and procedure; the stated durations therefore cannot be compared directly. Stars represent the 2026 AVOI score, which concerns visa requirements. Applicable travel rules should be confirmed with the competent authorities.')}</p>
            </section>


            <div id="stay-cases" className="stay-tools dossier-anchor">
              <label className="stay-search">
                <span>{L('Rechercher un pays, une région ou une démarche','Find a country, region or procedure')}</span>
                <input type="search" value={stayFilter} onChange={e=>{setStayFilter(e.target.value);setAllStayCases(false)}} />
              </label>
              <div className="stay-toggle" role="group" aria-label={L('Présentation des cas','Case presentation')}>
                <button type="button" aria-pressed={matrixView==='table'} onClick={()=>setMatrixView('table')}><TableProperties size={16} aria-hidden="true"/>{L('Tableau','Table')}</button>
                <button type="button" aria-pressed={matrixView==='details'} onClick={()=>setMatrixView('details')}><FileText size={16} aria-hidden="true"/>{L('Fiches détaillées','Detailed entries')}</button>
              </div>
              <span role="status" className="stay-count">{stayShownCount} / {visibleCount} {L('cas affichés','cases shown')} · {visibleCount} {L('dans le CSV','in the CSV')}</span>
            </div>

            {!visibleCount&&<p role="status">{L('Aucun cas correspondant à la recherche.','No case matches the search.')} <button type="button" onClick={()=>setStayFilter('')}>{L('Effacer la recherche','Clear search')}</button></p>}
            {/* VUE : TABLEAU */}
            {matrixView === 'table' && (
              <div className="min-w-0 animate-in fade-in">
                <DataTableViewport lang={lang} className="overflow-x-auto stay-table-viewport" label={faireL(lang)('Entrée et séjour par pays','Entry and stay by country')}>
        <table className="w-full text-start">
                    {/* La légende nomme ce que le tableau montre. Elle est aussi son
                        nom accessible : sans elle, un lecteur d’écran annonce « tableau,
                        cinq colonnes » et rien d’autre. */}
                    <caption className="table-titre">
                      {/* TabGovernance compose avec `tr`, pas avec `L` : ce composant
                          ne définit pas le raccourci. */}
                      {tr({fr:'Entrée et séjour · Cas documentés par pays',en:'Entry and stay · Documented cases by country'},lang)}

                    </caption>
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-200 text-slate-600">
                        <th scope="col" className="py-4 px-4 font-bold text-[10px] uppercase tracking-widest">{tr({ fr: "Région", en: "Region" }, lang)}</th>
                        <th scope="col" className="py-4 px-4 font-bold text-[10px] uppercase tracking-widest">{tr({ fr: "Pays", en: "Country" }, lang)}</th>
                        <th scope="col" className="py-4 px-4 font-bold text-[10px] uppercase tracking-widest">{tr({ fr: "Repère", en: "Reference" }, lang)}</th>
                        <th scope="col" className="py-4 px-4 font-bold text-[10px] uppercase tracking-widest">{tr({ fr: "Champ et source", en: "Scope and source" }, lang)}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {shownStayData.map((regionObj, rIdx) => (
                        <React.Fragment key={rIdx}>
                          {regionObj.countries.map((country, cIdx) => (
                            <tr key={cIdx} className="hover:bg-slate-50 transition-colors">
                              {cIdx === 0 && (
                                <td rowSpan={regionObj.countries.length} className="py-3 px-4 font-bold text-slate-900 bg-slate-50/50 align-top border-e border-slate-100">
                                  {tr(regionObj.region, lang)}
                                </td>
                              )}
                              <td className="py-3 px-4 font-bold text-slate-800">
                                <span className="inline-flex items-center gap-1.5">
                                  {tr(country.name, lang)}
                                  {(() => {
                                    const o = visaOpenToAllAfrica[country.iso2];
                                    return o ? <Star className={`w-3 h-3 shrink-0 ${visaOpenTiers[o.tier].dot}`} title={`${tr(visaOpenTiers[o.tier].label, lang)} — ${tr(o.note, lang)}`} /> : null;
                                  })()}
                                </span>
                              </td>
                              <td className="py-3 px-4">
                                <span className="inline-block bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded text-xs font-semibold whitespace-nowrap">
                                  {tr(country.threshold, lang)}
                                </span>
                              </td>
                          <td className="py-3 px-4 text-xs text-slate-600 leading-relaxed">
                            <a className="font-bold underline" href={country.url} target="_blank" rel="noopener noreferrer">{tr(country.instrument, lang)} ↗</a>
                            <p>{stayScopeNote(country)}</p>
                          </td>
                            </tr>
                          ))}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </DataTableViewport>

                {/* Légende des étoiles : indispensable, la même symbolique est utilisée dans l’Explorateur */}
                <div className="px-5 py-4 border-t border-slate-200 bg-slate-50">
                  <span className="surtitre">
                    {tr({ fr: "Légende — ouverture aux ressortissants africains", en: "Legend — openness to African nationals" }, lang)}
                  </span>
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    {Object.entries(visaOpenTiers).map(([key, tier]) => (
                      <span key={key} className="flex items-start gap-1.5">
                        <Star className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${tier.dot}`} />
                        <span>
                          <span className="text-[11px] font-bold text-slate-700 block">{tr(tier.label, lang)}</span>
                          <span className="text-[10px] text-slate-500">
                          {tr({fr:'Les 53 autres nationalités sont classées sans visa dans cette édition. Une formalité d’entrée peut subsister.',en:'All 53 other nationalities are classified as visa-free in this edition. Other entry formalities may apply.'},lang)}


                          </span>
                        </span>
                      </span>
                    ))}
                  </div>
                  <Sources lang={lang} items={[{label:'AfDB / AUC · Africa Visa Openness Report 2026, Annex 2',url:visaSource}]} />
                </div>
              </div>
            )}

            {/* VUE : FICHES DÉTAILLÉES */}
            {matrixView === 'details' && (
              <div className="space-y-8 animate-in fade-in">
                {shownStayData.map((regionObj, rIdx) => (
                  <div key={rIdx} className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="text-xl font-serif font-bold text-slate-900 mb-2 border-b border-slate-100 pb-3">{tr(regionObj.region, lang)}</h3>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {regionObj.countries.map((country, cIdx) => (
                        <div key={cIdx} className="bg-slate-50 p-5 rounded-lg border border-slate-200 flex flex-col h-full">
                          <div className="flex justify-between items-start mb-3">
                            <h4 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                              {tr(country.name, lang)}
                              {(() => {
                                const o = visaOpenToAllAfrica[country.iso2];
                                return o ? <Star className={`w-4 h-4 shrink-0 ${visaOpenTiers[o.tier].dot}`} title={`${tr(visaOpenTiers[o.tier].label, lang)} — ${tr(o.note, lang)}`} /> : null;
                              })()}
                            </h4>
                            <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">{tr(country.threshold, lang)}</span>
                          </div>
                          <div className="text-xs text-slate-500 mb-4 pb-3 border-b border-slate-200">
                          <a className="underline" href={country.url} target="_blank" rel="noopener noreferrer">{tr(country.instrument,lang)} ↗</a>

                          </div>
                          <div className="space-y-3 flex-grow">
                          <p className="text-sm leading-relaxed">{stayScopeNote(country)}</p>
                          <p className="surtitre">{tr({fr:'AVOI 2026 · Nationalités exemptées de visa',en:'AVOI 2026 · Visa-exempt nationalities'},lang)}</p>
                          <a href={visaSource} target="_blank" rel="noopener noreferrer">{visa2026[country.iso2].free} / 53 ↗</a>

                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {visibleCount>12&&!stayFilter.trim()&&<button type="button" className="national-show-all" aria-expanded={allStayCases} onClick={()=>{setAllStayCases(!allStayCases);if(allStayCases)document.getElementById('stay-cases')?.scrollIntoView({block:'start'})}}>{allStayCases?L('Revenir aux 12 premiers cas','Return to the first 12 cases'):L('Afficher les '+visibleCount+' cas','Show all '+visibleCount+' cases')}</button>}
            {!!sharedStayGroups.length&&<div className="stay-shared-notes">
              {sharedStayGroups.map(group=><section id={group.id} className="stay-common dossier-anchor" key={group.id} tabIndex={-1}>
                <h3>{tr(group.reference.instrument,lang)}</h3>
                <p className="note-source">{L('Cet instrument concerne les cas affichés pour les pays suivants :','This instrument applies to the displayed cases for the following countries:')} {group.countries.map(c=>tr(c.name,lang)).join(' · ')}</p>
                <p>{tr(group.reference.tableNotes,lang)}</p>
                <Sources lang={lang} items={[{label:tr(group.reference.instrument,lang),url:group.reference.url}]}/>
              </section>)}
            </div>}
            <p id="national-thematic-evidence" className="note-source" tabIndex={-1}><a href={lang==='fr'?'/fr/donnees/sources':'/en/data/sources'}>{L('Dossiers nationaux et sources à télécharger','National dossiers and downloadable sources')} →</a></p>

          </div>
        )}

      </section>

    </div>
  );
};

export default TabGovernance;
