import React from 'react';

// Decorative copperplate studies. None of the marks encode observations.
const repeat = (n, draw) => Array.from({length:n}, (_, i) => draw(i));
const gold = '#f1c88a';

function Study({subject}) {
  switch (subject) {
    case 'atlas':
      return <g transform="rotate(-23 160 110)">
        {repeat(10,i=><ellipse key={i} cx="160" cy="110" rx={10+i*9} ry="91"/>)}
        {repeat(15,i=><path key={i} d={`M${160-Math.sqrt(8281-(84-i*12)**2)} ${26+i*12} q${Math.sqrt(8281-(84-i*12)**2)} 19 ${2*Math.sqrt(8281-(84-i*12)**2)} 0`}/>)}
        <ellipse className="pen" cx="160" cy="110" rx="150" ry="33" stroke={gold}/>
        <circle cx="271" cy="88" r="5" fill={gold}/>
      </g>;
    case 'governance':
      return <g>
        {repeat(23,i=><ellipse key={i} cx="162" cy={66+4*i} rx="122" ry="34" strokeDasharray={i>2?'2 4':undefined}/>)}
        {repeat(4,i=><ellipse key={i} cx="162" cy={66+3*i} rx={96-9*i} ry={24-3*i}/>)}
        <path className="pen" stroke={gold} d="M40 66a122 34 0 1 1 244 0v88a122 34 0 0 1-244 0zM40 66a122 34 0 0 0 244 0"/>
      </g>;
    case 'evidence':
      return <g transform="rotate(-18 165 105)">
        {repeat(27,i=><path key={i} d={`M20 ${37+i*5}h${122-(i%6)*7}m${95+(i%6)*7}h55`} strokeDasharray={i%4?'1 3':'18 4'}/>)}
        {repeat(14,i=><circle key={i} cx="168" cy="95" r={7+i*4.3} strokeDasharray={i%3?'1 3':undefined}/>)}
        <path className="pen" stroke={gold} d="M238 95a70 70 0 1 1-140 0a70 70 0 1 1 140 0M209 152l29 60h12l-32-66"/>
        <circle cx="168" cy="95" r="6" fill={gold}/>
      </g>;
    case 'sources':
    case 'data':
      return <g>
        {repeat(31,i=><path key={i} d={`M${32+i*4} ${123+i*2}l132 -63`} strokeDasharray="1 5" strokeWidth="3"/>)}
        {repeat(17,i=><path key={i} d={`M${32+i*8} ${123-i*4}v-49l120 60v49z`} strokeOpacity=".65"/>)}
        <path className="pen" stroke={gold} d="M32 74l128-64 120 60-128 64zv49l128-64V70"/>
      </g>;
    case 'book':
      return <g>
        {repeat(22,i=><path key={i} d={`M160 178 Q110 ${133-i*5} ${22+i*4} ${155-i*6} L${38+i*4} ${66-i*2} Q145 ${51-i} 160 90 Q175 ${51-i} ${282-i*4} ${66-i*2} L${298-i*4} ${155-i*6} Q210 ${133-i*5} 160 178`}/>)}
        <path className="pen" stroke={gold} d="M13 157Q109 143 160 178V90M160 178Q211 143 307 157"/>
      </g>;
    default:
      return <g>
        {repeat(34,i=><path key={i} d={`M-10 ${50+i*4}C100 ${310-i*8} 173 ${-160+i*13} 350 ${70+i*3}`}/>)}
        <path className="pen" stroke={gold} d="M0 164C100 14 190 287 310 32"/>
        <circle cx="250" cy="123" r="5" fill={gold}/>
      </g>;
  }
}

function ChapterArt({subject='book'}) {
  return <svg className="chapter-art" aria-hidden="true" focusable="false" viewBox="0 0 320 220" fill="none" stroke="#89d4b5" strokeWidth=".85">
    <Study subject={subject}/>
  </svg>;
}

export default React.memo(ChapterArt);
