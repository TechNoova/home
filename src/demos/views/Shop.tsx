import { useState } from 'preact/hooks'
import { formatMoney } from '../format'
import { STORE_NAME } from '../invoice'
import { invoiceTotals } from '../seed'
import { categories, sell, state } from '../store'
import type { CartLine, Invoice } from '../types'

const ICONS: Record<string, string> = {
  Café: 'M12 3c4 0 6 4 6 9s-2 9-6 9-6-4-6-9 2-9 6-9Zm0 0c-1.5 3-1.5 6 0 9s1.5 6 0 9',
  Accesorios: 'M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V8Zm11 2h1.5a2.5 2.5 0 0 1 0 5H16M8 3v2M11 3v2M14 3v2',
  Barismo: 'M7 21h10M8 21l1-12h6l1 12M9 9V5h6v4M15 6h3v3',
}
const DEFAULT_ICON = 'M4 7l8-4 8 4-8 4-8-4Zm0 0v10l8 4 8-4V7'

export function Shop() {
  const { products } = state.value
  const [category, setCategory] = useState('')
  const [cart, setCart] = useState<CartLine[]>([])
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [order, setOrder] = useState<Invoice | null>(null)

  const byId = new Map(products.map((product) => [product.id, product]))
  const visible = products.filter((product) => !category || product.category === category)
  const lines = cart.flatMap((line) => {
    const product = byId.get(line.productId)
    return product ? [{ productId: product.id, name: product.name, qty: line.qty, price: product.price }] : []
  })
  const totals = invoiceTotals(lines)
  const count = lines.reduce((sum, line) => sum + line.qty, 0)
  const qtyOf = (productId: string) => cart.find((line) => line.productId === productId)?.qty ?? 0

  const setQty = (productId: string, qty: number) => {
    const product = byId.get(productId)
    if (!product) return
    const clamped = Math.min(qty, product.stock)
    setCart((current) => {
      const rest = current.filter((line) => line.productId !== productId)
      return clamped > 0 ? [...rest, { productId, qty: clamped }] : rest
    })
    setOrder(null)
    setError('')
  }

  const checkout = (event: Event) => {
    event.preventDefault()
    const result = sell(name, cart, 'web')
    if (!result.ok) {
      setError(result.error)
      return
    }
    setOrder(result.value)
    setCart([])
    setName('')
  }

  return (
    <>
      <div class="d-head">
        <h3>{STORE_NAME} · tienda online</h3>
        <div class="d-segment" role="group" aria-label="Categoría">
          <button type="button" aria-pressed={category === ''} onClick={() => setCategory('')}>
            Todo
          </button>
          {categories.value.map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>
      </div>

      {order && (
        <div class="d-toast" role="status">
          <span>
            Pedido {order.number} confirmado por {formatMoney(order.total)}. Ya aparece en el punto de venta, el CRM y
            la contabilidad.
          </span>
        </div>
      )}

      <div class="d-pos">
        <div class="d-shop">
          {visible.map((product) => {
            const available = product.stock - qtyOf(product.id)
            return (
              <article key={product.id} class="d-card">
                <div class="d-thumb" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
                    <path d={ICONS[product.category] ?? DEFAULT_ICON} />
                  </svg>
                </div>
                <strong>{product.name}</strong>
                <span class="d-money">{formatMoney(product.price)}</span>
                <span class="d-sub">{product.stock === 0 ? 'Sin existencias' : `${product.stock} disponibles`}</span>
                <button
                  type="button"
                  class="d-btn small"
                  disabled={available <= 0}
                  onClick={() => setQty(product.id, qtyOf(product.id) + 1)}
                >
                  {qtyOf(product.id) ? `En el carrito (${qtyOf(product.id)})` : 'Añadir al carrito'}
                </button>
              </article>
            )
          })}
        </div>

        <form class="d-ticket" onSubmit={checkout} aria-label="Carrito">
          <span class="d-label">Carrito · {count} {count === 1 ? 'artículo' : 'artículos'}</span>
          {lines.length === 0 ? (
            <p class="d-sub">Tu carrito está vacío.</p>
          ) : (
            <ul class="d-list">
              {lines.map((line) => (
                <li key={line.productId}>
                  <span>
                    {line.name}
                    <span class="d-sub">{formatMoney(line.price * line.qty)}</span>
                  </span>
                  <span class="d-step">
                    <button type="button" aria-label={`Quitar uno de ${line.name}`} onClick={() => setQty(line.productId, line.qty - 1)}>
                      −
                    </button>
                    <output>{line.qty}</output>
                    <button type="button" aria-label={`Añadir uno de ${line.name}`} onClick={() => setQty(line.productId, line.qty + 1)}>
                      +
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <div class="d-totals">
            <span class="grand">Total</span>
            <span class="grand d-num">{formatMoney(totals.total)}</span>
            <span class="d-sub">IVA incluido</span>
          </div>
          <label class="d-field">
            <span>Tu nombre</span>
            <input
              class="d-input"
              autoComplete="off"
              placeholder="Para el pedido"
              value={name}
              onInput={(event) => setName((event.currentTarget as HTMLInputElement).value)}
            />
          </label>
          {error && (
            <p class="d-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" class="d-btn primary" disabled={lines.length === 0}>
            Confirmar pedido
          </button>
        </form>
      </div>
    </>
  )
}
