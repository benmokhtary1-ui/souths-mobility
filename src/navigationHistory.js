// Shared, native-link-compatible in-app navigation. Only public reading
// routes are eligible: files, source links, downloads and modified clicks
// retain their browser behavior.
const readingRoute=/^\/(?:fr|en)\/(?:accueil|home|atlas|verification|evidence|donnees|data|mobilites|mobilities|gouvernance|governance|a-propos|about)(?:\/|$)/;

export function rememberReadingPosition(){
  const y=Math.max(0,Math.round(window.scrollY));
  if(history.state?.amhScroll===y)return;
  try{history.replaceState({...history.state,amhScroll:y},'',location.href);}catch{/* navigation should remain available */}
}

export function readerNavigationTarget(event){
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return null;
  const link=event.target.closest?.('a[href]');
  if(!link||link.hasAttribute('download')||link.hasAttribute('data-native-navigation')||(link.target&&link.target!=='_self')||link.relList.contains('external'))return null;
  let url;try{url=new URL(link.href,location.href)}catch{return null}
  if(url.origin!==location.origin||!readingRoute.test(url.pathname))return null;
  // Same-document fragments remain native. The anchor handler opens folded content.
  if(url.pathname===location.pathname&&url.search===location.search&&url.hash)return null;
  return url;
}

export function followReadingLink(href){
  const before=location.href,next=new URL(href,location.origin);
  if(before!==next.href){
    rememberReadingPosition();
    history.pushState({amhScroll:0},'',next);
  }
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.dispatchEvent(new HashChangeEvent('hashchange',{oldURL:before,newURL:next.href}));
  if(!next.hash)requestAnimationFrame(()=>{
    window.scrollTo({top:0,behavior:'instant'});
    document.getElementById('contenu')?.focus({preventScroll:true});
  });
}
