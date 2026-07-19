import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const InjectionCycleSVG = () => {
  const { t } = useLanguage();
  const isEn = t('nav2') === 'Molds';

  return (
    <svg 
      className="tech" 
      viewBox="0 0 720 400" 
      role="img" 
      aria-labelledby="ttl-cyc"
    >
      <title id="ttl-cyc">
        {isEn ? 'Injection cycle: clamping, injection, cooling, ejection' : 'Ciclo de inyección: cierre, inyección, enfriamiento y expulsión'}
      </title>
      
      {/* Quadrant 01 - Cierre */}
      <g>
        <text x="52" y="34" className="lbl">
          {isEn ? '01 · CLAMPING' : '01 · CIERRE'}
        </text>
        <rect className="fillmet" x="52" y="52" width="20" height="110"/>
        <rect className="fillmet" x="196" y="52" width="20" height="110"/>
        <rect className="hotf" x="106" y="72" width="56" height="70"/>
        <line className="hot" x1="134" y1="72" x2="134" y2="142"/>
        <path className="acc" d="M84 107 h14 m-6 -5 l6 5 l-6 5"/>
        <path className="acc" d="M184 107 h-14 m6 -5 l-6 5 l6 5"/>
      </g>
      
      {/* Quadrant 02 - Inyección */}
      <g>
        <text x="424" y="34" className="lbl">
          {isEn ? '02 · INJECTION' : '02 · INYECCIÓN'}
        </text>
        <rect className="fillmet" x="424" y="52" width="20" height="110"/>
        <rect className="fillmet" x="568" y="52" width="20" height="110"/>
        <rect className="hotf" x="478" y="72" width="56" height="70"/>
        <circle className="hot" cx="506" cy="107" r="14"/>
        <path className="hot" d="M424 107 h-40"/>
        <path className="hotf" d="M384 97 l-20 10 l20 10 z"/>
      </g>
      
      {/* Quadrant 03 - Enfriamiento */}
      <g>
        <text x="52" y="246" className="lbl">
          {isEn ? '03 · COOLING' : '03 · ENFRIAMIENTO'}
        </text>
        <rect className="fillmet" x="52" y="264" width="20" height="110"/>
        <rect className="fillmet" x="196" y="264" width="20" height="110"/>
        <rect className="fillmet" x="106" y="284" width="56" height="70"/>
        <circle className="accf" cx="134" cy="319" r="14"/>
        <path className="dash tech-flow-anim" d="M86 278 h96 v18 h-96 v18 h96"/>
      </g>
      
      {/* Quadrant 04 - Expulsión */}
      <g>
        <text x="424" y="246" className="lbl">
          {isEn ? '04 · EJECTION' : '04 · EXPULSIÓN'}
        </text>
        <rect className="fillmet" x="424" y="264" width="20" height="110"/>
        <rect className="fillmet" x="596" y="264" width="20" height="110"/>
        <rect className="fillmet" x="478" y="284" width="46" height="70"/>
        <circle className="accf" cx="566" cy="319" r="14"/>
        <line className="part" x1="596" y1="306" x2="536" y2="306"/>
        <line className="part" x1="596" y1="332" x2="536" y2="332"/>
      </g>
      
      {/* Ejes de división */}
      <line className="thin" x1="360" y1="30" x2="360" y2="374"/>
      <line className="thin" x1="30" y1="202" x2="690" y2="202"/>
    </svg>
  );
};
