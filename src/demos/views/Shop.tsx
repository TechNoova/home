import { useState } from 'preact/hooks'
import { formatMoney } from '../format'
import { storeName } from '../invoice'
import { categories, sell, state } from '../store'
import type { Invoice } from '../types'
import { CartLines } from '../ui/CartLines'
import { inputValue } from '../ui/input'
import { useCart } from '../ui/useCart'
import { fill, t } from '../text/runtime'
import type { DemoText } from '../text/es'

/** Line icons per seed category key; the shop looks them up by the translated category name. */
const ICONS: Record<keyof DemoText['seed']['categories'], string> = {
  coffee: 'M12 3c4 0 6 4 6 9s-2 9-6 9-6-4-6-9 2-9 6-9Zm0 0c-1.5 3-1.5 6 0 9s1.5 6 0 9',
  accessories: 'M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V8Zm11 2h1.5a2.5 2.5 0 0 1 0 5H16M8 3v2M11 3v2M14 3v2',
  brewing: 'M7 21h10M8 21l1-12h6l1 12M9 9V5h6v4M15 6h3v3',
}
const DEFAULT_ICON = 'M4 7l8-4 8 4-8 4-8-4Zm0 0v10l8 4 8-4V7'

/** Online storefront: same products and stock as the POS. */
export function Shop() {
  const { products } = state.value
  const [category, setCategory] = useState('')
  const cart = useCart(products)
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [order, setOrder] = useState<Invoice | null>(null)
  const text = t()
  const iconByCategory = new Map(
    (Object.keys(ICONS) as (keyof typeof ICONS)[]).map((key) => [text.seed.categories[key], ICONS[key]]),
  )

  const visible = products.filter((product) => !category || product.category === category)

  const setQty = (productId: string, qty: number) => {
    cart.setQty(productId, qty)
    setOrder(null)
    setError('')
  }

  const checkout = (event: Event) => {
    event.preventDefault()
    const result = sell(name, cart.cart, 'web')
    if (!result.ok) {
      setError(result.error)
      return
    }
    setOrder(result.value)
    cart.clear()
    setName('')
  }

  return (
    <>
      <div class="d-head">
        <h3>{fill(text.shop.title, { store: storeName() })}</h3>
        <div class="d-segment" role="group" aria-label={text.shop.categoryLabel}>
          <button type="button" aria-pressed={category === ''} onClick={() => setCategory('')}>
            {text.common.all}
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
            {fill(text.shop.confirmed, { number: order.number, total: formatMoney(order.total) })}
          </span>
        </div>
      )}

      <div class="d-pos">
        <div class="d-shop">
          {visible.map((product) => {
            const available = product.stock - cart.qtyOf(product.id)
            return (
              <article key={product.id} class="d-card">
                <div class="d-thumb" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
                    <path d={iconByCategory.get(product.category) ?? DEFAULT_ICON} />
                  </svg>
                </div>
                <strong>{product.name}</strong>
                <span class="d-money">{formatMoney(product.price)}</span>
                <span class="d-sub">{product.stock === 0 ? text.shop.noStock : fill(text.shop.available, { count: product.stock })}</span>
                <button
                  type="button"
                  class="d-btn small"
                  disabled={available <= 0}
                  onClick={() => setQty(product.id, cart.qtyOf(product.id) + 1)}
                >
                  {cart.qtyOf(product.id) ? fill(text.shop.inCart, { count: cart.qtyOf(product.id) }) : text.shop.addToCart}
                </button>
              </article>
            )
          })}
        </div>

        <form class="d-ticket" onSubmit={checkout} aria-label={text.shop.cartLabel}>
          <span class="d-label">{fill(text.shop.cart, { count: cart.count })}</span>
          <CartLines lines={cart.lines} empty={text.shop.cartEmpty} onQty={setQty} />
          <div class="d-totals">
            <span class="grand">{text.common.total}</span>
            <span class="grand d-num">{formatMoney(cart.totals.total)}</span>
            <span class="d-sub">{text.common.taxIncluded}</span>
          </div>
          <label class="d-field">
            <span>{text.shop.yourName}</span>
            <input
              class="d-input"
              autoComplete="off"
              placeholder={text.shop.forOrder}
              value={name}
              onInput={(event) => setName(inputValue(event))}
            />
          </label>
          {error && (
            <p class="d-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" class="d-btn primary" disabled={cart.lines.length === 0}>
            {text.shop.confirm}
          </button>
        </form>
      </div>
    </>
  )
}
