import SpainFlag from '@/components/flags/Spain.astro';
import UnitedStatesFlag from '@/components/flags/UnitedStates.astro';
import PortugalFlag from '@/components/flags/Portugal.astro';
import FranceFlag from '@/components/flags/Francia.astro';
import GermanyFlag from '@/components/flags/Alemania.astro';
import ItalyFlag from '@/components/flags/Italia.astro';
import AndorraFlag from '@/components/flags/Andorra.astro'; // Si estás usando la bandera de Andorra
import EnglandFlag from '@/components/flags/england.astro';
import ChinaFlag from '@/components/flags/China.astro';
import TurkiaFlag from '@/components/flags/Turkia.astro';
import ArabiaFlag from '@/components/flags/Arabia.astro';


export const LANGUAGES: Record<string, { code: string; name: string; flag: typeof SpainFlag }> = {
    ca: {
        code: 'ca',
        name: 'Català',
        flag: AndorraFlag,
    },
    en_us: {
        code: 'en_us',
        name: 'English',
        flag: UnitedStatesFlag,
    },
    en_gb: {
        code: 'en_gb',
        name: 'English',
        flag: EnglandFlag,
    },
    es: {
        code: 'es',
        name: 'Español',
        flag: SpainFlag,
    },
    pt: {
        code: 'pt',
        name: 'Português',
        flag: PortugalFlag,
    },
    fr: {
        code: 'fr',
        name: 'Français',
        flag: FranceFlag,
    },
    de: {
        code: 'de',
        name: 'Deutsch',
        flag: GermanyFlag,
    },
    it: {
        code: 'it',
        name: 'Italiano',
        flag: ItalyFlag,
    },
    zh: {
        code: 'zh',
        name: '中文', // Chino simplificado
        flag: ChinaFlag,
    },
    ar: {
        code: 'ar',
        name: 'العربية', // Árabe
        flag: ArabiaFlag, // O puedes usar SaudiArabiaFlag, UAEFlag, etc.
    },
    tr: {
        code: 'tr',
        name: 'Türkçe', // Turco
        flag: TurkiaFlag,
    }
};


export const defaultLang = 'de';
export const showDefaultLang = false;

export const ui = {
    es: {
        'nav.inicio': 'Inicio',
        'nav.vota': 'Vota',
        'nav.info': 'Información',
        'nav.archivo': 'Archivo',
        'nav.legal': 'Aviso Legal',
        'nav.privacidad': 'Privacidad',
        'nav.cookies': 'Cookies',
    },
    en_gb: {
        'nav.inicio': 'Home',
        'nav.vota': 'Vote',
        'nav.info': 'Information',
        'nav.archivo': 'Archive',
        'nav.legal': 'Legal Notice',
        'nav.privacidad': 'Privacy',
        'nav.cookies': 'Cookies',
    },
    en_us: {
        'nav.inicio': 'Home',
        'nav.vota': 'Vote',
        'nav.info': 'Information',
        'nav.archivo': 'Archive',
        'nav.legal': 'Legal Notice',
        'nav.privacidad': 'Privacy',
        'nav.cookies': 'Cookies',
    },
    ca: {
        'nav.inicio': 'Inici',
        'nav.vota': 'Vota',
        'nav.info': 'Informació',
        'nav.archivo': 'Arxiu',
        'nav.legal': 'Avís Legal',
        'nav.privacidad': 'Privacitat',
        'nav.cookies': 'Cookies',
    },
    pt: {
        'nav.inicio': 'Início',
        'nav.vota': 'Votar',
        'nav.info': 'Informação',
        'nav.archivo': 'Arquivo',
        'nav.legal': 'Aviso Legal',
        'nav.privacidad': 'Privacidade',
        'nav.cookies': 'Cookies',
    },
    fr: {
        'nav.inicio': 'Accueil',
        'nav.vota': 'Vote',
        'nav.info': 'Information',
        'nav.archivo': 'Archive',
        'nav.legal': 'Mentions Légales',
        'nav.privacidad': 'Confidentialité',
        'nav.cookies': 'Cookies',
    },
    de: {
        'nav.inicio': 'Startseite',
        'nav.vota': 'Abstimmen',
        'nav.info': 'Information',
        'nav.archivo': 'Archiv',
        'nav.legal': 'Rechtlicher Hinweis',
        'nav.privacidad': 'Datenschutz',
        'nav.cookies': 'Cookies',
    },
    it: {
        'nav.inicio': 'Inizio',
        'nav.vota': 'Vota',
        'nav.info': 'Informazione',
        'nav.archivo': 'Archivio',
        'nav.legal': 'Avviso Legale',
        'nav.privacidad': 'Privacy',
        'nav.cookies': 'Cookies',
    }, zh: {
        'nav.inicio': '首页', // Inicio
        'nav.vota': '投票', // Vota
        'nav.info': '信息', // Info
        'nav.archivo': '档案', // Archivo
        'nav.legal': '法律声明', // Aviso Legal
        'nav.privacidad': '隐私', // Privacidad
        'nav.cookies': '曲奇', // Cookies (también se puede usar "Cookies")
    },

    ar: {
        'nav.inicio': 'الصفحة الرئيسية', // Inicio
        'nav.vota': 'صوت', // Vota
        'nav.info': 'معلومات', // Info
        'nav.archivo': 'ملف', // Archivo
        'nav.legal': 'إشعار قانوني', // Aviso Legal
        'nav.privacidad': 'الخصوصية', // Privacidad
        'nav.cookies': 'ملفات تعريف الارتباط', // Cookies
    },

    tr: {
        'nav.inicio': 'Başlangıç', // Inicio
        'nav.vota': 'Oy Ver', // Vota
        'nav.info': 'Bilgi', // Info
        'nav.archivo': 'Arşiv', // Archivo
        'nav.legal': 'Yasal Bildirim', // Aviso Legal
        'nav.privacidad': 'Gizlilik', // Privacidad
        'nav.cookies': 'Çerezler', // Cookies
    },
} as const;

export const routes = {
    es: {
        vota: 'vota',
        info: 'info',
        archivo: 'archivo',
        'aviso-legal': 'aviso-legal',
        privacidad: 'privacidad',
        cookies: 'cookies',
    },
    en_us: {
        vota: 'vote',
        info: 'information',
        archivo: 'archive',
        'aviso-legal': 'legal-notice',
        privacidad: 'privacy',
        cookies: 'cookies',
    },
    en_gb: {
        vota: 'vote',
        info: 'information',
        archivo: 'archive',
        'aviso-legal': 'legal-notice',
        privacidad: 'privacy',
        cookies: 'cookies',
    },
    ca: {
        vota: 'vota',
        info: 'informacio',
        archivo: 'arxiu',
        'aviso-legal': 'avis-legal',
        privacidad: 'privacitat',
        cookies: 'cookies',
    },
    pt: {
        vota: 'votar',
        info: 'informacao',
        archivo: 'arquivo',
        'aviso-legal': 'aviso-legal',
        privacidad: 'privacidade',
        cookies: 'cookies',
    },
    fr: {
        vota: 'vote',
        info: 'information',
        archivo: 'archive',
        'aviso-legal': 'mentions-legales',
        privacidad: 'confidentialite',
        cookies: 'cookies',
    },
    de: {
        vota: 'abstimmen',
        info: 'information',
        archivo: 'archiv',
        'aviso-legal': 'rechtlicher-hinweis',
        privacidad: 'datenschutz',
        cookies: 'cookies',
    },
    it: {
        vota: 'vota',
        info: 'informazione',
        archivo: 'archivio',
        'aviso-legal': 'avviso-legale',
        privacidad: 'privacy',
        cookies: 'cookies',
    },
    zh: {
        vota: '投票', // votar
        info: '信息', // información
        archivo: '档案', // archivo
        'aviso-legal': '法律声明', // aviso legal
        privacidad: '隐私', // privacidad
        cookies: '曲奇', // cookies (puede usarse "cookies" también)
    },
    ar: {
        vota: 'صوت', // votar
        info: 'معلومات', // información
        archivo: 'ملف', // archivo
        'aviso-legal': 'إشعار قانوني', // aviso legal
        privacidad: 'الخصوصية', // privacidad
        cookies: 'ملفات تعريف الارتباط', // cookies
    },
    tr: {
        vota: 'oy ver', // votar
        info: 'bilgi', // información
        archivo: 'arşiv', // archivo
        'aviso-legal': 'hukuki bildirim', // aviso legal
        privacidad: 'gizlilik', // privacidad
        cookies: 'çerezler', // cookies
    },

};
