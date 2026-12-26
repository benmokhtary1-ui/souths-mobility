// One source of truth for the document title, descriptions and language
// alternatives. The user-facing route may retain filters or fragments;
// the canonical research resource is its stable path.
const origin='https://souths-mobility.vercel.app';
export function publicPageURL(path){
 const url=new URL(path,origin);
 if(url.origin!==origin)throw Error('Invalid AMH page path');
 return origin+url.pathname.replace(/\/$/,'');
}
export function applyPageMetadata({title,description,lang,path,alternatePath}){
 const canonical=publicPageURL(path),alternate=publicPageURL(alternatePath);
 const language=lang==='en'?'en':'fr',other=language==='fr'?'en':'fr';
 // The built document already carries accurate, route-specific metadata and
 // structured data before React runs. Retain it on initial load. On a client
 // route transition, never leave the previous article or country metadata.
 const structured=document.head.querySelector('#amh-structured-data');
 const announceRoute=()=>{if(typeof window!=='undefined'&&typeof window.dispatchEvent==='function'&&typeof CustomEvent==='function')window.dispatchEvent(new CustomEvent('amh:route-view',{detail:{path:new URL(canonical).pathname}}));};
 if(structured?.dataset?.canonical===canonical){announceRoute();return;}
 if(structured?.dataset){
  delete structured.dataset.canonical;
  structured.textContent=JSON.stringify({'@context':'https://schema.org','@type':'WebPage',url:canonical,name:title,description:String(description||'').trim(),inLanguage:language,isPartOf:{'@type':'WebSite',name:'African Mobility Hub',url:origin+'/'},creator:{'@type':'Person',name:'Yassine Ben Mokhtar'}});
 }
 function meta(attr,key,value){
  let node=document.head.querySelector('meta['+attr+'="'+key+'"]');
  if(!node){node=document.createElement('meta');node.setAttribute(attr,key);document.head.append(node);}
  node.setAttribute('content',value);
 }
 function link(rel,href,locale){
  const query='link[rel="'+rel+'"]'+(locale?'[hreflang="'+locale+'"]':'');
  let node=document.head.querySelector(query);
  if(!node){node=document.createElement('link');node.rel=rel;if(locale)node.hreflang=locale;document.head.append(node);}
  node.href=href;
 }
 document.title=title;
 const desc=String(description||'').trim();
 meta('name','description',desc);
 meta('name','twitter:title',title);
 meta('name','twitter:description',desc);
 meta('property','og:type',canonical.endsWith('/note-de-projet')||canonical.endsWith('/project-note')?'article':'website');
 meta('property','og:image:alt',language==='fr'?'African Mobility Hub — carte du continent africain':'African Mobility Hub — map of the African continent');
 const shareImage=origin+(language==='en'?'/apercu-partage-en.png':'/apercu-partage.png');
 meta('property','og:image',shareImage);meta('name','twitter:image',shareImage);
 meta('property','og:title',title);
 meta('property','og:description',desc);
 meta('property','og:url',canonical);
 meta('property','og:locale',language==='fr'?'fr_FR':'en_GB');
 meta('property','og:locale:alternate',other==='fr'?'fr_FR':'en_GB');
 link('canonical',canonical);
 link('alternate',canonical,language);
 link('alternate',alternate,other);
 link('alternate',language==='fr'?canonical:alternate,'x-default');
 announceRoute();
}

// The citation year identifies the original edition. Only the copyright
// range follows the calendar, independently from the dates of the data.
export function publicationYears(date=new Date()){
 const year=date.getFullYear();
 return year>2026?'2026–'+year:'2026';
}
