"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { en } from '@/locales/en';
import { zh } from '@/locales/zh';

type Locale = 'en' | 'zh';
type Translations = typeof en;

const dictionaries: Record<Locale, Translations> = {
    en,
    zh
};

interface LanguageContextProps {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    t: (key: keyof Translations, params?: Record<string, string>) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>('en');

    useEffect(() => {
        // Load persisted locale
        const saved = localStorage.getItem('dazi_locale') as Locale;
        if (saved && (saved === 'en' || saved === 'zh')) {
            setLocaleState(saved);
        }
    }, []);

    const setLocale = (newLocale: Locale) => {
        setLocaleState(newLocale);
        localStorage.setItem('dazi_locale', newLocale);
    };

    const t = (key: keyof Translations, params?: Record<string, string>): string => {
        const dict = dictionaries[locale];
        let text = dict[key] || key;

        if (params) {
            Object.entries(params).forEach(([param, value]) => {
                text = text.replace(`{${param}}`, value);
            });
        }

        return text;
    };

    return (
        <LanguageContext.Provider value={{ locale, setLocale, t }}>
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
