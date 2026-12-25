// Reading prompts complement the exact indicator labels; they never substitute
// for the published unit, denominator, date or documentary coverage.
const prompts={
 'national-coverage':['Quels types de mesures nationales sont documentés selon les pays ?','Which types of national measures are documented by country?'],
 'national-birth':['Quels effectifs de personnes nées à l’étranger les sources nationales documentent-elles ?','How many foreign-born people are documented by national sources?'],
 'national-citizenship':['Quels effectifs de résidents de nationalité étrangère les sources nationales documentent-elles ?','How many foreign-citizen residents are documented by national sources?'],
 accueil:['Quelle part de la population résidente les migrants internationaux représentent-ils ?','What share of the resident population do international migrants represent?'],
 effectif:['Combien de migrants internationaux résident dans chaque pays ?','How many international migrants reside in each country?'],
 femmes:['Quelle est la part des femmes parmi les migrants internationaux résidents ?','What is the share of women among resident international migrants?'],
 'femmes-effectif':['Combien de femmes migrantes internationales résident dans chaque pays ?','How many international migrant women reside in each country?'],
 argent:['Quel est le poids des transferts personnels reçus dans le PIB ?','What share of GDP do personal remittances received represent?'],
 'argent-usd':['Quels montants de transferts personnels les pays reçoivent-ils en dollars courants ?','What amounts of personal remittances do countries receive in current US dollars?'],
 refugies:['Combien de réfugiés sont accueillis dans les pays renseignés ?','How many refugees are hosted in the countries reporting data?'],
 'refugies-taux':['Combien de réfugiés accueillis compte-t-on pour 100 000 habitants ?','How many hosted refugees are there per 100,000 residents?'],
 deplace:['Combien de personnes restent déplacées à l’intérieur de leur pays en raison des conflits ?','How many people remain internally displaced due to conflict?'],
 'deplace-taux':['Que représente le stock de déplacés internes liés aux conflits pour 100 000 habitants ?','What is the conflict-related internal displacement stock per 100,000 residents?'],
 climat:['Combien de personnes restent déplacées à l’intérieur de leur pays à la suite de catastrophes ?','How many people remain internally displaced due to disasters?'],
 'climat-taux':['Que représente le stock de déplacés internes liés aux catastrophes pour 100 000 habitants ?','What is the disaster-related internal displacement stock per 100,000 residents?'],
 ouvre:['Comment les conditions de visa varient-elles selon les pays africains ?','How do visa requirements differ across African countries?'],
 ratifie:['Combien de dépôts sont enregistrés par pays pour les six instruments retenus ?','How many deposits are recorded by country for the six selected instruments?'],
 compte:['Où en sont les derniers recensements documentés ?','What is the status of the latest documented censuses?'],
 opinion:['Dans quelle mesure les personnes interrogées soutiennent-elles la libre circulation régionale ?','To what extent do survey respondents support regional free movement?'],
 frontieres:['Dans quelle mesure les répondants jugent-ils difficile de franchir les frontières pour travailler ou commercer ?','To what extent do respondents regard crossing borders for work or trade as difficult?'],
 aspirations:['Quelle part des répondants a beaucoup envisagé de s’établir à l’étranger ?','What share of respondents has considered moving abroad a lot?'],
 corridors:['Que nous apprennent les stocks bilatéraux sur les liens entre pays d’origine et de résidence ?','What do bilateral stocks tell us about links between countries of origin and residence?']
};
export function atlasReadingQuestion(key,lang='fr'){
 const pair=key.startsWith('cer-')?['Quels pays appartiennent à cette communauté régionale ?','Which countries belong to this regional community?']:prompts[key];
 return pair?.[lang==='en'?1:0]||'';
}
export const atlasQuestionKeys=Object.keys(prompts);
