// @ts-check
import { defineConfig } from 'astro/config'
import preact from '@astrojs/preact'

export default defineConfig({
  site: 'https://technova.es',
  integrations: [preact()],
  build: { inlineStylesheets: 'auto' },
  prefetch: false,
})
