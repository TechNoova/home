import type { APIRoute } from 'astro'
import { SAMPLE_FORM } from '@/constants'
import { DEFAULT_LANG, LOCALES, LOCALE_META, homePath } from '@/i18n/locales'

const XML_HEAD = '<?xml version="1.0" encoding="UTF-8"?>'
const URLSET_OPEN = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
const DEFAULT_HREFLANG = 'x-default'

function alternate(hreflang: string, href: string): string {
  return `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`
}

/** One <url> per home, each listing every language version (itself included) as Google requires. */
function homeEntry(path: string, site: URL): string {
  const links = LOCALES.map((code) => alternate(LOCALE_META[code].html, new URL(homePath(code), site).href))
  links.push(alternate(DEFAULT_HREFLANG, new URL(homePath(DEFAULT_LANG), site).href))
  return `<url><loc>${new URL(path, site).href}</loc>${links.join('')}</url>`
}

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('astro.config.mjs must set `site` to build the sitemap')
  // The trailing slash matches the page's canonical URL (static output writes privacidad/index.html).
  const privacy = `<url><loc>${new URL(`${SAMPLE_FORM.privacyPath}/`, site).href}</loc></url>`
  const entries = [...LOCALES.map((code) => homeEntry(homePath(code), site)), privacy]
  const body = `${XML_HEAD}${URLSET_OPEN}${entries.join('')}</urlset>`
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
