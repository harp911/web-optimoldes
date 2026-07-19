import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { InjectionCycleSVG } from '../assets/InjectionCycleSVG';

export const ContractMolding = () => {
  const { t } = useLanguage();

  const specs = [
    { num: "01", text: t('k1') },
    { num: "02", text: t('k2') },
    { num: "03", text: t('k3') },
    { num: "04", text: t('k4') },
  ];

  return (
    <section id="maquila" className="py-24 bg-navy-900 text-white">
      <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center reveal-el reveal-in">
        
        {/* Left Side: Technical Diagram */}
        <div className="bg-white/5 border border-white/10 rounded-custom p-6 flex flex-col w-full order-last lg:order-first">
          <div className="tech-dark">
            <InjectionCycleSVG />
          </div>
          <div className="font-mono text-[11px] tracking-widest uppercase text-[#8FA9C6] mt-4 pt-3 border-t border-white/10 flex justify-between gap-4">
            <span>{t('fc2')}</span>
            <span>FIG. 02</span>
          </div>
        </div>

        {/* Right Side: Text & Lists */}
        <div>
          {/* Eyebrow */}
          <div className="font-mono text-xs tracking-widest uppercase text-cyan flex items-center gap-2.5 mb-[18px] font-medium">
            <span className="w-[11px] h-3 bg-cyan block [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]" />
            {t('eb3')}
          </div>

          {/* Title */}
          <h2 className="text-[28px] md:text-[38px] font-extrabold text-white mb-3.5 tracking-tight">
            {t('h3')}
          </h2>

          {/* Description */}
          <p className="text-[#B9CBE0] text-[17px] leading-relaxed mb-8">
            {t('p3')}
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
            {t('k5')}
          </a>
        </div>

      </div>
    </section>
  );
};
