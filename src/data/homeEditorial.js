// The approved home copy: shared by the landing page and the printable synthesis.
const texts={
 fr:{title:'Compter depuis l’Afrique',proof:{text:'Au Ghana, le recensement de 2021 a dénombré 294 341 résidents de nationalité étrangère. Parmi eux, 270 838 avaient la nationalité d’un pays de la CEDEAO, soit environ 92 %. Combien étaient nés au Ghana ? Pour le savoir, il faut croiser nationalité et lieu de naissance.',label:'GSS, RGPH 2021, p. 36'},home:[
        "Qui compte-t-on parmi les migrants ? La réponse change selon la question posée au recensement. African Mobility Hub est un projet indépendant consacré aux mobilités africaines et à leur gouvernance, issu des recherches doctorales de Yassine Ben Mokhtar.",
        "Les fiches pays mettent les recensements et les enquêtes nationales en regard des estimations internationales. Pour comprendre ce que signifie s’installer dans un pays voisin, nous examinons aussi les normes africaines et leur application, jusqu’aux pièces demandées au guichet.",
        "Une étudiante peut retrouver le tableau cité dans un article, une association vérifier une affirmation sur les migrations, une collectivité examiner qui échappe au décompte. Les liens vers les sources et les fichiers téléchargeables permettent aussi de reprendre les calculs."
 ]},
 en:{title:'Counting from Africa',proof:{text:'Ghana’s 2021 census counted 294,341 foreign nationals. Of these, 270,838 held citizenship of an ECOWAS country, about 92%. To find out how many were born in Ghana, we would need to cross-reference citizenship with birthplace.',label:'GSS, 2021 PHC, p. 36'},home:[
        "Who counts as a migrant? The answer depends on the question a census asks. African Mobility Hub is an independent research project on mobility in Africa and its governance, drawing on Yassine Ben Mokhtar’s doctoral work.",
        "Country profiles place national censuses and surveys alongside international estimates. To understand what it takes to settle in a neighbouring country, we also examine how authorities apply African norms, down to the documents they ask applicants to produce.",
        "A student can trace a figure in an article back to its original table. A community organisation can check a public claim, and a local authority can look for gaps in coverage. Researchers can use the source links and downloads to reproduce the calculations."
 ]},
};
export const homeEvidenceURL='https://census2021.statsghana.gov.gh/gssmain/fileUpload/reportthemelist/Volume%203%20Highlights.pdf#page=36';
export const homeEditorial=lang=>({...texts[lang==='en'?'en':'fr'],proof:{...texts[lang==='en'?'en':'fr'].proof,url:homeEvidenceURL}});
