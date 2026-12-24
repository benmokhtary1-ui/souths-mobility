// Direct official texts; status lists remain separate. Dates are not inferred
// from the catalogue page when the underlying instrument or release differs.
const pdf='https://au.int/sites/default/files/treaties/';
const refugeePage='https://au.int/en/treaties/oau-convention-governing-specific-aspects-refugee-problems-africa';
const cftaPage='https://au.int/en/treaties/agreement-establishing-african-continental-free-trade-area';
const dateCfta='https://au.int/en/pressreleases/20190707/operational-phase-african-continental-free-trade-area-launched-niger-summit';
const docs={
 abuja:{fr:pdf+'37636-treaty-TREATY_ESTABLISHING_THE_African_Economic_Community_French.pdf#page=45',en:pdf+'37636-treaty-TREATY_ESTABLISHING_THE_AEC-compressed.pdf#page=41',article:{fr:'art. 43, p. 45',en:'art. 43, p. 41'}},
 free_movement:{fr:pdf+'36403-treaty-protocol_on_free_movement_of_persons_in_africa_f.pdf',en:pdf+'36403-treaty-protocol_on_free_movement_of_persons_in_africa_e.pdf',article:{fr:'art. 5',en:'art. 5'}},
 zlecaf:{fr:pdf+'36437-treaty-consolidted_text_on_cfta_-_fr.pdf#page=37',en:pdf+'36437-treaty-consolidated_text_on_cfta_-_en.pdf#page=35',article:{fr:'art. 1(p)(iv), p. 37',en:'art. 1(p)(iv), p. 35'}},
 refugees_1969:{fr:'https://achpr.au.int/fr/node/890',en:'https://achpr.au.int/en/node/890',article:{fr:'art. I(2)',en:'art. I(2)'}},
 kampala:{fr:pdf+'36846-treaty-0039_-_kampala_convention_african_union_convention_for_the_protection_and_assistance_to_internally_displaced_persons_in_africa_f.pdf',en:pdf+'36846-treaty-kampala_convention.pdf#page=7',article:{fr:'art. I',en:'art. I, p. 7'}}
};
export function treatyTextReferences(key,lang){
 const d=docs[key];if(!d)return [];
 const L=(fr,en)=>lang==='en'?en:fr;
 const refs=[{label:L('Texte officiel · ','Official text · ')+d.article[lang],url:d[lang]}];
 if(key==='refugees_1969')refs.push(
  {label:L('UA · texte, date d’entrée en vigueur, p. 3','AU · text, entry into force, p. 3'),url:pdf+'36400-treaty-36400-treaty-oau_convention_1963.pdf#page=3'},
  {label:L('UA · fiche du registre','AU · register entry'),url:refugeePage},
  {label:'UNTS · 1001, I-14691',url:'https://treaties.un.org/pages/showDetails.aspx?objid=080000028010432f'});
 if(key==='zlecaf')refs.push({label:L('UA · communiqué du 7 juillet 2019','AU · 7 July 2019 communiqué'),url:dateCfta},{label:L('UA · fiche du registre','AU · register entry'),url:cftaPage});
 return refs;
}
export function treatyDateNote(key,lang){
 const notes={refugees_1969:{fr:'Date retenue : 20 juin 1974 (texte publié par l’UA et Recueil des traités de l’ONU). La fiche web de l’UA indique le 20 janvier 1974.',en:'Date retained: 20 June 1974 (AU text and UN Treaty Series). The AU web entry states 20 January 1974.'},zlecaf:{fr:'Date retenue : 30 mai 2019 (communiqué de l’UA du 7 juillet 2019). La fiche web de l’UA indique le 22 mai 2019.',en:'Date retained: 30 May 2019 (AU communiqué of 7 July 2019). The AU web entry states 22 May 2019.'}};
 return notes[key]?.[lang]||'';
}
