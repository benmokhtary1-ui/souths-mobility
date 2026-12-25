import React from 'react';
import {ExternalLink} from 'lucide-react';

// Keep the external-link marker with the last short word, so it cannot
// float at the opposite edge of a multiline documentary reference.
// The original labels and hrefs are never rewritten.
export default function ReferenceText({label,size=13}){
 const text=String(label??'');
 const tail=text.match(/^(.*\s)(\S{1,16})$/s);
 const icon=<ExternalLink size={size} aria-hidden="true"/>;
 return tail?<>{tail[1]}<span className="reference-tail">{tail[2]}{icon}</span></>:<>{text}{icon}</>;
}
