import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const OptiferrosCard = () => {
  const { t } = useLanguage();

  return (
    <section id="optiferros" className="py-24 bg-[#08162e] text-white">
      <div className="max-w-[1180px] mx-auto px-6 reveal-el reveal-in">
        {/* Eyebrow */}
        <div className="font-mono text-xs tracking-widest uppercase text-cyan flex items-center gap-2.5 mb-[18px] font-medium">
          <span className="w-[11px] h-3 bg-cyan block [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]" />
          {t('eb4')}
        </div>

        {/* Title */}
        <h2 className="text-[28px] md:text-[38px] font-extrabold text-white mb-9 tracking-tight">
          {t('h4')}
        </h2>

        {/* Bounded Card */}
        <div className="border border-white/10 border-l-4 border-l-cyan rounded-custom p-[28px] md:p-[38px] grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-10 items-center bg-white/5 shadow-md">
          <div>
            <p className="text-[#C3D3E6] text-[16px] leading-relaxed mb-4">
              {t('p4')}
            </p>
            <div className="font-mono text-xs text-[#DCE8F5] border border-cyan rounded px-3 py-2 inline-block font-medium bg-cyan/10">
              ICONTEC · NTC 1339
            </div>
          </div>
          <div className="flex flex-col gap-3.5">
            <a 
              className="inline-block text-center no-underline font-bold text-[15px] py-3.5 px-6 rounded-custom border border-white/20 text-white bg-transparent hover:border-cyan hover:text-cyan-soft transition-all duration-200" 
              href="https://www.optiferros.com" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              {t('f1')}
            </a>
            <p className="text-xs text-[#B9CBE0] leading-normal">
              {t('f2')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
