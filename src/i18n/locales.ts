/** Languages of the site. Spanish is the source: every other dictionary must match its shape. */

export const LOCALES = ['es', 'en', 'fr', 'de', 'zh'] as const
export type Lang = (typeof LOCALES)[number]
export const DEFAULT_LANG: Lang = 'es'

export const LOCALE_META: Record<Lang, { label: string; short: string; html: string; intl: string; og: string }> = {
  es: { label: 'Español', short: 'ES', html: 'es-CO', intl: 'es-CO', og: 'es_CO' },
  en: { label: 'English', short: 'EN', html: 'en', intl: 'en-US', og: 'en_US' },
  fr: { label: 'Français', short: 'FR', html: 'fr', intl: 'fr-FR', og: 'fr_FR' },
  de: { label: 'Deutsch', short: 'DE', html: 'de', intl: 'de-DE', og: 'de_DE' },
  zh: { label: '中文', short: '中文', html: 'zh-Hans', intl: 'zh-CN', og: 'zh_CN' },
}

export function toLang(value: string | undefined): Lang {
  return (LOCALES as readonly string[]).includes(value ?? '') ? (value as Lang) : DEFAULT_LANG
}

/** Home URL of a language: Spanish lives at the root, the rest under their code. */
export function homePath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/' : `/${lang}/`
}

/** Fills `{name}` placeholders. Dictionaries hold plain strings so they can travel as island props. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match))
}
