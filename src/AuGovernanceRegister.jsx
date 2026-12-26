import React from 'react';
import {faireL,tr} from './i18n/tr.js';
import Sources from './Sources.jsx';
import {auCommonPositions,auInstitutionMechanisms,auMechanismGroups,auExternalDialogues,auProcessExample,auProgrammeRows,auAgencyRows} from './data/auGovernanceRegister.js';

export function AuChapterHeading({step,id,title}){
 return <header className="au-chapter-heading"><span className="au-chapter-number" aria-hidden="true">{step}</span><h2 id={id}>{title}</h2></header>;
}

export function AuPositions({lang}){
 const L=faireL(lang);
 return <section id="au-common-positions" className="au-chapter dossier-anchor" aria-labelledby="au-positions-heading">
  <AuChapterHeading step="03" id="au-positions-heading" title={L('Les positions africaines dans les négociations internationales','African positions in international negotiations')}/>
  <p className="au-chapter-intro">{L('Depuis le rapprochement entre migration et développement dans les années 2000, les États africains élaborent des positions et des perspectives communes pour porter leurs priorités dans les négociations internationales. Ce registre distingue les textes adoptés, les documents préparatoires et les décisions de suivi : leur portée varie selon leur auteur, leur procédure et leur objet.','Since migration and development were brought together in the 2000s, African states have formulated common positions and perspectives to advance their priorities in international negotiations. This register distinguishes adopted texts, preparatory documents and follow-up decisions: their scope varies with their author, procedure and subject.')}</p>
  <div className="au-position-register">
   {auCommonPositions.map(doc=><article key={doc.id} id={'au-position-'+doc.id} className="au-position-row dossier-anchor">
     <div className="au-position-identity"><span className="au-position-year">{doc.year}</span><span className="au-position-nature">{tr(doc.nature,lang)}</span></div>
     <div className="au-position-body"><h3>{tr(doc.title,lang)}</h3><p className="au-position-reference">{tr(doc.reference,lang)}</p><p>{tr(doc.reading,lang)}</p><p className="au-position-limit">{tr(doc.limit,lang)}</p><Sources lang={lang} items={doc.refs.map(r=>({label:tr(r.label,lang),url:typeof r.url==='string'?r.url:tr(r.url,lang)}))}/></div>
   </article>)}
  </div>
  <p className="au-position-limit">{L('Ce corpus documentaire est évolutif. Pour le Pacte mondial sur les réfugiés, les consultations africaines de 2017 sont documentées ; aucun texte final de position commune formellement adoptée comparable à celui du Pacte mondial sur les migrations n’a été vérifié dans les sources consultées.','This documentary corpus is evolving. For the Global Compact on Refugees, African consultations in 2017 are documented; no final, formally adopted common position equivalent to that for the Global Compact on Migration has been verified in the sources consulted.')}</p>
 </section>;
}

export function AuInstitutionProcesses({lang}){
 const L=faireL(lang);
 return <>
  <p className="au-chapter-intro">{L('L’analyse des politiques migratoires distingue les lieux où se formulent des propositions, les organes habilités à se prononcer, les mécanismes consultatifs et les structures chargées de coordonner ou d’accompagner la mise en œuvre. Ces fonctions s’articulent parfois, mais ne constituent pas un circuit automatique ; les actes et les pratiques doivent être documentés à chaque étape.','Migration policy analysis distinguishes venues where proposals are formulated, bodies empowered to decide, consultative mechanisms and structures that coordinate or support implementation. These functions sometimes intersect, but do not form an automatic sequence; acts and practices must be documented at each stage.')}</p>
  {auMechanismGroups.map(group=><section key={group.ids[0]} className="au-mechanism-group"><h3 className="au-subchapter-title">{tr(group.title,lang)}</h3><div className="au-mechanism-register">
   {group.ids.map(id=>auInstitutionMechanisms.find(m=>m.id===id)).map(m=><article key={m.id} id={m.id==='pafom'?'au-pafom':'au-mechanism-'+m.id} className="au-mechanism-row dossier-anchor">
     <div className="au-mechanism-identity"><span className="au-position-nature">{tr(m.role,lang)}</span><h3>{tr(m.title,lang)}</h3></div>
     <div><p>{tr(m.reading,lang)}</p><p className="au-position-limit">{tr(m.limit,lang)}</p><Sources lang={lang} items={m.refs.map(r=>({label:tr(r.label,lang),url:typeof r.url==='string'?r.url:tr(r.url,lang)}))}/></div>
   </article>)}
  </div></section>)}
  <section className="au-dialogue-register" aria-labelledby="au-dialogue-title"><h3 id="au-dialogue-title" className="au-subchapter-title">{L('Dialogues et coopérations ciblées','Targeted dialogues and cooperation')}</h3><p>{L('Ces dispositifs institutionnels ne réunissent pas nécessairement les mêmes États, ne traitent pas les mêmes questions et ne produisent pas les mêmes actes. Les textes précisent leurs périmètres propres.','These institutional arrangements do not necessarily involve the same states, address the same issues or produce the same acts. The texts specify their respective scopes.')}</p>
    {auExternalDialogues.map(d=><article key={d.title.en} className="au-dialogue-row"><h4>{tr(d.title,lang)}</h4><div><p>{tr(d.reading,lang)}</p><Sources lang={lang} items={d.refs.map(r=>({label:tr(r.label,lang),url:r.url}))}/></div></article>)}
  </section>
  <section className="au-process-example" aria-labelledby="au-process-title">
   <h3 id="au-process-title">{tr(auProcessExample.title,lang)}</h3><p>{tr(auProcessExample.intro,lang)}</p>
   <ol>{auProcessExample.steps.map(s=><li key={s.date}><span>{s.date}</span><div><h4>{tr(s.title,lang)}</h4><p>{tr(s.reading,lang)}</p><Sources lang={lang} items={[{label:tr(s.ref.label,lang),url:s.ref.url}]}/></div></li>)}</ol>
   <p className="au-position-limit">{tr(auProcessExample.limit,lang)}</p>
  </section>
 </>;
}

export function AuImplementation({lang}){
 const L=faireL(lang);
 const groups=[{title:L('Coopération sur le travail et les compétences','Cooperation on labour and skills'),rows:auProgrammeRows},{title:L('Institutions africaines chargées des migrations et des statistiques','African institutions working on migration and statistics'),rows:auAgencyRows}];
 return <>{groups.map(g=><section key={g.title} className="au-mechanism-group"><h3 className="au-subchapter-title">{g.title}</h3><div className="au-mechanism-register">
  {g.rows.map(r=><article key={r.title.en} className="au-mechanism-row"><div className="au-mechanism-identity"><span className="au-position-nature">{tr(r.nature,lang)}</span><h4>{tr(r.title,lang)}</h4></div><div><p>{tr(r.reading,lang)}</p>{r.limit&&<p className="au-position-limit">{tr(r.limit,lang)}</p>}<Sources lang={lang} items={r.refs.map(x=>({label:tr(x.label,lang),url:x.url}))}/></div></article>)}
 </div></section>)}</>;
}
