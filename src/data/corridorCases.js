// Distinct kinds of observation, never pooled into a single traffic total.
// The country IDs highlight the reported geographical scope only; they do not trace journeys.
export const corridorCases = [
  {
    id:'pastoral', tag:{fr:'Pastoralisme',en:'Pastoral mobility'}, countries:['288','854'],
    title:{fr:'Ghana – Burkina Faso : les mobilités pastorales',en:'Ghana–Burkina Faso: pastoral mobility'},
    value:{fr:'17',en:'17'}, unit:{fr:'grands corridors de transhumance identifiés',en:'major transhumance corridors identified'},
    date:{fr:'Cartographie participative · oct.–nov. 2025',en:'Participatory mapping · Oct–Nov 2025'},
    body:{fr:'La cartographie participative menée dans le Haut-Ouest et le Haut-Est du Ghana identifie 17 grands corridors de transhumance reliant les deux pays. La mobilité pastorale répond notamment aux conditions saisonnières d’accès à l’eau et aux pâturages.',en:'Participatory mapping in Ghana’s Upper West and Upper East regions identified 17 major transhumance corridors linking the two countries. Pastoral mobility reflects, among other factors, seasonal access to water and grazing.'},
    limit:{fr:'Le rapport documente des portions accessibles d’un réseau. Il ne dénombre ni les pasteurs ni les franchissements.',en:'The report documents accessible parts of a network. It does not count herders or border crossings.'},
    policy:{fr:'Où coordonner l’accès aux pâturages, à l’eau et aux services vétérinaires entre collectivités et pays ?',en:'Where should local authorities and countries coordinate access to grazing, water and veterinary services?'},
    citation:'IOM DTM · Baseline Mapping of Transhumance Mobility and Infrastructure · March 2026',
    url:'https://dtm.iom.int/reports/ghana-baseline-mapping-transhumance-mobility-and-infrastructure-march-2026'
  },
  {
    id:'trade-west', tag:{fr:'Commerce · Ouest',en:'Trade · West'}, countries:['288','854','384','768'],
    title:{fr:'Ghana et voisins terrestres : mesurer le commerce',en:'Ghana and its land neighbours: measuring trade'},
    value:{fr:'7,4 Md GH₵',en:'GH₵7.4bn'}, unit:{fr:'de commerce non enregistré estimé',en:'in estimated unrecorded trade'},
    date:{fr:'GSS · 4e trimestre 2024',en:'GSS · Q4 2024'},
    body:{fr:'Le Ghana Statistical Service estime la valeur des échanges de marchandises non enregistrés par les douanes avec le Burkina Faso, la Côte d’Ivoire et le Togo. L’étude identifie 321 points frontaliers.',en:'Ghana Statistical Service estimates the value of trade in goods not recorded by customs with Burkina Faso, Côte d’Ivoire and Togo. The study identifies 321 border points.'},
    limit:{fr:'La valeur est agrégée pour les voisins terrestres ; elle ne mesure ni le nombre de commerçants, ni les voyages, ni les migrants.',en:'The value is aggregated across land neighbours; it counts neither traders, journeys nor migrants.'},
    policy:{fr:'Quels services aux frontières et quels dispositifs statistiques rendraient ces activités mieux visibles ?',en:'Which border services and statistical arrangements would make these activities more visible?'},
    citation:'Ghana Statistical Service · Informal Cross-Border Trade · Q4 2024',
    url:'https://statsghana.gov.gh/gssmain/fileUpload/Trade/ICBT_REPORT_Q4_2024_20-OCTOBER-2025_website.pdf'
  },
  {
    id:'trade-east', tag:{fr:'Commerce · Est–Centre',en:'Trade · East–Central'}, countries:['800','180'],
    title:{fr:'Ouganda – RDC : une économie frontalière',en:'Uganda–DRC: a border economy'},
    value:{fr:'302,6 M USD',en:'USD 302.6m'}, unit:{fr:'d’exportations informelles estimées de l’Ouganda vers la RDC',en:'in estimated informal exports from Uganda to the DRC'},
    date:{fr:'UBOS / Banque d’Ouganda · 2023',en:'UBOS / Bank of Uganda · 2023'},
    body:{fr:'L’enquête sur les échanges informels mesure les transactions de marchandises hors des enregistrements douaniers. Les exportations ougandaises vers la RDC sont estimées à 302,6 millions de dollars en 2023, contre 259 millions en 2022.',en:'The informal trade survey measures transactions in goods outside customs records. Uganda’s exports to the DRC were estimated at USD 302.6 million in 2023, compared with USD 259 million in 2022.'},
    limit:{fr:'Il s’agit d’estimations marchandes, et non d’effectifs de commerçants. L’enquête suit certains postes et terminaux, avec des exclusions et sur des périodes déterminées.',en:'These are estimated trade values, not counts of traders. The survey covers selected posts and terminals, with exclusions and fixed observation periods.'},
    policy:{fr:'Quelles informations sur le coût des démarches, les conditions et la fréquence des voyages manquent pour comprendre la mobilité commerciale ?',en:'What information on procedural costs, conditions and journey frequency is missing for understanding trade mobility?'},
    citation:'UBOS / Bank of Uganda · Informal Cross Border Trade Survey Report · 2023',
    url:'https://www.ubos.org/wp-content/uploads/2025/03/ICBT-REPORT-2024-RELEASE.pdf#page=9'
  },
  {
    id:'south', tag:{fr:'Circulations · Sud',en:'Circulation · South'}, countries:['508','710','454','716'],
    title:{fr:'Mozambique et Afrique australe : passages observés',en:'Mozambique and Southern Africa: observed crossings'},
    value:{fr:'44 055',en:'44,055'}, unit:{fr:'mouvements transfrontaliers enregistrés',en:'recorded cross-border movements'},
    date:{fr:'OIM DTM · nov. 2025 – janv. 2026',en:'IOM DTM · Nov 2025 – Jan 2026'},
    body:{fr:'Le suivi des flux au Mozambique enregistre des mouvements vers ou depuis notamment l’Afrique du Sud, le Malawi et le Zimbabwe. Les personnes interrogées évoquent des possibilités économiques de courte durée.',en:'Flow monitoring in Mozambique records movement to or from South Africa, Malawi and Zimbabwe, among other destinations. Interviewees report short-term economic opportunities.'},
    limit:{fr:'Le périmètre est celui des points suivis. Une même personne peut être observée plusieurs fois ; le total n’est pas ventilé par liaison dans cette présentation.',en:'Coverage is limited to monitored points. A person may be recorded repeatedly; this presentation does not disaggregate the total by country pair.'},
    policy:{fr:'Comment documenter les conditions d’emploi et de séjour temporaire, au-delà des passages enregistrés ?',en:'How can temporary employment and residence conditions be documented beyond recorded crossings?'},
    citation:'IOM DTM · Mozambique Flow Monitoring Report · Nov 2025–Jan 2026',
    url:'https://dtm.iom.int/reports/mozambique-flow-monitoring-report-november-2025-january-2026'
  },
  {
    id:'work', tag:{fr:'Travail · Sud',en:'Work · South'}, countries:['426','710'],
    title:{fr:'Lesotho – Afrique du Sud : une destination de travail',en:'Lesotho–South Africa: a labour destination'},
    value:{fr:'99,3 %',en:'99.3%'}, unit:{fr:'des travailleurs migrants avaient pour destination l’Afrique du Sud',en:'of labour migrants had South Africa as their destination'},
    date:{fr:'Lesotho Bureau of Statistics · LFS 2024',en:'Lesotho Bureau of Statistics · LFS 2024'},
    body:{fr:'L’enquête sur la population active du Lesotho en 2024 identifie l’Afrique du Sud comme destination de 99,3 % des travailleurs migrants, chez les hommes comme chez les femmes.',en:'Lesotho’s 2024 Labour Force Survey identifies South Africa as the destination for 99.3% of labour migrants, for men and women alike.'},
    limit:{fr:'Il s’agit d’une répartition des destinations déclarées dans l’enquête, pas du nombre de départs en 2024 ni de franchissements.',en:'This is a distribution of destinations reported in the survey, not a count of 2024 departures or of crossings.'},
    policy:{fr:'Quels accords permettent de reconnaître les qualifications, les périodes de cotisation et les droits sociaux au retour ?',en:'Which arrangements allow qualifications, contribution periods and social rights to be recognised upon return?'},
    citation:'Lesotho Bureau of Statistics · Labour Force Survey 2024 · Fig. 12.6',
    url:'https://www.finance.gov.ls/PDFDocuments/2024%20LFS%20REPORT%2002_JULY%202025%20608-638874863136847407.pdf#page=146'
  },
  {
    id:'north', tag:{fr:'Résidence · Nord',en:'Residence · North'}, countries:['434','729','562','818','148'],
    title:{fr:'Libye et voisinages africains : un espace de résidence',en:'Libya and its African neighbours: a space of residence'},
    value:{fr:'84 %',en:'84%'}, unit:{fr:'des migrants identifiés étaient ressortissants de quatre pays africains',en:'of identified migrants were nationals of four African countries'},
    date:{fr:'OIM DTM · janv.–févr. 2026',en:'IOM DTM · Jan–Feb 2026'},
    body:{fr:'Au cycle 61, la DTM estime à 936 134 le nombre de migrants présents en Libye ; 36 % sont soudanais, 20 % nigériens, 19 % égyptiens et 9 % tchadiens. Ces pays représentent ensemble 84 % des nationalités estimées. La Libye constitue aussi un espace de résidence et de travail, au-delà de son rôle de transit.',en:'In round 61, DTM estimates that 936,134 migrants were present in Libya; 36% were Sudanese, 20% Nigerien, 19% Egyptian and 9% Chadian. These four nationalities together account for 84% of the estimated population. Libya is also a place of residence and work, beyond its transit role.'},
    limit:{fr:'Les parts sont arrondies et portent sur la nationalité, selon les estimations de la DTM. Elles n’indiquent ni un trajet, ni le statut juridique, ni la volonté de poursuivre vers une autre destination.',en:'Shares are rounded and refer to nationality, according to DTM estimates. They do not establish itineraries, legal status or intentions to continue elsewhere.'},
    policy:{fr:'Comment distinguer les besoins liés au travail, à la résidence et à la protection de ceux des personnes en transit ?',en:'How can needs linked to work, residence and protection be distinguished from the needs of people in transit?'},
    citation:'IOM DTM · Libya Migrant Report 61 · Jan–Feb 2026',
    url:'https://dtm.iom.int/reports/libya-migrant-report-61-january-february-2026?close=true'
  },
  {
    id:'refuge', tag:{fr:'Protection · Est–Centre',en:'Protection · East–Central'}, countries:['729','148'],
    title:{fr:'Soudan – Tchad : arrivées et protection',en:'Sudan–Chad: arrivals and protection'},
    value:{fr:'107 574',en:'107,574'}, unit:{fr:'personnes nouvellement arrivées documentées',en:'newly arrived people documented'},
    date:{fr:'HCR / partenaires · suivi 2025',en:'UNHCR / partners · 2025 monitoring'},
    body:{fr:'Le suivi de protection P21 à la frontière orientale du Tchad documente 35 099 ménages arrivés du Soudan en 2025, soit 107 574 personnes. Le rapport indique une couverture de 61 % des arrivées de l’année.',en:'P21 protection monitoring at Chad’s eastern border documented 35,099 households arriving from Sudan in 2025, representing 107,574 people. The report states that monitoring covered 61% of annual arrivals.'},
    limit:{fr:'Ce sous-ensemble documenté n’est ni le nombre total d’arrivées ni le stock de réfugiés vivant dans le pays.',en:'This documented subset is neither total arrivals nor the stock of refugees living in the country.'},
    policy:{fr:'Comment rapprocher les observations aux frontières des besoins de protection, d’enregistrement et d’accès aux services locaux ?',en:'How can border observations be combined with protection, registration and local service needs?'},
    citation:'UNHCR · P21 Protection Monitoring · Chad · Annual Report 2025',
    url:'https://data.unhcr.org/en/documents/details/121191'
  }
];
