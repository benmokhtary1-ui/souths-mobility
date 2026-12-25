import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readerNavigationTarget,rememberReadingPosition,followReadingLink} from '../src/navigationHistory.js';
import {publicPageURL,applyPageMetadata} from '../src/pageMetadata.js';

const origin='https://souths-mobility.vercel.app';
globalThis.location=new URL(origin+'/fr/accueil');
const replace=[],push=[],events=[],scroll=[];
globalThis.window={scrollY:1432,dispatchEvent:e=>events.push(e.type),scrollTo:v=>scroll.push(v)};
globalThis.history={state:{saved:true},replaceState(s,_,url){this.state=s;replace.push(String(url));globalThis.location=new URL(url,origin)},pushState(s,_,url){this.state=s;push.push(String(url));globalThis.location=new URL(url,origin)}};
globalThis.document={getElementById:()=>({focus(){}})};
globalThis.requestAnimationFrame=fn=>fn();
globalThis.PopStateEvent=class{constructor(type){this.type=type}};
globalThis.HashChangeEvent=globalThis.PopStateEvent;
const link=(href,{target='',rel='',download=false,native=false}={})=>({href:new URL(href,location.href).href,target,relList:{contains:key=>rel.split(' ').includes(key)},hasAttribute:key=>key==='download'?download:key==='data-native-navigation'?native:false});
const event=(href,opts={},extra={})=>({button:0,defaultPrevented:false,metaKey:false,ctrlKey:false,shiftKey:false,altKey:false,target:{closest:()=>link(href,opts)},...extra});
const sitemap=[...readFileSync('public/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]).filter(u=>u!==origin+'/');
for(const url of sitemap)assert.equal(readerNavigationTarget(event(url))?.href,url,'reading route '+url);
for(const u of ['/data/national-sources/ma.csv','/data/national-sources/ma.json.gz','/flags/ma.svg','/assets/index.js','https://www.hcp.ma/file/246070','/fr/accueil#reading-guide'])assert.equal(readerNavigationTarget(event(u)),null,u);
for(const opts of [{target:'_blank'},{download:true},{rel:'external'},{native:true}])assert.equal(readerNavigationTarget(event('/fr/atlas/maroc',opts)),null);
for(const opts of [{ctrlKey:true},{metaKey:true},{shiftKey:true},{altKey:true},{button:1},{defaultPrevented:true}])assert.equal(readerNavigationTarget(event('/fr/atlas/maroc',{},opts)),null);
rememberReadingPosition();assert.deepEqual(history.state,{saved:true,amhScroll:1432});
rememberReadingPosition();assert.equal(replace.length,1);
followReadingLink('/fr/atlas/maroc#national-observation-ma-census-0');
assert.equal(push.length,1);assert.deepEqual(events,['popstate','hashchange']);assert.equal(location.hash,'#national-observation-ma-census-0');assert.equal(scroll.length,0);
followReadingLink('/fr/accueil');assert.equal(scroll.at(-1).top,0);
assert.equal(history.state.amhScroll,0);
console.log(sitemap.length+' routes, liens externes et fichiers, clics modifiés, état de lecture et retour aux ancres contrôlés.');

assert.equal(publicPageURL('/fr/atlas/maroc?couche=ouvre#fiche-m1'),origin+'/fr/atlas/maroc');
assert.equal(publicPageURL('/en/about/project-note/'),origin+'/en/about/project-note');
assert.throws(()=>publicPageURL('https://example.com/'),/Invalid AMH/);
const nodes=new Map();
globalThis.document={title:null,createElement(tag){return {tag,attrs:{},setAttribute(k,v){this.attrs[k]=v}};},head:{
 querySelector(q){return nodes.get(q)||null;},
 append(node){
  const query=node.tag==='meta'?'meta['+(node.attrs.name?'name':'property')+'="'+(node.attrs.name||node.attrs.property)+'"]':'link[rel="'+node.rel+'"]'+(node.hreflang?'[hreflang="'+node.hreflang+'"]':'');
  nodes.set(query,node);
 }
}};
applyPageMetadata({title:'Maroc | African Mobility Hub',description:'Données nationales',lang:'fr',path:'/fr/atlas/maroc',alternatePath:'/en/atlas/morocco'});
assert.equal(document.title,'Maroc | African Mobility Hub');
assert.equal(nodes.get('link[rel="canonical"]').href,origin+'/fr/atlas/maroc');
assert.equal(nodes.get('link[rel="alternate"][hreflang="en"]').href,origin+'/en/atlas/morocco');
applyPageMetadata({title:'Project note | African Mobility Hub',description:'Framing note',lang:'en',path:'/en/about/project-note',alternatePath:'/fr/a-propos/note-de-projet'});
assert.equal(nodes.get('link[rel="canonical"]').href,origin+'/en/about/project-note');
assert.equal(nodes.get('link[rel="alternate"][hreflang="fr"]').href,origin+'/fr/a-propos/note-de-projet');
assert.equal(nodes.get('meta[property="og:title"]').attrs.content,'Project note | African Mobility Hub');
assert.equal(nodes.get('meta[name="description"]').attrs.content,'Framing note');
console.log('Métadonnées par route : URL canonique, équivalent bilingue, titre et description cohérents.');
