import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Faq = () => {
  const { t } = useLanguage();

  const faqs = [
    { qKey: "fq1", aKey: "fa1" },
    { qKey: "fq2", aKey: "fa2" },
    { qKey: "fq3", aKey: "fa3" },
    { qKey: "fq4", aKey: "fa4" },
    { qKey: "fq5", aKey: "fa5" },
    { qKey: "fq6", aKey: "fa6" },
  ];

  return (
    <section className="py-24 bg-navy-900 text-white">
      <div className="max-w-[1180px] mx-auto px-6 reveal-el reveal-in">
        {/* Eyebrow */}
        <div className="font-mono text-xs tracking-widest uppercase text-cyan flex items-center gap-2.5 mb-[18px] font-medium">
          <span className="w-[11px] h-3 bg-cyan block [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]" />
          {t('eb7')}
        </div>

        {/* Title */}
        <h2 className="text-[28px] md:text-[38px] font-extrabold text-white mb-9 tracking-tight">
          {t('h7')}
        </h2>

        {/* Accordions */}
        <div className="max-w-[820px] mt-10">
          {faqs.map((faq, idx) => (
            <details 
              key={idx}
              className="border-b border-white/10 group focus-within:ring-2 focus-within:ring-cyan/20"
            >
              <summary className="py-5 font-bold text-white cursor-pointer list-none flex justify-between items-center gap-5 text-[16px] md:text-[17px] hover:text-cyan-soft transition-colors duration-200 select-none [&::-webkit-details-marker]:hidden">
                <span>{t(faq.qKey)}</span>
                <span className="text-cyan text-xl font-normal group-open:hidden transition-transform duration-200">+</span>
                <span className="text-cyan text-xl font-normal hidden group-open:inline transition-transform duration-200">–</span>
              </summary>
              <p className="pb-5.5 text-[15px] leading-relaxed text-[#C3D3E6] max-w-[70ch]">
                {t(faq.aKey)}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
