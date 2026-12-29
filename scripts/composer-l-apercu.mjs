// Reproducible bilingual social preview (Open Graph / messaging).
// The original AMH emblem uses the same outline and optical positioning as
// BrandMark. The centre is a continuous, flat Africa: no internal borders,
// no perspective, and no chart-like encoding where there is no statistic.
// Run: node scripts/composer-l-apercu.mjs
import {statSync} from 'node:fs';
import sharp from 'sharp';
import {PROJECT_SLOGAN} from '../src/data/projectIdentity.js';
import {AFRICA_DECORATIVE_PATH,AFRICA_BRAND_FIT} from '../src/africaPreview.js';
const W=1200,H=630;
const C={forest:'#102a24',deep:'#0c241d',jade:'#173c31',mint:'#b9e4ce',bright:'#fffdf9',gold:'#d6ab76',soft:'#d2dfd7'};
const union=AFRICA_DECORATIVE_PATH;
const words=lang=>PROJECT_SLOGAN[lang].split(' ');
const lines=(lang,cuts)=>{const w=words(lang);let start=0;return cuts.map(end=>{const line=w.slice(start,end).join(' ');start=end;return line})};
const text={
 fr:{file:'public/apercu-partage.png',kicker:'RECHERCHE INDÉPENDANTE · DONNÉES OUVERTES',lines:lines('fr',[3,6,8]),footer:'54 pays africains  ·  Données  ·  Atlas  ·  Gouvernance'},
 en:{file:'public/apercu-partage-en.png',kicker:'INDEPENDENT RESEARCH · OPEN DATA',lines:lines('en',[1,3,6]),footer:'54 African countries  ·  Data  ·  Atlas  ·  Governance'}
};
const render=(lang,d)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
 <defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${C.deep}"/><stop offset="1" stop-color="${C.jade}"/></linearGradient>
  <radialGradient id="wash"><stop stop-color="#285744" stop-opacity=".50"/><stop offset="1" stop-color="#285744" stop-opacity="0"/></radialGradient>
  <linearGradient id="ring" gradientUnits="userSpaceOnUse" x1="0" y1="100" x2="0" y2="0"><stop stop-color="#85c6a8"/><stop offset="1" stop-color="#d1efde"/></linearGradient>
 </defs>
 <rect width="${W}" height="${H}" fill="url(#bg)"/>
 <ellipse cx="975" cy="315" rx="286" ry="266" fill="url(#wash)"/>
 <path d="M72 84 H1128" stroke="#b9e4ce" stroke-opacity=".27" stroke-width="1"/>
 <path d="M72 84 H180" stroke="${C.gold}" stroke-width="3"/>
 <text x="72" y="137" font-family="DejaVu Sans, sans-serif" font-size="30" font-weight="700" fill="${C.bright}">African Mobility <tspan fill="${C.mint}">Hub</tspan></text>
 <text x="72" y="177" font-family="DejaVu Sans, sans-serif" font-size="14.5" font-weight="600" letter-spacing="2" fill="${C.gold}">${d.kicker}</text>
 ${d.lines.map((line,i)=>'<text x="72" y="'+(252+61*i)+'" font-family="DejaVu Sans, sans-serif" font-size="'+(i===0?51:48)+'" font-weight="'+(i===0?700:600)+'" letter-spacing="-1.3" fill="'+(i===0?C.bright:C.mint)+'">'+line+'</text>').join('')}
 <path d="M72 484 H1128" stroke="#b9e4ce" stroke-opacity=".25" stroke-width="1"/>
 <text x="72" y="531" font-family="DejaVu Sans, sans-serif" font-size="22" font-weight="600" fill="${C.soft}">${d.footer}</text>
 <svg x="790" y="103" width="360" height="360" viewBox="-4 -5 110 110">
  <path d="M50 50 L83.77 69.5 A39 39 0 1 1 83.77 30.5 Z" fill="#32634e" fill-opacity=".36"/>
  <path d="M90.13 79.15 A49.6 49.6 0 1 1 90.13 20.85" fill="none" stroke="#b5dec7" stroke-opacity=".45" stroke-width=".9"/>
  <path d="M89.84 73 A46 46 0 1 1 89.84 27" fill="none" stroke="url(#ring)" stroke-width="3"/>
  <path d="M95.09 63.91 L94.34 75.6 L90.84 71.27 L85.33 70.4 Z M95.09 36.09 L85.33 29.6 L90.84 28.73 L94.34 24.4 Z" fill="${C.mint}"/>
  <circle cx="96" cy="50" r="6.3" fill="${C.gold}"/>
  <g transform="translate(${AFRICA_BRAND_FIT[1]} ${AFRICA_BRAND_FIT[2]}) scale(${AFRICA_BRAND_FIT[0]})"><path d="${union}" fill="${C.bright}" stroke="${C.bright}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></g>
 </svg>
 </svg>`;
for(const [lang,d] of Object.entries(text)){
 await sharp(Buffer.from(render(lang,d))).png({compressionLevel:9}).toFile(d.file);
 console.log(d.file,W+'×'+H,Math.round(statSync(d.file).size/1024)+' KiB');
}
