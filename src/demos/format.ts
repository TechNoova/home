import { DEMO } from '@/constants'

const money = new Intl.NumberFormat(DEMO.locale, {
  style: 'currency',
  currency: DEMO.currency,
  maximumFractionDigits: 0,
})

const compact = new Intl.NumberFormat(DEMO.locale, {
  notation: 'compact',
  maximumFractionDigits: 1,
})

const shortDate = new Intl.DateTimeFormat(DEMO.locale, { day: '2-digit', month: 'short' })
const time = new Intl.DateTimeFormat(DEMO.locale, { hour: '2-digit', minute: '2-digit' })
const weekday = new Intl.DateTimeFormat(DEMO.locale, { weekday: 'short' })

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
