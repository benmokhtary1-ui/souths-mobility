import React from 'react';

// AMH's own emblem: the open ring, two arrowheads and bronze point use
// the original BrandMark coordinates. Only the centre changes to identify a
// chapter. This is a non-interactive, decorative wayfinding cue.
export default function SectionSeal({icon:Icon,className=''}) {
  if(!Icon)return null;
  return <svg className={'amh-section-seal '+className} viewBox="-4 -5 110 110" aria-hidden="true" focusable="false" data-section-seal="">
    <path d="M50 50 L83.77 69.5 A39 39 0 1 1 83.77 30.5 Z" fill="var(--seal-wash,var(--pastel-jade))"/>
    <path d="M90.13 79.15 A49.6 49.6 0 1 1 90.13 20.85" fill="none" stroke="currentColor" strokeOpacity=".22" strokeWidth=".9"/>
    <path d="M89.84 73 A46 46 0 1 1 89.84 27" fill="none" stroke="currentColor" strokeWidth="3.1" strokeLinecap="round"/>
    <path d="M95.09 63.91 L94.34 75.6 L90.84 71.27 L85.33 70.4 Z M95.09 36.09 L85.33 29.6 L90.84 28.73 L94.34 24.4 Z" fill="currentColor"/>
    <circle cx="96" cy="50" r="6.3" fill="var(--seal-point,var(--editorial-bronze))"/>
    <Icon x="27" y="28" width="44" height="44" strokeWidth={1.6} color="currentColor" aria-hidden="true" focusable="false"/>
  </svg>;
}
