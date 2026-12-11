'use client';

import React, { createContext, useContext, useState } from 'react';
import cz from '@/locales/cz.json';
import en from '@/locales/en.json';

type Locale = 'cz' | 'en';
type Dictionary = typeof cz;

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dict: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: 'cz',
  setLocale: () => {},
  dict: cz,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('cz');
  const dict = locale === 'cz' ? cz : en;

  return (
    <LanguageContext.Provider value={{ locale, setLocale, dict }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
