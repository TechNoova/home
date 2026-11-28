import { useState } from 'preact/hooks'
import { formatMoney, normalize } from '../../format'
import { addProduct, adjustStock, categories, removeProduct, state } from '../../store'
import type { Product } from '../../types'
import { inputValue } from '../../ui/input'
import { Stepper } from '../../ui/Stepper'

/** Inventory: add products, adjust stock and see what is running low. */
export function Stock() {
  const { products } = state.value
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')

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
          placeholder="Buscar"
          aria-label="Buscar en inventario"
          value={query}
          onInput={(event) => setQuery(inputValue(event))}
        />
        <select class="d-input" aria-label="Categoría" value={category} onChange={(event) => setCategory(inputValue(event))}>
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
              <StockRow key={product.id} product={product} />
            ))}
          </tbody>
        </table>
        {visible.length === 0 && <p class="d-empty">No hay productos con ese filtro.</p>}
      </div>
    </>
  )
}

function StockRow({ product }: { product: Product }) {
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
          Eliminar<span class="sr-only"> {product.name}</span>
        </button>
      </td>
    </tr>
  )
}

function StockBadge({ product }: { product: Product }) {
  if (product.stock === 0) return <span class="d-badge bad">Agotado</span>
  if (product.stock <= product.min) return <span class="d-badge warn">Bajo (mín. {product.min})</span>
  return <span class="d-badge ok">OK</span>
}

const EMPTY_PRODUCT = { name: '', category: '', stock: '10', min: '3', price: '' }

function ProductForm() {
  const [form, setForm] = useState(EMPTY_PRODUCT)
  const [error, setError] = useState('')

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
  )
}
