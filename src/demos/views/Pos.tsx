import { useState } from 'preact/hooks'
import { TAX_RATE, formatDate, formatMoney, normalize } from '../format'
import { invoiceTotals } from '../seed'
import { addProduct, adjustStock, categories, removeProduct, sell, state } from '../store'
import type { CartLine, Invoice } from '../types'
import { InvoiceDialog } from './InvoiceDialog'

type View = 'sell' | 'stock' | 'invoices'

const VIEWS: { id: View; label: string }[] = [
  { id: 'sell', label: 'Vender' },
  { id: 'stock', label: 'Inventario' },
  { id: 'invoices', label: 'Facturas' },
]

const value = (event: Event): string => (event.currentTarget as HTMLInputElement).value

export function Pos() {
  const [view, setView] = useState<View>('sell')
  const [open, setOpen] = useState<Invoice | null>(null)

  return (
    <>
      <div class="d-head">
        <h3>Punto de venta e inventario</h3>
        <div class="d-segment" role="group" aria-label="Sección">
          {VIEWS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={view === item.id}
              onClick={() => setView(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      {view === 'sell' && <Sell onInvoice={setOpen} />}
      {view === 'stock' && <Stock />}
      {view === 'invoices' && <Invoices onOpen={setOpen} />}
      <InvoiceDialog invoice={open} onClose={() => setOpen(null)} />
    </>
  )
}

function Sell({ onInvoice }: { onInvoice: (invoice: Invoice) => void }) {
  const { products, customers } = state.value
  const [cart, setCart] = useState<CartLine[]>([])
  const [customer, setCustomer] = useState('')
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  const [last, setLast] = useState<Invoice | null>(null)

  const byId = new Map(products.map((product) => [product.id, product]))
  const visible = products.filter((product) => normalize(product.name).includes(normalize(query)))
  const lines = cart.flatMap((line) => {
    const product = byId.get(line.productId)
    return product ? [{ productId: product.id, name: product.name, qty: line.qty, price: product.price }] : []
  })
  const totals = invoiceTotals(lines)

  const setQty = (productId: string, qty: number) => {
    const product = byId.get(productId)
    if (!product) return
    const clamped = Math.min(qty, product.stock)
    setCart((current) => {
      const rest = current.filter((line) => line.productId !== productId)
      if (clamped <= 0) return rest
      const existing = current.find((line) => line.productId === productId)
      return existing
        ? current.map((line) => (line.productId === productId ? { ...line, qty: clamped } : line))
        : [...current, { productId, qty: clamped }]
    })
    setError('')
  }
  const qtyOf = (productId: string) => cart.find((line) => line.productId === productId)?.qty ?? 0

  const checkout = (event: Event) => {
    event.preventDefault()
    const result = sell(customer, cart, 'pos')
    if (!result.ok) {
      setError(result.error)
      return
    }
    setCart([])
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
              onInput={(event) => setQuery(value(event))}
            />
          </div>
          <div class="d-products">
            {visible.map((product) => (
              <button
                key={product.id}
                type="button"
                class="d-product"
                disabled={product.stock - qtyOf(product.id) <= 0}
                onClick={() => setQty(product.id, qtyOf(product.id) + 1)}
              >
                <strong>{product.name}</strong>
                <span class="d-money">{formatMoney(product.price)}</span>
                <span class={`d-badge ${product.stock <= product.min ? 'warn' : ''}`}>
                  {product.stock === 0 ? 'Agotado' : `${product.stock - qtyOf(product.id)} disp.`}
                </span>
              </button>
            ))}
          </div>
        </div>

        <form class="d-ticket" onSubmit={checkout} aria-label="Ticket de venta">
          <span class="d-label">Ticket</span>
          {lines.length === 0 ? (
            <p class="d-sub">Toca un producto para añadirlo.</p>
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
          <label class="d-field">
            <span>Cliente</span>
            <input
              class="d-input"
              list="d-customers"
              placeholder="Nombre del cliente"
              value={customer}
              onInput={(event) => setCustomer(value(event))}
            />
            <datalist id="d-customers">
              {customers.map((item) => (
                <option key={item.id} value={item.name} />
              ))}
            </datalist>
          </label>
          <div class="d-totals">
            <span class="d-sub">Subtotal</span>
            <span class="d-num">{formatMoney(totals.subtotal)}</span>
            <span class="d-sub">IVA {TAX_RATE * 100} %</span>
            <span class="d-num">{formatMoney(totals.tax)}</span>
            <span class="grand">Total</span>
            <span class="grand d-num">{formatMoney(totals.total)}</span>
          </div>
          {error && (
            <p class="d-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" class="d-btn primary" disabled={lines.length === 0}>
            Cobrar y facturar
          </button>
        </form>
      </div>
    </>
  )
}

const EMPTY_PRODUCT = { name: '', category: '', stock: '10', min: '3', price: '' }

function Stock() {
  const { products } = state.value
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [form, setForm] = useState(EMPTY_PRODUCT)
  const [error, setError] = useState('')

  const visible = products.filter(
    (product) => normalize(product.name).includes(normalize(query)) && (!category || product.category === category),
  )

  const submit = (event: Event) => {
    event.preventDefault()
    const result = addProduct({
      name: form.name,
      category: form.category,
      stock: Number(form.stock) || 0,
      min: Number(form.min) || 0,
      price: Number(form.price) || 0,
      cost: 0,
    })
    if (!result.ok) {
      setError(result.error)
      return
    }
    setForm(EMPTY_PRODUCT)
    setError('')
  }

  const field = (key: keyof typeof EMPTY_PRODUCT) => ({
    value: form[key],
    onInput: (event: Event) => setForm({ ...form, [key]: value(event) }),
  })

  return (
    <>
      <form class="d-form" onSubmit={submit} aria-label="Nuevo producto">
        <label class="d-field wide">
          <span>Nuevo producto</span>
          <input class="d-input" placeholder="Nombre" {...field('name')} />
        </label>
        <label class="d-field">
          <span>Categoría</span>
          <input class="d-input" list="d-categories" placeholder="General" {...field('category')} />
          <datalist id="d-categories">
            {categories.value.map((item) => (
              <option key={item} value={item} />
            ))}
          </datalist>
        </label>
        <label class="d-field">
          <span>Precio</span>
          <input class="d-input" type="number" min="1" inputMode="numeric" placeholder="25000" {...field('price')} />
        </label>
        <label class="d-field">
          <span>Stock</span>
          <input class="d-input" type="number" min="0" inputMode="numeric" {...field('stock')} />
        </label>
        <label class="d-field">
          <span>Mínimo</span>
          <input class="d-input" type="number" min="0" inputMode="numeric" {...field('min')} />
        </label>
        <button type="submit" class="d-btn primary">
          Añadir
        </button>
        {error && (
          <p class="d-error" role="alert">
            {error}
          </p>
        )}
      </form>

      <div class="d-toolbar">
        <input
          class="d-input"
          type="search"
          placeholder="Buscar"
          aria-label="Buscar en inventario"
          value={query}
          onInput={(event) => setQuery(value(event))}
        />
        <select class="d-input" aria-label="Categoría" value={category} onChange={(event) => setCategory(value(event))}>
          <option value="">Todas las categorías</option>
          {categories.value.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div class="d-table-wrap">
        <table class="d-table">
          <thead>
            <tr>
              <th>Producto</th>
              <th class="d-hide-sm">Categoría</th>
              <th>Stock</th>
              <th class="d-num d-hide-sm">Precio</th>
              <th>Estado</th>
              <th>
                <span class="sr-only">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.map((product) => (
              <tr key={product.id}>
                <td>
                  {product.name}
                  <span class="d-sub d-label" style={{ display: 'block', textTransform: 'none' }}>
                    {product.sku}
                  </span>
                </td>
                <td class="d-hide-sm">{product.category}</td>
                <td>
                  <span class="d-step">
                    <button type="button" aria-label={`Restar stock de ${product.name}`} onClick={() => adjustStock(product.id, -1)}>
                      −
                    </button>
                    <output>{product.stock}</output>
                    <button type="button" aria-label={`Sumar stock de ${product.name}`} onClick={() => adjustStock(product.id, 1)}>
                      +
                    </button>
                  </span>
                </td>
                <td class="d-num d-hide-sm">{formatMoney(product.price)}</td>
                <td>
                  {product.stock === 0 ? (
                    <span class="d-badge bad">Agotado</span>
                  ) : product.stock <= product.min ? (
                    <span class="d-badge warn">Bajo (mín. {product.min})</span>
                  ) : (
                    <span class="d-badge ok">OK</span>
                  )}
                </td>
                <td class="d-num">
                  <button type="button" class="d-btn quiet" onClick={() => removeProduct(product.id)}>
                    Eliminar<span class="sr-only"> {product.name}</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && <p class="d-empty">No hay productos con ese filtro.</p>}
      </div>
    </>
  )
}

function Invoices({ onOpen }: { onOpen: (invoice: Invoice) => void }) {
  const { invoices } = state.value
  return (
    <div class="d-table-wrap">
      <table class="d-table">
        <thead>
          <tr>
            <th>Número</th>
            <th>Cliente</th>
            <th class="d-hide-sm">Fecha</th>
            <th class="d-hide-sm">Canal</th>
            <th class="d-num">Total</th>
            <th>
              <span class="sr-only">Acciones</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((invoice) => (
            <tr key={invoice.id}>
              <td class="d-money">{invoice.number}</td>
              <td>{invoice.customerName}</td>
              <td class="d-hide-sm">{formatDate(invoice.date)}</td>
              <td class="d-hide-sm">
                <span class={`d-badge ${invoice.channel === 'web' ? 'info' : ''}`}>
                  {invoice.channel === 'web' ? 'Online' : 'Tienda'}
                </span>
              </td>
              <td class="d-num">{formatMoney(invoice.total)}</td>
              <td class="d-num">
                <button type="button" class="d-btn small" onClick={() => onOpen(invoice)}>
                  Ver<span class="sr-only"> {invoice.number}</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
