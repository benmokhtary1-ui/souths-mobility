// Search the same register in either language. A two-letter input can be
// both an ISO code and the beginning of a name; prefer the code without
// hiding the other matching countries.
const normal=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const aliases={
 ci:'cote ivoire ivory coast',cd:'rdc drc congo kinshasa',cg:'congo brazzaville',
 cv:'cap vert cabo verde cape verde',sz:'eswatini swaziland',gq:'equatorial guinea guinee equatoriale',
};
export function searchCountryRegister(records,query='',filter='all',lang='fr'){
 const q=normal(query),tokens=q.split(' ').filter(Boolean);
 const matches=records.filter(c=>{
  if(filter==='stock'&&!c.hasStock||filter==='missing'&&c.hasStock)return false;
  if(!tokens.length||c.iso2===q)return true;
  const text=normal([c.countryFr,c.countryEn,aliases[c.iso2]].filter(Boolean).join(' '));
  const words=text.split(' ');
  return tokens.every(token=>token.length<3?words.some(w=>w.startsWith(token)):text.includes(token));
 });
 const title=c=>lang==='en'?c.countryEn:c.countryFr;
 return matches.sort((a,b)=>Number(b.iso2===q)-Number(a.iso2===q)||title(a).localeCompare(title(b),lang));
}
