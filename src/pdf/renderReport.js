import {paintAtlas} from './atlasMap.js';
import {EDITORIAL_INDEPENDENCE} from '../data/projectIdentity.js';
import {AFRICA_DECORATIVE_PATH,AFRICA_BRAND_FIT} from '../africaPreview.js';
// A4 vector pages. The built-in Helvetica family and HTTPS links are used;
// the palette and horizontal table rules follow the web visual standard.
// Object offsets and stream lengths are byte counts: all PDF syntax stays ASCII.
const WIN = '€_‚ƒ„…†‡ˆ‰Š‹Œ_Ž__‘’“”•–—˜™š›œ_žŸ';
const clean = value => String(value ?? '').normalize('NFC')
  .replace(/[\u00a0\u202f\s]+/gu,' ').replace(/→/g,' > ').replace(/←/g,' < ')
  .replace(/[−‑]/g,'-').replace(/≥/g,'>=').replace(/≤/g,'<=').replace(/≈/g,'~')
  .replace(/[^\x20-\x7e\xa0-\xff€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]/gu,c => {
    const letter=c.normalize('NFD')[0];
    return /[A-Za-z]/.test(letter) ? letter : ' ';
  }).trim();

function literal(s) {
  return '(' + clean(s).replace(/[()\\]|[^\x20-\x7e]/g,c => {
    const n=c.charCodeAt(0);
    return n<128 ? '\\'+c : '\\'+(n<=255?n:128+WIN.indexOf(c)).toString(8);
  }) + ')';
}
const rgb = hex => hex.match(/../g).map(n=>(parseInt(n,16)/255).toFixed(3)).join(' ');
const W=595, H=842, X=39, width=W-X*2, bottom=773;
// Resolved web editorial tokens (system.css / editorial-design.css), on paper.
const ink='142D29', teal='0D5B44', gold='A36832', soft='EDF8F2', muted='52635E', line='D8DED4', white='FFFFFF';
const chartBackground='F4F8F8', headerInk='102A24';
const base='https://afromobility.org/';
const fonts=['Helvetica','Helvetica-Bold','Helvetica-Bold'];

// The website's own emblem (BrandMark / favicon.svg): same opening, arrows,
// point and continental paths. Dark-mode palette from theme.css (OKLab mixes).
// One reusable vector Form, rather than a substitute icon or repeated map data.
function brandForm() {
  const ops=['q 1 0 0 -1 0 100 cm'];
  const f=n=>Number(n.toFixed(4));
  const circleArc=(cx,cy,r,start,end)=>{
    const a=start*Math.PI/180,b=end*Math.PI/180;
    const n=Math.ceil(Math.abs(b-a)/(Math.PI/2)), d=(b-a)/n;
    let out=[f(cx+r*Math.cos(a))+' '+f(cy+r*Math.sin(a))+' m'];
    for(let i=0;i<n;i++){
      const u=a+i*d,v=u+d,k=4/3*Math.tan(d/4);
      out.push([cx+r*(Math.cos(u)-k*Math.sin(u)),cy+r*(Math.sin(u)+k*Math.cos(u)),cx+r*(Math.cos(v)+k*Math.sin(v)),cy+r*(Math.sin(v)-k*Math.cos(v)),cx+r*Math.cos(v),cy+r*Math.sin(v)].map(f).join(' ')+' c');
    }
    return out.join(' ');
  };
  ops.push(rgb('305349')+' rg '+circleArc(50,50,39,30,330)+' 50 50 l h f');
  ops.push(rgb('5F937E')+' RG .9 w '+circleArc(50,50,49.6,36,324)+' S');
  // The computed jade navigation gradient runs vertically from #79b69b to #a6f2cd;
  // interpolate small vector arc segments, including the two arrowheads.
  const ringColor=y=>[121,182,155].map((v,i)=>Math.round(v+([166,242,205][i]-v)*(1-y/100)).toString(16).padStart(2,'0')).join('');
  ops.push('3 w 1 J');
  for(let a=30;a<330;a+=10){
    ops.push(rgb(ringColor(50+46*Math.sin((a+5)*Math.PI/180)))+' RG '+circleArc(50,50,46,a,a+10)+' S');
  }
  ops.push('0 J '+rgb(ringColor(70))+' rg 95.09 63.91 m 94.34 75.6 l 90.84 71.27 l 85.33 70.4 l h f');
  ops.push(rgb(ringColor(30))+' rg 95.09 36.09 m 85.33 29.6 l 90.84 28.73 l 94.34 24.4 l h f');
  ops.push(rgb('B7F5D6')+' rg '+circleArc(96,50,6.3,0,360)+' h f');
  const [brandScale,brandX,brandY]=AFRICA_BRAND_FIT;
  ops.push('q '+[brandScale,0,0,brandScale,brandX,brandY].join(' ')+' cm '+rgb('FFFDF9')+' rg '+rgb('FFFDF9')+' RG 4 w 1 J 1 j');
  for(const path of [AFRICA_DECORATIVE_PATH]){
    const cmds=path.replace(/([ML])(-?[\d.]+),(-?[\d.]+)|Z/g,(_,op,a,b)=>op?a+' '+b+(op==='M'?' m ':' l '):'h ');
    if(/[^.0-9mlh -]/.test(cmds))throw new Error('Unexpected emblem path');
    ops.push(cmds+'B');
  }
  ops.push('Q Q');
  return ops.join('\n')+'\n';
}

// Info dictionary text strings use PDFDocEncoding by default, not the
// WinAnsi font encoding. A Unicode BOM makes typographic French apostrophes
// and accented titles display and index correctly in PDF readers.
function metadataText(value) {
  return '<FEFF'+String(value??'').split('').map(c=>c.charCodeAt(0).toString(16).padStart(4,'0')).join('').toUpperCase()+'>';
}

function encode(pages,title) {
  const objects=['','<< /Type /Catalog /Pages 2 0 R >>',''];
  const add=s=>objects.push(s)-1;
  fonts.forEach(f=>add('<< /Type /Font /Subtype /Type1 /BaseFont /'+f+' /Encoding /WinAnsiEncoding >>'));
  const info=add('<< /Title '+metadataText(title)+' /Author (Yassine Ben Mokhtar) /Creator (African Mobility Hub) >>');
  const brand=brandForm();
  const emblem=add('<< /Type /XObject /Subtype /Form /BBox [-4 -5 106 105] /Length '+brand.length+' >>\nstream\n'+brand+'endstream');
  const kids=pages.map(page=>{
    const content=page.ops.join('\n')+'\n';
    const stream=add('<< /Length '+content.length+' >>\nstream\n'+content+'endstream');
    const links=page.links.map(({x,y,w,h,url})=>{
      const id=add('<< /Type /Annot /Subtype /Link /Rect ['+[x,H-y-h,x+w,H-y].join(' ')+'] /Border [0 0 0] /A << /S /URI /URI '+literal(url)+' >> >>');
      return id+' 0 R';
    });
    return add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> /XObject << /Brand '+emblem+' 0 R >> >> /Contents '+stream+' 0 R /Annots ['+links.join(' ')+'] >>')+' 0 R';
  });
  objects[2]='<< /Type /Pages /Count '+kids.length+' /Kids ['+kids.join(' ')+'] >>';
  let pdf='%PDF-1.4\n', refs='0000000000 65535 f \n';
  for(let i=1;i<objects.length;i++){
    refs+=String(pdf.length).padStart(10,'0')+' 00000 n \n';
    pdf+=i+' 0 obj\n'+objects[i]+'\nendobj\n';
  }
  const offset=pdf.length;
  pdf+='xref\n0 '+objects.length+'\n'+refs+'trailer\n<< /Size '+objects.length+' /Root 1 0 R /Info '+info+' 0 R >>\nstartxref\n'+offset+'\n%%EOF\n';
  if(/[^\x00-\x7f]/.test(pdf)) throw new Error('Invalid PDF encoding');
  return new Blob([pdf],{type:'application/pdf'});
}

export function renderReport(doc, tightFlow=false) {
  // Standard Type 1 advance widths, in thousandths of an em, WinAnsi 32..255.
  // Independent of installed browser fonts and screen size.
  const widths=[
    [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,0,556,1000,222,556,333,1000,556,556,333,1000,667,333,1000,1000,611,1000,1000,222,222,333,333,350,556,1000,333,1000,500,333,944,1000,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],
    [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,0,556,1000,278,556,500,1000,556,556,333,1000,667,333,1000,1000,611,1000,1000,278,278,500,500,350,556,1000,333,1000,556,333,944,1000,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556],
    [250,333,555,500,500,1000,833,278,333,333,500,570,250,333,250,278,500,500,500,500,500,500,500,500,500,500,333,333,570,570,570,500,930,722,667,722,722,667,611,778,778,389,500,778,667,944,722,778,611,778,722,556,667,722,722,1000,722,722,667,333,278,333,581,500,333,500,556,444,556,444,333,500,556,278,333,556,278,833,556,500,556,556,444,389,333,556,500,722,500,500,444,394,220,394,520,0,500,1000,333,500,500,1000,500,500,333,1000,556,333,1000,1000,667,1000,1000,333,333,500,500,350,500,1000,333,1000,389,333,722,1000,444,722,250,333,500,500,500,500,220,500,333,747,300,500,570,333,747,333,400,570,300,300,333,556,540,250,333,300,330,500,750,750,750,500,722,722,722,722,722,722,1000,722,667,667,667,667,389,389,389,389,722,722,778,778,778,778,778,570,778,722,722,722,722,722,611,556,500,500,500,500,500,500,722,444,444,444,444,444,278,278,278,278,500,556,500,500,500,500,500,570,500,556,556,556,556,500,556,500]
  ];
  const measure=(s,size,font=1)=>{
    let sum=0;
    for(const ch of clean(s)){
      const code=ch.charCodeAt(0);
      const idx=(code<=255 ? code : 128+WIN.indexOf(ch))-32;
      sum+=widths[font===3?1:font-1][idx]||1000;
    }
    return sum*size/1000;
  };
  const wrap=(s,size,font,limit,essay=false)=>{
    const out=[]; let row='';
    // Keep a numeric citation with the last words of the sentence in long essays.
    const text=clean(s);
    const citation=essay&&text.match(/(?:\S+ ){1,3}\[\d+(?:, \d+)*\]$/u);
    const words=citation&&citation.index>0&&measure(citation[0],size,font)<limit*.7
      ? [...text.slice(0,citation.index).trim().split(' '),citation[0]]
      : text.split(' ');
    for(let word of words){
      if(row && measure(row+' '+word,size,font)>limit*.968){out.push(row);row='';}
      while(measure(word,size,font)>limit*.968){
        let i=1;
        while(i<word.length && measure(word.slice(0,i+1),size,font)<limit*.968)i++;
        out.push(word.slice(0,i));word=word.slice(i);
      }
      row+=(row?' ':'')+word;
    }
    if(row)out.push(row);
    return out;
  };
  const pages=[];
  let page,y;
  const rect=(x,t,w,h,c)=>page.ops.push(rgb(c)+' rg '+[x,H-t-h,w,h].join(' ')+' re f');
  const text=(s,x,t,size=10,font=1,c=ink,max=width,wordSpace=0)=>{
    const str=clean(s);
    const w=measure(str,size,font),spaces=(str.match(/ /g)||[]).length;
    const scale=Math.min(100,Math.floor(98*max/Math.max(1,w+spaces*wordSpace)));
    // Tw is persistent PDF text state: set it explicitly for each line, so
    // justified prose never changes the spacing of tables, labels or numbers.
    page.ops.push('BT /F'+font+' '+size+' Tf '+scale+' Tz '+wordSpace.toFixed(3)+' Tw '+rgb(c)+' rg '+x+' '+(H-t)+' Td '+literal(str)+' Tj ET');
  };
  const justify=(s,size,font,max)=>{
    const n=(s.match(/ /g)||[]).length;
    if(n<3)return 0;
    const extra=(.978*max-measure(s,size,font))/n;
    // Preserve a calm rhythm; don't spread a short line or the end of a
    // paragraph into holes between words.
    return extra>0&&extra<=size*.23?extra:0;
  };
  function link(url,x,t,w,h){
    if(!url)return;
    try {
      const target=new URL(url);
      if(['https:','http:'].includes(target.protocol))page.links.push({x,y:t,w,h,url:target.href});
    } catch { /* Bibliographic entries without a usable address remain plain text. */ }
  }
  const start=()=>{
    page={ops:[],links:[]};pages.push(page);
    const first=pages.length===1;
    const normalTitle=doc.directory?24:28;
    const longTitle=first&&measure(doc.title,normalTitle,3)>width*.98/.85;
    const titleSize=longTitle?(doc.directory?22:24):normalTitle;
    const titleRows=longTitle?wrap(doc.title,titleSize,3,width):[doc.title];
    const headerExtra=longTitle?(titleRows.length-1)*(titleSize+3):0;
    const bandeau=(first?(doc.directory?98:114):62)+headerExtra;
    rect(0,0,W,bandeau,headerInk);
    rect(0,0,6,bandeau,gold);
    page.ops.push('q .31 0 0 .31 37 '+(H-46)+' cm /Brand Do Q');
    text('African Mobility Hub',74,36,15,3,white,171);
    text(first?doc.series.toUpperCase():doc.title,266,35,10,2,'A6F2CD',289);
    if(first){
      titleRows.forEach((row,i)=>text(row,X,(doc.directory?72:82)+i*(titleSize+3),titleSize,3,white,width));
      text(doc.subtitle,X,(doc.directory?87:101)+headerExtra,10,1,'D0E0D7');
    }
    y=(first?(doc.directory?113:doc.brief?129:139):(doc.directory?73:doc.brief?75:87))+headerExtra;
  };
  const room=h=>{if(y+h>bottom)start();};
  start();
  const lines=(rows,sz,font,color,step,x=X,max=width,prose=false)=>{
    rows.forEach((s,i)=>{
      room(doc.essay&&prose&&i===rows.length-2?step*2:step);
      text(s,x,y+sz,sz,font,color,max,prose&&i<rows.length-1?justify(s,sz,font,max):0);
      y+=step;
    });
  };
  function finish(){
    const date=new Date().toISOString().slice(0,10);
    pages.forEach((p,i)=>{
      page=p;rect(X,787,width,.8,line);
      text('Ben Mokhtar, Y. (2026). African Mobility Hub. '+doc.title+'.',X,802,9,2,ink,433);
      text('afromobility.org   /   '+date+'   /   '+(doc.en?'EN':'FR'),X,818,8.5,1,teal,407);
      link(doc.url||base,X,805,143,16);
      text(String(i+1).padStart(2,'0')+'   /   '+pages.length,506,812,10,2,ink,51);
      text(EDITORIAL_INDEPENDENCE[doc.en?'en':'fr'].pdf,X,833,7.5,1,muted,width);
    });
    return encode(pages,doc.title);
  }
  if(doc.sheet){
    const s=doc.sheet;
    const put=(value,x,top,w,sz,step,font=1,color=ink)=>{
      const rows=wrap(value,sz,font,w);
      rows.forEach((r,i)=>text(r,x,top+i*step,sz,font,color,w));
      return top+rows.length*step;
    };
    text(s.question,X,154,18,2,teal,width);
    rect(X,173,width,84,soft);
    rect(X,173,4,84,gold);
    text(s.headline,X+16,226,32,2,teal,196);
    const legend=wrap(s.caption,12,2,272);
    legend.forEach((r,i)=>text(r,X+228,219+(i-(legend.length-1)/2)*16,12,2,ink,272));
    text(s.chartTitle,X,290,13,2,teal,width);
    const peak=s.max||Math.max(...s.rows.map(r=>Number(r[1])),1);
    const pitch=s.rows.length===6?32:38;
    s.rows.forEach(([label,value,url],i)=>{
      const top=304+i*pitch;
      const rows=wrap(label,10,2,198);
      const mid=top+pitch/2;
      rows.slice(0,2).forEach((r,j)=>text(j===1?rows.slice(1).join(' '):r,X,mid+3+(j-(Math.min(2,rows.length)-1)/2)*11,10,2,url?teal:ink,198));
      rect(X+206,mid-4,217,8,'E7EFEB');
      if(value>0)rect(X+206,mid-4,217*value/peak,8,teal);
      const amount=Number(value).toLocaleString(doc.en?'en':'fr',{maximumFractionDigits:1});
      const w=Math.min(82,measure(amount,11,2));
      text(amount,W-X-w,mid+4,11,2,ink,w/.98);
      if(url)link(url,X,top,width,pitch);
    });
    if(!s.rows.length)text(doc.en?'No reported values for this selection.':'Aucune valeur renseignée dans cette sélection.',X,335,11,1,muted);
    const rule=321+Math.max(1,s.rows.length)*pitch;
    rect(X,rule,width,.8,line);
    const noteTop=rule+27;
    text(doc.en?'INTERPRETATION':'INTERPRÉTATION',X,noteTop,10,2,teal);
    text(doc.en?'LIMITS':'LIMITES',X+270,noteTop,10,2,gold);
    put(s.reading,X,noteTop+22,247,11.5,15.5);
    put(s.limit,X+270,noteTop+22,247,11.5,15.5);
    rect(X,706,width,.8,line);
    text('SOURCE',X,730,9,2,gold,64);
    const [label,url]=s.refs[0];
    text(label,X+70,730,10,2,teal,width-70);
    link(url,X+70,714,width-70,22);
    text(doc.en?'Open the report and tables online  >':'Consulter le dossier et les tableaux en ligne  >',X,761,11,2,teal,width);
    link(doc.url||base,X,743,width,24);
    return finish();
  }
  if(doc.lead){const sz=doc.brief?10.5:11;lines(wrap(doc.lead,sz,1,width),sz,1,ink,doc.brief?13:15,X,width,true);y+=doc.brief?8:13;}
  if(doc.essay?.length){
    const size=11,step=tightFlow?14:15.5,gap=tightFlow?6:8;
    for(const chapter of doc.essay){
      heading(chapter.title,step*3);
      for(const [index,paragraph] of chapter.paragraphs.entries()){
        // Keep the chapter's complete original text in the report object.
        // Render a real typographic subheading only for a known prefix.
        let body=paragraph;
        const sub=chapter.subheadings?.[index],prefix=sub?sub.title+sub.separator:'';
        if(sub&&paragraph.startsWith(prefix)){
          const titleRows=wrap(sub.title,12.5,2,width);
          body=paragraph.slice(prefix.length);
          const preview=wrap(body,size,1,width,true);
          room(titleRows.length*16+gap+Math.min(3,preview.length)*step);
          y+=gap;lines(titleRows,12.5,2,teal,16,X,width);y+=3;
        }
        // Retain paragraph boundaries and the complete text and citations.
        const rows=wrap(body,size,1,width,true);
        room(Math.min(rows.length,3)*step);
        lines(rows,size,1,ink,step,X,width,true);y+=gap;
      }
      y+=4;
    }
  }
  if(doc.metrics?.length){
    const w=width/doc.metrics.length;
    doc.metrics.forEach(([v,k],i)=>{
      const x=X+i*w;
      rect(x,y,w-3,56,soft);rect(x,y,2,56,i===0?gold:teal);
      // Identical numerical scale in all metric tiles. The familiar
      // people/unit suffix is a secondary label (not a second number).
      const quantity=clean(v).match(/^([0-9][0-9 ,.]+) (personnes|people)$/);
      if(quantity){
        const [,value,unit]=quantity;
        const unitW=measure(unit,10.5,2);
        const valueW=Math.min(measure(value,19,3),w-22-unitW-4);
        text(value,x+10,y+24,19,3,teal,valueW/.98);
        text(unit,x+10+valueW+4,y+24,10.5,2,teal,unitW/.98);
      }else text(v,x+10,y+24,19,3,teal,w-22);
      text(k,x+10,y+43,9,2,ink,w-21);
    });y+=73;
  }
  function heading(title,space){
    const step=doc.brief?23:tightFlow?24:28;
    const rows=measure(title,15,3)>(width-11)*.98/.85?wrap(title,15,3,width-11):[title];
    const headH=step+(rows.length-1)*17;
    room(headH+space);rect(X,y+4,3,14,gold);
    rows.forEach((row,i)=>text(row,X+11,y+16+i*17,15,3,teal,width-11));y+=headH;
  }
  if(doc.plot){
    const {x,y:yLabel,points,hit,note}=doc.plot;
    const fmt=n=>n.toLocaleString(doc.en?'en':'fr',{maximumFractionDigits:2});
    const top=y+34,left=X+67,w=width-80,h=184;
    text('Y   /   '+yLabel,X,y+13,11,2,ink);
    if(points.length){
      const xmax=doc.plot.extents?.x||(Math.max(...points.map(r=>r.x))||1), ymax=doc.plot.extents?.y||(Math.max(...points.map(r=>r.y))||1);
      rect(left,top,w,h,soft);
      for(const f of [0,.5,1]){
        rect(left+w*f,top,.5,h,line);
        rect(left,top+h*(1-f),w,.5,line);
        text(fmt(ymax*f),X,top+h*(1-f)+3,8.6,1,muted,60);
        text(fmt(xmax*f),left+(w-43)*f,top+h+15,8.6,1,muted,56);
      }
      // Draw the selected observation last so coincident values stay legible.
      for(const point of [...points.filter(r=>r!==hit),hit]){
        const cx=left+w*point.x/xmax,cy=top+h*(1-point.y/ymax);
        const side=point===hit?8:4.6;
        if(point===hit)rect(cx-6,cy-6,12,12,ink);
        rect(cx-side/2,cy-side/2,side,side,point===hit?'F7BE62':teal);
      }
      y=top+h+35;
      text('X   /   '+x,left,y,11,2,ink,w);
      rect(X,y+16,8,8,gold);
      text(hit.name+'   /   X   '+fmt(hit.x)+'     Y   '+fmt(hit.y),X+15,y+24,10,2,teal,width-17);
      y+=39;
    }else{
      text('X   /   '+x,X,y+34,11,2,ink);
      text(doc.en?'No country has both values for these periods.':'Aucun pays ne dispose des deux valeurs pour ces périodes.',X,y+61,10,2,teal);
      y+=82;
    }
    lines(wrap(note,10,1,width),10,1,ink,14);y+=10;
    heading(doc.en?'Sources and scope':'Sources et périmètre',70);
    for(const [label,url] of doc.sources){
      const rows=wrap(label,9.5,2,width-15);
      room(rows.length*13+5);
      const top=y;text(url?'>':'–',X,y+10,10,2,gold);
      lines(rows,9.5,2,url?teal:muted,13,X+14,width-15);
      link(url,X,top,width,y-top);y+=5;
    }
    start();
    const guide=()=>{
      text('X   /   '+x,X,y+10,10,2,ink);
      text('Y   /   '+yLabel,X,y+26,10,2,ink);y+=35;
      lines(wrap(doc.en?'A dash indicates an unavailable value or calculation. Only countries with both values enter the correlation.':'Un tiret signale une valeur ou un calcul indisponible. Seuls les pays disposant des deux valeurs entrent dans la corrélation.',9,1,width),9,1,muted,12);y+=5;
    };
    guide();
    page.plotGuide=guide;
  }
  if(doc.map){
    const m=doc.map;
    room(400);
    rect(X,y,width,384,chartBackground);
    paintAtlas(page.ops,m.colors,X+9,H-y-15,274,353,rgb);
    const x=X+294;
    text(doc.en?'READING THE MAP':'LECTURE DE LA CARTE',x,y+39,9,2,teal,204);
    text(m.unit|| (doc.en?'Census status':'Statut du recensement'),x,y+66,17,3,ink,205);
    m.bins.forEach((bin,i)=>{
      const v=y+92+i*27;
      rect(x,v,12,12,bin.color);
      text(bin.label,x+19,v+10,9.5,1,ink,150);
      text(bin.count,x+179,v+10,10,2,teal,24);
    });
    rect(x,y+261,196,.8,line);
    text((doc.en?'Countries in selection':'Pays sélectionnés')+'   '+m.selected,x,y+283,10,2,ink,202);
    if(m.median)text((doc.en?'Median':'Médiane')+'   '+m.median,x,y+304,10,2,teal,202);
    if(m.selected<54)text(doc.en?'Light grey · outside selection':'Gris clair · hors sélection',x,y+331,9,1,muted,206);
    text('Equal Earth   /   Natural Earth',x,y+357,8.5,1,muted);
    y+=400;
    lines(wrap(doc.mapNote,9.5,1,width),9.5,1,muted,13);
    y+=11;
    if(m.selected>3){
      for(const [label,url] of doc.sources){
        const rows=wrap(label,9.5,2,width-15);
        room(rows.length*13+5);
        const top=y;text(url?'>':'–',X,y+10,10,2,gold);
        lines(rows,9.5,2,url?teal:muted,13,X+14,width-15);
        link(url,X,top,width,y-top);y+=5;
      }
      start();
    }
  }
  // Dense catalogues are references rather than essays. Two independent
  // columns preserve all entries, including long definitions, and clickable
  // links. No truncation or tiny type. A section heading repeats on a new column.
  function renderDirectory(){
    const gap=15,colWidth=(width-gap)/2,inner=colWidth-(doc.bibliography?1:7);
    const titleStep=doc.bibliography?12:12.6,bodyStep=doc.bibliography?11.3:11.8;
    const afterEntry=doc.bibliography?4:7;
    let col=0,columnTop=y,leftEnd=y;
    const x=()=>X+col*(colWidth+gap);
    const advance=()=>{
      if(col===0){leftEnd=y;col=1;y=columnTop;}
      else {start();col=0;columnTop=y;leftEnd=y;}
    };
    function drawRows(rows,size,font,color,step,indent=0,prose=false){
      rows.forEach((row,i)=>{text(row,x()+indent,y+size,size,font,color,inner-indent,prose&&i<rows.length-1?justify(row,size,font,inner-indent):0);y+=step;});
    }
    for(const block of doc.blocks){
      if(!block.cards?.length)throw new Error('Directory blocks must consist of entries');
      let needHeading=true;
      const head=wrap(block.title,11.8,2,inner-8),headH=head.length*14+7;
      for(const card of block.cards){
        const title=wrap(card.title,10.5,2,inner-8);
        const body=(card.paragraphs||[card.body]).map(p=>wrap(p,9.7,1,inner));
        const note=wrap(card.note,8.9,1,inner);
        const refs=(card.refs||[]).map(r=>({...r,rows:wrap(r.label,9,1,inner-9)}));
        const h=title.length*titleStep+body.reduce((n,rows)=>n+rows.length,0)*bodyStep+note.length*10.8+refs.reduce((sum,r)=>sum+r.rows.length*11.1+2,0)+3+afterEntry;
        if(h+headH>bottom-columnTop)throw new Error('Directory entry exceeds a column');
        if(y+h+(needHeading?headH:0)>bottom){advance();needHeading=true;}
        if(needHeading){
          rect(x(),y+1,2,head.length*14,gold);
          drawRows(head,11.8,2,teal,14,7);y+=7;needHeading=false;
        }
        rect(x(),y,colWidth,.5,line);y+=3;
        const top=y;drawRows(title,10.5,2,teal,titleStep);
        if(card.url){text('>',x()+colWidth-7,top+10,9.5,2,gold,7);link(card.url,x(),top,colWidth,y-top+1);}
        body.forEach(rows=>drawRows(rows,9.7,1,ink,bodyStep,0,true));
        if(note.length)drawRows(note,8.9,1,muted,10.8);
        for(const r of refs){y+=2;const top=y;text('>',x(),y+9,9,2,gold);drawRows(r.rows,9,1,teal,11.1,9);link(r.url,x(),top,colWidth,y-top);}
        y+=afterEntry;
      }
    }
    if(col===1)y=Math.max(y,leftEnd);
  }
  if(doc.directory)renderDirectory();
  else for(const block of doc.blocks){
    if(block.rows?.length){
      const {cols,rows}=block;
      const numericColumns=cols.map((_,j)=>j>0&&rows.every(r=>r[j]==null||/^[\d\s.,%/–—:+-]+$/.test(String(r[j]))));
      // Long country tables retain the original 9.2-point type, with a
      // slightly tighter line rhythm. Small analytical tables stay generous.
      const rowHeight=rows.length>25?(tightFlow?16.5:17):18.5;
      const headerRows=cols.map(([label,w])=>measure(label,8.6,2)>(w-10)*.98/.85?wrap(label,8.6,2,w-10):[label]);
      const headerHeight=21+(Math.max(...headerRows.map(r=>r.length))-1)*11;
      const head=()=>{
        heading(block.title,headerHeight+1+Math.min(3,rows.length)*rowHeight);
        rect(X,y,width,headerHeight,soft);
        rect(X,y+headerHeight-.6,width,.6,line);
        let x=X;
        for(const [j,[,w]] of cols.entries()){
          headerRows[j].forEach((r,k)=>{
            const labelWidth=Math.min(w-10,measure(r,8.6,2));
            text(r,numericColumns[j]?x+w-5-labelWidth:x+5,y+14+k*11,8.6,2,teal,w-10);
          });x+=w;
        }
        y+=headerHeight;
      };
      head();
      rows.forEach((row,i)=>{
        const wrapped=block.wrapRows?cols.map(([,w],j)=>wrap(String(row[j]??'–'),8.7,j===0?2:1,w-10)):null;
        const actualHeight=wrapped?Math.max(rowHeight,Math.max(...wrapped.map(lines=>lines.length))*10.5+7):rowHeight;
        if(y+actualHeight>bottom){
          const guide=page.plotGuide;
          if(guide){start();guide();page.plotGuide=guide;}
          head();
        }
        rect(X,y+actualHeight-.4,width,.4,line);
        let x=X;
        cols.forEach(([,w],j)=>{
          const value=row[j];
          if(wrapped){
            const cellURL=j===0?block.observationLinks?.[i]:j===cols.length-1?block.rowLinks?.[i]:null;
            wrapped[j].forEach((v,k)=>text(v,x+5,y+10+k*10.5,8.7,j===0?2:1,cellURL?teal:j===0?ink:muted,w-10));
            if(cellURL)link(cellURL,x,y,w,actualHeight);
          }else if(typeof value==='object' && value){
            const bar=Math.max(0,Math.min(1,value.bar));
            rect(x+5,y+(rowHeight-5)/2,w-10,5,line);
            if(bar>0)rect(x+5,y+(rowHeight-5)/2,(w-10)*bar,5,teal);
          }else {
            const v=value??'–', f=j===0?2:1, wText=Math.min(w-10,measure(v,9.2,f));
            const numeric=numericColumns[j];
            text(v,numeric?x+w-5-wText:x+5,y+rowHeight/2+3.3,9.2,f,j===0?ink:muted,w-10);
          }
          x+=w;
        });y+=actualHeight;
      });
      y+=15;
    }
    if(block.cards?.length){
      if(block.newPage)start();
      let fresh=true;
      for(const card of block.cards){
        const titleSize=doc.brief?11.3:12, titleStep=doc.brief?14:tightFlow?14:15;
        const bodySize=doc.brief?10:10.5, bodyStep=doc.condensedSummary?12:doc.brief?12.5:tightFlow?13:14, paragraphGap=doc.condensedSummary?2:doc.brief?3:tightFlow?4:6;
        const t=wrap(card.title,titleSize,2,width-12);
        const paragraphs=(card.paragraphs||[card.body]).map(p=>wrap(p,bodySize,1,width-12));
        const bodyHeight=paragraphs.reduce((h,rows)=>h+rows.length*bodyStep+paragraphGap,-paragraphGap);
        const refs=(card.refs||[]).map(r=>({...r,rows:wrap(r.label,9.5,1,width-15)}));
        const refsHeight=refs.reduce((h,r)=>h+r.rows.length*13+3,0);
        const f=wrap(card.note,9,1,width-12);
        const h=t.length*titleStep+bodyHeight+refsHeight+f.length*12+(doc.brief?15:doc.compact||tightFlow?22:28);
        if(fresh || y+h>bottom)heading(block.title,doc.condensedSummary?Math.min(h,t.length*titleStep+Math.min(3,paragraphs[0]?.length||0)*bodyStep+22):Math.min(h,630));
        fresh=false;
        rect(X,y,width,.7,line);y+=doc.brief?5:8;
        const top=y;
        lines(t,titleSize,2,teal,titleStep,X,width-12);
        if(card.url){link(card.url,X,top,width,y-top+3);text('>',W-X-9,top+11,10,2,gold,10);}
        y+=3;
        paragraphs.forEach((rows,i)=>{
          if(i)y+=paragraphGap;
          lines(rows,bodySize,1,ink,bodyStep,X,width-12,true);
        });
        for(const ref of refs){
          room(3+ref.rows.length*13);
          y+=3;const top=y;
          text('>',X,y+10,10,2,gold);
          lines(ref.rows,9.5,1,teal,13,X+14,width-15);
          link(ref.url,X,top,width,y-top);
        }
        if(f.length){y+=3;lines(f,9,1,muted,12,X,width-12);}
        y+=doc.brief?5:doc.compact||tightFlow?8:14;
      }
    }
  }
  if(!doc.plot && doc.sources?.length){
    const label=doc.en?'Sources and scope':'Sources et périmètre';
    if(doc.brief && doc.sources.length>5){
      // Two columns preserve all labels and clickable primary citations rather than
      // spending an entire extra page on a list of links.
      const gap=15,col=(width-gap)/2,sz=9.3,step=doc.condensedSummary?10.6:11.5;
      const rows=doc.sources.map(([label,url])=>({url,lines:wrap(label,sz,1,col-13)}));
      for(let i=0;i<rows.length;i+=2){
        const pair=rows.slice(i,i+2);
        const h=Math.max(...pair.map(r=>r.lines.length))*step+(doc.condensedSummary?1:4);
        if(i===0 || y+h>bottom)heading(label,h);
        const top=y;
        pair.forEach((r,j)=>{
          const x=X+j*(col+gap);
          text(r.url?'>':'–',x,top+10,10,2,gold);
          r.lines.forEach((row,k)=>text(row,x+13,top+sz+k*step,sz,1,r.url?teal:muted,col-13));
          link(r.url,x,top,col,h);
        });
        y+=h;
      }
    }else{
      // Keep the heading with the first source, not the entire bibliography.
      // This allows citations to follow a dense table rather than generating
      // an otherwise empty final page. Repeat the heading if a list must split.
      heading(label,14*wrap(doc.sources[0][0],9.5,1,width-15).length+5);
      for(const [sourceLabel,url] of doc.sources){
        const rows=wrap(sourceLabel,9.5,1,width-15);
        if(y+14*rows.length+5>bottom)heading(label,14*rows.length+5);
        const top=y;
        text(url?'>':'–',X,y+10,10,2,gold);
        lines(rows,9.5,1,url?teal:muted,14,X+14,width-15);
        link(url,X,top,width,y-top);y+=5;
      }
    }
  }
  // A nearly empty continuation is a pagination artifact, not a reason to
  // make the entire series denser. Retry only that document with tighter
  // vertical spacing (unchanged font sizes); preserve intentional two-page
  // profiles and the project/method briefs.
  if(!tightFlow&&!doc.brief&&!doc.compact&&pages.length>1&&pages.at(-1).ops.filter(op=>op.startsWith('BT ')).length<10){
    return renderReport(doc,true);
  }
  return finish();
}
