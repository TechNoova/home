import { DEMO } from '@/constants'
import type { Product, PurchaseOrder, RuleId } from '../types'
import { type Draft, log, nextId, update } from './core'

/** Automation rules: what runs on its own after a sale or a stock change. */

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
  log(draft, 'reorder', `${order.number}: ${qty} × ${product.name} (stock ${product.stock}, mínimo ${product.min}).`)
}

export function toggleRule(rule: RuleId): void {
  update((draft) => {
    draft.rules[rule] = !draft.rules[rule]
    log(draft, 'system', `Regla «${RULE_LABELS[rule].title}» ${draft.rules[rule] ? 'activada' : 'desactivada'}.`)
  })
}
