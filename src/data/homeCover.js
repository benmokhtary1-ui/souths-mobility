// One decorative, borderless silhouette for the HTML and interactive covers.
// The engraved lines carry no geography, data or routes.
import {AFRICA_DECORATIVE_PATH,AFRICA_PREVIEW_VIEWBOX} from '../africaPreview.js';

const [, , mapWidth,mapHeight]=AFRICA_PREVIEW_VIEWBOX.split(' ').map(Number);
export const coverWidth=mapWidth+280,coverHeight=mapHeight+94;
const engraving = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-140 -64 '+coverWidth+' '+coverHeight+'">'+
  '<defs>'+
  '<linearGradient id="land" x1="0" y1=".05" x2=".88" y2=".9">'+
  '<stop stop-color="#fff2bd"/><stop offset=".38" stop-color="#f6c65e"/><stop offset=".74" stop-color="#78c398"/><stop offset="1" stop-color="#339779"/></linearGradient>'+
  '<pattern id="grain" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.2" fill="#123b32"/></pattern>'+
  '<path id="landform" d="'+AFRICA_DECORATIVE_PATH+'"/>'+
  '<clipPath id="cut"><use href="#landform"/></clipPath>'+
  '<path id="wave" d="M-380 50 C 240 -550 370 390 1020 -80 S 1500 -80 1600 0"/>'+
  '<g id="lines">'+Array.from({length:8},(_,i)=>'<use href="#wave" y="'+(i*16)+'"/>').join('')+'</g>'+
  '</defs>'+
  '<use href="#landform" fill="url(#land)" stroke="#ffdf8b" stroke-width="6" stroke-linejoin="round"/>'+
  '<g clip-path="url(#cut)">'+
  '<path d="M-120 530 Q 250 80 610 520 T 1280 420 V1550 H-120Z" fill="url(#grain)" opacity=".53"/>'+
  '<g fill="none" stroke="#124632" stroke-width="3.5" opacity=".56">'+
  Array.from({length:13},(_,i)=>'<use href="#lines" transform="translate(0 '+(128*i-138)+') rotate('+(i*2.4-18)+' 500 0)"/>').join('')+
  '</g></g></svg>';

export const coverImage='data:image/svg+xml,'+encodeURIComponent(engraving).replace(/'/g,'%27');
