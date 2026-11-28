import { BRAND, SERVICES } from '@/data/site'
import { formatMoney, isSameDay, normalize } from './format'
import type { DemoState, Product } from './types'

/**
 * Local intent matcher that answers with the demo's live data.
 * In production this is a language model with access to the same data;
 * here it runs in the browser so the demo works with no server.
 */

interface Intent {
  keywords: readonly string[]
  answer: (state: DemoState, text: string) => string
}

export const SUGGESTIONS = [
  '¿Cuánto vendimos hoy?',
  '¿Qué productos están por agotarse?',
  '¿Cuál es el más vendido?',
  '¿Cómo vamos este mes?',
  'Precio del molino manual',
  '¿Qué servicios ofrecen?',
] as const

export const GREETING =
  'Hola, soy el asistente de la tienda. Consulto en tiempo real el inventario, las ventas, el CRM y la contabilidad. ¿Qué quieres saber?'

const list = (items: string[]): string => items.map((item) => `• ${item}`).join('\n')

function findProduct(state: DemoState, text: string): Product | undefined {
  const words = normalize(text)
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 3)
  let best: { product: Product; score: number } | undefined
  for (const product of state.products) {
    const name = normalize(product.name)
    const score = words.filter((word) => name.includes(word)).length
    if (score > 0 && (!best || score > best.score)) best = { product, score }
  }
  return best?.product
}

function salesBetween(state: DemoState, from: Date): number {
  return state.invoices.filter((invoice) => new Date(invoice.date) >= from).reduce((sum, i) => sum + i.total, 0)
}

const INTENTS: readonly Intent[] = [
  {
    keywords: ['hoy', 'vendimos', 'ventas del dia'],
    answer: (state) => {
      const today = state.invoices.filter((invoice) => isSameDay(invoice.date, new Date()))
      const total = today.reduce((sum, invoice) => sum + invoice.total, 0)
      if (today.length === 0) return 'Hoy todavía no hay ventas. Prueba a vender algo en el punto de venta o en la tienda.'
      return `Hoy llevamos ${formatMoney(total)} en ${today.length} ${today.length === 1 ? 'factura' : 'facturas'}.`
    },
  },
  {
    keywords: ['agot', 'stock bajo', 'quedan pocos', 'reponer', 'falta'],
    answer: (state) => {
      const low = state.products.filter((product) => product.stock <= product.min)
      if (low.length === 0) return 'Todo el inventario está por encima de su mínimo.'
      const orders = state.orders.filter((order) => order.status === 'open').length
      return `Hay ${low.length} por debajo del mínimo:\n${list(
        low.map((product) => `${product.name}: ${product.stock} (mínimo ${product.min})`),
      )}${orders ? `\nYa hay ${orders} ${orders === 1 ? 'orden de compra abierta' : 'órdenes de compra abiertas'}.` : ''}`
    },
  },
  {
    keywords: ['mas vendido', 'top', 'mejor producto', 'estrella'],
    answer: (state) => {
      const units = new Map<string, number>()
      for (const invoice of state.invoices) {
        for (const line of invoice.lines) units.set(line.name, (units.get(line.name) ?? 0) + line.qty)
      }
      const ranking = [...units.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3)
      if (ranking.length === 0) return 'Aún no hay ventas para comparar.'
      return `Los más vendidos:\n${list(ranking.map(([name, qty]) => `${name}: ${qty} uds.`))}`
    },
  },
  {
    keywords: ['mes', 'semana', 'como vamos', 'balance', 'beneficio', 'ganancia', 'gastos', 'resultado'],
    answer: (state) => {
      const income = state.ledger.filter((e) => e.type === 'income').reduce((sum, e) => sum + e.amount, 0)
      const expense = state.ledger.filter((e) => e.type === 'expense').reduce((sum, e) => sum + e.amount, 0)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      const result = income - expense
      return `En contabilidad: ingresos ${formatMoney(income)}, gastos ${formatMoney(expense)}. Resultado ${
        result >= 0 ? 'positivo' : 'negativo'
      } de ${formatMoney(Math.abs(result))}. Ventas de los últimos 7 días: ${formatMoney(salesBetween(state, weekAgo))}.`
    },
  },
  {
    keywords: ['cliente', 'crm', 'lead', 'propuesta', 'embudo'],
    answer: (state) => {
      const count = (stage: string) => state.customers.filter((customer) => customer.stage === stage).length
      return `En el CRM hay ${state.customers.length} contactos: ${count('lead')} nuevos, ${count(
        'proposal',
      )} con propuesta, ${count('customer')} clientes y ${count('inactive')} inactivos.`
    },
  },
  {
    keywords: ['servicio', 'que hacen', 'ofrecen', 'technova'],
    answer: () => `${BRAND.name} ofrece:\n${list(SERVICES.map((service) => service.title))}`,
  },
  {
    keywords: ['horario', 'abren', 'cierran', 'hora'],
    answer: () => 'La tienda abre de lunes a sábado, de 8:00 a 19:00. La tienda online está abierta siempre.',
  },
  {
    keywords: ['hola', 'buenas', 'saludos', 'ayuda'],
    answer: () => `Hola. Pregúntame por ventas, stock, productos, clientes o cuentas. Por ejemplo: «${SUGGESTIONS[1]}».`,
  },
]

export function reply(state: DemoState, text: string): string {
  const query = normalize(text)
  if (!query) return GREETING

  const asksPrice = /precio|cuesta|vale|cuanto (es|sale)|stock de|quedan de|hay de/.test(query)
  const product = findProduct(state, text)
  if (product && (asksPrice || !INTENTS.some((intent) => intent.keywords.some((k) => query.includes(k))))) {
    return `${product.name}: ${formatMoney(product.price)} + IVA. Quedan ${product.stock} en stock${
      product.stock <= product.min ? ', por debajo del mínimo' : ''
    }.`
  }

  const intent = INTENTS.find((candidate) => candidate.keywords.some((keyword) => query.includes(keyword)))
  if (intent) return intent.answer(state, text)

  return 'No tengo esa información todavía. Puedo responder sobre ventas, stock, precios de productos, clientes y cuentas.'
}
