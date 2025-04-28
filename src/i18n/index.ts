import french from '@/i18n/locales/fr.json';
import englishUS from '@/i18n/locales/en_us.json';
import englishGB from '@/i18n/locales/en_gb.json';
import spanish from '@/i18n/locales/es.json';
import portuguese from '@/i18n/locales/pt.json';
import german from '@/i18n/locales/de.json';
import italian from '@/i18n/locales/it.json';
import catalan from '@/i18n/locales/ca.json';

const LANG = {
    FRENCH: 'fr',
    ENGLISH_US: 'en_us',
    ENGLISH_GB: 'en_gb',
    SPANISH: 'es',
    PORTUGUESE: 'pt',
    GERMAN: 'de',
    ITALIAN: 'it',
    CATALAN: 'ca',
};

const i18nData = {
    [LANG.FRENCH]: french,
    [LANG.ENGLISH_US]: englishUS,
    [LANG.ENGLISH_GB]: englishGB,
    [LANG.SPANISH]: spanish,
    [LANG.PORTUGUESE]: portuguese,
    [LANG.GERMAN]: german,
    [LANG.ITALIAN]: italian,
    [LANG.CATALAN]: catalan,
};

export const getI18N = ({ currentLocale = 'es' }) => {
    const data = i18nData[currentLocale];
    if (data) {
        return { ...spanish, ...data };
    } else {
        console.warn(`No data found for language: ${currentLocale}`);
        return spanish; // Fallback to Spanish if no data is found
    }
};
