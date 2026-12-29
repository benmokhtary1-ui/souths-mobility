import {readFileSync,writeFileSync} from 'node:fs';
import {pages,langs} from './seo-pages.mjs';
// Canonical URLs have their own static files. Redirect only aliases that
// actually refer to a known page, never arbitrary country names or claim IDs.
const canonical=new Set(pages.flatMap(p=>langs.map(l=>p.paths[l])));
const byKey=Object.fromEntries(pages.map(p=>[p.key,p]));
const sections={
 home:['accueil','home'],atlas:['atlas','pays','countries'],
 evidence:['verification','evidence'],data:['donnees','data'],
 forced:['mobilites','mobilities'],au:['gouvernance','governance'],
 about:['a-propos','about','ressources','resources'],method:['methodologie','methodology']
};
const subpages={
 forced:{forced:['contraintes','forced'],labour:['travail','labour'],corridors:['corridors'],climat:['climat','climate']},
 au:{au:['union-africaine','african-union'],recs:['cer','recs'],matrix:['matrice','matrix'],sdgs:['odd','sdgs'],gcm:['pacte-migrations','migration-compact'],gcr:['pacte-refugies','refugee-compact']},
 about:{about:['presentation','overview'],library:['bibliotheque','library'],glossary:['glossaire','glossary'],methodology:['methode','method'],note:['note-de-projet','project-note']}
};
const slug=p=>p.split('/').at(-1);
const countries=pages.filter(p=>p.country);
const ids=pages.filter(p=>p.claim).map(p=>p.claim.id);
const aliases=new Map(),compact=[];
const add=(source,destination)=>{
 if(source===destination)return;
 if(canonical.has(source)||!canonical.has(destination))throw Error('Invalid alias '+source+' -> '+destination);
 if(aliases.has(source)&&aliases.get(source)!==destination)throw Error('Alias conflict '+source);
 aliases.set(source,destination);
};
const group=(source,destination,expanded)=>{
 for(const [path,target] of expanded)add(path,target);
 compact.push({source,destination,permanent:true,expanded});
};
for(const lang of langs){
 const path=(...parts)=>'/'+[lang,...parts].join('/');
 const target=key=>byKey[key].paths[lang],other=langs.find(l=>l!==lang);
 add('/'+lang,target('home'));
 for(const [key,segments] of Object.entries(sections))
  for(const segment of segments)add(path(segment),target(key==='method'?'methodology':key));
 for(const groupKey of Object.keys(subpages)){
  const prefixes=groupKey==='about'?[...sections.about,...sections.method]:sections[groupKey];
  for(const [key,details] of Object.entries(subpages[groupKey]))
   for(const segment of prefixes)for(const detail of details)add(path(segment,detail),target(key));
 }
 for(const segment of sections.data)add(path(segment,'sources'),target('sources'));
 const slugs=countries.map(p=>slug(p.paths[lang])).sort();
 group(path(':section(pays|countries)',':country('+slugs.join('|')+')'),path('atlas',':country'),
  slugs.flatMap(s=>['pays','countries'].map(section=>[path(section,s),path('atlas',s)])));
 for(const p of countries){
  const foreign=slug(p.paths[other]),local=slug(p.paths[lang]);
  if(foreign!==local)group(path(':section(atlas|pays|countries)',foreign),p.paths[lang],
   sections.atlas.map(section=>[path(section,foreign),p.paths[lang]]));
 }
 const evidence=lang==='fr'?'verification':'evidence',old=lang==='fr'?'evidence':'verification';
 for(const segment of sections.evidence)add(path(segment,'001'),target('evidence'));
 group(path(old,':claim('+ids.join('|')+')'),path(evidence,':claim'),ids.map(id=>[path(old,id),path(evidence,id)]));
}
const grouped=new Set(compact.flatMap(rule=>rule.expanded.map(([source])=>source)));
export const redirectRules=[
 // Host-scoped redirects preserve each existing route and its query.
 {source:'/:path*',has:[{type:'host',value:'souths-mobility\\.vercel\\.app'}],destination:'https://afromobility.org/:path*',permanent:true},
 {source:'/:path*',has:[{type:'host',value:'www\\.afromobility\\.org'}],destination:'https://afromobility.org/:path*',permanent:true},
 {source:'/',destination:'/en/home',permanent:true},
 {source:'/ar/:path*',destination:'/fr/:path*',permanent:true},
 ...[...aliases].filter(([p])=>!grouped.has(p)).sort(([a],[b])=>a.localeCompare(b,'en')).map(([source,destination])=>({source,destination,permanent:true})),
 ...compact.map(({expanded,...rule})=>rule)
];
export {canonical,aliases};
export function expectedVercelConfig(current){
 const {rewrites,redirects,...rest}=current;
 return {...rest,redirects:redirectRules};
}
if(process.argv.includes('--write')){
 const path=new URL('../vercel.json',import.meta.url),current=JSON.parse(readFileSync(path,'utf8'));
 const {redirects,...rest}=expectedVercelConfig(current);
 const json=JSON.stringify(rest,null,2).slice(0,-2)+',\n  "redirects": [\n'+redirects.map(r=>'    '+JSON.stringify(r)).join(',\n')+'\n  ]\n}\n';
 writeFileSync(path,json);
 console.log(canonical.size+' pages canoniques, '+aliases.size+' alias documentés, '+redirectRules.length+' règles.');
}
