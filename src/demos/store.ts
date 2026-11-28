import { computed, effect, signal } from '@preact/signals'
import { normalize } from './format'
import { STATE_VERSION, createSeed, invoiceNumber, invoiceTotals } from './seed'
import type {
  Activity,
  CartLine,
  Channel,
  Customer,
  DemoState,
  EntryType,
  Invoice,
  LedgerEntry,
  Product,
  PurchaseOrder,
  Result,
  RuleId,
  Stage,
} from './types'

/**
 * One in-browser "business" shared by every demo.
 * A sale in the POS or the shop updates stock, CRM, accounting and the dashboard,
 * through the same automation rules a real system would run on the server.
 */

const STORAGE_KEY = 'technova-demo'
const ACTIVITY_LIMIT = 40
const REORDER_MULTIPLIER = 3

export const RULE_LABELS: Record<RuleId, { title: string; trigger: string; action: string }> = {
  ledger: {
    title: 'Venta → Contabilidad',
    trigger: 'Cuando se emite una factura',
    action: 'registra el ingreso en contabilidad',
  },
  crm: {
    title: 'Venta → CRM',
    trigger: 'Cuando compra alguien',
    action: 'crea o actualiza su ficha y lo pasa a «Cliente»',
  },
  reorder: {
    title: 'Stock bajo → Orden de compra',
    trigger: 'Cuando un producto baja de su mínimo',
    action: 'genera la orden de compra al proveedor',
  },
}

function load(): DemoState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as DemoState
      if (parsed.version === STATE_VERSION) return parsed
    }
  } catch {
    // Storage blocked or corrupt: start from the seed.
  }
  return createSeed()
}

export const state = signal<DemoState>(createSeed())
let hydrated = false

/** Reads the saved state once the island is in the browser. */
export function hydrate(): void {
  if (hydrated) return
  hydrated = true
  state.value = load()
  effect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.value))
    } catch {
      // Private mode: the demo still works, it just does not persist.
    }
  })
}

/* ---------- Derived data ---------- */

export const lowStock = computed(() => state.value.products.filter((product) => product.stock <= product.min))
export const openOrders = computed(() => state.value.orders.filter((order) => order.status === 'open'))
export const categories = computed(() => [...new Set(state.value.products.map((product) => product.category))])

/* ---------- Helpers ---------- */

type Draft = DemoState

function nextId(draft: Draft, prefix: string): string {
  draft.seq += 1
  return `${prefix}${draft.seq}`
}

function log(draft: Draft, source: Activity['source'], text: string): void {
  draft.activity = [{ id: nextId(draft, 'a'), at: new Date().toISOString(), source, text }, ...draft.activity].slice(
    0,
    ACTIVITY_LIMIT,
  )
}

function update(mutate: (draft: Draft) => void): void {
  const draft = structuredClone(state.value)
  mutate(draft)
  state.value = draft
}

function createReorder(draft: Draft, product: Product): void {
  const alreadyOpen = draft.orders.some((order) => order.productId === product.id && order.status === 'open')
  if (alreadyOpen) return
  const qty = Math.max(product.min * REORDER_MULTIPLIER - product.stock, product.min)
  const order: PurchaseOrder = {
    id: nextId(draft, 'o'),
    number: `OC-${String(draft.orders.length + 1).padStart(3, '0')}`,
    productId: product.id,
    productName: product.name,
    qty,
    cost: qty * product.cost,
    status: 'open',
    createdAt: new Date().toISOString(),
  }
  draft.orders = [order, ...draft.orders]
  log(draft, 'reorder', `${order.number}: ${qty} × ${product.name} (stock ${product.stock}, mínimo ${product.min}).`)
}

function findCustomerByName(draft: Draft, name: string): Customer | undefined {
  const key = normalize(name)
  return draft.customers.find((customer) => normalize(customer.name) === key)
}

/* ---------- Sales ---------- */

export function sell(customerName: string, cart: CartLine[], channel: Channel): Result<Invoice> {
  const name = customerName.trim()
  if (!name) return { ok: false, error: 'Indica el nombre del cliente.' }
  if (cart.length === 0) return { ok: false, error: 'Añade al menos un producto.' }

  const current = state.value
  for (const line of cart) {
    const product = current.products.find((item) => item.id === line.productId)
    if (!product) return { ok: false, error: 'Un producto ya no existe.' }
    if (line.qty <= 0) return { ok: false, error: `Cantidad no válida para ${product.name}.` }
    if (line.qty > product.stock) return { ok: false, error: `Solo quedan ${product.stock} de ${product.name}.` }
  }

  let invoice: Invoice | undefined
  update((draft) => {
    const lines = cart.map((line) => {
      const product = draft.products.find((item) => item.id === line.productId) as Product
      product.stock -= line.qty
      return { productId: product.id, name: product.name, qty: line.qty, price: product.price }
    })

    let customer = findCustomerByName(draft, name)
    if (draft.rules.crm) {
      if (!customer) {
        customer = {
          id: nextId(draft, 'c'),
          name,
          company: '',
          phone: '',
          stage: 'customer',
          createdAt: new Date().toISOString(),
          notes: [],
        }
        draft.customers = [customer, ...draft.customers]
        log(draft, 'crm', `Nueva ficha de cliente: ${name}.`)
      } else if (customer.stage !== 'customer') {
        customer.stage = 'customer'
        log(draft, 'crm', `${customer.name} pasa a «Cliente» tras su compra.`)
      }
    }

    const number = invoiceNumber(draft.invoices.length + 1)
    invoice = {
      id: nextId(draft, 'i'),
      number,
      date: new Date().toISOString(),
      customerId: customer?.id ?? '',
      customerName: customer?.name ?? name,
      lines,
      channel,
      ...invoiceTotals(lines),
    }
    draft.invoices = [invoice, ...draft.invoices]
    log(draft, 'system', `${number} emitida (${channel === 'web' ? 'tienda online' : 'punto de venta'}).`)

    if (draft.rules.ledger) {
      draft.ledger = [
        {
          id: nextId(draft, 'l'),
          date: invoice.date,
          concept: `Venta ${number}`,
          category: channel === 'web' ? 'Ventas online' : 'Ventas tienda',
          amount: invoice.total,
          type: 'income',
          ref: number,
        },
        ...draft.ledger,
      ]
      log(draft, 'ledger', `Ingreso de ${number} registrado en contabilidad.`)
    }

    if (draft.rules.reorder) {
      for (const line of lines) {
        const product = draft.products.find((item) => item.id === line.productId)
        if (product && product.stock <= product.min) createReorder(draft, product)
      }
    }
  })

  return invoice ? { ok: true, value: invoice } : { ok: false, error: 'No se pudo crear la factura.' }
}

/* ---------- Inventory ---------- */

export interface ProductInput {
  name: string
  category: string
  stock: number
  min: number
  price: number
  cost: number
}

export function addProduct(input: ProductInput): Result<Product> {
  const name = input.name.trim()
  if (!name) return { ok: false, error: 'El producto necesita un nombre.' }
  if (input.price <= 0) return { ok: false, error: 'El precio debe ser mayor que cero.' }
  if (input.stock < 0 || input.min < 0) return { ok: false, error: 'Las cantidades no pueden ser negativas.' }

  let product: Product | undefined
  update((draft) => {
    const id = nextId(draft, 'p')
    product = {
      id,
      sku: `NEW-${id.slice(1)}`,
      name,
      category: input.category.trim() || 'General',
      stock: input.stock,
      min: input.min,
      price: input.price,
      cost: input.cost > 0 ? input.cost : Math.round(input.price * 0.5),
    }
    draft.products = [...draft.products, product]
    log(draft, 'system', `Producto creado: ${name}.`)
  })
  return product ? { ok: true, value: product } : { ok: false, error: 'No se pudo crear el producto.' }
}

export function adjustStock(productId: string, delta: number): void {
  update((draft) => {
    const product = draft.products.find((item) => item.id === productId)
    if (!product) return
    product.stock = Math.max(0, product.stock + delta)
    if (draft.rules.reorder && delta < 0 && product.stock <= product.min) createReorder(draft, product)
  })
}

export function removeProduct(productId: string): void {
  update((draft) => {
    const product = draft.products.find((item) => item.id === productId)
    if (!product) return
    draft.products = draft.products.filter((item) => item.id !== productId)
    draft.orders = draft.orders.filter((order) => order.productId !== productId || order.status === 'received')
    log(draft, 'system', `Producto eliminado: ${product.name}.`)
  })
}

export function requestReorder(productId: string): void {
  update((draft) => {
    const product = draft.products.find((item) => item.id === productId)
    if (product) createReorder(draft, product)
  })
}

export function receiveOrder(orderId: string): void {
  update((draft) => {
    const order = draft.orders.find((item) => item.id === orderId)
    if (!order || order.status === 'received') return
    order.status = 'received'
    const product = draft.products.find((item) => item.id === order.productId)
    if (product) product.stock += order.qty
    log(draft, 'system', `${order.number} recibida: +${order.qty} ${order.productName}.`)
    if (draft.rules.ledger) {
      draft.ledger = [
        {
          id: nextId(draft, 'l'),
          date: new Date().toISOString(),
          concept: `Compra ${order.number}`,
          category: 'Proveedores',
          amount: order.cost,
          type: 'expense',
          ref: order.number,
        },
        ...draft.ledger,
      ]
      log(draft, 'ledger', `Gasto de ${order.number} registrado en contabilidad.`)
    }
  })
}

/* ---------- CRM ---------- */

export interface CustomerInput {
  name: string
  company: string
  phone: string
  stage: Stage
}

export function addCustomer(input: CustomerInput): Result<Customer> {
  const name = input.name.trim()
  if (!name) return { ok: false, error: 'El contacto necesita un nombre.' }
  if (findCustomerByName(state.value, name)) return { ok: false, error: `${name} ya está en el CRM.` }

  let customer: Customer | undefined
  update((draft) => {
    customer = {
      id: nextId(draft, 'c'),
      name,
      company: input.company.trim(),
      phone: input.phone.trim(),
      stage: input.stage,
      createdAt: new Date().toISOString(),
      notes: [],
    }
    draft.customers = [customer, ...draft.customers]
    log(draft, 'system', `Contacto añadido al CRM: ${name}.`)
  })
  return customer ? { ok: true, value: customer } : { ok: false, error: 'No se pudo crear el contacto.' }
}

export function setStage(customerId: string, stage: Stage): void {
  update((draft) => {
    const customer = draft.customers.find((item) => item.id === customerId)
    if (customer) customer.stage = stage
  })
}

export function addNote(customerId: string, text: string): void {
  const clean = text.trim()
  if (!clean) return
  update((draft) => {
    const customer = draft.customers.find((item) => item.id === customerId)
    if (customer) customer.notes = [{ at: new Date().toISOString(), text: clean }, ...customer.notes]
  })
}

/* ---------- Accounting ---------- */

export interface EntryInput {
  concept: string
  category: string
  amount: number
  type: EntryType
}

export function addEntry(input: EntryInput): Result<LedgerEntry> {
  const concept = input.concept.trim()
  if (!concept) return { ok: false, error: 'Escribe un concepto.' }
  if (!(input.amount > 0)) return { ok: false, error: 'El importe debe ser mayor que cero.' }

  let entry: LedgerEntry | undefined
  update((draft) => {
    entry = {
      id: nextId(draft, 'l'),
      date: new Date().toISOString(),
      concept,
      category: input.category.trim() || 'General',
      amount: Math.round(input.amount),
      type: input.type,
      ref: '',
    }
    draft.ledger = [entry, ...draft.ledger]
  })
  return entry ? { ok: true, value: entry } : { ok: false, error: 'No se pudo registrar el movimiento.' }
}

export function removeEntry(entryId: string): void {
  update((draft) => {
    draft.ledger = draft.ledger.filter((entry) => entry.id !== entryId)
  })
}

/* ---------- Automations ---------- */

export function toggleRule(rule: RuleId): void {
  update((draft) => {
    draft.rules[rule] = !draft.rules[rule]
    log(draft, 'system', `Regla «${RULE_LABELS[rule].title}» ${draft.rules[rule] ? 'activada' : 'desactivada'}.`)
  })
}

export function resetDemo(): void {
  state.value = createSeed()
}
