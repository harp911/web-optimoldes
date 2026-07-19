import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { InjectionMachineSVG } from '../assets/InjectionMachineSVG';

export const Hero = () => {
  const { t, lang } = useLanguage();
  const [viewMode, setViewMode] = useState('blueprint'); // 'blueprint' or 'photo'

  const isEn = lang === 'en';

  return (
    <section className="mt-[78px] py-[88px] md:py-[100px] relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-[#0d3a72] text-white" id="top">
      {/* Background Pattern SVG */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.12] pointer-events-none" aria-hidden="true">
        <defs>
          <pattern id="hx" width="56" height="64" patternUnits="userSpaceOnUse" patternTransform="scale(1.5)">
            <path d="M28 0 L56 16 L56 48 L28 64 L0 48 L0 16 Z" fill="none" stroke="#8FC4F0" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hx)"/>
      </svg>

      <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          {/* Eyebrow */}
          <div className="font-mono text-xs tracking-widest uppercase text-cyan-soft flex items-center gap-2.5 mb-4.5 font-medium">
            <span className="w-[11px] h-3 bg-gold block [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]" />
            {t('heroeb')}
          </div>

          {/* Title */}
          <h1 className="text-white text-[32px] md:text-[44px] lg:text-[56px] leading-[1.15] font-extrabold tracking-tight max-w-[20ch]">
            {t('heroh')} <em className="not-italic text-cyan-soft">{t('heroh_highlight')}</em>
          </h1>

          {/* Description */}
          <p className="text-[#C3D3E6] text-[17px] max-w-[50ch] mt-5 mb-[30px] leading-relaxed">
            {t('herop')}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3.5">
            <a 
              className="inline-block text-center no-underline font-bold text-[15px] py-3.5 px-6 rounded-custom bg-gold text-navy-900 hover:bg-[#e0940f] transition-all duration-200" 
              href="#contacto"
            >
              {t('herocta1')}
            </a>
            <a 
              className="inline-block text-center no-underline font-bold text-[15px] py-3.5 px-6 rounded-custom border border-white/35 text-white hover:bg-white/10 transition-all duration-200" 
              href="#empresa"
            >
              {t('herocta2')}
            </a>
          </div>
        </div>

        {/* Visual Media Container with Switcher */}
        <div className="flex flex-col gap-4 w-full">
          {/* View Switcher Controls */}
          <div className="flex self-end border border-white/20 rounded-full overflow-hidden bg-navy-900/60 backdrop-blur p-1 text-[11px] font-mono tracking-wider">
            <button
              onClick={() => setViewMode('blueprint')}
              className={`border-none rounded-full px-3 py-1.5 cursor-pointer font-bold transition-all duration-200 ${viewMode === 'blueprint' ? 'bg-cyan text-white shadow' : 'bg-transparent text-[#93A8C2] hover:text-white'}`}
            >
              {isEn ? 'BLUEPRINT' : 'PLANO TÉCNICO'}
            </button>
            <button
              onClick={() => setViewMode('photo')}
              className={`border-none rounded-full px-3 py-1.5 cursor-pointer font-bold transition-all duration-200 ${viewMode === 'photo' ? 'bg-cyan text-white shadow' : 'bg-transparent text-[#93A8C2] hover:text-white'}`}
            >
              {isEn ? 'SAMPLE VIEW' : 'VISTA MUESTRA'}
            </button>
          </div>

          {/* Illustration or Image display */}
          <div className="tech-dark flex justify-center w-full overflow-hidden min-h-[300px] items-center">
            {viewMode === 'blueprint' ? (
              <div className="w-full max-w-[620px] lg:max-w-none transition-all duration-300">
                <InjectionMachineSVG />
              </div>
            ) : (
              <div className="w-full max-w-[620px] lg:max-w-none transition-all duration-300">
                <img 
                  src="/inyectora_industrial.png" 
                  alt={isEn ? "Industrial injection molding machine" : "Inyectora industrial de plástico"} 
                  className="w-full h-auto rounded-custom border border-white/14 shadow-2xl object-cover max-h-[360px]"
                />
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
