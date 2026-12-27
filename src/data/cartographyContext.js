// Equal-area projection, scientific provenance and institutional context.
// The 2026 political decisions encourage use; they do not impose a single
// projection for every cartographic purpose or determine statistical borders.
export const cartographyContext={
 fr:"Le Hub utilise la projection Equal Earth, conçue en 2018 par Bojan Šavrič, Tom Patterson et Bernhard Jenny. Ce choix équivalent conserve les rapports de superficie, sans prétendre éliminer toutes les déformations de forme ou de distance. Il s’inscrit dans le prolongement de l’initiative « Corriger la carte », portée par le Togo au nom du Groupe africain : la Conférence de l’Union africaine a adopté Equal Earth par sa décision Assembly/AU/Dec.959(XXXIX) des 14 et 15 février 2026 (§ 12), puis l’Assemblée générale des Nations Unies a adopté la résolution A/RES/80/307 le 4 septembre 2026 (§§ 3 et 5). Celle-ci encourage Equal Earth ou d’autres projections équivalentes lorsque la comparaison des superficies est essentielle. La projection n’altère ni le périmètre statistique ni les valeurs des observations du Hub.",
 en:"The Hub uses the Equal Earth projection, developed in 2018 by Bojan Šavrič, Tom Patterson and Bernhard Jenny. This equal-area choice preserves relative areas without eliminating all distortions of shape or distance. It follows the Correct the Map initiative led by Togo on behalf of the African Group: the African Union Assembly adopted Equal Earth in Decision Assembly/AU/Dec.959(XXXIX) of 14–15 February 2026 (paragraph 12), and the United Nations General Assembly subsequently adopted Resolution A/RES/80/307 on 4 September 2026 (paragraphs 3 and 5). The latter encourages Equal Earth or other equal-area projections when comparison of land areas is essential. The projection does not change the Hub’s statistical coverage or observation values."
};
export function cartographyReferences(lang='fr'){
 return [
 {label:'Šavrič, Patterson & Jenny (2019) · The Equal Earth map projection',url:'https://doi.org/10.1080/13658816.2018.1504949'},
 {label:lang==='fr'?'UA · Assembly/AU/Dec.959(XXXIX) · février 2026, § 12':'AU · Assembly/AU/Dec.959(XXXIX) · February 2026, para. 12',url:lang==='fr'?'https://au.int/sites/default/files/decisions/46188-Assembly_Decisions_31_March_F.pdf#page=40':'https://au.int/sites/default/files/decisions/46188-Assembly_Decisions_31_March_E.pdf#page=38'},
 {label:lang==='fr'?'ONU · A/RES/80/307 · 4 septembre 2026, §§ 3 et 5':'UN · A/RES/80/307 · 4 September 2026, paras. 3 and 5',url:'https://digitallibrary.un.org/record/4127777/files/A_RES_80_307-'+(lang==='fr'?'FR':'EN')+'.pdf#page=4'},
 {label:lang==='fr'?'Commission de l’UA · initiative togolaise, 4 septembre 2026':'AU Commission · Togo-led initiative, 4 September 2026',url:lang==='fr'?'https://au.int/fr/pressreleases/20260904/communique-du-president-sur-ladoption-de-la-resolution-correct-map':'https://au.int/en/pressreleases/20260904/communique-auc-chairperson-adoption-correct-map-resolution'}
 ];
}
