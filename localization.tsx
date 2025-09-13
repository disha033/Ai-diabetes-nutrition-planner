import React, { useState, useCallback, ReactNode, useContext, createContext, useEffect } from 'react';
import { Language } from './types';

type Translations = { [key: string]: string };
type AllTranslations = { [key in Language]?: Translations };

interface LocalizationContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, replacements?: { [key: string]: string | number }) => string;
}

// 1. Create Context
const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

interface LocalizationProviderProps {
  children: ReactNode;
}

// 2. Create Provider Component
export const LocalizationProvider: React.FC<LocalizationProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [translations, setTranslations] = useState<AllTranslations>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const fetchTranslations = async () => {
      try {
        const [enResponse, hiResponse] = await Promise.all([
          fetch('./locales/en.json'),
          fetch('./locales/hi.json')
        ]);
        const enData = await enResponse.json();
        const hiData = await hiResponse.json();
        setTranslations({ en: enData, hi: hiData });
      } catch (error) {
        console.error("Failed to load translation files:", error);
        // Fallback to empty translations to prevent crashes
        setTranslations({ en: {}, hi: {} });
      } finally {
        setIsLoaded(true);
      }
    };

    fetchTranslations();
  }, []); // Empty dependency array ensures this runs only once on mount.

  const t = useCallback((key: string, replacements: { [key: string]: string | number } = {}) => {
    const langTranslations = translations[language];
    if (!langTranslations || !langTranslations[key]) {
      return key; // Return key if translations are not loaded or key is missing
    }
    
    let translation = langTranslations[key];

    Object.keys(replacements).forEach(placeholder => {
      const regex = new RegExp(`{${placeholder}}`, 'g');
      translation = translation.replace(regex, String(replacements[placeholder]));
    });

    return translation;
  }, [language, translations]);
  
  if (!isLoaded) {
    return (
        <div className="flex items-center justify-center h-screen bg-gray-50">
            <div className="text-lg text-gray-600">Loading...</div>
        </div>
    );
  }

  return (
    <LocalizationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LocalizationContext.Provider>
  );
};

// 3. Create Custom Hook
export const useLocalization = () => {
  const context = useContext(LocalizationContext);
  if (context === undefined) {
    throw new Error('useLocalization must be used within a LocalizationProvider');
  }
  return context;
};