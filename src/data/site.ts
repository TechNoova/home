import { CONTACT_CONFIG } from '@/constants'

/**
 * Landing data that does not change with the language: brand, anchors and the
 * service → demo mapping. Visible copy lives in src/i18n/landing/<lang>.ts.
 */

export type DemoId = 'panel' | 'pos' | 'shop' | 'crm' | 'accounting' | 'automation' | 'assistant'
export type ServiceId = 'software' | 'web' | 'automation' | 'ai' | 'erp' | 'digital'
export type NavKey = 'services' | 'demos' | 'process' | 'contact'

export const BRAND = Object.freeze({ name: 'TechNoova' })

/** Section anchors are the same in every language so shared links keep working. */
export const ANCHOR = Object.freeze({
  services: 'servicios',
  demos: 'demos',
  process: 'proceso',
  faq: 'preguntas',
  contact: 'contacto',
})

export const NAV: readonly NavKey[] = ['services', 'demos', 'process', 'contact']

export const SERVICES: readonly { id: ServiceId; demo: DemoId }[] = [
  { id: 'software', demo: 'panel' },
  { id: 'web', demo: 'shop' },
  { id: 'automation', demo: 'automation' },
  { id: 'ai', demo: 'assistant' },
  { id: 'erp', demo: 'pos' },
  { id: 'digital', demo: 'crm' },
]

export function whatsappUrl(message: string): string {
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`
}
