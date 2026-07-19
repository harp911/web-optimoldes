import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const ExplodedMoldSVG = () => {
  const { t } = useLanguage();
  const isEn = t('nav2') === 'Molds';

  return (
    <svg 
      className="tech" 
      viewBox="0 0 720 400" 
      role="img" 
      aria-labelledby="ttl-mold"
    >
      <title id="ttl-mold">
        {isEn ? 'Injection mold exploded view' : 'Molde de inyección en despiece: lado cavidad, lado núcleo, canales de refrigeración y expulsores'}
      </title>
      
      {/* lado cavidad */}
      <rect className="fillmet" x="60" y="70" width="180" height="260" rx="4"/>
      <rect className="thin" x="78" y="88" width="144" height="224" rx="2"/>
      <path className="hotf" d="M190 150 h50 v100 h-50 a10 10 0 0 1 0-100 z"/>
      
      {/* bebedero */}
      <path className="hot" d="M60 190 h-26"/>
      <path className="hotf" d="M34 178 l-22 10 l22 10 z"/>
      <path className="hot" d="M60 200 h130"/>
      <text x="8" y="168" className="lbl">{isEn ? 'RUNNER' : 'COLADA'}</text>
      
      {/* refrigeración */}
      <path className="dash tech-flow-anim" d="M92 110 h116 v40 h-116 v40 h116"/>
      <text x="92" y="352" className="lbl">{isEn ? 'COOLING' : 'REFRIGERACIÓN'}</text>
      
      {/* lado núcleo */}
      <rect className="fillmet" x="480" y="70" width="180" height="260" rx="4"/>
      <rect className="thin" x="498" y="88" width="144" height="224" rx="2"/>
      <path className="accf" d="M480 150 h-46 a10 10 0 0 0 0 100 h46 z"/>
      
      {/* expulsores */}
      <line className="part" x1="660" y1="176" x2="446" y2="176"/>
      <line className="part" x1="660" y1="224" x2="446" y2="224"/>
      <rect className="fillmet" x="656" y="150" width="18" height="100" rx="2"/>
      <text x="556" y="352" className="lbl">{isEn ? 'EJECTORS' : 'EXPULSORES'}</text>
      
      {/* guías */}
      <line className="thin" x1="240" y1="100" x2="480" y2="100"/>
      <line className="thin" x1="240" y1="300" x2="480" y2="300"/>
      <circle className="acc" cx="360" cy="100" r="5"/>
      <circle className="acc" cx="360" cy="300" r="5"/>
      <text x="300" y="88" className="lbl">{isEn ? 'GUIDES' : 'GUÍAS'}</text>
      
      {/* pieza resultante al centro */}
      <path className="hotf" d="M330 168 h60 v64 h-60 a16 16 0 0 1 0-64 z"/>
      <text x="322" y="256" className="lbl">{isEn ? 'PART' : 'PIEZA'}</text>
      
      {/* flechas de cierre */}
      <path className="acc" d="M258 200 h34 m-10 -7 l10 7 l-10 7"/>
      <path className="acc" d="M462 200 h-34 m10 -7 l-10 7 l10 7"/>
      
      <text x="60" y="56" className="lbl">{isEn ? 'CAVITY SIDE' : 'LADO CAVIDAD'}</text>
      <text x="480" y="56" className="lbl">{isEn ? 'CORE SIDE' : 'LADO NÚCLEO'}</text>
    </svg>
  );
};
