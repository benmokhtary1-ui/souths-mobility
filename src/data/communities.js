import {countryRecAffiliations} from './recMembers.js';
import {visa2026,visaSource} from './visa2026.js';
import {tr} from '../i18n/tr.js';

export const recNames = {
  cedeao: { fr: 'CEDEAO', en: 'ECOWAS' },
  cae: { fr: 'CAE', en: 'EAC' },
  sadc: { fr: 'SADC', en: 'SADC' },
  comesa: { fr: 'COMESA', en: 'COMESA' },
  igad: { fr: 'IGAD', en: 'IGAD' },
  ceeac: { fr: 'CEEAC', en: 'ECCAS' },
  uma: { fr: 'UMA', en: 'AMU' },
  censad: { fr: 'CEN-SAD', en: 'CEN-SAD' },
};

export const recFullNames = {
  cedeao: { fr: 'Communauté économique des États de l’Afrique de l’Ouest', en: 'Economic Community of West African States' },
  cae:    { fr: 'Communauté d’Afrique de l’Est', en: 'East African Community' },
  sadc:   { fr: 'Communauté de développement d’Afrique australe', en: 'Southern African Development Community' },
  comesa: { fr: 'Marché commun de l’Afrique orientale et australe', en: 'Common Market for Eastern and Southern Africa' },
  igad:   { fr: 'Autorité intergouvernementale pour le développement', en: 'Intergovernmental Authority on Development' },
  ceeac:  { fr: 'Communauté économique des États de l’Afrique centrale', en: 'Economic Community of Central African States' },
  uma:    { fr: 'Union du Maghreb arabe', en: 'Arab Maghreb Union' },
  censad: { fr: 'Communauté des États sahélo-sahariens', en: 'Community of Sahel-Saharan States' },
};


// National AVOI scores are published in thousandths. Sum integers before
// rounding the mean (CEN-SAD and EAC are exactly halfway between two steps).
const average=list=>Math.round(list.reduce((s,n)=>s+Math.round(n*1000),0)/list.length)/1000;
const scores=Object.fromEntries(Object.keys(recNames).map(id=>{
  const members=Object.keys(countryRecAffiliations).filter(iso=>countryRecAffiliations[iso].includes(id));
  const values=members.map(iso=>visa2026[iso].score);
  return [id,{members,avoi:average(values),min:Math.min(...values),max:Math.max(...values)}];
}));
export const recMean=average(Object.values(scores).map(c=>c.avoi));
export const countryMean=average(Object.values(visa2026).map(c=>c.score));
export const scoreText=(n,lang)=>n.toLocaleString(lang,{minimumFractionDigits:3,maximumFractionDigits:3});

export function regionalCommunities(lang) {
  const recsList = [
    {
      id: 'cedeao',
      founded: 1975,
      hq: { fr: 'Abuja, Nigeria', en: 'Abuja, Nigeria' },
      desc: {
        fr: "Le protocole de 1979 distingue entrée, résidence et établissement. Le Burkina Faso, le Mali et le Niger ont quitté la CEDEAO le 29 janvier 2025. Le communiqué de retrait maintenait à titre transitoire des facilités de circulation pour leurs ressortissants.",
        en: "The 1979 protocol distinguishes entry, residence and establishment. Burkina Faso, Mali and Niger left ECOWAS on 29 January 2025. The withdrawal notice retained transitional travel arrangements for their citizens."
      },
      instruments: {
        fr: "Protocole A/P.1/5/79, article 3",
        en: "Protocol A/P.1/5/79, Article 3"
      },
      sources: [
        {label:'AfDB / AUC · Africa Visa Openness Report 2026',url:visaSource},
        {label:tr({"fr":"Protocole A/P.1/5/79, article 3","en":"Protocol A/P.1/5/79, Article 3"},lang),url:"https://ecowas.int/wp-content/uploads/2024/08/PROTOCOL-RELATING-TO-FREE-MOVEMENT-OF-PERSONS.pdf"},
        {label:'CEDEAO · 29.01.2025',url:'https://www.ecowas.int/communique-de-presse-2/?lang=fr'},

        { label: "Union africaine — Fiche CER : CEDEAO", url: "https://au.int/en/recs/ecowas" },
      ]
    },
    {
      id: 'cae',
      founded: 2000,
      hq: { fr: 'Arusha, Tanzanie', en: 'Arusha, Tanzania' },
      desc: {
        fr: "La Somalie est le huitième État partenaire. Le marché commun distingue la circulation des personnes, l’accès à l’emploi, le droit de résidence et le droit d’établissement. Les formalités varient selon l’activité et la destination.",
        en: "Somalia is the eighth partner state. The common market distinguishes movement of persons, employment, residence and establishment. Procedures vary by activity and destination."
      },
      instruments: {
        fr: "Protocole sur le marché commun, signé en 2009 et en vigueur depuis juillet 2010",
        en: "Common Market Protocol, signed in 2009 and in force since July 2010"
      },
      sources: [
        {label:'AfDB / AUC · Africa Visa Openness Report 2026',url:visaSource},
        {label:tr({"fr":"Protocole sur le marché commun, signé en 2009 et en vigueur depuis juillet 2010","en":"Common Market Protocol, signed in 2009 and in force since July 2010"},lang),url:"https://www.eac.int/documents?controller=download&file=3b342f87-d7bb-4e7d-bd3e-1a000cefe451&name=Concept+Paper+on+the+High-Level+Summit+Retreat.pdf&task=download.file#page=2"},
        { label: "CAE — Vue d’ensemble et États partenaires", url: "https://www.eac.int/overview-of-eac" },
        { label: "CAE — Adhésion de la Somalie comme 8e État partenaire", url: "https://www.eac.int/press-releases/3049-somalia-finally-joins-eac-as-the-bloc-s-8th-partner-state" },

      ]
    },
    {
      id: 'sadc',
      founded: 1992,
      hq: { fr: 'Gaborone, Botswana', en: 'Gaborone, Botswana' },
      desc: {
        fr: "Le protocole prévoit une mise en œuvre progressive de l’entrée, de la résidence et de l’établissement. Pour un trajet donné, les exemptions de visa se vérifient auprès du pays de destination.",
        en: "The protocol envisages a phased approach to entry, residence and establishment. For a specific journey, check visa exemptions with the destination country."
      },
      instruments: {
        fr: "Protocole sur la facilitation de la circulation des personnes (2005)",
        en: "Protocol on the Facilitation of Movement of Persons (2005)"
      },
      sources: [
        {label:'AfDB / AUC · Africa Visa Openness Report 2026',url:visaSource},
        {label:tr({"fr":"Protocole sur la facilitation de la circulation des personnes (2005)","en":"Protocol on the Facilitation of Movement of Persons (2005)"},lang),url:"https://www.sadc.int/document/protocol-facilitation-movement-persons-2005"},
        { label: "SADC — États membres", url: "https://www.sadc.int/member-states" },
        { label: "SADC — Histoire et Traité", url: "https://www.sadc.int/pages/history-and-treaty" },

      ]
    },
    {
      id: 'comesa',
      founded: 1994,
      hq: { fr: 'Lusaka, Zambie', en: 'Lusaka, Zambia' },
      desc: {
        fr: "Les 21 pays du COMESA participent à un marché commun. Deux textes distincts traitent de l’assouplissement des visas et des conditions dans lesquelles une personne peut résider ou exercer une activité dans un autre pays membre.",
        en: "COMESA brings 21 countries together in a common market. Separate instruments address visa facilitation and the conditions for living or pursuing an activity in another member country."
      },
      instruments: {
        fr: "Protocoles sur les visas (1984) et sur la libre circulation (1998)",
        en: "Visa facilitation (1984) and free movement (1998) protocols"
      },
      sources: [
        {label:'AfDB / AUC · Africa Visa Openness Report 2026',url:visaSource},
        {label:tr({"fr":"Protocoles sur les visas (1984) et sur la libre circulation (1998)","en":"Visa facilitation (1984) and free movement (1998) protocols"},lang),url:"https://www.comesa.int/un-nouvel-elan-pour-mettre-en-oeuvre-les-protocoles-du-comesa-sur-la-libre-circulation/?lang=fr"},
        { label: "COMESA — États membres", url: "https://www.comesa.int/comesa-members-states/" },
        { label: "Union africaine — Fiche CER : COMESA", url: "https://au.int/en/recs/comesa" },

      ]
    },
    {
      id: 'igad',
      founded: 1996,
      hq: { fr: 'Djibouti, Djibouti', en: 'Djibouti City, Djibouti' },
      desc: {
        fr: "L’IGAD traite séparément la circulation des personnes et le déplacement transfrontalier des troupeaux. La transhumance soulève notamment des questions d’accès saisonnier aux pâturages et aux points d’eau.",
        en: "IGAD addresses the movement of people and cross-border livestock movements separately. Transhumance raises questions of seasonal access to pasture and water."
      },
      instruments: {
        fr: "Protocole de l’IGAD sur la transhumance",
        en: "IGAD Protocol on Transhumance"
      },
      sources: [
        {label:'AfDB / AUC · Africa Visa Openness Report 2026',url:visaSource},
        {label:tr({"fr":"Protocole de l’IGAD sur la transhumance","en":"IGAD Protocol on Transhumance"},lang),url:"https://igad.int/djibouti-igad-strengthens-policy-dialogue-to-accelerate-ratification-of-the-igad-protocol-on-transhumance/"},
        { label: "IGAD — Communiqué sur le retrait de l’Érythrée (2025)", url: "https://igad.int/igad-regrets-eritreas-decision-to-withdraw-from-the-organisation/" },
        { label: "IGAD — Présentation et structure", url: "https://igad.int/about/" },
        { label: "Union africaine — Fiche CER : IGAD", url: "https://au.int/en/recs/igad" },
      ]
    },
    {
      id: 'ceeac',
      founded: 1983,
      hq: { fr: 'Libreville, Gabon', en: 'Libreville, Gabon' },
      desc: {
        fr: "Sur les dix pays de la CEEAC retenus par l’AVOI 2026, six appartiennent aussi à la CEMAC. La dispense de visa entre ces six pays ne s’étend pas automatiquement aux quatre autres.",
        en: "Six of the ten ECCAS countries covered by AVOI 2026 also belong to CEMAC. Visa-free travel among these six does not automatically extend to the other four."
      },
      instruments: {
        fr: "Traité de la CEEAC et régime de circulation de la CEMAC",
        en: "ECCAS Treaty and CEMAC movement arrangements"
      },
      sources: [
        {label:'AfDB / AUC · Africa Visa Openness Report 2026',url:visaSource},
        { label: "CEEAC — Présentation de la Communauté", url: "https://www.ceeac-eccas.org/2023/05/28/eccas-in-brief/" },
        { label: "Union africaine — Fiche CER : CEEAC", url: "https://au.int/en/recs/eccas" },

      ]
    },
    {
      id: 'uma',
      founded: 1989,
      hq: { fr: 'Rabat, Maroc (Secrétariat)', en: 'Rabat, Morocco (Secretariat)' },
      desc: {
        fr: "L’Algérie, la Libye, le Maroc, la Mauritanie et la Tunisie ont fondé l’UMA en 1989. Son traité prévoit la circulation progressive des personnes. Les formalités restent à vérifier pour chaque couple de pays.",
        en: "Algeria, Libya, Mauritania, Morocco and Tunisia founded the AMU in 1989. Its treaty envisages progressively freer movement. Entry requirements depend on the country pair."
      },
      instruments: {
        fr: "Traité de Marrakech (1989)",
        en: "Marrakech Treaty (1989)"
      },
      sources: [
        {label:'AfDB / AUC · Africa Visa Openness Report 2026',url:visaSource},
        {label:tr({"fr":"Traité de Marrakech (1989)","en":"Marrakech Treaty (1989)"},lang),url:"https://au.int/sites/default/files/documents/38176-doc-african_integration_report-eng_final.pdf#page=140"},
        { label: "UMA — Historique et institutions", url: "https://maghrebarabe.org/en/historical/" },
        { label: "Union africaine — Fiche CER : UMA", url: "https://au.int/en/recs/uma" },

      ]
    },
    {
      id: 'censad',
      founded: 1998,
      hq: { fr: 'Tripoli, Libye', en: 'Tripoli, Libya' },
      desc: {
        fr: "Le portail de la CEN-SAD recense 25 États membres, tandis que l’AVOI 2026 retient un périmètre statistique de 24 pays. Ces pays appartiennent souvent à plusieurs communautés. Une dispense de visa entre deux de ces pays peut relever d’un autre accord régional ou bilatéral.",
        en: "The CEN-SAD portal lists 25 member states, while AVOI 2026 uses a statistical perimeter of 24 countries. Many of these countries belong to several communities. A visa exemption between two of them may derive from a different regional or bilateral agreement."
      },
      instruments: {
        fr: "Traité instituant la CEN-SAD (1998)",
        en: "Treaty establishing CEN-SAD (1998)"
      },
      sources: [
        {label:'AfDB / AUC · Africa Visa Openness Report 2026',url:visaSource},
        {label:tr({"fr":"Traité instituant la CEN-SAD (1998)","en":"Treaty establishing CEN-SAD (1998)"},lang),url:"https://aucapps.au.int/en/recs/censad?qt-qt_documents_sp=0"},
        { label: "CEN-SAD — États membres et Secrétariat exécutif", url: "https://www.censad.int/" },
        { label: "Union africaine — Fiche CER : CEN-SAD", url: "https://au.int/en/recs/censad" },
        { label: "Xinhua — Réouverture du siège de la CEN-SAD à Tripoli (2026)", url: "https://english.news.cn/20260412/160868c2d62b40ff917e3c2b511748a0/c.html" },
      ]
    }
  ];
  return recsList.map(r=>{
    const {id}=r;
    const name=Object.fromEntries(['fr','en'].map(k=>[k,recNames[id][k]+' ('+recFullNames[id][k]+')']));
    return {...r,name,...scores[id]};
  }).sort((a,b)=>b.avoi-a.avoi);
}
