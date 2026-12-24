import React from 'react';
import Sources from './Sources.jsx';
import {treatyTextReferences,treatyDateNote} from './data/treatyTextSources.js';
export default function TreatyTextSources({kind,lang}){
 return <Sources lang={lang} items={treatyTextReferences(kind,lang)} note={treatyDateNote(kind,lang)}/>;
}
