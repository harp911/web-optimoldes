import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Sectors = () => {
  const { t } = useLanguage();

  const sectorList = [
    {
      titleKey: "c1",
      descKey: "cp1",
      svg: (
        <svg className="tech h-[52px] mb-3.5 text-cyan-soft" viewBox="0 0 60 50" aria-hidden="true">
          <path className="part" d="M8 24 L30 8 L52 24" />
          <path className="fillmet" d="M14 24 h32 v18 h-32 z" />
          <rect className="accf" x="26" y="30" width="10" height="12" />
        </svg>
      )
    },
    {
      titleKey: "c2",
      descKey: "cp2",
      svg: (
        <svg className="tech h-[52px] mb-3.5 text-cyan-soft" viewBox="0 0 60 50" aria-hidden="true">
          <path className="fillmet" d="M20 12 h20 l-3 30 h-14 z" />
          <path className="accf" d="M22 20 h16 l-1 10 h-14 z" />
          <line className="part" x1="20" y1="8" x2="40" y2="8" />
        </svg>
      )
    },
    {
      titleKey: "c3",
      descKey: "cp3",
      svg: (
        <svg className="tech h-[52px] mb-3.5 text-cyan-soft" viewBox="0 0 60 50" aria-hidden="true">
          <circle className="fillmet" cx="22" cy="24" r="12" />
          <rect className="accf" x="34" y="16" width="16" height="16" rx="3" />
          <circle className="hot" cx="22" cy="24" r="4" />
        </svg>
      )
    },
    {
      titleKey: "c4",
      descKey: "cp4",
      svg: (
        <svg className="tech h-[52px] mb-3.5 text-cyan-soft" viewBox="0 0 60 50" aria-hidden="true">
          <path className="fillmet" d="M24 10 h12 v10 h10 v12 h-10 v-10 h-12 v-10 h-10 v-12 h10 z" />
        </svg>
      )
    },
    {
      titleKey: "c5",
      descKey: "cp5",
      svg: (
        <svg className="tech h-[52px] mb-3.5 text-cyan-soft" viewBox="0 0 60 50" aria-hidden="true">
          <path className="fillmet" d="M30 6 L48 16 L48 34 L30 44 L12 34 L12 16 Z" />
          <circle className="accf" cx="30" cy="25" r="7" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-24 bg-[#0b1c3a] text-white">
      <div className="max-w-[1180px] mx-auto px-6 reveal-el reveal-in">
        {/* Eyebrow */}
        <div className="font-mono text-xs tracking-widest uppercase text-cyan flex items-center gap-2.5 mb-[18px] font-medium">
          <span className="w-[11px] h-3 bg-cyan block [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]" />
          {t('eb6')}
        </div>

        {/* Title & Lede */}
        <h2 className="text-[28px] md:text-[38px] font-extrabold text-white mb-3.5 tracking-tight">
          {t('h6')}
        </h2>
        <p className="text-[#B9CBE0] text-[17px] max-w-[62ch] leading-relaxed mb-11">
          {t('p6')}
        </p>

        {/* Sectors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {sectorList.map((sector, idx) => (
            <div 
              key={idx}
              className="border border-white/10 rounded-custom p-6 bg-white/5 transition-all duration-200 hover:border-cyan group"
            >
              <div className="group-hover:scale-105 transition-transform duration-200">
                {sector.svg}
              </div>
              <h3 className="text-[15px] font-bold text-white mb-1.5">
                {t(sector.titleKey)}
              </h3>
              <p className="text-xs text-[#C3D3E6] leading-relaxed">
                {t(sector.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
