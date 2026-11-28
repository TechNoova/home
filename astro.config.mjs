// @ts-check
import { defineConfig } from 'astro/config'
import preact from '@astrojs/preact'

export default defineConfig({
  site: 'https://www.technoova.es',
  integrations: [preact()],
  i18n: {
    locales: ['es', 'en', 'fr', 'de', 'zh'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: 'auto' },
  prefetch: false,
})
