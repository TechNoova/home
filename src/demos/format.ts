import { DEMO } from '@/constants'

/** Number and date formatting for the demos, in the language of the page. */

let money = new Intl.NumberFormat(DEMO.intlFallback, { style: 'currency', currency: DEMO.currency, maximumFractionDigits: 0 })
let compact = new Intl.NumberFormat(DEMO.intlFallback, { notation: 'compact', maximumFractionDigits: 1 })
let shortDate = new Intl.DateTimeFormat(DEMO.intlFallback, { day: '2-digit', month: 'short' })
let time = new Intl.DateTimeFormat(DEMO.intlFallback, { hour: '2-digit', minute: '2-digit' })
let weekday = new Intl.DateTimeFormat(DEMO.intlFallback, { weekday: 'short' })

export function setFormatLocale(locale: string): void {
  money = new Intl.NumberFormat(locale, { style: 'currency', currency: DEMO.currency, maximumFractionDigits: 0 })
  compact = new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 })
  shortDate = new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'short' })
  time = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' })
  weekday = new Intl.DateTimeFormat(locale, { weekday: 'short' })
}

export const formatMoney = (value: number): string => money.format(value)
export const formatCompact = (value: number): string => `$${compact.format(value)}`
export const formatDate = (iso: string): string => shortDate.format(new Date(iso))
export const formatTime = (iso: string): string => time.format(new Date(iso))
export const formatWeekday = (date: Date): string => weekday.format(date).replace('.', '')

export function dayKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function isSameDay(iso: string, date: Date): boolean {
  return dayKey(new Date(iso)) === dayKey(date)
}

/** Lowercase without accents, for forgiving text matching. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}
