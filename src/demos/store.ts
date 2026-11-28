/**
 * One in-browser "business" shared by every demo.
 * A sale in the POS or the shop updates stock, CRM, accounting and the dashboard,
 * through the same automation rules a real system would run on the server.
 * Views import from here; the logic lives in state/.
 */

export { categories, hydrate, lowStock, openOrders, resetDemo, state } from './state/core'
export { RULE_LABELS, toggleRule } from './state/rules'
export { sell } from './state/sales'
export { addProduct, adjustStock, receiveOrder, removeProduct, requestReorder } from './state/inventory'
export type { ProductInput } from './state/inventory'
export { addCustomer, addNote, setStage } from './state/crm'
export type { CustomerInput } from './state/crm'
export { addEntry, removeEntry } from './state/accounting'
export type { EntryInput } from './state/accounting'
