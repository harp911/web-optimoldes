import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const StatsStrip = () => {
  const { t } = useLanguage();

  const stats = [
    { value: "+20", key: "s1" },
    { value: "7", key: "s2" },
    { value: "300 t", key: "s3" },
    { value: "24/6", key: "s4" },
    { value: "ICONTEC", key: "s5" },
  ];

  return (
    <div className="bg-navy-900 border-t border-white/10">
      <div className="max-w-[1180px] mx-auto px-0">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 divide-y sm:divide-y-0 md:divide-x divide-white/9 border-b border-white/9 md:border-b-0">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="py-[30px] px-5 text-center flex flex-col items-center justify-center border-white/9"
            >
              <b className="block text-[30px] font-extrabold text-white tracking-tightest leading-none">
                {stat.value}
              </b>
              <small className="block text-xs text-[#93A8C2] mt-1.5 leading-snug uppercase max-w-[20ch]">
                {t(stat.key)}
              </small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
