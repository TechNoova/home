import type { Lang } from '../locales'
import { de } from './de'
import { en } from './en'
import { es, type LandingText } from './es'
import { fr } from './fr'
import { zh } from './zh'

const LANDING: Record<Lang, LandingText> = { es, en, fr, de, zh }

export function landingText(lang: Lang): LandingText {
  return LANDING[lang]
}
export type { LandingText }
