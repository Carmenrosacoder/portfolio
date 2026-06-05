import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslations from './locales/en.json';
import esTranslations from './locales/es.json';

const resources = {
    en: {
        translation: enTranslations,
    },
    es: {
        translation: esTranslations,
    },
};

// Get saved language from localStorage or use system language
const getSavedLanguage = (): string => {
    const saved = localStorage.getItem('language');
    if (saved) return saved;

    // Detect system language
    const browserLang = navigator.language.split('-')[0];
    return ['es', 'en'].includes(browserLang) ? browserLang : 'en';
};

i18n.use(initReactI18next).init({
    resources,
    lng: getSavedLanguage(),
    fallbackLng: 'en',
    interpolation: {
        escapeValue: false, // React is already safe from XSS
    },
});

// Save language preference when it changes
i18n.on('languageChanged', (lng) => {
    localStorage.setItem('language', lng);
});

export default i18n;
