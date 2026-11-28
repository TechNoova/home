import { computed, effect, signal } from '@preact/signals'
import { DEMO } from '@/constants'
import { normalize } from '../format'
import { createSeed } from '../seed'
import type { Activity, Customer, DemoState } from '../types'
import { demoLang } from '../text/runtime'

/**
 * State core of the demo business: the signal, persistence, derived data and the
 * draft helpers every action module uses to change it.
 */

/** Each language keeps its own demo business, with its own product names. */
function storageKey(): string {
  return `${DEMO.storageKey}-${demoLang()}`
}

function load(): DemoState {
  try {
    const raw = localStorage.getItem(storageKey())
    if (raw) {
      const parsed = JSON.parse(raw) as DemoState
      if (parsed.version === DEMO.stateVersion) return parsed
    }
  } catch {
    // Storage blocked or corrupt: start from the seed.
  }
  return createSeed()
}

const EMPTY: DemoState = {
  version: DEMO.stateVersion,
  seq: 0,
  products: [],
  customers: [],
  invoices: [],
  ledger: [],
  orders: [],
  rules: { ledger: true, crm: true, reorder: true },
  activity: [],
}

export const state = signal<DemoState>(EMPTY)
let seeded = false
let hydrated = false

/** Builds the seed in the page language. Called once the island has installed its text. */
export function seedState(): void {
  if (seeded) return
  seeded = true
  state.value = createSeed()
}

/** Reads the saved state once the island is in the browser. */
export function hydrate(): void {
  if (hydrated) return
  hydrated = true
  state.value = load()
  effect(() => {
    try {
      localStorage.setItem(storageKey(), JSON.stringify(state.value))
    } catch {
      // Private mode: the demo still works, it just does not persist.
    }
  })
}

/* Derived data */

export const lowStock = computed(() => state.value.products.filter((product) => product.stock <= product.min))
export const openOrders = computed(() => state.value.orders.filter((order) => order.status === 'open'))
export const categories = computed(() => [...new Set(state.value.products.map((product) => product.category))])

export type Draft = DemoState

export function nextId(draft: Draft, prefix: string): string {
  draft.seq += 1
  return `${prefix}${draft.seq}`
}

export function log(draft: Draft, source: Activity['source'], text: string): void {
  draft.activity = [{ id: nextId(draft, 'a'), at: new Date().toISOString(), source, text }, ...draft.activity].slice(
    0,
    DEMO.activityLimit,
  )
}

export function update(mutate: (draft: Draft) => void): void {
  const draft = structuredClone(state.value)
  mutate(draft)
  state.value = draft
}

export function findCustomerByName(draft: Draft, name: string): Customer | undefined {
  const key = normalize(name)
  return draft.customers.find((customer) => normalize(customer.name) === key)
}

export function resetDemo(): void {
  state.value = createSeed()
}
