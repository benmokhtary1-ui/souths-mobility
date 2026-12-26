import {countryData} from './countries.js';

// Both localised names are searchable, while each language keeps its own order.
// The key is the Atlas id, never a second list of hand-maintained slugs.
export function countryChoices(lang){
  const other=lang==='en'?'fr':'en';
  const collator=new Intl.Collator(lang,{sensitivity:'base'});
  return Object.values(countryData).flat().map(({id,name,iso2})=>({
    key:id,label:name[lang],alias:[name[other],({cd:'RDC DRC Congo Kinshasa',cg:'Congo Brazzaville',ci:'Ivory Coast',cv:'Cap Vert Cape Verde',za:'RSA',cf:'RCA CAR',sz:'Swaziland'})[iso2]].filter(Boolean).join(' '),hint:iso2.toUpperCase()
  })).sort((a,b)=>collator.compare(a.label,b.label));
}
