import React, { createContext, useContext, useState, useCallback } from 'react';
import { LanguageCode, getTranslation } from './translations';
import { StorageService } from '../services/StorageService';

interface LanguageContextProps {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string, params?: Record<string, string>) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>('English');

  React.useEffect(() => {
    const loadLang = async () => {
      const storedLang = await StorageService.loadLanguage();
      if (storedLang) {
        setLanguageState(storedLang as LanguageCode);
      }
    };
    loadLang();
  }, []);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    StorageService.saveLanguage(lang);
  };

  const t = useCallback((key: string, params?: Record<string, string>) => {
    return getTranslation(language, key, params);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
