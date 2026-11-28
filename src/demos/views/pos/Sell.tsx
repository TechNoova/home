import { useState } from 'preact/hooks'
import { formatMoney, normalize } from '../../format'
import { sell, state } from '../../store'
import type { Invoice } from '../../types'
import { CartLines } from '../../ui/CartLines'
import { inputValue } from '../../ui/input'
import { useCart } from '../../ui/useCart'
import { fill, t } from '../../text/runtime'
import { taxLabel } from '../../invoice'

/** Counter sale: tap products into a ticket, charge and invoice. */
export function Sell({ onInvoice }: { onInvoice: (invoice: Invoice) => void }) {
  const { products, customers } = state.value
  const cart = useCart(products)
  const text = t()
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
            {fill(text.pos.charged, { number: last.number, total: formatMoney(last.total) })}
          </span>
          <button type="button" class="d-btn small" onClick={() => onInvoice(last)}>
            {text.pos.seeInvoice}
          </button>
        </div>
      )}
      <div class="d-pos">
        <div>
          <div class="d-toolbar">
            <input
              class="d-input"
              type="search"
              placeholder={text.pos.searchProduct}
              aria-label={text.pos.searchProduct}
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
                    {product.stock === 0 ? text.pos.soldOut : fill(text.pos.available, { count: left })}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <form class="d-ticket" onSubmit={checkout} aria-label={text.pos.ticketLabel}>
          <span class="d-label">{text.pos.ticket}</span>
          <CartLines lines={cart.lines} empty={text.pos.ticketEmpty} onQty={setQty} />
          <label class="d-field">
            <span>{text.common.customer}</span>
            <input
              class="d-input"
              list="d-customers"
              placeholder={text.pos.customerPlaceholder}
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
            <span class="d-sub">{text.common.subtotal}</span>
            <span class="d-num">{formatMoney(cart.totals.subtotal)}</span>
            <span class="d-sub">{taxLabel()}</span>
            <span class="d-num">{formatMoney(cart.totals.tax)}</span>
            <span class="grand">{text.common.total}</span>
            <span class="grand d-num">{formatMoney(cart.totals.total)}</span>
          </div>
          {error && (
            <p class="d-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" class="d-btn primary" disabled={cart.lines.length === 0}>
            {text.pos.charge}
          </button>
        </form>
      </div>
    </>
  )
}
