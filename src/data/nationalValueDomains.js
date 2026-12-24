// Signed values are allowed only for expressly labelled signed statistics.
// A count/stock cannot become negative merely by adding valueDomain.
const text=v=>typeof v==='string'?v:Object.values(v||{}).join(' ');
const percent=u=>/%|percent|pour cent|pourcentage/i.test(u);
const money=u=>/\b(?:USD|EUR|FCFA|CFA|CVE|XOF|XAF|KMF|MGA|TZS|MWK|KES|NAD|ZAR|FC|MAD|DZD|GHS|NGN|SDG|SSP|RWF|BIF|UGX|ETB|SLL|SLE|ZMW|MZN|AOA|EGP|TND|LYD|MRU|DJF|SOS|SCR|MUR|BWP)\b|dollars?|francs?|euros?|shillings?|kwacha|rands?|dirhams?|ariary|escudos?|pounds?|dinars?|birr|meticais/i.test(u);
export function signedObservationAllowed(s){
 const label=text(s.indicator),unit=text(s.unit);
 // Net balances and deficits/surpluses are signed by definition and may
 // legitimately be persons, rates or current monetary amounts.
 if(/\bsolde\b|\bnet(?:te?s?)?\b|\bbalance\b|excédent|déficit|deficit|surplus/i.test(label))return true;
 // Migration efficiency is a signed ratio or percentage; temporal
 // growth/change must explicitly use a percentage, never a headcount.
 if((percent(unit)||/^(?:ratio\s*)+$/i.test(unit.trim()))&&/(?:indice|ratio|taux).*efficacit[ée] migratoire|migration effectiveness(?: (?:ratio|index))?|\befficacit[ée] migratoire\b|(?:migration|migratoire).*?(?:indice efficacité|efficiency index)/i.test(label))return true;
 if(percent(unit)&&/(?:variation|évolution|croissance|change|growth)(?:\b|\s)/i.test(label))return true;
 // A debit may be negative only if an accounting sign convention is stated
 // and the source uses an explicit financial unit, not persons.
 if(money(unit)&&/(?:débit|debit).*?(?:signe comptable|accounting sign)|(?:signe comptable|accounting sign).*?(?:débit|debit)/i.test(label))return true;
 return false;
}
