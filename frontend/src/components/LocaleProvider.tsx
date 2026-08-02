'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { Locale, TranslationSet, TRANSLATIONS } from '@/lib/locale';

interface LocaleContextValue {
  locale: Locale;
  toggleLocale: () => void;
  setLocale: (locale: Locale) => void;
  strings: TranslationSet;
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');

  useEffect(() => {
    const savedLocale = window.localStorage.getItem('flantara-locale');
    if (savedLocale === 'id' || savedLocale === 'en') {
      setLocaleState(savedLocale);
    }
  }, []);

  const setLocale = (value: Locale) => {
    window.localStorage.setItem('flantara-locale', value);
    setLocaleState(value);
  };

  const toggleLocale = () => {
    const nextLocale = locale === 'en' ? 'id' : 'en';
    setLocale(nextLocale);
  };

  const strings = TRANSLATIONS[locale];

  return (
    <LocaleContext.Provider value={{ locale, toggleLocale, setLocale, strings }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}
