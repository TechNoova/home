import { BRAND } from '@/data/site'
import { formatMoney, isSameDay, normalize } from './format'
import { fill, t } from './text/runtime'
import type { DemoText } from './text/es'
import type { DemoState, Product } from './types'

/**
 * Local intent matcher that answers with the demo's live data, in the page language.
 * In production this is a language model with access to the same data;
 * here it runs in the browser so the demo works with no server.
 */

type IntentKey = Exclude<keyof DemoText['assistant']['keywords'], 'price'>
type Answer = (state: DemoState, text: DemoText) => string

const list = (items: string[]): string => items.map((item) => `• ${item}`).join('\n')
const sum = (values: number[]): number => values.reduce((total, value) => total + value, 0)

const ANSWERS: Record<IntentKey, Answer> = {
  today: (state, text) => {
    const today = state.invoices.filter((invoice) => isSameDay(invoice.date, new Date()))
    if (today.length === 0) return text.assistant.answers.noSalesToday
    const total = sum(today.map((invoice) => invoice.total))
    return fill(text.assistant.answers.salesToday, { total: formatMoney(total), count: today.length })
  },
  lowStock: (state, text) => {
    const answers = text.assistant.answers
    const low = state.products.filter((product) => product.stock <= product.min)
    if (low.length === 0) return answers.allStocked
    const orders = state.orders.filter((order) => order.status === 'open').length
    const lines = low.map((product) => fill(answers.lowStockLine, { name: product.name, stock: product.stock, min: product.min }))
    const tail = orders ? `\n${fill(answers.openOrders, { count: orders })}` : ''
    return `${fill(answers.lowStock, { count: low.length })}\n${list(lines)}${tail}`
  },
  top: (state, text) => {
    const units = new Map<string, number>()
    for (const invoice of state.invoices) {
      for (const line of invoice.lines) units.set(line.name, (units.get(line.name) ?? 0) + line.qty)
    }
    const ranking = [...units.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3)
    if (ranking.length === 0) return text.assistant.answers.noSales
    const lines = ranking.map(([name, qty]) => fill(text.assistant.answers.topLine, { name, qty }))
    return `${text.assistant.answers.top}\n${list(lines)}`
  },
  balance: (state, text) => {
    const income = sum(state.ledger.filter((entry) => entry.type === 'income').map((entry) => entry.amount))
    const expense = sum(state.ledger.filter((entry) => entry.type === 'expense').map((entry) => entry.amount))
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    const week = sum(state.invoices.filter((invoice) => new Date(invoice.date) >= weekAgo).map((invoice) => invoice.total))
    return fill(text.assistant.answers.balance, {
      income: formatMoney(income),
      expense: formatMoney(expense),
      result: formatMoney(income - expense),
      week: formatMoney(week),
    })
  },
  crm: (state, text) => {
    const count = (stage: string) => state.customers.filter((customer) => customer.stage === stage).length
    return fill(text.assistant.answers.crm, {
      total: state.customers.length,
      lead: count('lead'),
      proposal: count('proposal'),
      customer: count('customer'),
      inactive: count('inactive'),
    })
  },
  services: (_state, text) =>
    `${fill(text.assistant.answers.services, { brand: BRAND.name })}\n${list(text.assistant.answers.servicesList)}`,
  hours: (_state, text) => text.assistant.answers.hours,
  hello: (_state, text) => fill(text.assistant.answers.hello, { example: text.assistant.suggestions[1] ?? '' }),
}

const INTENTS = Object.keys(ANSWERS) as IntentKey[]

function findProduct(state: DemoState, query: string): Product | undefined {
  // Chinese has no spaces between words, so it also matches on whole product names.
  const words = query.split(/[^\p{L}\p{N}]+/u).filter((word) => word.length > 3)
  let best: { product: Product; score: number } | undefined
  for (const product of state.products) {
    const name = normalize(product.name)
    const score = query.includes(name) ? 10 : words.filter((word) => name.includes(word)).length
    if (score > 0 && (!best || score > best.score)) best = { product, score }
  }
  return best?.product
}

function matches(query: string, keywords: readonly string[]): boolean {
  return keywords.some((keyword) => query.includes(normalize(keyword)))
}

export function reply(state: DemoState, input: string): string {
  const text = t()
  const query = normalize(input)
  if (!query) return text.assistant.greeting

  const intent = INTENTS.find((key) => matches(query, text.assistant.keywords[key]))
  const product = findProduct(state, query)
  if (product && (matches(query, text.assistant.keywords.price) || !intent)) {
    const template = product.stock <= product.min ? text.assistant.answers.priceLow : text.assistant.answers.price
    return fill(template, { name: product.name, price: formatMoney(product.price), stock: product.stock })
  }
  return intent ? ANSWERS[intent](state, text) : text.assistant.answers.unknown
}
