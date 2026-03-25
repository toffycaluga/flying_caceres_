import { ui, defaultLang, showDefaultLang, routes } from "./ui";

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split("/");
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

export function getRouteFromUrl(url: URL): string {
  const pathname = url.pathname.replace(/\/$/, "");
  const segments = pathname.split("/").filter(Boolean);
  const currentLang = getLangFromUrl(url);

  const routeSegments =
    segments[0] === currentLang ? segments.slice(1) : segments;

  if (routeSegments.length === 0) return "";

  const currentSlug = routeSegments[0];

  if (currentLang === defaultLang) {
    const defaultRoutes = routes[defaultLang] as Record<string, string>;

    const foundKey = Object.keys(defaultRoutes).find(
      (key) => defaultRoutes[key] === currentSlug
    );

    return foundKey || currentSlug;
  }

  const currentRoutes = routes[currentLang] as Record<string, string>;

  const foundKey = Object.keys(currentRoutes).find(
    (key) => currentRoutes[key] === currentSlug
  );

  return foundKey || currentSlug;
}

export function getTranslatedUrl(
  currentUrl: URL,
  targetLang: keyof typeof ui
) {
  const routeKey = getRouteFromUrl(currentUrl);

  let translatedPath = "/";

  if (routeKey) {
    const targetRoutes = routes[targetLang] as Record<string, string>;
    const translatedSlug = targetRoutes?.[routeKey] ?? routeKey;
    translatedPath = `/${translatedSlug}`;
  }

  if (!showDefaultLang && targetLang === defaultLang) {
    return translatedPath;
  }

  return `/${targetLang}${translatedPath}`;
}