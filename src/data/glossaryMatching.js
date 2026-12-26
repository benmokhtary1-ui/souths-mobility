const MOTIFS_TERMES = {
  avoi:              { fr: /\bAVOI\b/, en: /\bAVOI\b/ },
  zlecaf:            { fr: /\bZLECAf\b/, en: /\bAfCFTA\b/ },
  iiag:              { fr: /\bIIAG\b/, en: /\bIIAG\b/ },
  kampala:           { fr: /Convention de Kampala/, en: /Kampala Convention/ },
  retention:         { fr: /rétention (?:Sud-Sud|continentale)/, en: /South-South retention/ },
  capabilites:       { fr: /capabilités de mouvement/, en: /(?:movement capabilities|capabilities of movement)/ },
  apatridie:         { fr: /apatridie/, en: /statelessness/ },
  gcm:               { fr: /Pacte mondial(?: sur les migrations)?/, en: /Global Compact for (?:Safe, Orderly and Regular )?Migration/ },
  stock:             { fr: /stocks? de migrants/, en: /migrant stocks?/ },
  cer:               { fr: /Communautés? économiques? régionales?/, en: /Regional Economic Communit(?:y|ies)/ },
  oam:               { fr: /Observatoire africain des migrations/, en: /African Migration Observatory/ },
  spearman:          { fr: /corrélations? de rang/, en: /rank correlations?/ },
  cycle:             { fr: /cycles? de recensements?/, en: /census rounds?/ },
  ancrage:           { fr: /score d['’]ancrage/, en: /anchoring score/ },
  desa:              { fr: /UN DESA/, en: /UN DESA/ },
  pdi:               { fr: /personnes? déplacées? internes?/, en: /internally displaced persons?/ },
  refugie:           { fr: /réfugiée?s?\b/, en: /refugees?\b/ },
  remises:           { fr: /transferts de fonds/, en: /remittances/ },
  ratification:      { fr: /ratifications?\b/, en: /ratifications?\b/ },
  entree_vigueur:    { fr: /entrée en vigueur/, en: /entry into force/ },
  libre_circulation: { fr: /libre circulation/, en: /free movement/ },
  recensement:       { fr: /recensements?\b/, en: /census(?:es)?\b/ },
  dejure:            { fr: /population de jure/, en: /de jure population/ },
  externalisation:   { fr: /externalisation des frontières/, en: /border externalisation/ },
  normlex:           { fr: /NORMLEX/, en: /NORMLEX/ },
  diaspora:          { fr: /diasporas?\b/, en: /diasporas?\b/ },
  cedeao:            { fr: /\bCEDEAO\b/, en: /\bECOWAS\b/ },
  protocole:         { fr: /protocoles?\b/, en: /protocols?\b/ },
  mpfa:              { fr: /\bMPFA\b/, en: /\bMPFA\b/ },
  shasa:             { fr: /\bSHaSA\b/, en: /\bSHaSA\b/ },
  statafric:         { fr: /\bSTATAFRIC\b/, en: /\bSTATAFRIC\b/ },
  apd:               { fr: /aide publique au développement|\bAPD\b/, en: /official development assistance|\bODA\b/ },
  intraafricain:     { fr: /intra-africaine?s?\b/, en: /intra-African\b/ },
  hcr:               { fr: /\bHCR\b/, en: /\bUNHCR\b/ },
  oim:               { fr: /\bOIM\b/, en: /\bIOM\b/ },
  oit:               { fr: /\bOIT\b/, en: /\bILO\b/ },
  idmc:              { fr: /\bIDMC\b/, en: /\bIDMC\b/ },
  visa:             { fr: /\bvisas?\b/, en: /\bvisas?\b/ },
  residence:        { fr: /(?:droits?|titres?|permis|cartes?) de (?:séjour|résidence)/, en: /residence (?:permits?|rights?)|rights? of residence/ },
  regime:           { fr: /régimes? (?:africains? )?(?:de gouvernance )?migratoires?/, en: /migration (?:governance )?regimes?/ },
  entredeux:        { fr: /entre-deux national/, en: /national in-between/ },
  retour:           { fr: /retours? (?:volontaires?|forcés?)/, en: /(?:voluntary|forced) returns?/ },
  asile:            { fr: /(?:droit d['’]|demande d['’])?asile\b/, en: /asylum\b/ },
  pafom:            { fr: /\bPAFoM\b/, en: /\bPAFoM\b/ },
  jlmp:             { fr: /\bJLMP\b/, en: /\bJLMP\b/ },
  oua1969:          { fr: /Convention de l['’]OUA/, en: /OAU Convention/ },
  reintegration:    { fr: /réintégration/, en: /reintegration/ },
  irreguliere:      { fr: /migrations? irrégulières?/, en: /irregular migrations?/ },
  reinstallation:   { fr: /réinstallation/, en: /resettlement/ },
  braindrain:       { fr: /fuite des cerveaux/, en: /brain drain/ },
  identite_legale:  { fr: /identité légale/, en: /legal identity/ },
};


// Match complete words, including accented letters and plurals. A definition
// must never split a word (e.g. "residence permits" or "réfugiées").
const cache = new Map();
function pattern(lang) {
  if (!cache.has(lang)) {
    const parts = Object.entries(MOTIFS_TERMES)
      .map(([key, terms]) => ({key, source:(terms[lang] || terms.fr).source}))
      .sort((a,b)=>b.source.length-a.source.length);
    cache.set(lang, new RegExp('(^|[^\\p{L}\\p{M}\\p{N}_])(?:'+
      parts.map(({key,source})=>'(?<'+key+'>'+source+')').join('|')+
      ')(?![\\p{L}\\p{M}\\p{N}_])','giu'));
  }
  return cache.get(lang);
}

export function glossaryMatches(text, lang, limit=2) {
  if(limit<=0)return [];
  const hits=[], seen=new Set();
  for (const match of String(text).matchAll(pattern(lang))) {
    const key=Object.keys(match.groups).find(k=>match.groups[k]!==undefined);
    if(!key || seen.has(key))continue;
    seen.add(key);
    hits.push({key,index:match.index+match[1].length,text:match.groups[key]});
    if(hits.length>=limit)break;
  }
  return hits;
}
export const glossaryKeys=Object.keys(MOTIFS_TERMES);
