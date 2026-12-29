// Home copy: shared by the landing page and the printable synthesis.
const texts={
 fr:{title:'Compter depuis l’Afrique',proof:{text:'Au Ghana, le recensement de 2021 a dénombré 294 341 résidents de nationalité étrangère. Parmi eux, 270 838 avaient la nationalité d’un pays de la CEDEAO, soit environ 92 %. Combien étaient nés au Ghana ? Pour le savoir, il faut croiser nationalité et lieu de naissance.',label:'GSS, RGPH 2021, p. 36'},home:[
        "Comment un recensement définit-il un migrant ? La réponse dépend du critère retenu, le lieu de naissance ou la nationalité.",
        "Projet indépendant issu des recherches doctorales de Yassine Ben Mokhtar, le Hub rapproche les publications nationales des estimations internationales. Les fiches pays expliquent aussi comment les accords régionaux se traduisent dans les démarches de séjour et de travail.",
        "Les fiches indiquent la date, la définition et la source de chaque mesure. Les tableaux sont téléchargeables pour reprendre les calculs."
 ]},
 en:{title:'Counting from Africa',proof:{text:'Ghana’s 2021 census counted 294,341 foreign nationals. Of these, 270,838 held citizenship of an ECOWAS country, about 92%. To find out how many were born in Ghana, we would need to cross-reference citizenship with birthplace.',label:'GSS, 2021 PHC, p. 36'},home:[
        "How does a census identify a migrant? The answer depends on whether it uses birthplace or citizenship.",
        "The Hub is an independent project based on Yassine Ben Mokhtar’s doctoral research. It brings national publications and international estimates together. Country profiles also examine how regional agreements shape the process of applying for residence and work permits.",
        "Each measure comes with a date, a definition and a source. Download the tables to check the calculations."
 ]},
};
export const homeEvidenceURL='https://census2021.statsghana.gov.gh/gssmain/fileUpload/reportthemelist/Volume%203%20Highlights.pdf#page=36';
export const homeEditorial=lang=>({...texts[lang==='en'?'en':'fr'],proof:{...texts[lang==='en'?'en':'fr'].proof,url:homeEvidenceURL}});
