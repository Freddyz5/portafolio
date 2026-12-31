import { defineConfig, envField } from 'astro/config';

export default defineConfig({
  site: 'https://freddyz5.github.io',
  redirects: {
    // El inglés es el idioma base.
    '/': '/en/portfolio',
    '/[lang]': '/[lang]/portfolio',
    // Rutas anteriores.
    '/[lang]/projects': '/[lang]/portfolio/projects',
    '/[lang]/cv': '/[lang]/portfolio/resume',
    '/[lang]/cv/lab': '/[lang]/portfolio/resume/lab',
  },
  env: {
    schema: {
      PUBLIC_JSON_ENDPOINT: envField.string({
        context: "client",
        access: "public"
      }),
      PUBLIC_ACCESS_KEY: envField.string({
        context: "client",
        access: "public"
      }),
      PUBLIC_ACCESS_KEY_EMAIL: envField.string({
        context: "client",
        access: "public"
      }),
    }
  }
});
