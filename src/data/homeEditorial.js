// The approved home copy: shared by the landing page and the printable synthesis.
const texts={
 fr:{title:'Compter depuis l’Afrique',proof:{text:'Au Ghana, le recensement de 2021 a dénombré 294 341 résidents de nationalité étrangère. Parmi eux, 270 838 avaient la nationalité d’un pays de la CEDEAO, soit environ 92 %. Pour savoir combien étaient nés au Ghana, il faudrait croiser nationalité et lieu de naissance.',label:'GSS, RGPH 2021, p. 36'},home:[
        'Où vivent les personnes qui quittent leur pays ? Qui peut s’établir dans un pays voisin et y exercer son métier ? Issu des recherches doctorales de Yassine Ben Mokhtar, African Mobility Hub est un projet indépendant qui étudie les mobilités africaines et leur gouvernance.',
        'Les recensements et les enquêtes des pays africains sont notre point de départ. Les estimations internationales permettent de situer un pays parmi ses voisins. Pour comprendre les droits d’une personne qui s’installe, il faut aussi lire les normes africaines et suivre leur application. Qui délivre le titre de séjour ? À quel coût ? Avec quelle possibilité de recours ?',
        'Une association peut vérifier une affirmation, une collectivité retrouver les chiffres d’un recensement, une équipe de recherche reproduire un calcul. Les fiches pays relient chaque mesure nationale retenue au document qui la publie.'
 ]},
 en:{title:'Counting from Africa',proof:{text:'Ghana’s 2021 census counted 294,341 foreign nationals. Of these, 270,838 held citizenship of an ECOWAS country, about 92%. To find out how many were born in Ghana, we would need to cross-reference citizenship with birthplace.',label:'GSS, 2021 PHC, p. 36'},home:[
        'Where do people live after they leave their country? Who can settle in a neighbouring country and work in their profession? African Mobility Hub is an independent research project on mobility in Africa and its governance, drawing on Yassine Ben Mokhtar’s doctoral work.',
        'We start with national censuses and surveys produced in Africa. We use international estimates to place a country in its regional context. To understand the rights of a new resident, we also examine African norms and how officials apply them. Who issues a residence permit? How much does it cost? Can the applicant appeal a refusal?',
        'A community organisation can check a public claim, a local authority can look up census figures and a research team can reproduce a calculation. Country profiles link each selected national measure to its source document.'
 ]},
};
export const homeEvidenceURL='https://census2021.statsghana.gov.gh/gssmain/fileUpload/reportthemelist/Volume%203%20Highlights.pdf#page=36';
export const homeEditorial=lang=>({...texts[lang==='en'?'en':'fr'],proof:{...texts[lang==='en'?'en':'fr'].proof,url:homeEvidenceURL}});
