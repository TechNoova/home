import { useState } from 'preact/hooks'
import { formatMoney, normalize } from '../../format'
import { addProduct, adjustStock, categories, removeProduct, state } from '../../store'
import type { Product } from '../../types'
import { inputValue } from '../../ui/input'
import { Stepper } from '../../ui/Stepper'
import { fill, t } from '../../text/runtime'

/** Inventory: add products, adjust stock and see what is running low. */
export function Stock() {
  const { products } = state.value
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const text = t()

  const visible = products.filter(
    (product) => normalize(product.name).includes(normalize(query)) && (!category || product.category === category),
  )

  return (
    <>
      <ProductForm />
      <div class="d-toolbar">
        <input
          class="d-input"
          type="search"
          placeholder={text.common.search}
          aria-label={text.stock.searchLabel}
          value={query}
          onInput={(event) => setQuery(inputValue(event))}
        />
        <select class="d-input" aria-label={text.common.category} value={category} onChange={(event) => setCategory(inputValue(event))}>
          <option value="">{text.common.allCategories}</option>
          {categories.value.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div class="d-table-wrap" data-lenis-prevent>
        <table class="d-table">
          <thead>
            <tr>
              <th>{text.common.product}</th>
              <th class="d-hide-sm">{text.common.category}</th>
              <th>{text.stock.stock}</th>
              <th class="d-num d-hide-sm">{text.stock.price}</th>
              <th>{text.stock.state}</th>
              <th>
                <span class="sr-only">{text.common.actions}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.map((product) => (
              <StockRow key={product.id} product={product} />
            ))}
          </tbody>
        </table>
        {visible.length === 0 && <p class="d-empty">{text.stock.empty}</p>}
      </div>
    </>
  )
}

function StockRow({ product }: { product: Product }) {
  const text = t()
  return (
    <tr>
      <td>
        {product.name}
        <span class="d-sub">{product.sku}</span>
      </td>
      <td class="d-hide-sm">{product.category}</td>
      <td>
        <Stepper name={product.name} value={product.stock} onChange={(next) => adjustStock(product.id, next - product.stock)} />
      </td>
      <td class="d-num d-hide-sm">{formatMoney(product.price)}</td>
      <td>
        <StockBadge product={product} />
      </td>
      <td class="d-num">
        <button type="button" class="d-btn quiet" onClick={() => removeProduct(product.id)}>
          {text.common.remove}<span class="sr-only"> {product.name}</span>
        </button>
      </td>
    </tr>
  )
}

function StockBadge({ product }: { product: Product }) {
  const text = t()
  if (product.stock === 0) return <span class="d-badge bad">{text.pos.soldOut}</span>
  if (product.stock <= product.min) return <span class="d-badge warn">{fill(text.stock.low, { min: product.min })}</span>
  return <span class="d-badge ok">{text.stock.ok}</span>
}

const EMPTY_PRODUCT = { name: '', category: '', stock: '10', min: '3', price: '' }

function ProductForm() {
  const [form, setForm] = useState(EMPTY_PRODUCT)
  const [error, setError] = useState('')
  const text = t()

  const field = (key: keyof typeof EMPTY_PRODUCT) => ({
    value: form[key],
    onInput: (event: Event) => setForm({ ...form, [key]: inputValue(event) }),
  })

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

  return (
    <form class="d-form" onSubmit={submit} aria-label={text.stock.newProduct}>
      <label class="d-field wide">
        <span>{text.stock.newProduct}</span>
        <input class="d-input" placeholder={text.stock.name} {...field('name')} />
      </label>
      <label class="d-field">
        <span>{text.common.category}</span>
        <input class="d-input" list="d-categories" placeholder={text.ledger.general} {...field('category')} />
        <datalist id="d-categories">
          {categories.value.map((item) => (
            <option key={item} value={item} />
          ))}
        </datalist>
      </label>
      <label class="d-field">
        <span>{text.stock.price}</span>
        <input class="d-input" type="number" min="1" inputMode="numeric" placeholder="25000" {...field('price')} />
      </label>
      <label class="d-field">
        <span>{text.stock.stock}</span>
        <input class="d-input" type="number" min="0" inputMode="numeric" {...field('stock')} />
      </label>
      <label class="d-field">
        <span>{text.stock.min}</span>
        <input class="d-input" type="number" min="0" inputMode="numeric" {...field('min')} />
      </label>
      <button type="submit" class="d-btn primary">
        {text.common.add}
      </button>
      {error && (
        <p class="d-error" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
