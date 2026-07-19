import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = sessionStorage.getItem('om_lang');
      return saved === 'en' || saved === 'es' ? saved : 'es';
    } catch (e) {
      return 'es';
    }
  });

  const setLang = (newLang) => {
    if (newLang === 'es' || newLang === 'en') {
      setLangState(newLang);
      document.documentElement.lang = newLang;
      try {
        sessionStorage.setItem('om_lang', newLang);
      } catch (e) {}
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key) => {
    return translations[lang]?.[key] || translations['es']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
