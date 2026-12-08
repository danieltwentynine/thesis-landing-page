import { defineConfig } from 'astro/config';
export default defineConfig({
    site: 'https://tcc-landing.vercel.app/',
    i18n:{
        defaultLocale: 'pt',
        locales: ['pt', 'en'],
        routing: { prefixDefaultLocale: true },
    },
});
