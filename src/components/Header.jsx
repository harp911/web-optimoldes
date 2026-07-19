import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Header = () => {
  const { lang, setLang, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'empresa', labelKey: 'nav1' },
    { id: 'moldes', labelKey: 'nav2' },
    { id: 'maquila', labelKey: 'nav3' },
    { id: 'planta', labelKey: 'nav7' },
    { id: 'optiferros', labelKey: 'nav4' },
    { id: 'contacto', labelKey: 'nav6' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy-900/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1180px] mx-auto px-6 flex items-center justify-between h-24">
        {/* Brand Logo */}
        <a href="#top" className="flex items-center no-underline">
          <img 
            src="/logo_optimoldes_blanco.png" 
            alt="Optimoldes S.A.S. Logo" 
            className="h-16 w-auto object-contain"
          />
        </a>

        {/* Mobile Hamburger Button */}
        <button 
          className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 border-0 bg-transparent cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={lang === 'es' ? 'Menú de navegación' : 'Navigation menu'}
          aria-expanded={isOpen}
        >
          <span className={`block w-[22px] h-[2px] bg-white transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[8px]' : ''}`} />
          <span className={`block w-[22px] h-[2px] bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-[22px] h-[2px] bg-white transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[8px]' : ''}`} />
        </button>

        {/* Navigation Links */}
        <nav className={`
          absolute top-24 left-0 right-0 bg-navy-900 border-b border-white/10 flex flex-col p-6 gap-[18px] md:relative md:top-0 md:bg-transparent md:border-0 md:flex md:flex-row md:items-center md:p-0 md:gap-6 md:ml-auto transition-all duration-300
          ${isOpen ? 'flex' : 'hidden md:flex'}
        `}>
          <ul className="flex flex-col md:flex-row gap-[18px] md:gap-6 list-none m-0 p-0">
            {navItems.map((item) => (
              <li key={item.id}>
                <a 
                  href={`#${item.id}`}
                  onClick={() => setIsOpen(false)}
                  className="no-underline text-[15px] font-semibold text-[#C3D3E6] py-1 border-b-2 border-transparent hover:text-white hover:border-cyan transition-all duration-200"
                >
                  {t(item.labelKey)}
                </a>
              </li>
            ))}
          </ul>

          {/* Language Selector */}
          <div className="flex border border-white/20 rounded-full overflow-hidden font-mono mt-4 md:mt-0 bg-navy-900/60">
            <button 
              onClick={() => { setLang('es'); setIsOpen(false); }}
              className={`border-0 px-[11px] py-1.5 text-xs font-semibold cursor-pointer tracking-wider flex items-center gap-1.5 transition-all duration-200 ${lang === 'es' ? 'bg-white text-navy-900' : 'bg-transparent text-[#7F97B5] hover:text-white'}`}
            >
              <svg width="14" height="10" viewBox="0 0 9 6" className="rounded-sm overflow-hidden" aria-hidden="true">
                <rect width="9" height="3" fill="#FCD116"/>
                <rect y="3" width="9" height="1.5" fill="#003893"/>
                <rect y="4.5" width="9" height="1.5" fill="#CE1126"/>
              </svg>
              ES
            </button>
            <button 
              onClick={() => { setLang('en'); setIsOpen(false); }}
              className={`border-0 px-[11px] py-1.5 text-xs font-semibold cursor-pointer tracking-wider flex items-center gap-1.5 transition-all duration-200 ${lang === 'en' ? 'bg-white text-navy-900' : 'bg-transparent text-[#7F97B5] hover:text-white'}`}
            >
              <svg width="14" height="10" viewBox="0 0 74 39" className="rounded-sm overflow-hidden" aria-hidden="true">
                <rect width="74" height="39" fill="#B22234"/>
                <path d="M0,3h74M0,9h74M0,15h74M0,21h74M0,27h74M0,33h74" stroke="#FFFFFF" strokeWidth="3"/>
                <rect width="30" height="21" fill="#3C3B6E"/>
                <circle cx="6" cy="5" r="1.5" fill="#FFF"/>
                <circle cx="14" cy="5" r="1.5" fill="#FFF"/>
                <circle cx="22" cy="5" r="1.5" fill="#FFF"/>
                <circle cx="10" cy="10" r="1.5" fill="#FFF"/>
                <circle cx="18" cy="10" r="1.5" fill="#FFF"/>
                <circle cx="6" cy="15" r="1.5" fill="#FFF"/>
                <circle cx="14" cy="15" r="1.5" fill="#FFF"/>
                <circle cx="22" cy="15" r="1.5" fill="#FFF"/>
              </svg>
              EN
            </button>
          </div>

          {/* Action Button */}
          <a 
            className="inline-block text-center no-underline font-bold text-[15px] py-3 px-6 rounded-custom bg-gold text-navy-900 hover:bg-[#e0940f] transition-all duration-200 md:ml-4"
            href="#contacto"
            onClick={() => setIsOpen(false)}
          >
            {t('navcta')}
          </a>
        </nav>
      </div>
    </header>
  );
};
