import { DEMO } from '@/constants'
import type { Product, Result } from '../types'
import { log, nextId, update } from './core'
import { createReorder } from './rules'

/** Products, stock and purchase orders. */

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
      cost: input.cost > 0 ? input.cost : Math.round(input.price * DEMO.defaultCostRatio),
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
