import { LOCALE_META, type Lang } from '@/i18n/locales'
import { setFormatLocale } from '../format'
import type { DemoText } from './es'

/**
 * The demo's active dictionary. The island receives only its own language as a prop
 * (see Demos.astro) and installs it here before anything renders.
 */

let current: DemoText | undefined
let currentLang: Lang | undefined

export function setDemoText(text: DemoText, lang: Lang): void {
  if (current === text) return
  current = text
  currentLang = lang
  setFormatLocale(LOCALE_META[lang].intl)
}

export function t(): DemoText {
  if (!current) throw new Error('Demo text used before setDemoText()')
  return current
}

export function demoLang(): Lang {
  if (!currentLang) throw new Error('Demo language used before setDemoText()')
  return currentLang
}

export { fill } from '@/i18n/locales'
