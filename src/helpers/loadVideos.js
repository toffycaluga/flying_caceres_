export async function loadVideos(language) {

    try {
        let data;
        switch (language) {
            case 'en':
                data = await import('../../public/locales/en/videos.json');
                break;
            case 'es':
                data = await import('../../public/locales/es/videos.json');
                break;
            case 'de':
                data = await import('../../public/locales/de/videos.json');
                break;
            case 'fr':
                data = await import('../../public/locales/fr/videos.json');
                break;
            case 'it':
                data = await import('../../public/locales/it/videos.json');
                break;
            case 'pt':
                data = await import('../../public/locales/pt/videos.json');
                break;
            default:
                throw new Error(`No data found for language: ${language}`);
        }
        return data.default;
    } catch (error) {
        console.error("Error loading experience data:", error);
        return null;
    }
}

