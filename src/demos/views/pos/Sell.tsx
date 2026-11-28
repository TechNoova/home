import { useState } from 'preact/hooks'
import { DEMO } from '@/constants'
import { formatMoney, normalize } from '../../format'
import { sell, state } from '../../store'
import type { Invoice } from '../../types'
import { CartLines } from '../../ui/CartLines'
import { inputValue } from '../../ui/input'
import { useCart } from '../../ui/useCart'

/** Counter sale: tap products into a ticket, charge and invoice. */
export function Sell({ onInvoice }: { onInvoice: (invoice: Invoice) => void }) {
  const { products, customers } = state.value
  const cart = useCart(products)
  const [customer, setCustomer] = useState('')
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  const [last, setLast] = useState<Invoice | null>(null)

  const visible = products.filter((product) => normalize(product.name).includes(normalize(query)))

  const setQty = (productId: string, qty: number) => {
    cart.setQty(productId, qty)
    setError('')
  }

  const checkout = (event: Event) => {
    event.preventDefault()
    const result = sell(customer, cart.cart, 'pos')
    if (!result.ok) {
      setError(result.error)
      return
    }
    cart.clear()
    setCustomer('')
    setError('')
    setLast(result.value)
  }

  return (
    <>
      {last && (
        <div class="d-toast" role="status">
          <span>
            {last.number} cobrada por {formatMoney(last.total)}. Stock, CRM y contabilidad actualizados.
          </span>
          <button type="button" class="d-btn small" onClick={() => onInvoice(last)}>
            Ver factura
          </button>
        </div>
      )}
      <div class="d-pos">
        <div>
          <div class="d-toolbar">
            <input
              class="d-input"
              type="search"
              placeholder="Buscar producto"
              aria-label="Buscar producto"
              value={query}
              onInput={(event) => setQuery(inputValue(event))}
            />
          </div>
          <div class="d-products">
            {visible.map((product) => {
              const left = product.stock - cart.qtyOf(product.id)
              return (
                <button
                  key={product.id}
                  type="button"
                  class="d-product"
                  disabled={left <= 0}
                  onClick={() => setQty(product.id, cart.qtyOf(product.id) + 1)}
                >
                  <strong>{product.name}</strong>
                  <span class="d-money">{formatMoney(product.price)}</span>
                  <span class={`d-badge ${product.stock <= product.min ? 'warn' : ''}`}>
                    {product.stock === 0 ? 'Agotado' : `${left} disp.`}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <form class="d-ticket" onSubmit={checkout} aria-label="Ticket de venta">
          <span class="d-label">Ticket</span>
          <CartLines lines={cart.lines} empty="Toca un producto para añadirlo." onQty={setQty} />
          <label class="d-field">
            <span>Cliente</span>
            <input
              class="d-input"
              list="d-customers"
              placeholder="Nombre del cliente"
              value={customer}
              onInput={(event) => setCustomer(inputValue(event))}
            />
            <datalist id="d-customers">
              {customers.map((item) => (
                <option key={item.id} value={item.name} />
              ))}
            </datalist>
          </label>
          <div class="d-totals">
            <span class="d-sub">Subtotal</span>
            <span class="d-num">{formatMoney(cart.totals.subtotal)}</span>
            <span class="d-sub">IVA {DEMO.taxRate * 100} %</span>
            <span class="d-num">{formatMoney(cart.totals.tax)}</span>
            <span class="grand">Total</span>
            <span class="grand d-num">{formatMoney(cart.totals.total)}</span>
          </div>
          {error && (
            <p class="d-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" class="d-btn primary" disabled={cart.lines.length === 0}>
            Cobrar y facturar
          </button>
        </form>
      </div>
    </>
  )
}
