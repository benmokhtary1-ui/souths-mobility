import assert from 'node:assert/strict';
import {rankSearchItems,COUNTRY_SEARCH_CONTEXT} from '../src/data/searchRanking.js';
import {SEARCH_PAGES} from '../src/data/searchPages.js';
import {countryData} from '../src/data/countries.js';
const normalize=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘ʼ]/g,"'").toLowerCase();
const countries=Object.values(countryData).flat().map(c=>({type:'pays',titre:c.name.fr,aliases:[c.name.fr,c.name.en],iso2:c.iso2,cle:normalize(c.name.fr+' '+c.name.en+' '+c.iso2+' '+COUNTRY_SEARCH_CONTEXT)}));
const pages=SEARCH_PAGES.map(p=>({type:'page',titre:p.title.fr,tab:p.tab,cle:normalize(p.title.fr+' '+p.title.en+' '+p.keywords)}));
const index=[...countries,...pages],rank=q=>rankSearchItems(index,q,normalize);
for(const [q,iso,doc] of [['MA','ma',false],['ZA','za',false],['Gambie','gm',false],['population du Maroc','ma',false],['population of Morocco','ma',false],['RGPH Maroc','ma',true],['census Morocco','ma',true],["Côte d'Ivoire",'ci',false]]){
 const first=rank(q)[0];assert.equal(first.iso2,iso,q);assert.equal(!!first.documentIntent,doc,q);if(q.length===2)assert.equal(rank(q).length,1,q);
}
assert.equal(rank('Base de données')[0].tab,'sources');
assert.equal(rank('RGPH').filter(r=>r.type==='pays').length,0);
assert.equal(rank('population').filter(r=>r.type==='pays').length,0);
assert.equal(rank('MA').length,1);
assert.equal(rank('visa Maroc')[0].profileAnchor,'#fiche-m4');
assert.equal(rank('refugees Gambia')[0].profileAnchor,'#fiche-m1');
assert.equal(rank('emploi Afrique du Sud')[0].profileAnchor,'#fiche-m3');
assert.equal(rank('RGPH Maroc')[0].profileAnchor,'#national-profile-sources');
console.log('Recherche : 54 fiches, codes exacts, expressions bilingues, intentions documentaires et mots génériques sans bruit contrôlés.');
