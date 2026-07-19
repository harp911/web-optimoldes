import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ExplodedMoldSVG } from '../assets/ExplodedMoldSVG';

export const MoldsLine = () => {
  const { t, lang } = useLanguage();
  const [viewMode, setViewMode] = useState('blueprint'); // 'blueprint' or 'photo'

  const isEn = lang === 'en';

  const specs = [
    { num: "01", text: t('m1') },
    { num: "02", text: t('m2') },
    { num: "03", text: t('m3') },
    { num: "04", text: t('m4') },
  ];

  return (
    <section id="moldes" className="py-24 bg-[#08162e] text-white">
      <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center reveal-el reveal-in">
        <div>
          {/* Eyebrow */}
          <div className="font-mono text-xs tracking-widest uppercase text-cyan flex items-center gap-2.5 mb-[18px] font-medium">
            <span className="w-[11px] h-3 bg-cyan block [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]" />
            {t('eb2')}
          </div>

          {/* Title */}
          <h2 className="text-[28px] md:text-[38px] font-extrabold text-white mb-3.5 tracking-tight">
            {t('h2')}
          </h2>

          {/* Description */}
          <p className="text-[#B9CBE0] text-[17px] leading-relaxed mb-8">
            {t('p2')}
          </p>

          {/* Specs List */}
          <ul className="list-none p-0 m-0 border-t border-white/10">
            {specs.map((spec, index) => (
              <li 
                key={index}
                className="py-4 border-b border-white/10 flex gap-4 items-start"
              >
                <b className="font-mono text-xs text-cyan w-[34px] pt-1 font-medium">
                  {spec.num}
                </b>
                <span 
                  className="text-[15px] text-[#C3D3E6]"
                  dangerouslySetInnerHTML={{ __html: spec.text }}
                />
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a 
            className="inline-block text-center no-underline font-bold text-[15px] py-3.5 px-6 rounded-custom bg-gold text-navy-900 hover:bg-[#e0940f] transition-all duration-200 mt-[28px]" 
            href="#contacto"
          >
            {t('m5')}
          </a>
        </div>

        {/* Media Block with Switcher */}
        <div className="flex flex-col gap-4 w-full">
          {/* Switcher Controls */}
          <div className="flex self-end border border-white/20 rounded-full overflow-hidden bg-navy-900/60 backdrop-blur p-1 text-[11px] font-mono tracking-wider shadow-sm">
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

          {/* Render container */}
          <div className="bg-white/5 border border-white/10 rounded-custom p-6 flex flex-col w-full shadow-md min-h-[300px] justify-center text-white">
            {viewMode === 'blueprint' ? (
              <>
                <div className="tech-dark transition-all duration-300">
                  <ExplodedMoldSVG />
                </div>
                <div className="font-mono text-[11px] tracking-widest uppercase text-[#8FA9C6] mt-4 pt-3 border-t border-white/10 flex justify-between gap-4">
                  <span>{t('fc1')}</span>
                  <span>FIG. 01</span>
                </div>
              </>
            ) : (
              <>
                <div className="transition-all duration-300">
                  <img 
                    src="/mold_industrial.png" 
                    alt={isEn ? "Industrial metal mold" : "Molde metálico industrial"} 
                    className="w-full h-auto rounded-custom border border-white/10 shadow-lg object-cover max-h-[340px]"
                  />
                </div>
                <div className="font-mono text-[11px] tracking-widest uppercase text-[#8FA9C6] mt-4 pt-3 border-t border-white/10 flex justify-between gap-4">
                  <span>{isEn ? "REAL STEEL MOLD VIEW" : "VISTA DE MOLDE DE ACERO REAL"}</span>
                  <span>FOTO 01</span>
                </div>
              </>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
