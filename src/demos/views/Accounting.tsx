import { useState } from 'preact/hooks'
import { formatDate, formatMoney } from '../format'
import { addEntry, removeEntry, state } from '../store'
import type { EntryType } from '../types'

type Filter = 'all' | EntryType

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Todo' },
  { id: 'income', label: 'Ingresos' },
  { id: 'expense', label: 'Gastos' },
]

const value = (event: Event): string => (event.currentTarget as HTMLInputElement).value
const EMPTY = { concept: '', category: '', amount: '', type: 'expense' as EntryType }

export function Accounting() {
  const { ledger } = state.value
  const [filter, setFilter] = useState<Filter>('all')
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')

  const income = ledger.filter((e) => e.type === 'income').reduce((sum, e) => sum + e.amount, 0)
  const expense = ledger.filter((e) => e.type === 'expense').reduce((sum, e) => sum + e.amount, 0)
  const result = income - expense
  const margin = income ? Math.round((result / income) * 100) : 0

  const byCategory = new Map<string, number>()
  for (const entry of ledger) {
    if (entry.type === 'expense') byCategory.set(entry.category, (byCategory.get(entry.category) ?? 0) + entry.amount)
  }
  const categories = [...byCategory.entries()].sort((a, b) => b[1] - a[1])
  const categoryMax = categories[0]?.[1] ?? 1
  const visible = ledger.filter((entry) => filter === 'all' || entry.type === filter)

  const submit = (event: Event) => {
    event.preventDefault()
    const created = addEntry({ ...form, amount: Number(form.amount) })
    if (!created.ok) {
      setError(created.error)
      return
    }
    setForm({ ...EMPTY, type: form.type })
    setError('')
  }

  return (
    <>
      <div class="d-head">
        <h3>Contabilidad</h3>
        <p>Las ventas y compras se registran solas.</p>
      </div>

      <div class="d-kpis">
        <div class="d-kpi">
          <span class="d-label">Ingresos</span>
          <strong>{formatMoney(income)}</strong>
        </div>
        <div class="d-kpi">
          <span class="d-label">Gastos</span>
          <strong>{formatMoney(expense)}</strong>
        </div>
        <div class="d-kpi">
          <span class="d-label">Resultado</span>
          <strong style={{ color: result >= 0 ? 'var(--ok)' : 'var(--bad)' }}>{formatMoney(result)}</strong>
        </div>
        <div class="d-kpi">
          <span class="d-label">Margen</span>
          <strong>{margin} %</strong>
        </div>
      </div>

      <form class="d-form" onSubmit={submit} aria-label="Nuevo movimiento">
        <div class="d-field">
          <span>Tipo</span>
          <div class="d-segment" role="group" aria-label="Tipo de movimiento">
            <button type="button" aria-pressed={form.type === 'expense'} onClick={() => setForm({ ...form, type: 'expense' })}>
              Gasto
            </button>
            <button type="button" aria-pressed={form.type === 'income'} onClick={() => setForm({ ...form, type: 'income' })}>
              Ingreso
            </button>
          </div>
        </div>
        <label class="d-field wide">
          <span>Concepto</span>
          <input class="d-input" placeholder="Ej.: Mantenimiento cafetera" value={form.concept} onInput={(e) => setForm({ ...form, concept: value(e) })} />
        </label>
        <label class="d-field">
          <span>Categoría</span>
          <input class="d-input" list="d-ledger-categories" placeholder="General" value={form.category} onInput={(e) => setForm({ ...form, category: value(e) })} />
          <datalist id="d-ledger-categories">
            {categories.map(([name]) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </label>
        <label class="d-field">
          <span>Importe</span>
          <input class="d-input" type="number" min="1" inputMode="numeric" value={form.amount} onInput={(e) => setForm({ ...form, amount: value(e) })} />
        </label>
        <button type="submit" class="d-btn primary">
          Registrar
        </button>
        {error && (
          <p class="d-error" role="alert">
            {error}
          </p>
        )}
      </form>

      <div class="d-cols">
        <div>
          <div class="d-toolbar">
            <div class="d-segment" role="group" aria-label="Filtrar movimientos">
              {FILTERS.map((item) => (
                <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div class="d-table-wrap">
            <table class="d-table">
              <thead>
                <tr>
                  <th class="d-hide-sm">Fecha</th>
                  <th>Concepto</th>
                  <th class="d-num">Importe</th>
                  <th>
                    <span class="sr-only">Acciones</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visible.slice(0, 30).map((entry) => (
                  <tr key={entry.id}>
                    <td class="d-hide-sm d-money">{formatDate(entry.date)}</td>
                    <td>
                      {entry.concept}
                      <span class="d-sub">
                        {entry.category}
                        {entry.ref && ' · automático'}
                      </span>
                    </td>
                    <td class="d-num" style={{ color: entry.type === 'income' ? 'var(--ok)' : 'var(--ink)' }}>
                      {entry.type === 'income' ? '+' : '−'}
                      {formatMoney(entry.amount)}
                    </td>
                    <td class="d-num">
                      {!entry.ref && (
                        <button type="button" class="d-btn quiet" onClick={() => removeEntry(entry.id)}>
                          Borrar<span class="sr-only"> {entry.concept}</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div class="d-block">
          <span class="d-label">Gastos por categoría</span>
          <ul class="d-list">
            {categories.map(([name, amount]) => (
              <li key={name} style={{ display: 'block' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
                  <span>{name}</span>
                  <span class="d-money">{formatMoney(amount)}</span>
                </div>
                <div class="d-meter expense">
                  <span style={{ width: `${(amount / categoryMax) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
