import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations, type Lang, type TranslationSchema } from '../data/translations';

interface I18nContextValue {
  lang: Lang;
  t: TranslationSchema;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

function detectInitialLang(): Lang {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = localStorage.getItem('lb_lang');
    if (saved === 'es' || saved === 'en') return saved;
    const browserLang = navigator.language?.toLowerCase() ?? 'es';
    return browserLang.startsWith('en') ? 'en' : 'es';
  } catch {
    return 'es';
  }
}

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('lb_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const setLang = (next: Lang) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'es' ? 'en' : 'es'));

  return (
    <I18nContext.Provider value={{ lang, t: translations[lang], setLang, toggleLang }}>
      {children}
    </I18nContext.Provider>
  );
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
