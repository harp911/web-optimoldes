import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const PlantFleetSVG = () => {
  const { t } = useLanguage();
  const isEn = t('nav2') === 'Molds';

  return (
    <svg 
      className="tech" 
      viewBox="0 0 640 400" 
      role="img" 
      aria-labelledby="ttl-park"
    >
      <title id="ttl-park">
        {isEn ? 'Fleet of seven injection machines' : 'Parque de siete inyectoras en planta, con capacidad de cierre entre 50 y 300 toneladas'}
      </title>
      
      {/* Machine 1 (Top Left) */}
      <g transform="translate(30,40)">
        <rect className="fillmet" x="0" y="52" width="256" height="16" rx="3"/>
        <rect className="fillmet" x="12" y="16" width="12" height="36"/>
        <rect className="fillmet" x="66" y="16" width="12" height="36"/>
        <line className="part" x1="12" y1="24" x2="78" y2="24"/>
        <line className="part" x1="12" y1="44" x2="78" y2="44"/>
        <rect className="hotf" x="34" y="26" width="24" height="16"/>
        <rect className="fillmet" x="92" y="26" width="72" height="16" rx="4"/>
        <path className="accf" d="M148 0 h30 l-8 26 h-14 z"/>
        <circle className="part" cx="182" cy="34" r="12"/>
        <rect className="fillmet" x="212" y="14" width="34" height="38" rx="3"/>
        <rect className="accf" x="219" y="21" width="20" height="14"/>
        <text x="0" y="84" className="lbl">HORIZONTAL · 300 t</text>
      </g>
      
      {/* Machine 2 (Top Right) */}
      <g transform="translate(340,40)">
        <rect className="fillmet" x="0" y="52" width="256" height="16" rx="3"/>
        <rect className="fillmet" x="12" y="16" width="12" height="36"/>
        <rect className="fillmet" x="66" y="16" width="12" height="36"/>
        <line className="part" x1="12" y1="24" x2="78" y2="24"/>
        <line className="part" x1="12" y1="44" x2="78" y2="44"/>
        <rect className="hotf" x="34" y="26" width="24" height="16"/>
        <rect className="fillmet" x="92" y="26" width="72" height="16" rx="4"/>
        <path className="accf" d="M148 0 h30 l-8 26 h-14 z"/>
        <circle className="part" cx="182" cy="34" r="12"/>
        <rect className="fillmet" x="212" y="14" width="34" height="38" rx="3"/>
        <rect className="accf" x="219" y="21" width="20" height="14"/>
        <text x="0" y="84" className="lbl">HORIZONTAL</text>
      </g>
      
      {/* Machine 3 (Bottom Left) */}
      <g transform="translate(30,180)">
        <rect className="fillmet" x="0" y="52" width="256" height="16" rx="3"/>
        <rect className="fillmet" x="12" y="16" width="12" height="36"/>
        <rect className="fillmet" x="66" y="16" width="12" height="36"/>
        <line className="part" x1="12" y1="24" x2="78" y2="24"/>
        <line className="part" x1="12" y1="44" x2="78" y2="44"/>
        <rect className="hotf" x="34" y="26" width="24" height="16"/>
        <rect className="fillmet" x="92" y="26" width="72" height="16" rx="4"/>
        <path className="accf" d="M148 0 h30 l-8 26 h-14 z"/>
        <circle className="part" cx="182" cy="34" r="12"/>
        <rect className="fillmet" x="212" y="14" width="34" height="38" rx="3"/>
        <rect className="accf" x="219" y="21" width="20" height="14"/>
        <text x="0" y="84" className="lbl">HORIZONTAL</text>
      </g>
      
      {/* Machine 4 (Bottom Right) */}
      <g transform="translate(340,180)">
        <rect className="fillmet" x="0" y="52" width="256" height="16" rx="3"/>
        <rect className="fillmet" x="12" y="16" width="12" height="36"/>
        <rect className="fillmet" x="66" y="16" width="12" height="36"/>
        <line className="part" x1="12" y1="24" x2="78" y2="24"/>
        <line className="part" x1="12" y1="44" x2="78" y2="44"/>
        <rect className="hotf" x="34" y="26" width="24" height="16"/>
        <rect className="fillmet" x="92" y="26" width="72" height="16" rx="4"/>
        <path className="accf" d="M148 0 h30 l-8 26 h-14 z"/>
        <circle className="part" cx="182" cy="34" r="12"/>
        <rect className="fillmet" x="212" y="14" width="34" height="38" rx="3"/>
        <rect className="accf" x="219" y="21" width="20" height="14"/>
        <text x="0" y="84" className="lbl">HORIZONTAL</text>
      </g>
      
      <line className="thin" x1="30" y1="330" x2="610" y2="330"/>
      <text x="30" y="354" className="lbl">
        {isEn ? '7 MACHINES IN OPERATION · 24 H / 6 DAYS' : '7 EQUIPOS EN OPERACIÓN · 24 H / 6 DÍAS'}
      </text>
    </svg>
  );
};
