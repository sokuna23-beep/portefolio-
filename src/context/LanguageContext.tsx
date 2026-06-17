import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, TranslationSchema } from '../translations';

export type Language = 'fr' | 'en';

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationSchema;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // French is the default language per user requirements
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('selected_language');
    if (saved === 'fr' || saved === 'en') {
      return saved;
    }
    return 'fr';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('selected_language', lang);
  };

  // Synchronize HTML element lang attribute for accessibility & search optimization
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.setAttribute('lang', language);
  }, [language]);

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
