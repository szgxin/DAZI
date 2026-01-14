"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LanguageSwitcher() {
    const { locale, setLocale } = useLanguage();

    const toggleLanguage = () => {
        setLocale(locale === 'en' ? 'zh' : 'en');
    };

    return (
        <button
            onClick={toggleLanguage}
            className="btn"
            style={{
                padding: '0.5rem',
                fontSize: '0.875rem',
                marginLeft: '1rem',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'var(--foreground)'
            }}
        >
            {locale === 'en' ? '中文' : 'English'}
        </button>
    );
}
