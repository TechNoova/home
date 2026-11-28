import { DEMO } from '@/constants'
import { fill, t } from './text/runtime'
import type { DemoText } from './text/es'
import type { Customer, DemoState, Invoice, InvoiceLine, LedgerEntry, Product } from './types'

/** Demo business: a specialty coffee shop that sells in store and online. */

type CategoryKey = keyof DemoText['seed']['categories']
type ProductKey = keyof DemoText['seed']['products']
type ExpenseKey = keyof DemoText['seed']['expenses']

/** Names and categories come from the dictionary of the page language. */
const PRODUCTS: (Omit<Product, 'name' | 'category' | 'id'> & { id: ProductKey; category: CategoryKey })[] = [
  { id: 'p1', sku: 'CAF-500', category: 'coffee', stock: 42, min: 10, price: 38000, cost: 21000 },
  { id: 'p2', sku: 'CAF-250', category: 'coffee', stock: 31, min: 10, price: 22000, cost: 11500 },
  { id: 'p3', sku: 'CAF-DES', category: 'coffee', stock: 7, min: 6, price: 26000, cost: 14000 },
  { id: 'p4', sku: 'ACC-TAZ', category: 'accessories', stock: 18, min: 5, price: 29000, cost: 12000 },
  { id: 'p5', sku: 'ACC-FIL', category: 'accessories', stock: 4, min: 8, price: 14000, cost: 6000 },
  { id: 'p6', sku: 'BAR-PRE', category: 'brewing', stock: 9, min: 3, price: 89000, cost: 48000 },
  { id: 'p7', sku: 'BAR-MOL', category: 'brewing', stock: 5, min: 2, price: 145000, cost: 82000 },
  { id: 'p8', sku: 'BAR-V60', category: 'brewing', stock: 12, min: 4, price: 62000, cost: 30000 },
]

/** People keep their names in every language; only companies are translated. */
const CUSTOMERS: (Omit<Customer, 'createdAt' | 'company'> & { company: keyof DemoText['seed']['companies'] | '' })[] = [
  { id: 'c1', name: 'María González', company: 'c1', phone: '', stage: 'customer', notes: [] },
  { id: 'c2', name: 'Carlos Rodríguez', company: 'c2', phone: '', stage: 'proposal', notes: [] },
  { id: 'c3', name: 'Laura Martínez', company: '', phone: '', stage: 'customer', notes: [] },
  { id: 'c4', name: 'Andrés Gómez', company: 'c4', phone: '', stage: 'lead', notes: [] },
  { id: 'c5', name: 'Sofía Herrera', company: 'c5', phone: '', stage: 'lead', notes: [] },
  { id: 'c6', name: 'Julián Torres', company: '', phone: '', stage: 'inactive', notes: [] },
]

/** [daysAgo, hour, customerId, lines as [productId, qty][], channel] */
const SALES: [number, number, string, [string, number][], 'pos' | 'web'][] = [
  [6, 10, 'c1', [['p1', 4], ['p5', 2]], 'pos'],
  [6, 17, 'c3', [['p2', 1], ['p4', 2]], 'web'],
  [5, 11, 'c1', [['p1', 3]], 'pos'],
  [4, 9, 'c3', [['p6', 1], ['p2', 2]], 'web'],
  [4, 16, 'c1', [['p8', 1], ['p5', 1]], 'pos'],
  [3, 12, 'c3', [['p7', 1]], 'web'],
  [2, 10, 'c1', [['p1', 5], ['p4', 1]], 'pos'],
  [2, 18, 'c3', [['p2', 3]], 'web'],
  [1, 13, 'c1', [['p6', 1], ['p1', 2]], 'pos'],
  [0, 9, 'c3', [['p4', 2], ['p2', 1]], 'pos'],
]

/** [daysAgo, expense key, amount] */
const EXPENSES: [number, ExpenseKey, number][] = [
  [6, 'rent', 420000],
  [5, 'roaster', 310000],
  [3, 'utilities', 95000],
  [2, 'ads', 60000],
  [1, 'payroll', 280000],
]

function at(daysAgo: number, hour: number, now: Date): string {
  const date = new Date(now)
  date.setDate(date.getDate() - daysAgo)
  date.setHours(hour, 0, 0, 0)
  return date.toISOString()
}

export function invoiceTotals(lines: InvoiceLine[]): Pick<Invoice, 'subtotal' | 'tax' | 'total'> {
  const subtotal = lines.reduce((sum, line) => sum + line.qty * line.price, 0)
  const tax = Math.round(subtotal * DEMO.taxRate)
  return { subtotal, tax, total: subtotal + tax }
}

export function invoiceNumber(n: number): string {
  return `FV-${String(n).padStart(4, '0')}`
}

export function createSeed(now = new Date()): DemoState {
  const text = t()
  const products: Product[] = PRODUCTS.map((product) => ({
    ...product,
    name: text.seed.products[product.id],
    category: text.seed.categories[product.category],
  }))
  const byId = new Map(products.map((product) => [product.id, product]))
  const customers: Customer[] = CUSTOMERS.map((customer, index) => ({
    ...customer,
    company: customer.company ? text.seed.companies[customer.company] : '',
    createdAt: at(20 - index * 2, 10, now),
  }))
  const customerName = new Map(customers.map((customer) => [customer.id, customer.name]))

  const invoices: Invoice[] = SALES.map(([daysAgo, hour, customerId, items, channel], index) => {
    const lines: InvoiceLine[] = items.map(([productId, qty]) => {
      const product = byId.get(productId)
      return { productId, name: product?.name ?? '', qty, price: product?.price ?? 0 }
    })
    return {
      id: `i${index + 1}`,
      number: invoiceNumber(index + 1),
      date: at(daysAgo, hour, now),
      customerId,
      customerName: customerName.get(customerId) ?? '',
      lines,
      channel,
      ...invoiceTotals(lines),
    }
  })

  const ledger: LedgerEntry[] = [
    ...invoices.map((invoice) => ({
      id: `l-${invoice.id}`,
      date: invoice.date,
      concept: fill(text.ledger.sale, { number: invoice.number }),
      category: invoice.channel === 'web' ? text.ledger.salesOnline : text.ledger.salesStore,
      amount: invoice.total,
      type: 'income' as const,
      ref: invoice.number,
    })),
    ...EXPENSES.map(([daysAgo, key, amount], index) => ({
      id: `e${index + 1}`,
      date: at(daysAgo, 8, now),
      concept: text.seed.expenses[key][0] ?? '',
      category: text.seed.expenses[key][1] ?? '',
      amount,
      type: 'expense' as const,
      ref: '',
    })),
  ].sort((a, b) => b.date.localeCompare(a.date))

  return {
    version: DEMO.stateVersion,
    seq: 100,
    products,
    customers,
    invoices: invoices.reverse(),
    ledger,
    orders: [],
    rules: { ledger: true, crm: true, reorder: true },
    activity: [
      {
        id: 'a0',
        at: now.toISOString(),
        source: 'system',
        text: text.log.ready,
      },
    ],
  }
}
