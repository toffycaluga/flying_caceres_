export async function loadExperiences(language) {

    try {
        let data;
        switch (language) {
            case 'en':
                data = await import('../../public/locales/en/workExperiences.json');
                break;
            case 'es':
                data = await import('../../public/locales/es/workExperiences.json');
                break;
            case 'de':
                data = await import('../../public/locales/de/workExperiences.json');
                break;
            case 'fr':
                data = await import('../../public/locales/fr/workExperiences.json');
                break;
            case 'it':
                data = await import('../../public/locales/it/workExperiences.json');
                break;
            case 'pt':
                data = await import('../../public/locales/pt/workExperiences.json');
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

