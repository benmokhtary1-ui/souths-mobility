import React from 'react';
import {FileText} from 'lucide-react';
import SectionSeal from './SectionSeal.jsx';
import {faireL} from './i18n/tr.js';
import {openingNote} from './data/openingNote.js';
import {ReadingGuide} from './HomeOpening.jsx';
import DossierIndex from './DossierIndex.jsx';
import ReferenceText from './ReferenceText.jsx';

// Only the long note loads these analytical figures.
const EvidenceFigure=React.lazy(()=>import('./ProjectEvidenceFigure.jsx'));
export default function ProjectAnalysis({lang,exportsBar}){
  const L=faireL(lang);
  const note=openingNote(lang);
  const references=note.referenceList;
  const refNumbers=Object.fromEntries(references.map((r,i)=>[r.id,i+1]));
  const cite=(ids=[],labels=false)=>ids.length>0&&<span className={labels?'framing-figure-sources':'framing-cites'} aria-label={L('Références','References')}>{ids.map(id=>{
    const ref=references.find(r=>r.id===id);
    return <a key={id} href={ref.url} target="_blank" rel="noreferrer" title={ref.label} aria-label={L('Référence ','Reference ')+refNumbers[id]+': '+ref.label}>{labels?refNumbers[id]+'. '+ref.label:refNumbers[id]}</a>;
  })}</span>;
  return <article id="note" className="project-analysis framing-essay" aria-labelledby="full-note-title">
    <header className="project-intro-heading">
      <div className="framing-meta"><span className="essay-kicker">{L('African Mobility Hub · Note de cadrage','African Mobility Hub · Framing note')}</span></div>
      <h1 id="full-note-title" className="amh-title-with-seal"><SectionSeal icon={FileText}/><span>{note.title}</span></h1>
      <p className="project-lead">{note.lead}</p>
      <DossierIndex lang={lang} items={[
        ['story-title-history','Histoire des mobilités','History of mobility'],
        ['story-title-context','Enjeux contemporains','Contemporary issues'],
        ['reading-guide','Utiliser le Hub','Using the Hub'],
        ['story-title-geography','Géographie des mobilités','Geography of mobility'],
        ['story-title-rights','Protection et droits','Protection and rights'],
        ['story-title-integration','Normes et pratiques','Norms and practice'],
        ['story-title-knowledge','Production des savoirs','Knowledge production'],
        ['story-title-conclusion','Perspectives','Perspectives'],
        ['framing-references-title','Références','References'],
        ['telechargements','Téléchargements','Downloads']
      ]}/>
    </header>
    <div className="framing-copy">
      <div className="framing-orientation">
        <section className="framing-history" aria-labelledby="story-title-history" id="story-history">
          <h2 id="story-title-history" className="framing-anchor framing-passage-title">{note.historyTitle}</h2>
          {note.orientation.slice(0,note.historyParagraphCount).map((p,i)=><p key={i}>{p}{cite(note.orientationParagraphRefs[i])}</p>)}
        </section>
        <section className="framing-passage framing-context" aria-labelledby="story-title-context" id="story-context">
          <h2 id="story-title-context" className="framing-anchor framing-passage-title">{note.orientationTitle}</h2>
          {note.orientation.slice(note.historyParagraphCount).map((p,i)=><p key={i}>{p}{cite(note.orientationParagraphRefs[i+note.historyParagraphCount])}</p>)}
        </section>
      </div>
      <ReadingGuide lang={lang} long/>
      {note.chapters.map(({id,title,paragraphs,figureAfter,subheadings})=><section key={id} id={'story-'+id} className="framing-passage" aria-labelledby={'story-title-'+id}>
        <h2 id={'story-title-'+id} className="framing-anchor framing-passage-title">{title}</h2>
        {paragraphs.map((p,i)=><React.Fragment key={i}>{subheadings?.[i]&&<h3 className="framing-anchor" id={subheadings[i].id}>{subheadings[i].title}</h3>}<p>{p}{cite(note.paragraphRefs[id][i])}</p>{i===figureAfter&&<div id={id==='geography'?'framing-evidence-title':undefined} className="framing-evidence-item" tabIndex={id==='geography'?-1:undefined}><React.Suspense fallback={<p role="status" className="note-source">{L('Chargement du graphique…','Loading chart…')}</p>}><EvidenceFigure id={id} lang={lang} sources={<div className="framing-figure-ref">{cite(note.figureRefs[id],true)}</div>}/></React.Suspense></div>}</React.Fragment>)}
      </section>)}
      <section className="framing-passage framing-conclusion" id="story-conclusion" aria-labelledby="story-title-conclusion">
        <h2 id="story-title-conclusion" className="framing-anchor framing-passage-title">{note.conclusion.title}</h2>
        {note.conclusion.paragraphs.map((p,i)=><p key={i}>{p}</p>)}
      </section>
      <p className="framing-outlook">{L('Le projet s’inscrit notamment dans le prolongement des recherches doctorales de Yassine Ben Mokhtar,','The project builds in part on Yassine Ben Mokhtar’s doctoral research,')} <cite>Dynamiques multiniveaux du régime africain de gouvernance migratoire : Principes, normes, règles et procédures à l’épreuve de l’entre-deux national</cite> {L('(Université internationale de Rabat, 2026). Le Hub en élargit la perspective à la production, à la circulation et à l’usage public des connaissances sur les mobilités.','(International University of Rabat, 2026). The Hub extends that perspective to the production, circulation and public use of knowledge on mobility.')}</p>
    </div>
    <section className="framing-references" aria-labelledby="framing-references-title">
      <h2 id="framing-references-title">{L('Références de la note','References for the note')}</h2>
      <ol>{references.map((r,i)=><li key={r.id}><a href={r.url} target="_blank" rel="noreferrer"><ReferenceText label={r.label} size={12}/></a></li>)}</ol>
    </section>
    {exportsBar}
  </article>;
}
