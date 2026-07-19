import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const InjectionMachineSVG = () => {
  const { t } = useLanguage();

  return (
    <svg 
      className="tech" 
      viewBox="0 0 900 380" 
      role="img" 
      aria-labelledby="ttl-inj"
    >
      <title id="ttl-inj">
        {t('ttl-inj') || 'Esquema de inyectora horizontal: unidad de cierre, molde y unidad de inyección'}
      </title>
      {/* bancada */}
      <rect className="fillmet" x="40" y="286" width="820" height="40" rx="4"/>
      <rect className="fillmet" x="90" y="326" width="60" height="18" rx="3"/>
      <rect className="fillmet" x="740" y="326" width="60" height="18" rx="3"/>
      <line className="thin" x1="40" y1="306" x2="860" y2="306"/>
      
      {/* placa fija de cierre (izq) */}
      <rect className="fillmet" x="86" y="112" width="26" height="174" rx="3"/>
      
      {/* placa móvil */}
      <rect className="fillmet" x="212" y="112" width="26" height="174" rx="3"/>
      
      {/* placa portamolde fija */}
      <rect className="fillmet" x="346" y="112" width="26" height="174" rx="3"/>
      
      {/* barras guía */}
      <line className="part" x1="86" y1="136" x2="372" y2="136"/>
      <line className="part" x1="86" y1="262" x2="372" y2="262"/>
      
      {/* rodillera / toggle */}
      <path className="acc" d="M112 150 L212 199 L112 248"/>
      <path className="acc" d="M112 248 L212 199 L112 150"/>
      <circle className="accf" cx="212" cy="199" r="7"/>
      <circle className="accf" cx="112" cy="150" r="5"/>
      <circle className="accf" cx="112" cy="248" r="5"/>
      
      {/* molde entre placas */}
      <rect className="hotf" x="238" y="152" width="108" height="94" rx="3"/>
      <line className="hot" x1="292" y1="152" x2="292" y2="246"/>
      <circle className="hot" cx="292" cy="199" r="16"/>
      
      {/* unidad de inyección: boquilla */}
      <path className="part" d="M372 190 L392 178 L392 220 Z"/>
      
      {/* husillo/barril */}
      <rect className="fillmet" x="392" y="176" width="248" height="46" rx="6"/>
      <line className="thin" x1="418" y1="176" x2="418" y2="222"/>
      <line className="thin" x1="448" y1="176" x2="448" y2="222"/>
      <line className="thin" x1="478" y1="176" x2="478" y2="222"/>
      <line className="thin" x1="508" y1="176" x2="508" y2="222"/>
      <line className="thin" x1="538" y1="176" x2="538" y2="222"/>
      
      {/* tolva */}
      <path className="accf" d="M572 96 L664 96 L638 176 L598 176 Z"/>
      <circle className="acc" cx="600" cy="118" r="4"/>
      <circle className="acc" cx="618" cy="112" r="4"/>
      <circle className="acc" cx="636" cy="120" r="4"/>
      <circle className="acc" cx="614" cy="130" r="4"/>
      
      {/* motor / accionamiento */}
      <rect className="fillmet" x="640" y="160" width="86" height="78" rx="5"/>
      <circle className="part" cx="683" cy="199" r="22"/>
      <circle className="accf" cx="683" cy="199" r="8"/>
      
      {/* tablero de control */}
      <rect className="fillmet" x="754" y="128" width="94" height="158" rx="5"/>
      <rect className="accf" x="768" y="144" width="66" height="46" rx="3"/>
      <line className="thin" x1="768" y1="210" x2="834" y2="210"/>
      <line className="thin" x1="768" y1="228" x2="834" y2="228"/>
      <circle className="hot" cx="776" cy="252" r="6"/>
      <circle className="acc" cx="798" cy="252" r="6"/>
      
      {/* cotas y etiquetas */}
      <line className="thin" x1="86" y1="88" x2="372" y2="88"/>
      <line className="thin" x1="86" y1="82" x2="86" y2="94"/>
      <line className="thin" x1="372" y1="82" x2="372" y2="94"/>
      <text x="180" y="78" className="lbl">{t('s3') === 'maximum clamping force' ? 'CLAMPING UNIT · 300 t' : 'UNIDAD DE CIERRE · 300 t'}</text>
      
      <line className="thin" x1="392" y1="256" x2="726" y2="256"/>
      <line className="thin" x1="392" y1="250" x2="392" y2="262"/>
      <line className="thin" x1="726" y1="250" x2="726" y2="262"/>
      <text x="470" y="276" className="lbl">{t('s3') === 'maximum clamping force' ? 'INJECTION UNIT' : 'UNIDAD DE INYECCIÓN'}</text>
      
      <line className="thin" x1="292" y1="152" x2="292" y2="118"/>
      <text x="250" y="110" className="lbl">{t('nav2') === 'Molds' ? 'MOLD' : 'MOLDE'}</text>
    </svg>
  );
};
