import {lazy,Suspense,useEffect,useState} from 'react';
// The default, free GoatCounter path does not need the Vercel SDK. Load it
// only for an explicitly selected provider and after consent.
const loadVercelAnalytics=()=>import('@vercel/analytics/react');
const VercelAnalytics=lazy(()=>loadVercelAnalytics().then(m=>({default:m.Analytics})));
import {observeNativeDownloads} from './analyticsEvents.js';
import {
 analyticsAvailable,analyticsConfig,beforeVercelSend,browserDeclinesAnalytics,
 clearGoatQueue,downloadsEnabled,getAnalyticsConsent,goatPageView,sendGoatCounter,setAnalyticsConsent
} from './analyticsRuntime.js';
import {faireL} from './i18n/tr.js';
import OptionalSectionBoundary from './OptionalSectionBoundary.jsx';
import './audience.css';

function useConsent(){
 const [choice,setChoice]=useState(getAnalyticsConsent);
 useEffect(()=>{
  const update=()=>setChoice(getAnalyticsConsent());
  window.addEventListener('amh:analytics-preference',update);
  window.addEventListener('storage',update);
  return ()=>{window.removeEventListener('amh:analytics-preference',update);window.removeEventListener('storage',update)};
 },[]);
 return choice;
}

export default function AudienceAnalytics({lang='fr'}){
 const L=faireL(lang),choice=useConsent(),available=analyticsAvailable();
 const allowed=available&&choice==='accepted';
 useEffect(()=>observeNativeDownloads(),[]);
 useEffect(()=>{
  if(!allowed){clearGoatQueue();return}
  const download=e=>{
   if(!downloadsEnabled())return;
   const d=e.detail;
   if(!d||getAnalyticsConsent()!=='accepted')return;
   if(analyticsConfig.provider==='vercel'){
    void loadVercelAnalytics().then(({track})=>{if(getAnalyticsConsent()==='accepted')track('download_initiated',{format:d.format,scope:d.scope,section:d.section,topic:d.topic,language:d.lang});}).catch(()=>{});
   }else{
    sendGoatCounter({path:['download',d.format,d.scope,d.section,d.topic,d.lang].join('-'),title:'Download '+d.format.toUpperCase()+' · '+d.section,referrer:'',event:true,no_session:true});
   }
  };
  const page=e=>{if(analyticsConfig.provider==='goatcounter')goatPageView(e.detail?.path||location.pathname);};
  window.addEventListener('amh:download-initiated',download);
  window.addEventListener('amh:route-view',page);
  const visible=()=>{if(analyticsConfig.provider==='goatcounter')goatPageView(location.pathname);};
  document.addEventListener('visibilitychange',visible);
  visible();
  return ()=>{window.removeEventListener('amh:download-initiated',download);window.removeEventListener('amh:route-view',page);document.removeEventListener('visibilitychange',visible);};
 },[allowed]);
 if(!available)return null;
 return <>
  {allowed&&analyticsConfig.provider==='vercel'&&<OptionalSectionBoundary><Suspense fallback={null}><VercelAnalytics mode="production" beforeSend={beforeVercelSend}/></Suspense></OptionalSectionBoundary>}
  {choice===null&&<aside className="audience-choice print:hidden" aria-labelledby="audience-choice-title">
    <div className="audience-choice-copy">
     <h2 id="audience-choice-title">{L('Autoriser les statistiques de fréquentation ?','Allow audience statistics?')}</h2>
     <p>{L('Données agrégées, sans cookies publicitaires. L’accès reste libre dans les deux cas.','Aggregate statistics, no advertising cookies. Access stays free either way.')} <a href={L('/fr/a-propos/methode#method-privacy','/en/about/method#method-privacy')}>{L('Confidentialité','Privacy')}</a></p>
    </div>
    <div className="audience-choice-actions" role="group" aria-labelledby="audience-choice-title">
     <button type="button" onClick={()=>setAnalyticsConsent('declined')}>{L('Refuser','Decline')}</button>
     <button type="button" onClick={()=>setAnalyticsConsent('accepted')}>{L('Accepter','Accept')}</button>
    </div>
  </aside>}
 </>;
}
export function AudiencePrivacy({lang='fr'}){
 const L=faireL(lang),choice=useConsent(),available=analyticsAvailable(),blocked=browserDeclinesAnalytics();
 const name=analyticsConfig.provider==='goatcounter'?'GoatCounter':'Vercel Web Analytics';
 const policy=analyticsConfig.provider==='goatcounter'?'https://www.goatcounter.com/privacy':'https://vercel.com/docs/analytics/privacy-policy';
 return <section id="method-privacy" className="framing-conventions audience-privacy" aria-labelledby="privacy-title">
   <h2 id="privacy-title">{L('Confidentialité et statistiques d’audience','Privacy and audience statistics')}</h2>
   <p>{L('African Mobility Hub est accessible sans compte utilisateur. La mesure d’audience, lorsqu’elle est activée, sert uniquement à comprendre la fréquentation et à améliorer la plateforme. Aucun profil individuel ni publicité personnalisée n’est recherché. Les recherches, filtres et références de lecture ne sont pas transmis aux statistiques. Seuls des codes prédéfinis de provenance des liens de lancement peuvent être comptabilisés.','African Mobility Hub can be consulted without an account. Audience measurement, when enabled, is used solely to understand usage and improve the platform. It is not used to build individual profiles or personalised advertising. Searches, filters and reading references are not sent to analytics. Only predefined launch-link referral codes may be counted.')}</p>
   <p>{L('Les polices de caractères sont hébergées sur le Hub lui-même. Leur chargement ne nécessite aucune requête vers un fournisseur de polices tiers.','Typefaces are hosted by the Hub itself. Loading them requires no requests to a third-party font provider.')}</p>
   {available?<p>{L('La mesure utilise','Measurement uses')} <a href={policy} target="_blank" rel="noreferrer">{name}</a>. {L('Elle est facultative et peut être retirée à tout moment sur cet appareil.','It is optional and may be withdrawn at any time on this device.')} {downloadsEnabled()&&L('Les statistiques mesurent des visites et des téléchargements déclenchés (PDF, CSV, ZIP ou JSON), sans confirmer l’enregistrement du fichier. Les personnes qui refusent la mesure ne sont pas comptabilisées.','Statistics measure visits and initiated downloads (PDF, CSV, ZIP or JSON), not confirmation that a file was saved. People who decline analytics are not counted.')}</p>:<p>{L('La mesure d’audience n’est pas activée dans cet environnement.','Audience measurement is not enabled in this environment.')}</p>}
   {available&&<div className="audience-privacy-preferences">
     <p role="status">{blocked?L('La préférence de confidentialité du navigateur désactive la mesure.','Your browser’s privacy preference disables analytics.'):choice==='accepted'?L('Statistiques autorisées sur cet appareil.','Analytics allowed on this device.'):choice==='declined'?L('Statistiques désactivées sur cet appareil.','Analytics disabled on this device.'):L('Aucune préférence enregistrée.','No preference recorded.')}</p>
     {!blocked&&<div className="audience-choice-actions">
       <button type="button" onClick={()=>setAnalyticsConsent('declined')} aria-pressed={choice==='declined'}>{L('Désactiver','Disable')}</button>
       <button type="button" onClick={()=>setAnalyticsConsent('accepted')} aria-pressed={choice==='accepted'}>{L('Autoriser','Allow')}</button>
     </div>}
   </div>}
   <p>{L('Pour toute question, utiliser les coordonnées du projet dans la rubrique','For questions, use the project contact details under')} <a href={L('/fr/a-propos#collaboration-et-contact','/en/about#collaboration-et-contact')}>{L('À propos','About')}</a>.</p>
 </section>;
}
