import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CncMachiningSVG } from '../assets/CncMachiningSVG';
import { PlantFleetSVG } from '../assets/PlantFleetSVG';

export const PlantEquipment = () => {
  const { t, lang } = useLanguage();
  const [cncViewMode, setCncViewMode] = useState('blueprint'); // 'blueprint' or 'photo'

  const isEn = lang === 'en';

  const materials = [
    t('nav2') === 'Molds' ? 'Polypropylene' : 'Polipropileno',
    t('nav2') === 'Molds' ? 'Polyethylene' : 'Polietileno',
    'ABS',
    t('nav2') === 'Molds' ? 'Polystyrene' : 'Poliestireno',
    'PVC'
  ];

  return (
    <section id="planta" className="py-24 bg-navy-900 text-white">
      <div className="max-w-[1180px] mx-auto px-6 reveal-el reveal-in">
        
        {/* Eyebrow */}
        <div className="font-mono text-xs tracking-widest uppercase text-cyan-soft flex items-center gap-2.5 mb-[18px] font-medium">
          <span className="w-[11px] h-3 bg-cyan-soft block [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]" />
          {t('eb9')}
        </div>

        {/* Title & Description */}
        <h2 className="text-[28px] md:text-[38px] font-extrabold text-white mb-3.5 tracking-tight">
          {t('h9')}
        </h2>
        <p className="text-[#B9CBE0] text-[17px] max-w-[62ch] leading-relaxed mb-11">
          {t('p9')}
        </p>

        {/* Machine Drawings Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          
          {/* CNC Machining with Switcher */}
          <div className="bg-white/5 border border-white/10 rounded-custom p-6 flex flex-col w-full tech-dark justify-between min-h-[360px]">
            {/* CNC Switcher controls */}
            <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-3">
              <span className="font-mono text-xs text-[#8FA9C6] tracking-wider uppercase">
                {isEn ? 'CNC MACHINING' : 'MECANIZADO CNC'}
              </span>
              <div className="flex border border-white/20 rounded-full overflow-hidden bg-navy-900/60 backdrop-blur p-0.5 text-[10px] font-mono tracking-wider">
                <button
                  onClick={() => setCncViewMode('blueprint')}
                  className={`border-none rounded-full px-2.5 py-1 cursor-pointer font-bold transition-all duration-200 ${cncViewMode === 'blueprint' ? 'bg-cyan text-white shadow' : 'bg-transparent text-[#93A8C2] hover:text-white'}`}
                >
                  {isEn ? 'BLUEPRINT' : 'PLANO'}
                </button>
                <button
                  onClick={() => setCncViewMode('photo')}
                  className={`border-none rounded-full px-2.5 py-1 cursor-pointer font-bold transition-all duration-200 ${cncViewMode === 'photo' ? 'bg-cyan text-white shadow' : 'bg-transparent text-[#93A8C2] hover:text-white'}`}
                >
                  {isEn ? 'SAMPLE VIEW' : 'VISTA MUESTRA'}
                </button>
              </div>
            </div>

            <div className="flex-grow flex items-center justify-center">
              {cncViewMode === 'blueprint' ? (
                <div className="w-full transition-all duration-300">
                  <CncMachiningSVG />
                </div>
              ) : (
                <div className="w-full transition-all duration-300">
                  <img 
                    src="/cnc_industrial.png" 
                    alt={isEn ? "Industrial CNC machine" : "Centro de mecanizado CNC real"} 
                    className="w-full h-auto rounded-custom border border-white/10 shadow-lg object-cover max-h-[220px]"
                  />
                </div>
              )}
            </div>

            <div className="font-mono text-[11px] tracking-widest uppercase text-[#8FA9C6] mt-4 pt-3 border-t border-white/10 flex justify-between gap-4">
              <span>{cncViewMode === 'blueprint' ? t('fc3') : (isEn ? "CNC MILLING REAL VIEW" : "FRESADO CNC REAL")}</span>
              <span>{cncViewMode === 'blueprint' ? 'FIG. 03' : 'FOTO 02'}</span>
            </div>
          </div>

          {/* Plant Fleet */}
          <div className="bg-white/5 border border-white/10 rounded-custom p-6 flex flex-col w-full tech-dark min-h-[360px] justify-between">
            <div className="font-mono text-xs text-[#8FA9C6] tracking-wider uppercase mb-4 border-b border-white/10 pb-3">
              {isEn ? 'INJECTION FLEET' : 'PARQUE DE INYECCIÓN'}
            </div>
            <div className="flex-grow flex items-center justify-center">
              <PlantFleetSVG />
            </div>
            <div className="font-mono text-[11px] tracking-widest uppercase text-[#8FA9C6] mt-4 pt-3 border-t border-white/10 flex justify-between gap-4">
              <span>{t('fc4')}</span>
              <span>FIG. 04</span>
            </div>
          </div>

        </div>

        {/* Stats Panel & Materials */}
        <div className="bg-navy-900 border border-white/15 rounded-custom p-[34px] flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-white/15 pb-6">
            <div className="text-[44px] md:text-[52px] font-extrabold text-gold leading-none tracking-tightest">
              7
              <small className="block text-xs font-semibold text-[#A8BDD6] tracking-normal uppercase mt-2">
                {t('q1')}
              </small>
            </div>
            <div className="text-[44px] md:text-[52px] font-extrabold text-gold leading-none tracking-tightest">
              300
              <small className="block text-xs font-semibold text-[#A8BDD6] tracking-normal uppercase mt-2">
                {t('q2')}
              </small>
            </div>
          </div>

          <div>
            <h4 className="font-extrabold text-[15px] uppercase tracking-wider text-white mb-4">
              {t('q3')}
            </h4>
            <ul className="flex flex-wrap gap-2.5 list-none p-0 m-0">
              {materials.map((mat, idx) => (
                <li 
                  key={idx}
                  className="font-mono text-xs py-1.5 px-[14px] border border-white/20 rounded-full text-[#D5E2F0] bg-transparent"
                >
                  {mat}
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
};
