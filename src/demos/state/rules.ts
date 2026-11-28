import { DEMO } from '@/constants'
import type { Product, PurchaseOrder, RuleId } from '../types'
import { type Draft, log, nextId, update } from './core'
import { fill, t } from '../text/runtime'

/** Automation rules: what runs on its own after a sale or a stock change. */

export function createReorder(draft: Draft, product: Product): void {
  const alreadyOpen = draft.orders.some((order) => order.productId === product.id && order.status === 'open')
  if (alreadyOpen) return
  const qty = Math.max(product.min * DEMO.reorderMultiplier - product.stock, product.min)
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
  log(draft, 'reorder', fill(t().log.reorder, { number: order.number, qty, name: product.name, stock: product.stock, min: product.min }))
}

export function toggleRule(rule: RuleId): void {
  update((draft) => {
    draft.rules[rule] = !draft.rules[rule]
    const title = t().automation.rule[rule].title
    log(draft, 'system', fill(draft.rules[rule] ? t().log.ruleOn : t().log.ruleOff, { title }))
  })
}
