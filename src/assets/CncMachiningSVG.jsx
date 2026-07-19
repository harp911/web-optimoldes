import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const CncMachiningSVG = () => {
  const { t } = useLanguage();
  const isEn = t('nav2') === 'Molds';

  return (
    <svg 
      className="tech" 
      viewBox="0 0 640 400" 
      role="img" 
      aria-labelledby="ttl-cnc"
    >
      <title id="ttl-cnc">
        {isEn ? 'CNC machining center milling steel plate' : 'Centro de mecanizado CNC fresando un bloque de acero para molde'}
      </title>
      
      {/* bancada */}
      <rect className="fillmet" x="60" y="304" width="520" height="42" rx="4"/>
      <rect className="fillmet" x="120" y="346" width="60" height="20" rx="3"/>
      <rect className="fillmet" x="460" y="346" width="60" height="20" rx="3"/>
      
      {/* columnas */}
      <rect className="fillmet" x="76" y="52" width="46" height="252" rx="3"/>
      <rect className="fillmet" x="518" y="52" width="46" height="252" rx="3"/>
      
      {/* travesaño */}
      <rect className="fillmet" x="76" y="52" width="488" height="44" rx="4"/>
      <line className="thin" x1="76" y1="112" x2="564" y2="112"/>
      
      {/* carro / husillo */}
      <rect className="accf" x="278" y="96" width="92" height="62" rx="4"/>
      <rect className="fillmet" x="304" y="158" width="40" height="52" rx="3"/>
      <circle className="acc" cx="324" cy="172" r="6"/>
      
      {/* herramienta */}
      <path className="hotf tech-drill-anim" d="M314 210 h20 l-4 44 h-12 z"/>
      <path className="hot tech-drill-anim" d="M318 254 h12 l-6 12 z"/>
      
      {/* pieza / bloque de acero */}
      <rect className="fillmet" x="228" y="266" width="192" height="38" rx="2"/>
      <path className="acc" d="M262 266 h40 v-12 h44 v12 h40"/>
      
      {/* viruta */}
      <circle className="hot" cx="352" cy="248" r="3"/>
      <circle className="hot" cx="368" cy="238" r="2.5"/>
      <circle className="hot" cx="296" cy="244" r="2.5"/>
      <circle className="hot" cx="282" cy="234" r="2"/>
      
      {/* trayectoria */}
      <path className="dash tech-flow-anim" d="M232 236 h60 v-16 h56 v16 h60"/>
      
      {/* ejes */}
      <g transform="translate(596,300)">
        <line className="acc" x1="0" y1="0" x2="0" y2="-40"/>
        <text x="-4" y="-46" className="lbl">Z</text>
        <line className="acc" x1="0" y1="0" x2="-40" y2="0"/>
        <text x="-58" y="4" className="lbl">X</text>
        <line className="acc" x1="0" y1="0" x2="-24" y2="18"/>
        <text x="-40" y="30" className="lbl">Y</text>
      </g>
      
      <text x="210" y="330" className="lbl">
        {isEn ? 'STEEL BLOCK · MOLD PLATE' : 'BLOQUE DE ACERO · PLACA DE MOLDE'}
      </text>
    </svg>
  );
};
