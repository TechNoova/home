import { CONTACT_CONFIG, SEO_CONFIG } from '@/constants'

/**
 * Structured data (schema.org JSON-LD) for search engines. Pure builders: the page passes the site URL and
 * the dictionary items, fixed business data comes from SEO_CONFIG.
 */

export interface FaqItem {
  q: string
  a: string
}

/** The business as Google shows it: one entity for every language, so it points at the site root. */
export function organizationJsonLd(site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': new URL('/#organization', site).href,
    name: SEO_CONFIG.siteName,
    alternateName: SEO_CONFIG.alternateNames,
    url: new URL('/', site).href,
    logo: new URL(SEO_CONFIG.logoPath, site).href,
    image: new URL(SEO_CONFIG.ogImagePath, site).href,
    telephone: `+${CONTACT_CONFIG.whatsappNumber}`,
    email: SEO_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SEO_CONFIG.streetAddress,
      addressLocality: SEO_CONFIG.locality,
      addressRegion: SEO_CONFIG.region,
      addressCountry: SEO_CONFIG.countryCode,
    },
    areaServed: SEO_CONFIG.areaServed,
    priceRange: SEO_CONFIG.priceRange,
    sameAs: SEO_CONFIG.sameAs,
  }
}

/** The site itself, so Google shows «TechNoova» as the site name and ties brand searches to it. */
export function websiteJsonLd(site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SEO_CONFIG.siteName,
    alternateName: SEO_CONFIG.alternateNames,
    url: new URL('/', site).href,
    publisher: { '@id': new URL('/#organization', site).href },
  }
}

/** The questions of the page, in the language of the page. */
export function faqJsonLd(items: readonly FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}
