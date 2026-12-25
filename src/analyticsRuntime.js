// Vercel pageviews are available on Hobby; download events require Pro.
// GoatCounter is optional, enabled only by an explicit configured site code.
// Never send analytics from local development or preview domains.
const env=import.meta.env||{};
const supportedHosts=(env.VITE_AMH_ANALYTICS_HOSTS||'souths-mobility.vercel.app').split(',').map(s=>s.trim().toLowerCase()).filter(Boolean);
const provider=env.VITE_AMH_ANALYTICS_PROVIDER||'vercel';
const gcCode=String(env.VITE_AMH_GOATCOUNTER_CODE||'').toLowerCase();
export const analyticsConfig={
 provider:['vercel','goatcounter','none'].includes(provider)?provider:'none',
 goatcounterCode:/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(gcCode)?gcCode:'',
 vercelEvents:env.VITE_AMH_VERCEL_DOWNLOAD_EVENTS==='1',
 production:Boolean(env.PROD),hosts:supportedHosts
};
const consentKey='amh.analytics.preference.v1';
let inMemory=null;
export function browserDeclinesAnalytics(nav=globalThis.navigator){
 return nav?.globalPrivacyControl===true||nav?.doNotTrack==='1'||globalThis.window?.doNotTrack==='1';
}
export function getAnalyticsConsent(){
 if(browserDeclinesAnalytics())return 'declined';
 try{
  const c=globalThis.localStorage?.getItem(consentKey);
  if(c==='accepted'||c==='declined')return c;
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
let lastGoatPage=null,script=null,queue=[];
export function sendGoatCounter(vars){
 if(!analyticsAvailable()||analyticsConfig.provider!=='goatcounter'||getAnalyticsConsent()!=='accepted')return;
 if(typeof window.goatcounter?.count==='function'){try{window.goatcounter.count(vars)}catch{};return}
 if(queue.length<32)queue.push(vars);
 if(script)return;
 script=document.createElement('script');
 script.async=true;script.src='https://gc.zgo.at/count.js';script.referrerPolicy='no-referrer';
 script.setAttribute('data-goatcounter','https://'+analyticsConfig.goatcounterCode+'.goatcounter.com/count');
 script.setAttribute('data-goatcounter-settings','{"no_onload":true,"no_events":true}');
 script.onload=()=>{const pending=queue;queue=[];if(getAnalyticsConsent()==='accepted')for(const v of pending)try{window.goatcounter?.count(v)}catch{}};
 script.onerror=()=>{queue=[];script?.remove();script=null};
 document.head.appendChild(script);
}
export function clearGoatQueue(){queue=[];lastGoatPage=null;}
export function goatPageView(path){
 const raw=redactAnalyticsURL(path),safe=raw?new URL(raw).pathname:null;
 if(!safe||getAnalyticsConsent()!=='accepted'||lastGoatPage===safe)return;
 lastGoatPage=safe;
 let referrer='';
 try{if(document.referrer)referrer=new URL(document.referrer).origin;}catch{}
 if(initialCampaign&&!campaignConsumed){referrer='AMH launch: '+initialCampaign;campaignConsumed=true;}
 sendGoatCounter({path:safe,referrer,title:document.title,event:false});
}
