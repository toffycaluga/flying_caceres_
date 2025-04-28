import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import your translation files
import en from './../public/locales/en/translation.json';
import es from './../public/locales/es/translation.json';
import pt from './../public/locales/pt/translation.json';
import fr from './../public/locales/fr/translation.json';
import de from './../public/locales/de/translation.json';
import it from './../public/locales/it/translation.json';

i18n
    .use(LanguageDetector)
    .init({
        resources: {
            en: { translation: en },
            es: { translation: es },
            pt: { translation: pt },
            fr: { translation: fr },
            de: { translation: de },
            it: { translation: it },
        },
        fallbackLng: 'es',
        interpolation: {
            escapeValue: false, // React already safes from xss
        },
        detection: {
            order: ['navigator', 'htmlTag', 'path', 'subdomain'],
            caches: [],
        },
    });

export default i18n;
