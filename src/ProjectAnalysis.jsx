import ChapterArt from './ChapterArt.jsx';
import React from 'react';
import OptionalSectionBoundary,{BlockUnavailable} from './OptionalSectionBoundary.jsx';
import {FileText} from 'lucide-react';
import SectionSeal from './SectionSeal.jsx';
import {faireL} from './i18n/tr.js';
import {openingNote} from './data/openingNote.js';
import {ReadingGuide} from './HomeOpening.jsx';
import DossierIndex from './DossierIndex.jsx';
import ReferenceText from './ReferenceText.jsx';
import {EDITORIAL_INDEPENDENCE} from './data/projectIdentity.js';

// Only the long note loads these analytical figures.
const EvidenceFigure=React.lazy(()=>import('./ProjectEvidenceFigure.jsx'));
export default function ProjectAnalysis({lang,exportsBar}){
  const L=faireL(lang);
  const note=React.useMemo(()=>openingNote(lang),[lang]);
  const minutes=React.useMemo(()=>{
    const prose=[...note.orientation,...note.chapters.flatMap(c=>c.paragraphs),...note.conclusion.paragraphs];
    return Math.ceil(prose.join(' ').trim().split(/\s+/u).length/220);
  },[note]);
  const references=note.referenceList;
  const firstUse=new Map();
  const markUse=(refs,anchor)=>refs.forEach(id=>{if(!firstUse.has(id)) firstUse.set(id,anchor);});
  note.orientationParagraphRefs.forEach((ids,i)=>markUse(ids,'intro-'+i));
  note.chapters.forEach(({id})=>note.paragraphRefs[id].forEach((ids,i)=>markUse(ids,id+'-'+i)));
  const refNumbers=Object.fromEntries(references.map((r,i)=>[r.id,i+1]));
  const cite=(ids=[],labels=false)=>ids.length>0&&<span className={labels?'framing-figure-sources':'framing-cites'} aria-label={L('Références','References')}>{ids.map(id=>{
    const ref=references.find(r=>r.id===id);
    return <a key={id} href={ref.url} target="_blank" rel="noreferrer" title={ref.label} aria-label={L('Référence ','Reference ')+refNumbers[id]+': '+ref.label}>{labels?refNumbers[id]+'. '+ref.label:refNumbers[id]}</a>;
  })}</span>;
  return <article id="note" className="project-analysis framing-essay" aria-labelledby="full-note-title">
    <header className="project-intro-heading">
      <div className="framing-meta"><span className="essay-kicker">{L('African Mobility Hub · Note de cadrage','African Mobility Hub · Framing note')}</span>
        <span className="note-length">{L('Environ '+minutes+' min de lecture','About '+minutes+' min to read')} · <a href="#framing-references-title">{references.length} {L('références','references')}</a></span>
      </div>
      <div className="amh-intro-panel">
          <ChapterArt/>
        <h1 id="full-note-title" className="amh-title-with-seal"><SectionSeal icon={FileText}/><span>{note.title}</span></h1>
        <p className="project-lead">{note.lead}</p>
      </div>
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
          {note.orientation.slice(0,note.historyParagraphCount).map((p,i)=><p id={'intro-'+i} key={i}>{p}{cite(note.orientationParagraphRefs[i])}</p>)}
        </section>
        <section className="framing-passage framing-context" aria-labelledby="story-title-context" id="story-context">
          <h2 id="story-title-context" className="framing-anchor framing-passage-title">{note.orientationTitle}</h2>
          {note.orientation.slice(note.historyParagraphCount).map((p,i)=><p id={'intro-'+(i+note.historyParagraphCount)} key={i}>{p}{cite(note.orientationParagraphRefs[i+note.historyParagraphCount])}</p>)}
        </section>
      </div>
      <ReadingGuide lang={lang} long/>
      {note.chapters.map(({id,title,paragraphs,figureAfter,subheadings})=><section key={id} id={'story-'+id} className="framing-passage" aria-labelledby={'story-title-'+id}>
        <h2 id={'story-title-'+id} className="framing-anchor framing-passage-title">{title}</h2>
        {paragraphs.map((p,i)=><React.Fragment key={i}>{subheadings?.[i]&&<h3 className="framing-anchor" id={subheadings[i].id}>{subheadings[i].title}</h3>}<p id={id+'-'+i}>{p}{cite(note.paragraphRefs[id][i])}</p>{i===figureAfter&&<div id={id==='geography'?'framing-evidence-title':undefined} className="framing-evidence-item" tabIndex={id==='geography'?-1:undefined}><OptionalSectionBoundary fallback={<><BlockUnavailable lang={lang}/><div className="framing-figure-ref">{cite(note.figureRefs[id],true)}</div></>}><React.Suspense fallback={<p role="status" className="note-source">{L('Chargement du graphique…','Loading chart…')}</p>}><EvidenceFigure id={id} lang={lang} sources={<div className="framing-figure-ref">{cite(note.figureRefs[id],true)}</div>}/></React.Suspense></OptionalSectionBoundary></div>}</React.Fragment>)}
      </section>)}
      <section className="framing-passage framing-conclusion" id="story-conclusion" aria-labelledby="story-title-conclusion">
        <h2 id="story-title-conclusion" className="framing-anchor framing-passage-title">{note.conclusion.title}</h2>
        {note.conclusion.paragraphs.map((p,i)=><p key={i}>{p}</p>)}
      </section>
      <p className="framing-outlook">{note.researchBackground} <a href={L('/fr/a-propos/bibliotheque','/en/about/library')+'?q=dynamiques+multiniveaux'}>{L('Retrouver la référence dans la bibliothèque','Find the reference in the library')}</a></p>
    </div>
    <p className="framing-outlook">{EDITORIAL_INDEPENDENCE[lang].short} <a href={L("/fr/a-propos#auteur-du-projet","/en/about#project-author")}>{EDITORIAL_INDEPENDENCE[lang].link}</a>.</p>
    <section className="framing-references" aria-labelledby="framing-references-title">
      <h2 id="framing-references-title">{L('Références de la note','References for the note')}</h2>
      <ol>{references.map(r=><li key={r.id}>
        <a href={r.url} target="_blank" rel="noreferrer"><ReferenceText label={r.label} size={12}/></a>
        {firstUse.has(r.id)&&<a className="source-return" href={'#'+firstUse.get(r.id)}
          aria-label={L('Revenir au passage citant la référence ','Return to the passage citing reference ')+refNumbers[r.id]}
          title={L('Retrouver le passage','Find passage')}>↩</a>}
      </li>)}</ol>
    </section>
    {exportsBar}
  </article>;
}
