import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Language } from '../types';
import { messages } from '../messages';

const preferenceKey = 'estetica-luna.language';
const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
} | null>(null);

function initialLanguage(): Language {
  try {
    return localStorage.getItem(preferenceKey) === 'en' ? 'en' : 'es';
  } catch {
    return 'es';
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = messages[language].title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', messages[language].description);
    try {
      localStorage.setItem(preferenceKey, language);
    } catch {
      // Keep the in-memory selection if storage is disabled.
    }
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return { ...context, t: messages[context.language] };
}
