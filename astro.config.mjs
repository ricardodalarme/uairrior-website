import sitemap from '@astrojs/sitemap';
import { defineConfig, envField, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://uairrior.com.br',
  markdown: { syntaxHighlight: false },
  trailingSlash: 'always',
  i18n: { defaultLocale: 'en', locales: ['en', 'pt'], routing: { prefixDefaultLocale: false } },
  integrations: [sitemap()],
  image: { layout: 'constrained', responsiveStyles: true },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Cairo',
      cssVariable: '--font-cairo',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
  env: { schema: { PUBLIC_WEB3FORMS_KEY: envField.string({ context: 'client', access: 'public', optional: true }) } },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self' https://api.web3forms.com",
        'frame-src https://www.youtube-nocookie.com',
        "form-action 'self' https://api.web3forms.com",
        "base-uri 'self'",
        "object-src 'none'",
      ],
    },
  },
});
