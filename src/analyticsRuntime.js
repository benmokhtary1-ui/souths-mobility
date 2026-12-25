// Vercel pageviews are available on Hobby; download events require Pro.
// The owner chose the free GoatCounter account africanmobilityhub.
// This public site identifier is not an API key or credential.
// Never send analytics from local development or preview domains.
const env=import.meta.env||{};
const supportedHosts=(env.VITE_AMH_ANALYTICS_HOSTS||'souths-mobility.vercel.app').split(',').map(s=>s.trim().toLowerCase()).filter(Boolean);
const provider=env.VITE_AMH_ANALYTICS_PROVIDER||'goatcounter';
const gcCode=String(env.VITE_AMH_GOATCOUNTER_CODE??'africanmobilityhub').toLowerCase();
export const analyticsConfig={
 provider:['vercel','goatcounter','none'].includes(provider)?provider:'none',
 goatcounterCode:/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(gcCode)?gcCode:'',
 vercelEvents:env.VITE_AMH_VERCEL_DOWNLOAD_EVENTS==='1',
 production:Boolean(env.PROD),hosts:supportedHosts
};
// A past Vercel opt-in does not authorize a new processor. Preserve refusal.
const consentKey='amh.analytics.preference.v2.'+analyticsConfig.provider;
const legacyKey='amh.analytics.preference.v1';
let inMemory=null;
export function browserDeclinesAnalytics(nav=globalThis.navigator){
 return nav?.globalPrivacyControl===true||nav?.doNotTrack==='1'||globalThis.window?.doNotTrack==='1';
}
export function getAnalyticsConsent(){
 if(browserDeclinesAnalytics())return 'declined';
 try{
  const c=globalThis.localStorage?.getItem(consentKey);
  if(c==='accepted'||c==='declined')return c;
  if(globalThis.localStorage?.getItem(legacyKey)==='declined'&&inMemory===null)return 'declined';
 }catch{}
 return inMemory;
}
export function setAnalyticsConsent(value){
 if(value!=='accepted'&&value!=='declined')return;
 inMemory=value;
 try{globalThis.localStorage?.setItem(consentKey,value)}catch{}
 if(typeof window!=='undefined')window.dispatchEvent(new CustomEvent('amh:analytics-preference',{detail:getAnalyticsConsent()}));
}
export function analyticsAvailable(config=analyticsConfig,host=globalThis.location?.hostname){
 return Boolean(config.production&&config.hosts.includes(String(host||'').toLowerCase())&&config.provider!=='none'&&
   (config.provider!=='goatcounter'||config.goatcounterCode));
}
export function downloadsEnabled(config=analyticsConfig){
 return config.provider==='goatcounter'?Boolean(config.goatcounterCode):config.provider==='vercel'&&config.vercelEvents;
}
export function redactAnalyticsURL(raw,origin=globalThis.location?.origin||'https://souths-mobility.vercel.app'){
 try{
  const url=new URL(raw,origin);
  if(url.origin!==origin)return null;
  // Do not send filters, document queries, search terms, or citation fragments.
  url.search='';url.hash='';
  if(url.pathname!=='/'&&!/^\/(fr|en)(?:\/(?:accueil|home|atlas|verification|evidence|donnees|data|mobilites|mobilities|gouvernance|governance|a-propos|about)(?:\/[a-z0-9-]+)?)?\/?$/.test(url.pathname))return null;
  return url.href;
 }catch{return null}
}
export function beforeVercelSend(event){
 if(!analyticsAvailable()||getAnalyticsConsent()!=='accepted'||event.type==='event'&&!downloadsEnabled())return null;
 const url=redactAnalyticsURL(event.url);
 return url?{...event,url}:null;
}
// Capture only the known launch campaign in memory, before the SPA rewrites
// its URL. Never send arbitrary query strings or enter them into storage.
const campaignSources=new Set(['linkedin','email','researchgate','bluesky','x','facebook','whatsapp','qr']);
export function launchCampaign(value){
 try{
  const q=new URL(value||'https://souths-mobility.vercel.app/').searchParams;
  const source=q.get('utm_source');
  return q.get('utm_campaign')==='amh_launch'&&campaignSources.has(source)?source:null;
 }catch{return null}
}
const initialCampaign=launchCampaign(globalThis.location?.href);
let campaignConsumed=false;
let lastGoatPage=null;
const canonicalHitPath=path=>{const p=path.replace(/\/$/,'')||'/';return p==='/'||p==='/fr'?'/fr/accueil':p==='/en'?'/en/home':p;};
const downloadPath=/^download-(pdf|csv|zip|json)-(section|country|selection|full|archive)-(home|atlas|evidence|data|mobility|governance|about)-[a-z0-9-]+-(fr|en)$/;
// GoatCounter documents the /count protocol for custom browser integrations:
// https://www.goatcounter.com/help/pixel . Its official script additionally
// supports ns=1 for events. Construct the request ourselves, because count.js
// sends location.search even with a custom path. The Hub must never transmit
// reader search terms, country filters, or citation parameters.
export function goatCountURL(vars={},config=analyticsConfig,origin=globalThis.location?.origin){
 const code=config.goatcounterCode;
 if(!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(code||''))return null;
 const isEvent=vars.event===true;
 const route=isEvent?(downloadPath.test(vars.path||'')?vars.path:null):redactAnalyticsURL(vars.path,origin);
 if(!route)return null;
 const path=isEvent?route:canonicalHitPath(new URL(route).pathname);
 const url=new URL('https://'+code+'.goatcounter.com/count');
 url.searchParams.set('p',path);
 if(isEvent){
  url.searchParams.set('e','1');
  url.searchParams.set('ns','1');
 }else{
  try{const ref=new URL(vars.referrer||'');if(['https:','http:'].includes(ref.protocol)&&ref.origin!==new URL(route).origin)url.searchParams.set('r',ref.origin);}catch{}
  if(campaignSources.has(vars.campaign)){
   url.searchParams.set('q','?utm_campaign=amh_launch&utm_source='+vars.campaign);
  }
 }
 // Titles are generated from editorial route metadata, never the URL/filter.
 if(typeof vars.title==='string')url.searchParams.set('t',vars.title.slice(0,200));
 const width=globalThis.screen?.width;
 if(Number.isFinite(width)&&width>0)url.searchParams.set('s',String(width));
 // Retain the provider's documented bot flag; never count synthetic QA.
 if(globalThis.navigator?.webdriver)url.searchParams.set('b','153');
 url.searchParams.set('rnd',Math.random().toString(36).slice(2,10));
 return url.href;
}
export function sendGoatCounter(vars){
 if(!analyticsAvailable()||analyticsConfig.provider!=='goatcounter'||getAnalyticsConsent()!=='accepted')return;
 if(globalThis.document?.visibilityState==='prerender')return;
 let skip=false;
 try{skip=globalThis.localStorage?.getItem('skipgc')==='t';}catch{}
 if(skip)return;
 const url=goatCountURL(vars);
 if(!url||typeof globalThis.fetch!=='function')return;
 // One best-effort request per action. No retry after an ambiguous failure,
 // no cookies/credentials and no Referer header (including personal queries).
 try{void globalThis.fetch(url,{method:'GET',mode:'no-cors',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{});}catch{}
}
export function clearGoatQueue(){lastGoatPage=null;}
export function goatPageView(path){
 const raw=redactAnalyticsURL(path),safe=raw?canonicalHitPath(new URL(raw).pathname):null;
 if(!safe||getAnalyticsConsent()!=='accepted'||lastGoatPage===safe||document.visibilityState!=='visible')return;
 lastGoatPage=safe;
 let referrer='';
 try{if(document.referrer)referrer=new URL(document.referrer).origin;}catch{}
 const campaign=initialCampaign&&!campaignConsumed?initialCampaign:null;
 if(campaign)campaignConsumed=true;
 sendGoatCounter({path:safe,referrer,campaign,title:document.title,event:false});
}
