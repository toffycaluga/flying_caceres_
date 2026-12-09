# Flying Cáceres · Sitio web

Sitio web multilingüe de **The Flying Marlon Cáceres**, compañía profesional de trapecio volante: presentación, equipo, vestuario, utilería, galerías, vídeos y contacto para contrataciones.

Sitio en producción: <https://theflyingmarlon.com>

> **Estado:** en producción. Último cambio en este repositorio: junio de 2026.

## Objetivo

Servir como vitrina internacional de la compañía, con contenido localizado y galerías de imágenes y vídeos que se cargan desde un almacenamiento externo.

## Funcionalidades implementadas

Verificadas contra el código:

- Sitio **estático** (`output: "static"`) con Astro.
- **Internacionalización** con `astro-i18next`: 11 archivos de traducción en `src/i18n/locales` (`es`, `en_us`, `en_gb`, `fr`, `de`, `it`, `pt`, `ca`, `tr`, `zh`, `ar`) y rutas por idioma.
- Páginas: inicio, equipo, vestuario, utilería, galería, vídeos y reservas (`src/pages`).
- Galerías con **PhotoSwipe** y carrusel con **Swiper**.
- Pantalla de carga animada y alternancia de tema claro/oscuro.
- Lectura de imágenes y vídeos desde **AWS S3** en tiempo de compilación.
- Sitemap y `robots.txt` (`@astrojs/sitemap`, `astro-robots-txt`).
- Enlaces de contacto a redes y mensajería.

## Stack

Astro 5 · React 18 · Tailwind CSS 3 · astro-i18next · AWS SDK para S3 · PhotoSwipe · Swiper

## Instalación y ejecución local

```bash
git clone https://github.com/toffycaluga/flying_caceres_.git
cd flying_caceres_
npm install
npm run dev      # http://localhost:4321
npm run build
npm run preview
```

### Variables de entorno

Para cargar las galerías desde S3 se necesitan `AWS_ACCESS_KEY_ID` y `AWS_SECRET_ACCESS_KEY` (por ejemplo en un archivo `.env` **local, no versionado**). Sin ellas, el sitio compila y las galerías quedan vacías (el código lo registra como advertencia).

## Testing y CI

No hay pruebas automatizadas ni CI configurada en este repositorio.

## Limitaciones conocidas

- Las galerías dependen de un bucket externo y de credenciales para mostrarse al compilar.
- Sin pruebas automatizadas.
- El adaptador de Vercel está configurado pero comentado en `astro.config.mjs`.

## Licencia y derechos

Código y contenido para la compañía **The Flying Marlon Cáceres**. Todos los derechos reservados; no se concede licencia de reutilización.

## Autor

**Abraham Lillo** · [LinkedIn](https://www.linkedin.com/in/abraham-lillo-lillo/) · [Portafolio](https://toffycaluga-portfolio.cirxoft.app/)
