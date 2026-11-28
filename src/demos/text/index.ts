import type { Lang } from '@/i18n/locales'
import { demoDe } from './de'
import { demoEn } from './en'
import { demoEs, type DemoText } from './es'
import { demoFr } from './fr'
import { demoZh } from './zh'

/** Server-side only: picks the dictionary that Demos.astro passes to the island. */
const DEMO_TEXT: Record<Lang, DemoText> = { es: demoEs, en: demoEn, fr: demoFr, de: demoDe, zh: demoZh }

export function demoText(lang: Lang): DemoText {
  return DEMO_TEXT[lang]
}
export type { DemoText }
