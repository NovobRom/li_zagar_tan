'use client';

import React, {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useSyncExternalStore,
  ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { translations, Language, Translations } from '@/app/i18n';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
  defaultLanguage?: Language;
}

function getRouteLanguage(pathname: string | null): Language | null {
  if (pathname === '/en') return 'en';
  if (pathname === '/ru') return 'ru';
  if (pathname === '/') return 'lt';
  return null;
}

function isLanguage(value: string | null): value is Language {
  return value === 'lt' || value === 'ru' || value === 'en';
}

function subscribeLanguageStore(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener('language-changed', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('language-changed', callback);
  };
}

export function LanguageProvider({ children, defaultLanguage = 'lt' }: LanguageProviderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const routeLanguage = getRouteLanguage(pathname);

  const storedLanguage = useSyncExternalStore(
    subscribeLanguageStore,
    () => {
      const saved = localStorage.getItem('language');
      if (isLanguage(saved)) return saved;
      const browserLang = navigator.language.split('-')[0];
      return isLanguage(browserLang) ? browserLang : defaultLanguage;
    },
    () => defaultLanguage
  );

  const language: Language = routeLanguage ?? storedLanguage;

  const setLanguage = useCallback(
    (lang: Language) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('language', lang);
        document.cookie = `language=${lang}; path=/; max-age=31536000`;
        window.dispatchEvent(new Event('language-changed'));
      }

      if (routeLanguage !== null) {
        const targetPath = lang === 'lt' ? '/' : `/${lang}`;
        if (pathname !== targetPath) {
          router.push(targetPath);
        }
      }
    },
    [pathname, routeLanguage, router]
  );

  useEffect(() => {
    document.documentElement.lang = language;
    if (routeLanguage !== null) {
      localStorage.setItem('language', routeLanguage);
      document.cookie = `language=${routeLanguage}; path=/; max-age=31536000`;
    }
  }, [language, routeLanguage]);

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
