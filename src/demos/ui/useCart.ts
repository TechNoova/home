import { useState } from 'preact/hooks'
import { invoiceTotals } from '../seed'
import type { CartLine, InvoiceLine, Product } from '../types'

/** Cart shared by the POS ticket and the shop: quantities never exceed stock. */
export function useCart(products: Product[]) {
  const [cart, setCart] = useState<CartLine[]>([])
  const byId = new Map(products.map((product) => [product.id, product]))

  const lines: InvoiceLine[] = cart.flatMap((line) => {
    const product = byId.get(line.productId)
    return product ? [{ productId: product.id, name: product.name, qty: line.qty, price: product.price }] : []
  })

  const qtyOf = (productId: string): number => cart.find((line) => line.productId === productId)?.qty ?? 0

  const setQty = (productId: string, qty: number): void => {
    const product = byId.get(productId)
    if (!product) return
    const clamped = Math.min(qty, product.stock)
    setCart((current) => {
      if (clamped <= 0) return current.filter((line) => line.productId !== productId)
      if (current.some((line) => line.productId === productId)) {
        return current.map((line) => (line.productId === productId ? { ...line, qty: clamped } : line))
      }
      return [...current, { productId, qty: clamped }]
    })
  }

  return {
    cart,
    lines,
    totals: invoiceTotals(lines),
    count: lines.reduce((sum, line) => sum + line.qty, 0),
    qtyOf,
    setQty,
    clear: () => setCart([]),
  }
}
