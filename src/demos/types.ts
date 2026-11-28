export interface Product {
  id: string
  sku: string
  name: string
  category: string
  stock: number
  min: number
  price: number
  cost: number
}

export type Stage = 'lead' | 'proposal' | 'customer' | 'inactive'

export interface Note {
  at: string
  text: string
}

export interface Customer {
  id: string
  name: string
  company: string
  phone: string
  stage: Stage
  createdAt: string
  notes: Note[]
}

export interface InvoiceLine {
  productId: string
  name: string
  qty: number
  price: number
}

export type Channel = 'pos' | 'web'

export interface Invoice {
  id: string
  number: string
  date: string
  customerId: string
  customerName: string
  lines: InvoiceLine[]
  subtotal: number
  tax: number
  total: number
  channel: Channel
}

export type EntryType = 'income' | 'expense'

export interface LedgerEntry {
  id: string
  date: string
  concept: string
  category: string
  amount: number
  type: EntryType
  ref: string
}

export interface PurchaseOrder {
  id: string
  number: string
  productId: string
  productName: string
  qty: number
  cost: number
  status: 'open' | 'received'
  createdAt: string
}

export type RuleId = 'ledger' | 'crm' | 'reorder'

export interface Activity {
  id: string
  at: string
  source: RuleId | 'system'
  text: string
}

export interface DemoState {
  version: number
  seq: number
  products: Product[]
  customers: Customer[]
  invoices: Invoice[]
  ledger: LedgerEntry[]
  orders: PurchaseOrder[]
  rules: Record<RuleId, boolean>
  activity: Activity[]
}

export interface CartLine {
  productId: string
  qty: number
}

export type Result<T> = { ok: true; value: T } | { ok: false; error: string }
