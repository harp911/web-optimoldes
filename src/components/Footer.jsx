import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#071730] text-[#7F97B5] py-10 text-sm border-t border-white/5">
      <div className="max-w-[1180px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <img 
            src="/logo_optimoldes_blanco.png" 
            alt="Optimoldes S.A.S. Logo" 
            className="h-11 w-auto object-contain opacity-80"
          />
          <span>· Medellín, Colombia</span>
        </div>
        <div className="flex gap-4">
          <a href="#moldes" className="text-[#A8BDD6] hover:text-white no-underline transition-colors duration-200">
            {t('nav2b')}
          </a>
          <span>·</span>
          <a href="#maquila" className="text-[#A8BDD6] hover:text-white no-underline transition-colors duration-200">
            {t('nav3b')}
          </a>
          <span>·</span>
          <a href="https://www.optiferros.com" target="_blank" rel="noopener noreferrer" className="text-[#A8BDD6] hover:text-white no-underline transition-colors duration-200">
            Optiferros
          </a>
          <span>·</span>
          <a href="#contacto" className="text-[#A8BDD6] hover:text-white no-underline transition-colors duration-200">
            {t('nav6b')}
          </a>
        </div>
        <div>
          {t('copyright')}
        </div>
      </div>
    </footer>
  );
};
