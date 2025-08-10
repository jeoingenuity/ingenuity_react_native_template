import * as Localization from 'expo-localization';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { MMKV } from 'react-native-mmkv';

// Import translation files
import en from './en.json';
import es from './es.json';

// Initialize MMKV storage for locale
const localeStorage = new MMKV({
  id: 'locale-storage',
});

// Custom MMKV storage adapter
const mmkvLocaleStorage = {
  getItem: (name: string): string | null => {
    const value = localeStorage.getString(name);
    return value ?? null;
  },
  setItem: (name: string, value: string): void => {
    localeStorage.set(name, value);
  },
  removeItem: (name: string): void => {
    localeStorage.delete(name);
  },
};

// Supported locales
export const supportedLocales = ['en', 'es'] as const;
export type SupportedLocale = typeof supportedLocales[number];

// Translation resources
const translations = {
  en,
  es,
};

// Get nested object property by dot notation
const getNestedProperty = (obj: any, path: string): string => {
  return path.split('.').reduce((current, key) => {
    return current && current[key] !== undefined ? current[key] : path;
  }, obj);
};

// Locale store
interface LocaleState {
  locale: SupportedLocale;
  isRTL: boolean;
  setLocale: (locale: SupportedLocale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

export const useLocaleStore = create<LocaleState>()(
  persist(
    (set, get) => ({
      locale: 'en',
      isRTL: false,
      
      setLocale: (locale: SupportedLocale) => {
        const isRTL = Localization.isRTL(locale); // Check if locale is RTL
        set({ locale, isRTL });
      },
      
      t: (key: string, params?: Record<string, string | number>) => {
        const { locale } = get();
        const translation = getNestedProperty(translations[locale], key);
        
        if (!params) {
          return translation;
        }
        
        // Replace parameters in translation
        return Object.entries(params).reduce((str, [param, value]) => {
          return str.replace(new RegExp(`{{${param}}}`, 'g'), String(value));
        }, translation);
      },
    }),
    {
      name: 'locale-storage',
      storage: createJSONStorage(() => mmkvLocaleStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Set initial locale based on device settings if not persisted
          const deviceLocales = Localization.getLocales();
          const deviceLocale = deviceLocales[0]?.languageCode as SupportedLocale;
          if (!state.locale && supportedLocales.includes(deviceLocale)) {
            state.setLocale(deviceLocale);
          } else if (!state.locale) {
            state.setLocale('en'); // Fallback to English
          }
        }
      },
    }
  )
);

// Initialize locale based on device settings
export const initializeLocalization = () => {
  const deviceLocales = Localization.getLocales();
  const deviceLocale = deviceLocales[0]?.languageCode as SupportedLocale;
  const currentLocale = useLocaleStore.getState().locale;
  
  if (!currentLocale && supportedLocales.includes(deviceLocale)) {
    useLocaleStore.getState().setLocale(deviceLocale);
  } else if (!currentLocale) {
    useLocaleStore.getState().setLocale('en');
  }
};

// Hook for easy access to translation function
export const useTranslation = () => {
  const { t, locale, isRTL, setLocale } = useLocaleStore();
  
  return {
    t,
    locale,
    isRTL,
    setLocale,
    supportedLocales,
  };
};
