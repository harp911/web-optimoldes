import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const BusinessLines = () => {
  const { t } = useLanguage();

  return (
    <section id="empresa" className="py-24 bg-navy-900 text-white">
      <div className="max-w-[1180px] mx-auto px-6 reveal-el reveal-in">
        {/* Eyebrow */}
        <div className="font-mono text-xs tracking-widest uppercase text-cyan flex items-center gap-2.5 mb-[18px] font-medium">
          <span className="w-[11px] h-3 bg-cyan block [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]" />
          {t('eb1')}
        </div>

        {/* Title & Lede */}
        <h2 className="text-[28px] md:text-[38px] font-extrabold text-white mb-3.5 tracking-tight">
          {t('h1')}
        </h2>
        <p className="text-[#B9CBE0] text-[17px] max-w-[62ch] leading-relaxed mb-11">
          {t('p1')}
        </p>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Mold Design */}
          <a href="#moldes" className="block no-underline border border-white/10 rounded-custom p-[28px] bg-white/5 transition-all duration-300 relative overflow-hidden group hover:border-cyan hover:-translate-y-1 shadow-md before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:height-[3px] before:bg-navy-600">
            <div className="tech-dark mb-[18px]">
              <svg className="tech h-24 w-auto block" viewBox="0 0 200 100" aria-hidden="true">
                <rect className="fillmet" x="18" y="22" width="66" height="60" rx="3"/>
                <rect className="fillmet" x="116" y="22" width="66" height="60" rx="3"/>
                <path className="hotf" d="M62 40 h22 v22 h-22 z"/>
                <path className="hot" d="M116 40 h-16 v22 h16"/>
                <line className="thin" x1="84" y1="34" x2="116" y2="34"/>
                <line className="thin" x1="84" y1="70" x2="116" y2="70"/>
                <circle className="acc" cx="100" cy="34" r="3"/>
                <circle className="acc" cx="100" cy="70" r="3"/>
              </svg>
            </div>
            <span className="font-mono text-[11px] tracking-widest uppercase text-cyan-soft mb-3.5 block">
              {t('lt1')}
            </span>
            <h3 className="text-lg font-bold text-white mb-2">
              {t('lh1')}
            </h3>
            <p className="text-[#C3D3E6] text-[15px] leading-relaxed">
              {t('lp1')}
            </p>
          </a>

          {/* Card 2: Contract Molding */}
          <a href="#maquila" className="block no-underline border border-white/10 rounded-custom p-[28px] bg-white/5 transition-all duration-300 relative overflow-hidden group hover:border-cyan hover:-translate-y-1 shadow-md before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:height-[3px] before:bg-navy-600">
            <div className="tech-dark mb-[18px]">
              <svg className="tech h-24 w-auto block" viewBox="0 0 200 100" aria-hidden="true">
                <rect className="fillmet" x="16" y="66" width="168" height="16" rx="3"/>
                <rect className="fillmet" x="26" y="30" width="16" height="36"/>
                <rect className="fillmet" x="70" y="30" width="16" height="36"/>
                <line className="part" x1="26" y1="38" x2="86" y2="38"/>
                <line className="part" x1="26" y1="58" x2="86" y2="58"/>
                <rect className="hotf" x="46" y="40" width="24" height="18"/>
                <rect className="fillmet" x="96" y="38" width="60" height="18" rx="4"/>
                <path className="accf" d="M140 12 h30 l-8 26 h-14 z"/>
                <circle className="part" cx="168" cy="47" r="12"/>
              </svg>
            </div>
            <span className="font-mono text-[11px] tracking-widest uppercase text-cyan-soft mb-3.5 block">
              {t('lt2')}
            </span>
            <h3 className="text-lg font-bold text-white mb-2">
              {t('lh2')}
            </h3>
            <p className="text-[#C3D3E6] text-[15px] leading-relaxed">
              {t('lp2')}
            </p>
          </a>

          {/* Card 3: Optiferros */}
          <a href="#optiferros" className="block no-underline border border-white/10 rounded-custom p-[28px] bg-white/5 transition-all duration-300 relative overflow-hidden group hover:border-cyan hover:-translate-y-1 shadow-md before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:height-[3px] before:bg-white/10 hover:before:bg-cyan">
            <div className="tech-dark mb-[18px]">
              <svg className="tech h-24 w-auto block" viewBox="0 0 200 100" aria-hidden="true">
                <path className="part" d="M40 40 h44 v-10 h32 v10 h20"/>
                <path className="part" d="M40 68 h44 v-10 h32 v10 h20"/>
                <path className="part" d="M40 40 v28"/>
                <path className="part" d="M136 40 v28"/>
                <ellipse className="accf" cx="40" cy="54" rx="9" ry="14"/>
                <ellipse className="accf" cx="136" cy="54" rx="9" ry="14"/>
                <rect className="hotf" x="76" y="16" width="28" height="14" rx="3"/>
              </svg>
            </div>
            <span className="font-mono text-[11px] tracking-widest uppercase text-cyan-soft mb-3.5 block">
              {t('lt3')}
            </span>
            <h3 className="text-lg font-bold text-white mb-2">
              {t('lh3')}
            </h3>
            <p className="text-[#C3D3E6] text-[15px] leading-relaxed">
              {t('lp3')}
            </p>
          </a>
        </div>
      </div>
    </section>
  );
};
