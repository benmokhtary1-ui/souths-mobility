import {readBi,nationalOriginLabel,nationalValue} from './nationalIndicators.js';
import {nationalDocumentPortal} from './nationalSummary.js';

const base='https://souths-mobility.vercel.app/';
export function observationURL(country,source,lang='fr'){
 const slug=readBi(country.name||{fr:country.countryFr,en:country.countryEn},lang).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 return base+lang+'/atlas/'+slug+'#national-observation-'+encodeURIComponent(source.observationId);
}

// Citation is deliberately documentary, not an invented APA record. Keep
// the original title, producer, publication statement and precise locator.
// Use the recorded number's full precision and inequality, not UI rounding.
export function observationCitation(country,source,lang='fr'){
 const L=(fr,en)=>lang==='en'?en:fr;
 const read=v=>readBi(v,lang);
 const val=nationalValue(source,lang,20);
 const publication=source.publicationDate||L('Publication non renseignée','Publication date not reported');
 const ref=[source.institution,source.title,publication,source.pageTable].filter(Boolean).join(' · ');
 const detail=[
  read(source.indicator)+' : '+val,
  L('Période de référence : ','Reference period: ')+(source.referenceDate||L('Non renseignée','Not reported')),
  read(source.definition)&&L('Définition : ','Definition: ')+read(source.definition),
  read(source.method)&&L('Méthode : ','Method: ')+read(source.method),
  read(source.territorialScope)&&L('Périmètre : ','Coverage: ')+read(source.territorialScope),
  read(source.limitation)&&L('Limites : ','Limitations: ')+read(source.limitation),
  nationalOriginLabel(source,lang),
  L('Statut documentaire : ','Documentary status: ')+(({verified:L('Référence documentée','Documented reference'),partial:L('Vérification partielle','Partial verification'),notLocated:L('Non localisée','Not located'),inaccessible:L('Document inaccessible','Document inaccessible')})[source.sourceStatus]||L('Non renseigné','Not reported')),
 ].filter(Boolean);
 const alternateURL=nationalDocumentPortal(source);
 return {reference:ref,detail,value:val,sourceURL:source.url,alternateURL,hubURL:observationURL(country,source,lang),
  text:[ref,...detail,L('Source : ','Source: ')+source.url,...(alternateURL?[L('Autre accès institutionnel : ','Alternative institutional access: ')+alternateURL]:[]),L('Repère African Mobility Hub : ','African Mobility Hub record: ')+source.observationId+' · '+observationURL(country,source,lang)].join('\n')};
}
